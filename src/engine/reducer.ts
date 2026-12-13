import {
  applyTuning,
  canPayCost,
  canTune,
  getEffectiveCardCost,
  getEffectiveSkillCost,
  getEffectiveSwitchCost,
  payCost,
} from './costs.ts';
import {
  BURNING_FLAME_ID,
  consumeDendroStatuses,
  createBurningFlameSummon,
  getReactionDisplayName,
  resolveElementalReaction,
} from './reactions.ts';
import {
  cloneGameState,
  createSummonFromSpec,
  createSupportFromSpec,
  ELEMENTS,
  getActiveCharacter,
  getNextAliveCharacterIndex,
  getOpponentId,
  getPlayerState,
  MAX_CATALYZING_FIELD,
  MAX_CRYSTALLIZE_SHIELD,
  MAX_DENDRO_CORES,
  MAX_SUMMONS,
  MAX_SUPPORTS,
  type ActionCard,
  type ActionCardEffect,
  type ActionResult,
  type CardDatabase,
  type CharacterIndex,
  type CombatEvent,
  type DamageElement,
  type GameAction,
  type GameState,
  type PlayerId,
  type PlayerState,
  type ReactionType,
  type SkillSpec,
} from './types.ts';

interface ResolutionTracker {
  events: CombatEvent[];
  totalDamage: number;
  reactionsTriggered: ReactionType[];
  kos: number;
}

function createTracker(): ResolutionTracker {
  return {
    events: [],
    totalDamage: 0,
    reactionsTriggered: [],
    kos: 0,
  };
}

function illegalResult(state: GameState, error: string): ActionResult {
  return {
    state,
    events: [],
    totalDamage: 0,
    reactionsTriggered: [],
    kos: 0,
    legal: false,
    error,
  };
}

function addOrRefreshSummon(
  owner: PlayerState,
  summon: ReturnType<typeof createSummonFromSpec>,
  stackUsage = false,
): boolean {
  const existing = owner.summons.find((s) => s.id === summon.id);
  if (existing) {
    if (stackUsage) {
      existing.usages = Math.min(existing.maxUsages, existing.usages + summon.usages);
    } else {
      existing.usages = Math.max(existing.usages, summon.usages);
    }
    return true;
  }
  if (owner.summons.length >= MAX_SUMMONS) {
    return false;
  }
  owner.summons.push(summon);
  return true;
}

function checkAndResolveKo(
  state: GameState,
  attackerId: PlayerId,
  defenderId: PlayerId,
  targetIndex: CharacterIndex,
  tracker: ResolutionTracker,
): void {
  const defender = getPlayerState(state, defenderId);
  const target = defender.characters[targetIndex];
  if (!target.alive || target.hp > 0) {
    return;
  }

  target.hp = 0;
  target.alive = false;
  target.aura = null;
  target.frozen = false;
  tracker.kos += 1;
  tracker.events.push({
    kind: 'ko',
    actor: attackerId,
    targetPlayer: defenderId,
    targetCharacterIndex: targetIndex,
    message: `${target.name} was defeated!`,
  });

  const anyAlive = defender.characters.some((c) => c.alive);
  if (!anyAlive) {
    state.winner = attackerId;
    return;
  }

  if (targetIndex === defender.activeIndex) {
    const nextAlive = getNextAliveCharacterIndex(defender, defender.activeIndex);
    if (nextAlive !== null) {
      defender.activeIndex = nextAlive;
      tracker.events.push({
        kind: 'switch',
        actor: defenderId,
        targetPlayer: defenderId,
        targetCharacterIndex: nextAlive,
        message: `${defender.characters[nextAlive].name} automatically switched in after KO.`,
      });
    }
  }
}

interface ApplyDamageOptions {
  isPiercing: boolean;
  allowReactions: boolean;
  allowDendroStatuses: boolean;
}

function applyDamageToCharacter(
  state: GameState,
  attackerId: PlayerId,
  defenderId: PlayerId,
  targetIndex: CharacterIndex,
  baseDamage: number,
  element: DamageElement,
  options: ApplyDamageOptions,
  tracker: ResolutionTracker,
): number {
  if (state.winner !== null) return 0;

  const attacker = getPlayerState(state, attackerId);
  const defender = getPlayerState(state, defenderId);
  const target = defender.characters[targetIndex];

  if (!target.alive) {
    return 0;
  }

  if (baseDamage <= 0 && !options.allowReactions) {
    return 0;
  }

  // Piercing DMG bypasses shields, damage reduction, reactions, and Dendro bonuses.
  if (options.isPiercing) {
    if (baseDamage <= 0) return 0;
    const dealt = Math.min(target.hp, baseDamage);
    target.hp = Math.max(0, target.hp - baseDamage);
    tracker.totalDamage += dealt;
    tracker.events.push({
      kind: 'damage',
      actor: attackerId,
      targetPlayer: defenderId,
      targetCharacterIndex: targetIndex,
      amount: dealt,
      element: 'physical',
      message: `${target.name} takes ${dealt} Piercing DMG.`,
    });
    checkAndResolveKo(state, attackerId, defenderId, targetIndex, tracker);
    return dealt;
  }

  let reactionRes = null;
  let bonusDamage = 0;

  if (options.allowReactions) {
    reactionRes = resolveElementalReaction(target.aura, element, target.frozen);
    target.aura = reactionRes.newAura;
    if (reactionRes.clearFrozen) {
      target.frozen = false;
    }
    if (reactionRes.applyFrozen) {
      target.frozen = true;
    }
    bonusDamage += reactionRes.bonusDamage;

    if (reactionRes.shatterTriggered) {
      tracker.reactionsTriggered.push('shatter');
      tracker.events.push({
        kind: 'reaction',
        actor: attackerId,
        targetPlayer: defenderId,
        targetCharacterIndex: targetIndex,
        reaction: 'shatter',
        message: `Triggered ${getReactionDisplayName('shatter')} on ${target.name} (+2 DMG)!`,
      });
    }

    if (reactionRes.reaction !== null) {
      tracker.reactionsTriggered.push(reactionRes.reaction);
      tracker.events.push({
        kind: 'reaction',
        actor: attackerId,
        targetPlayer: defenderId,
        targetCharacterIndex: targetIndex,
        reaction: reactionRes.reaction,
        message: `Triggered ${getReactionDisplayName(reactionRes.reaction)} on ${target.name}!`,
      });
    }
  }

  if (options.allowDendroStatuses) {
    const dendroRes = consumeDendroStatuses(attacker.combatStatus, element);
    if (dendroRes.bonusDamage > 0) {
      attacker.combatStatus = dendroRes.nextStatus;
      bonusDamage += dendroRes.bonusDamage;
      if (dendroRes.dendroCoreConsumed) {
        tracker.events.push({
          kind: 'status',
          actor: attackerId,
          amount: 2,
          message: `Dendro Core triggered (+2 DMG).`,
        });
      }
      if (dendroRes.catalyzingFieldConsumed) {
        tracker.events.push({
          kind: 'status',
          actor: attackerId,
          amount: 1,
          message: `Catalyzing Field triggered (+1 DMG).`,
        });
      }
    }
  }

  let finalDamage = Math.max(0, baseDamage + bonusDamage);

  // Target active-character damage reduction (e.g., Lotus Flower Crisp)
  if (
    targetIndex === defender.activeIndex &&
    target.damageReductionUsages > 0 &&
    target.damageReductionThisRound > 0 &&
    finalDamage > 0
  ) {
    finalDamage = Math.max(0, finalDamage - target.damageReductionThisRound);
    target.damageReductionUsages -= 1;
    if (target.damageReductionUsages <= 0) {
      target.damageReductionThisRound = 0;
      target.damageReductionUsages = 0;
    }
  }

  // Defender shields (only protect active character; Crystallize absorbed first)
  if (targetIndex === defender.activeIndex && finalDamage > 0) {
    if (defender.combatStatus.crystallizeShield > 0) {
      const absorbed = Math.min(defender.combatStatus.crystallizeShield, finalDamage);
      defender.combatStatus.crystallizeShield -= absorbed;
      finalDamage -= absorbed;
    }
    if (finalDamage > 0 && defender.combatStatus.shield > 0) {
      const absorbed = Math.min(defender.combatStatus.shield, finalDamage);
      defender.combatStatus.shield -= absorbed;
      finalDamage -= absorbed;
    }
  }

  const actualDealt = Math.min(target.hp, finalDamage);
  target.hp = Math.max(0, target.hp - finalDamage);
  if (finalDamage > 0) {
    tracker.totalDamage += actualDealt;
    tracker.events.push({
      kind: 'damage',
      actor: attackerId,
      targetPlayer: defenderId,
      targetCharacterIndex: targetIndex,
      amount: actualDealt,
      element,
      message: `${target.name} takes ${actualDealt} ${element} DMG.`,
    });
  }

  checkAndResolveKo(state, attackerId, defenderId, targetIndex, tracker);

  // Resolve secondary reaction side effects
  if (reactionRes !== null) {
    if (reactionRes.crystallizeShield > 0) {
      attacker.combatStatus.crystallizeShield = Math.min(
        MAX_CRYSTALLIZE_SHIELD,
        attacker.combatStatus.crystallizeShield + reactionRes.crystallizeShield,
      );
      tracker.events.push({
        kind: 'shield',
        actor: attackerId,
        amount: reactionRes.crystallizeShield,
        message: `Gained +${reactionRes.crystallizeShield} Crystallize Shield.`,
      });
    }

    if (reactionRes.spawnBurningFlame) {
      const added = addOrRefreshSummon(attacker, createBurningFlameSummon(), true);
      if (added) {
        tracker.events.push({
          kind: 'summon',
          actor: attackerId,
          message: `Summoned Burning Flame (End Phase: 1 Pyro DMG).`,
        });
      }
    }

    if (reactionRes.createDendroCore) {
      attacker.combatStatus.dendroCore = Math.min(
        MAX_DENDRO_CORES,
        attacker.combatStatus.dendroCore + 1,
      );
      tracker.events.push({
        kind: 'status',
        actor: attackerId,
        message: `Created Dendro Core (+2 DMG on next Pyro/Electro hit).`,
      });
    }

    if (reactionRes.createCatalyzingField) {
      attacker.combatStatus.catalyzingField = MAX_CATALYZING_FIELD;
      tracker.events.push({
        kind: 'status',
        actor: attackerId,
        message: `Created Catalyzing Field (+1 DMG on next 2 Electro/Dendro hits).`,
      });
    }

    // Superconduct / Electro-Charged: 1 Piercing DMG to opposing standby characters
    if (reactionRes.standbyPiercingDamage > 0 && state.winner === null) {
      for (const idx of [0, 1, 2] as const) {
        if (idx === targetIndex) continue;
        if (!defender.characters[idx].alive) continue;
        applyDamageToCharacter(
          state,
          attackerId,
          defenderId,
          idx,
          reactionRes.standbyPiercingDamage,
          'physical',
          { isPiercing: true, allowReactions: false, allowDendroStatuses: false },
          tracker,
        );
      }
    }

    // Swirl: 1 elemental DMG of swirled element to all opposing standby characters + aura/reactions
    if (reactionRes.swirlElement !== null && state.winner === null) {
      for (const idx of [0, 1, 2] as const) {
        if (idx === targetIndex) continue;
        if (!defender.characters[idx].alive) continue;
        applyDamageToCharacter(
          state,
          attackerId,
          defenderId,
          idx,
          1,
          reactionRes.swirlElement,
          { isPiercing: false, allowReactions: true, allowDendroStatuses: true },
          tracker,
        );
      }
    }

    // Overloaded: forces opposing active character to switch to next alive character (if still alive)
    if (
      reactionRes.forceSwitch &&
      state.winner === null &&
      target.alive &&
      targetIndex === defender.activeIndex
    ) {
      const nextIdx = getNextAliveCharacterIndex(defender, defender.activeIndex);
      if (nextIdx !== null) {
        defender.activeIndex = nextIdx;
        tracker.events.push({
          kind: 'switch',
          actor: attackerId,
          targetPlayer: defenderId,
          targetCharacterIndex: nextIdx,
          message: `Overloaded forced switch to ${defender.characters[nextIdx].name}!`,
        });
      }
    }
  }

  return actualDealt;
}

function advanceTurnAfterCombatAction(state: GameState): void {
  if (state.winner !== null) return;
  const oppId = getOpponentId(state.activePlayer);
  const opp = getPlayerState(state, oppId);
  if (!opp.hasEndedRound) {
    state.activePlayer = oppId;
  }
}

function executeSkillEffects(
  state: GameState,
  actorId: PlayerId,
  skill: SkillSpec,
  tracker: ResolutionTracker,
): void {
  const actor = getPlayerState(state, actorId);
  const oppId = getOpponentId(actorId);
  const opp = getPlayerState(state, oppId);
  const activeChar = getActiveCharacter(actor);

  // Energy expenditure & gain
  if (skill.cost.energy && skill.cost.energy > 0) {
    activeChar.energy = Math.max(0, activeChar.energy - skill.cost.energy);
  }
  const weaponEnergy =
    skill.type === 'skill' && activeChar.weaponCard
      ? activeChar.weaponCard.energyOnSkill
      : 0;
  if (skill.energyGain + weaponEnergy > 0) {
    activeChar.energy = Math.min(
      activeChar.maxEnergy,
      activeChar.energy + skill.energyGain + weaponEnergy,
    );
  }

  // Determine effective damage element (infusion turns Physical normal attacks elemental)
  let damageElement: DamageElement = skill.damageElement;
  if (
    skill.type === 'normal' &&
    damageElement === 'physical' &&
    activeChar.infusion !== null
  ) {
    damageElement = activeChar.infusion.element;
  }

  const primaryTargetIndex = opp.activeIndex;

  // Compute skill base + flat bonuses
  if (skill.damage > 0) {
    let damage = skill.damage;
    if (activeChar.weaponCard) {
      damage += activeChar.weaponCard.damageBonus;
    }
    if (activeChar.talentEquipped && activeChar.talentBonusDamage > 0) {
      damage += activeChar.talentBonusDamage;
    }
    if (skill.type === 'burst' && activeChar.burstDamageBonus > 0) {
      damage += activeChar.burstDamageBonus;
      activeChar.burstDamageBonus = 0;
    }
    if (
      actor.combatStatus.nextDamageBonusUsages > 0 &&
      actor.combatStatus.nextDamageBonus > 0 &&
      (actor.combatStatus.nextDamageBonusElement === 'any' ||
        actor.combatStatus.nextDamageBonusElement === damageElement)
    ) {
      damage += actor.combatStatus.nextDamageBonus;
      actor.combatStatus.nextDamageBonusUsages -= 1;
      if (actor.combatStatus.nextDamageBonusUsages <= 0) {
        actor.combatStatus.nextDamageBonus = 0;
        actor.combatStatus.nextDamageBonusElement = 'any';
      }
    }

    applyDamageToCharacter(
      state,
      actorId,
      oppId,
      primaryTargetIndex,
      damage,
      damageElement,
      { isPiercing: false, allowReactions: true, allowDendroStatuses: true },
      tracker,
    );
  }

  // Piercing damage to all opposing standby characters (e.g., Ganyu Frostflake Arrow)
  if (
    skill.piercingAllStandby &&
    skill.piercingAllStandby > 0 &&
    state.winner === null
  ) {
    for (const idx of [0, 1, 2] as const) {
      if (idx === primaryTargetIndex) continue;
      if (!opp.characters[idx].alive) continue;
      applyDamageToCharacter(
        state,
        actorId,
        oppId,
        idx,
        skill.piercingAllStandby,
        'physical',
        { isPiercing: true, allowReactions: false, allowDendroStatuses: false },
        tracker,
      );
    }
  }

  // Shield gain
  if (skill.shieldGain && skill.shieldGain > 0) {
    actor.combatStatus.shield += skill.shieldGain;
    tracker.events.push({
      kind: 'shield',
      actor: actorId,
      amount: skill.shieldGain,
      message: `${activeChar.name} gained +${skill.shieldGain} Shield.`,
    });
  }

  // Heal active
  if (skill.healActive && skill.healActive > 0 && activeChar.alive) {
    const healed = Math.min(activeChar.maxHp - activeChar.hp, skill.healActive);
    activeChar.hp += healed;
    if (healed > 0) {
      tracker.events.push({
        kind: 'heal',
        actor: actorId,
        targetPlayer: actorId,
        targetCharacterIndex: actor.activeIndex,
        amount: healed,
        message: `${activeChar.name} healed ${healed} HP.`,
      });
    }
  }

  // Heal team
  if (skill.healTeam && skill.healTeam > 0) {
    for (const idx of [0, 1, 2] as const) {
      const char = actor.characters[idx];
      if (!char.alive) continue;
      const healed = Math.min(char.maxHp - char.hp, skill.healTeam);
      char.hp += healed;
      if (healed > 0) {
        tracker.events.push({
          kind: 'heal',
          actor: actorId,
          targetPlayer: actorId,
          targetCharacterIndex: idx,
          amount: healed,
          message: `${char.name} healed ${healed} HP.`,
        });
      }
    }
  }

  // Weapon bonusHeal & Artifact healOnSkill
  const equipHeal =
    (activeChar.weaponCard?.bonusHeal ?? 0) +
    (activeChar.artifactCard?.healOnSkill ?? 0);
  if (equipHeal > 0 && activeChar.alive) {
    const healed = Math.min(activeChar.maxHp - activeChar.hp, equipHeal);
    activeChar.hp += healed;
    if (healed > 0) {
      tracker.events.push({
        kind: 'heal',
        actor: actorId,
        targetPlayer: actorId,
        targetCharacterIndex: actor.activeIndex,
        amount: healed,
        message: `${activeChar.name} healed ${healed} HP from equipment.`,
      });
    }
  }

  // Self-aura application (e.g., Xingqiu / Barbara / Bennett)
  if (skill.selfAura && activeChar.alive) {
    if (activeChar.aura === null) {
      activeChar.aura = skill.selfAura;
    } else if (activeChar.aura !== skill.selfAura) {
      const selfRes = resolveElementalReaction(
        activeChar.aura,
        skill.selfAura,
        activeChar.frozen,
      );
      activeChar.aura = selfRes.newAura;
      if (selfRes.applyFrozen) {
        activeChar.frozen = true;
      }
      if (selfRes.clearFrozen) {
        activeChar.frozen = false;
      }
    }
  }

  // Summon creation
  if (skill.summonSpec) {
    const summon = createSummonFromSpec(skill.summonSpec);
    if (addOrRefreshSummon(actor, summon, false)) {
      tracker.events.push({
        kind: 'summon',
        actor: actorId,
        message: `Summoned ${summon.name} (${summon.usages} usages).`,
      });
    }
  }

  // Optional bonusEffects on SkillSpec
  if (skill.bonusEffects) {
    for (const effect of skill.bonusEffects) {
      switch (effect.type) {
        case 'infuse':
          activeChar.infusion = {
            element: effect.element,
            roundsLeft: effect.durationRounds,
          };
          break;
        case 'damageBonus':
          actor.combatStatus.nextDamageBonus += effect.amount;
          actor.combatStatus.nextDamageBonusUsages = Math.max(
            actor.combatStatus.nextDamageBonusUsages,
            effect.usages,
          );
          actor.combatStatus.nextDamageBonusElement = effect.element ?? 'any';
          break;
        case 'draw':
          actor.deckCount = Math.max(0, actor.deckCount - effect.count);
          break;
        case 'switchToNext': {
          const next = getNextAliveCharacterIndex(actor, actor.activeIndex);
          if (next !== null) {
            actor.activeIndex = next;
          }
          break;
        }
        case 'forceOpponentSwitch': {
          if (state.winner === null) {
            const nextOpp = getNextAliveCharacterIndex(opp, opp.activeIndex);
            if (nextOpp !== null) {
              opp.activeIndex = nextOpp;
              tracker.events.push({
                kind: 'switch',
                actor: actorId,
                targetPlayer: oppId,
                targetCharacterIndex: nextOpp,
                message: `Forced opponent to switch to ${opp.characters[nextOpp].name}.`,
              });
            }
          }
          break;
        }
        case 'selfDamage':
          if (activeChar.alive) {
            activeChar.hp = Math.max(1, activeChar.hp - effect.amount);
          }
          break;
        case 'extraEnergy':
          activeChar.energy = Math.min(
            activeChar.maxEnergy,
            activeChar.energy + effect.amount,
          );
          break;
      }
    }
  }
}

function validateCardEffectPreconditions(
  actor: PlayerState,
  opp: PlayerState,
  card: ActionCard,
  effect: ActionCardEffect,
  targetIndex: CharacterIndex,
  targetSummonIndex: number | undefined,
  cardDb: CardDatabase,
): string | null {
  const targetChar = actor.characters[targetIndex];
  switch (effect.type) {
    case 'heal':
      if (effect.target !== 'all' && !targetChar.alive) {
        return 'Cannot heal a defeated character.';
      }
      if (effect.satiate && targetChar.satiated) {
        return `${targetChar.name} is already Satiated this round.`;
      }
      return null;
    case 'shield':
      if (!targetChar.alive) return 'Target character is defeated.';
      return null;
    case 'draw':
    case 'gainOmni':
    case 'gainActiveElementDice':
    case 'fastSwitch':
    case 'switchDiscount':
    case 'nextSkillDiscount':
    case 'damageBonus':
      return null;
    case 'damageReduction':
      if (!targetChar.alive) return 'Target character is defeated.';
      return null;
    case 'energyGain':
      if (!targetChar.alive) return 'Target character is defeated.';
      return null;
    case 'transferEnergy': {
      if (effect.from === 'standby') {
        const hasDonor = actor.characters.some(
          (c, idx) => idx !== actor.activeIndex && c.alive && c.energy > 0,
        );
        if (!hasDonor) return 'No standby character has Energy to transfer.';
      } else {
        const active = getActiveCharacter(actor);
        if (active.energy <= 0) return 'Active character has no Energy to transfer.';
      }
      return null;
    }
    case 'summonUsageBonus':
      if (actor.summons.length === 0) {
        return 'No friendly summon available.';
      }
      if (
        targetSummonIndex !== undefined &&
        (targetSummonIndex < 0 || targetSummonIndex >= actor.summons.length)
      ) {
        return 'Invalid friendly summon index.';
      }
      return null;
    case 'removeOpponentSummon':
      if (opp.summons.length === 0) {
        return 'Opponent has no summons to remove.';
      }
      if (
        targetSummonIndex !== undefined &&
        (targetSummonIndex < 0 || targetSummonIndex >= opp.summons.length)
      ) {
        return 'Invalid opponent summon index.';
      }
      return null;
    case 'weaponBonus':
      if (!targetChar.alive) return 'Target character is defeated.';
      if (targetChar.weapon !== effect.weaponType) {
        return `${targetChar.name} cannot equip a ${effect.weaponType} weapon.`;
      }
      return null;
    case 'artifactDiscount':
      if (!targetChar.alive) return 'Target character is defeated.';
      return null;
    case 'supportEffect':
      if (actor.supports.length >= MAX_SUPPORTS) {
        return 'Support zone is full (max 4 supports).';
      }
      return null;
    case 'talent': {
      if (!targetChar.alive) return 'Target character is defeated.';
      const requiredCharId = effect.characterId ?? card.characterId;
      if (requiredCharId && targetChar.cardId !== requiredCharId) {
        return `${card.name} can only be equipped to ${requiredCharId}.`;
      }
      if (effect.immediateSkill) {
        if (targetIndex !== actor.activeIndex) {
          return `${card.name} requires the target character to be Active.`;
        }
        if (targetChar.frozen) {
          return `${targetChar.name} is Frozen and cannot use skills.`;
        }
        const charCard = cardDb.characters[targetChar.cardId];
        if (!charCard) return 'Missing character card definition.';
        const skillIdx = effect.skillIndex ?? 1;
        const skill = charCard.skills[skillIdx];
        if (skill.cost.energy && targetChar.energy < skill.cost.energy) {
          return 'Insufficient Energy for talent Burst.';
        }
      }
      return null;
    }
    case 'multi':
      for (const sub of effect.effects) {
        const err = validateCardEffectPreconditions(
          actor,
          opp,
          card,
          sub,
          targetIndex,
          targetSummonIndex,
          cardDb,
        );
        if (err) return err;
      }
      return null;
  }
}

function applyCardEffect(
  state: GameState,
  actorId: PlayerId,
  card: ActionCard,
  effect: ActionCardEffect,
  targetIndex: CharacterIndex,
  targetSummonIndex: number | undefined,
  cardDb: CardDatabase,
  tracker: ResolutionTracker,
): void {
  const actor = getPlayerState(state, actorId);
  const opp = getPlayerState(state, getOpponentId(actorId));
  const activeChar = getActiveCharacter(actor);
  const targetChar = actor.characters[targetIndex];

  switch (effect.type) {
    case 'heal': {
      if (effect.target === 'all') {
        for (const idx of [0, 1, 2] as const) {
          const c = actor.characters[idx];
          if (!c.alive) continue;
          const healed = Math.min(c.maxHp - c.hp, effect.amount);
          c.hp += healed;
          if (healed > 0) {
            tracker.events.push({
              kind: 'heal',
              actor: actorId,
              targetPlayer: actorId,
              targetCharacterIndex: idx,
              amount: healed,
              message: `${c.name} healed ${healed} HP.`,
            });
          }
        }
      } else {
        const idx = effect.target === 'active' ? actor.activeIndex : targetIndex;
        const c = actor.characters[idx];
        const healed = Math.min(c.maxHp - c.hp, effect.amount);
        c.hp += healed;
        if (healed > 0) {
          tracker.events.push({
            kind: 'heal',
            actor: actorId,
            targetPlayer: actorId,
            targetCharacterIndex: idx,
            amount: healed,
            message: `${c.name} healed ${healed} HP.`,
          });
        }
        if (effect.satiate) {
          c.satiated = true;
        }
      }
      break;
    }
    case 'shield': {
      const next = actor.combatStatus.shield + effect.amount;
      actor.combatStatus.shield =
        effect.maxStack !== undefined ? Math.min(effect.maxStack, next) : next;
      tracker.events.push({
        kind: 'shield',
        actor: actorId,
        amount: effect.amount,
        message: `Gained +${effect.amount} Shield from ${card.name}.`,
      });
      break;
    }
    case 'draw': {
      const drawn = Math.min(actor.deckCount, effect.count);
      actor.deckCount -= drawn;
      tracker.events.push({
        kind: 'card',
        actor: actorId,
        amount: drawn,
        message: `${card.name} drew ${drawn} card(s).`,
      });
      break;
    }
    case 'gainOmni': {
      actor.dice.omni += effect.count;
      tracker.events.push({
        kind: 'dice',
        actor: actorId,
        amount: effect.count,
        message: `Gained +${effect.count} Omni dice from ${card.name}.`,
      });
      break;
    }
    case 'gainActiveElementDice': {
      actor.dice[activeChar.element] += effect.count;
      tracker.events.push({
        kind: 'dice',
        actor: actorId,
        amount: effect.count,
        element: activeChar.element,
        message: `Gained +${effect.count} ${activeChar.element} dice from ${card.name}.`,
      });
      break;
    }
    case 'fastSwitch': {
      actor.combatStatus.fastSwitchReady = true;
      tracker.events.push({
        kind: 'status',
        actor: actorId,
        message: `Next Switch is a Fast Action (${card.name}).`,
      });
      break;
    }
    case 'switchDiscount': {
      actor.combatStatus.switchDiscount += effect.amount;
      tracker.events.push({
        kind: 'status',
        actor: actorId,
        message: `Next Switch costs ${effect.amount} fewer die (${card.name}).`,
      });
      break;
    }
    case 'nextSkillDiscount': {
      const usages = effect.usages ?? 1;
      if (effect.skillType === 'normal') {
        targetChar.normalAttackDiscount = Math.max(
          targetChar.normalAttackDiscount,
          effect.amount,
        );
        targetChar.normalAttackDiscountUsages += usages;
      } else {
        actor.combatStatus.nextSkillDiscount = Math.max(
          actor.combatStatus.nextSkillDiscount,
          effect.amount,
        );
        actor.combatStatus.nextSkillDiscountType = effect.skillType ?? 'any';
        actor.combatStatus.nextSkillDiscountUsages += usages;
      }
      tracker.events.push({
        kind: 'status',
        actor: actorId,
        message: `${card.name} granted -${effect.amount} skill cost (${usages}x).`,
      });
      break;
    }
    case 'energyGain': {
      const idx = effect.target === 'selected' ? targetIndex : actor.activeIndex;
      const c = actor.characters[idx];
      const gained = Math.min(c.maxEnergy - c.energy, effect.amount);
      c.energy += gained;
      tracker.events.push({
        kind: 'status',
        actor: actorId,
        targetPlayer: actorId,
        targetCharacterIndex: idx,
        amount: gained,
        message: `${c.name} gained +${gained} Energy.`,
      });
      break;
    }
    case 'transferEnergy': {
      if (effect.from === 'standby' && effect.to === 'active') {
        let transferred = 0;
        for (const idx of [0, 1, 2] as const) {
          if (idx === actor.activeIndex) continue;
          const donor = actor.characters[idx];
          if (!donor.alive || donor.energy <= 0) continue;
          if (activeChar.energy >= activeChar.maxEnergy) break;
          const move = Math.min(
            donor.energy,
            effect.amount - transferred,
            activeChar.maxEnergy - activeChar.energy,
          );
          if (move > 0) {
            donor.energy -= move;
            activeChar.energy += move;
            transferred += move;
          }
          if (transferred >= effect.amount) break;
        }
        tracker.events.push({
          kind: 'status',
          actor: actorId,
          amount: transferred,
          message: `Transferred ${transferred} Energy to ${activeChar.name}.`,
        });
      } else if (effect.from === 'active' && effect.to === 'standby') {
        const nextIdx = getNextAliveCharacterIndex(actor, actor.activeIndex);
        if (nextIdx !== null) {
          const recipient = actor.characters[nextIdx];
          const move = Math.min(
            activeChar.energy,
            effect.amount,
            recipient.maxEnergy - recipient.energy,
          );
          activeChar.energy -= move;
          recipient.energy += move;
        }
      }
      break;
    }
    case 'damageBonus': {
      const onlyBurst =
        effect.skillTypes !== undefined &&
        effect.skillTypes.length === 1 &&
        effect.skillTypes[0] === 'burst';
      if (onlyBurst) {
        targetChar.burstDamageBonus += effect.amount;
        tracker.events.push({
          kind: 'status',
          actor: actorId,
          targetPlayer: actorId,
          targetCharacterIndex: targetIndex,
          amount: effect.amount,
          message: `${targetChar.name}'s next Burst deals +${effect.amount} DMG.`,
        });
      } else {
        actor.combatStatus.nextDamageBonus += effect.amount;
        actor.combatStatus.nextDamageBonusUsages = Math.max(
          actor.combatStatus.nextDamageBonusUsages,
          effect.usages ?? 1,
        );
        actor.combatStatus.nextDamageBonusElement = effect.element ?? 'any';
        tracker.events.push({
          kind: 'status',
          actor: actorId,
          amount: effect.amount,
          message: `${card.name} granted +${effect.amount} DMG on next attack.`,
        });
      }
      break;
    }
    case 'damageReduction': {
      const idx = effect.target === 'selected' ? targetIndex : actor.activeIndex;
      const c = actor.characters[idx];
      c.damageReductionThisRound = Math.max(
        c.damageReductionThisRound,
        effect.amount,
      );
      c.damageReductionUsages += effect.usages ?? 1;
      tracker.events.push({
        kind: 'status',
        actor: actorId,
        targetPlayer: actorId,
        targetCharacterIndex: idx,
        amount: effect.amount,
        message: `${c.name} takes -${effect.amount} DMG on next hit this round.`,
      });
      break;
    }
    case 'summonUsageBonus': {
      const sIdx = targetSummonIndex ?? 0;
      const summon = actor.summons[sIdx];
      if (summon) {
        summon.usages += effect.amount;
        summon.maxUsages = Math.max(summon.maxUsages, summon.usages);
        tracker.events.push({
          kind: 'summon',
          actor: actorId,
          amount: effect.amount,
          message: `${summon.name} gained +${effect.amount} usage(s).`,
        });
      }
      break;
    }
    case 'removeOpponentSummon': {
      const sIdx = targetSummonIndex ?? 0;
      const targetSummon = opp.summons[sIdx];
      if (targetSummon) {
        const drop = effect.count ?? targetSummon.usages;
        targetSummon.usages -= drop;
        if (targetSummon.usages <= 0) {
          opp.summons.splice(sIdx, 1);
          tracker.events.push({
            kind: 'summon',
            actor: actorId,
            message: `Removed opponent's ${targetSummon.name}.`,
          });
        } else {
          tracker.events.push({
            kind: 'summon',
            actor: actorId,
            message: `Reduced opponent's ${targetSummon.name} by ${drop} usage(s).`,
          });
        }
      }
      break;
    }
    case 'weaponBonus': {
      targetChar.weaponCard = {
        cardId: card.id,
        name: card.name,
        weaponType: effect.weaponType,
        damageBonus: effect.damageBonus,
        skillDiscount: effect.skillDiscount ?? 0,
        bonusHeal: effect.bonusHeal ?? 0,
        energyOnSkill: effect.energyOnSkill ?? 0,
      };
      tracker.events.push({
        kind: 'card',
        actor: actorId,
        targetPlayer: actorId,
        targetCharacterIndex: targetIndex,
        message: `Equipped ${card.name} on ${targetChar.name}.`,
      });
      break;
    }
    case 'artifactDiscount': {
      targetChar.artifactCard = {
        cardId: card.id,
        name: card.name,
        skillDiscount: effect.skillDiscount,
        appliesTo: effect.appliesTo ?? 'any',
        oncePerRound: effect.oncePerRound ?? true,
        usedThisRound: false,
        healOnSkill: effect.healOnSkill ?? 0,
        shieldOnRoundStart: effect.shieldOnRoundStart ?? 0,
      };
      tracker.events.push({
        kind: 'card',
        actor: actorId,
        targetPlayer: actorId,
        targetCharacterIndex: targetIndex,
        message: `Equipped ${card.name} on ${targetChar.name}.`,
      });
      break;
    }
    case 'supportEffect': {
      const support = createSupportFromSpec(card.id, effect.supportSpec);
      actor.supports.push(support);
      tracker.events.push({
        kind: 'support',
        actor: actorId,
        message: `Played support ${support.name}.`,
      });
      break;
    }
    case 'talent': {
      targetChar.talentEquipped = true;
      if (effect.bonusDamage) {
        targetChar.talentBonusDamage += effect.bonusDamage;
      }
      if (effect.energyGain) {
        targetChar.energy = Math.min(
          targetChar.maxEnergy,
          targetChar.energy + effect.energyGain,
        );
      }
      if (effect.draw) {
        actor.deckCount = Math.max(0, actor.deckCount - effect.draw);
      }
      if (effect.immediateSkill) {
        const charCard = cardDb.characters[targetChar.cardId];
        if (charCard) {
          const skill = charCard.skills[effect.skillIndex ?? 1];
          executeSkillEffects(state, actorId, skill, tracker);
        }
      }
      break;
    }
    case 'multi': {
      for (const sub of effect.effects) {
        applyCardEffect(
          state,
          actorId,
          card,
          sub,
          targetIndex,
          targetSummonIndex,
          cardDb,
          tracker,
        );
      }
      break;
    }
  }
}

function resolveEndPhaseInPlace(
  state: GameState,
  tracker: ResolutionTracker,
): void {
  if (state.winner !== null) return;

  const firstPlayer: PlayerId = state.firstPlayerNextRound ?? state.activePlayer;
  const secondPlayer: PlayerId = getOpponentId(firstPlayer);
  const order: [PlayerId, PlayerId] = [firstPlayer, secondPlayer];

  tracker.events.push({
    kind: 'end_phase',
    actor: firstPlayer,
    message: `End Phase of Round ${state.round} begins.`,
  });

  // 1. Summon End-Phase ticks (first player first, then second player)
  for (const ownerId of order) {
    if (state.winner !== null) break;
    const owner = getPlayerState(state, ownerId);
    const oppId = getOpponentId(ownerId);
    const opp = getPlayerState(state, oppId);

    // Snapshot initial summons so newly spawned summons (e.g., Burning Flame)
    // are not ticked in the same End Phase.
    const initialSummons = [...owner.summons];
    for (const summon of initialSummons) {
      if (state.winner !== null) break;
      if (!owner.summons.includes(summon)) continue;

      const primaryTargetIndex = opp.activeIndex;

      if (summon.damage > 0) {
        applyDamageToCharacter(
          state,
          ownerId,
          oppId,
          primaryTargetIndex,
          summon.damage,
          summon.element,
          { isPiercing: false, allowReactions: true, allowDendroStatuses: true },
          tracker,
        );
      }

      if (summon.piercingStandby > 0 && state.winner === null) {
        for (const idx of [0, 1, 2] as const) {
          if (idx === primaryTargetIndex) continue;
          if (!opp.characters[idx].alive) continue;
          applyDamageToCharacter(
            state,
            ownerId,
            oppId,
            idx,
            summon.piercingStandby,
            'physical',
            { isPiercing: true, allowReactions: false, allowDendroStatuses: false },
            tracker,
          );
        }
      }

      if (summon.heal > 0) {
        const active = getActiveCharacter(owner);
        if (active.alive) {
          const healed = Math.min(active.maxHp - active.hp, summon.heal);
          active.hp += healed;
          if (healed > 0) {
            tracker.events.push({
              kind: 'heal',
              actor: ownerId,
              targetPlayer: ownerId,
              targetCharacterIndex: owner.activeIndex,
              amount: healed,
              message: `${summon.name} healed ${active.name} for ${healed} HP.`,
            });
          }
        }
      }

      if (summon.shield > 0) {
        owner.combatStatus.shield += summon.shield;
        tracker.events.push({
          kind: 'shield',
          actor: ownerId,
          amount: summon.shield,
          message: `${summon.name} granted +${summon.shield} Shield.`,
        });
      }

      summon.usages -= 1;
      if (summon.usages <= 0) {
        const removeIdx = owner.summons.indexOf(summon);
        if (removeIdx !== -1) {
          owner.summons.splice(removeIdx, 1);
        }
        tracker.events.push({
          kind: 'summon',
          actor: ownerId,
          message: `${summon.name} expired.`,
        });
      }
    }
  }

  if (state.winner !== null) return;

  // 2. Support End-Phase triggers (Favonius Cathedral, Timmie, Liben)
  for (const ownerId of order) {
    const owner = getPlayerState(state, ownerId);
    const active = getActiveCharacter(owner);
    const remainingSupports = [];

    for (const support of owner.supports) {
      let keep = true;

      if (support.kind === 'end_phase_heal') {
        if (active.alive) {
          const healed = Math.min(active.maxHp - active.hp, support.value);
          active.hp += healed;
          if (healed > 0) {
            tracker.events.push({
              kind: 'heal',
              actor: ownerId,
              targetPlayer: ownerId,
              targetCharacterIndex: owner.activeIndex,
              amount: healed,
              message: `${support.name} healed ${active.name} for ${healed} HP.`,
            });
          }
        }
        if (support.usages !== null) {
          support.usages -= 1;
          if (support.usages <= 0) keep = false;
        }
      } else if (support.kind === 'counter_draw_omni') {
        support.counters += 1;
        if (support.triggerAt !== null && support.counters >= support.triggerAt) {
          owner.dice.omni += support.value;
          owner.deckCount = Math.max(0, owner.deckCount - 1);
          tracker.events.push({
            kind: 'support',
            actor: ownerId,
            amount: support.value,
            message: `${support.name} triggered (+${support.value} Omni, drew 1 card).`,
          });
          keep = false;
        }
      } else if (support.kind === 'counter_liben') {
        const needed =
          support.triggerAt !== null
            ? Math.max(0, support.triggerAt - support.counters)
            : 3;
        let collected = 0;
        for (const el of ELEMENTS) {
          if (collected >= needed) break;
          if (owner.dice[el] > 0) {
            owner.dice[el] -= 1;
            support.counters += 1;
            collected += 1;
          }
        }
        if (collected < needed && owner.dice.omni > 0) {
          owner.dice.omni -= 1;
          support.counters += 1;
        }
        if (support.triggerAt !== null && support.counters >= support.triggerAt) {
          owner.dice.omni += support.value;
          owner.deckCount = Math.max(0, owner.deckCount - 2);
          tracker.events.push({
            kind: 'support',
            actor: ownerId,
            amount: support.value,
            message: `${support.name} triggered (+${support.value} Omni, drew 2 cards).`,
          });
          keep = false;
        }
      }

      if (keep) {
        remainingSupports.push(support);
      }
    }

    owner.supports = remainingSupports;
  }

  // 3. Clear round-scoped flags & apply start-of-next-round triggers (Paimon, Jade Chamber, Artifacts)
  for (const ownerId of order) {
    const owner = getPlayerState(state, ownerId);
    owner.hasEndedRound = false;

    for (const char of owner.characters) {
      char.frozen = false;
      char.satiated = false;
      char.damageReductionThisRound = 0;
      char.damageReductionUsages = 0;
      if (char.artifactCard) {
        char.artifactCard.usedThisRound = false;
        if (char.alive && char.artifactCard.shieldOnRoundStart > 0) {
          owner.combatStatus.shield += char.artifactCard.shieldOnRoundStart;
        }
      }
      if (char.infusion) {
        char.infusion.roundsLeft -= 1;
        if (char.infusion.roundsLeft <= 0) {
          char.infusion = null;
        }
      }
    }

    const active = getActiveCharacter(owner);
    const nextSupports = [];
    for (const support of owner.supports) {
      support.usedThisRound = false;
      let keep = true;

      if (support.kind === 'round_start_omni') {
        owner.dice.omni += support.value;
        tracker.events.push({
          kind: 'dice',
          actor: ownerId,
          amount: support.value,
          message: `${support.name} generated +${support.value} Omni dice for Round ${state.round + 1}.`,
        });
        if (support.usages !== null) {
          support.usages -= 1;
          if (support.usages <= 0) keep = false;
        }
      } else if (support.kind === 'round_start_active_dice') {
        owner.dice[active.element] += support.value;
        tracker.events.push({
          kind: 'dice',
          actor: ownerId,
          amount: support.value,
          element: active.element,
          message: `${support.name} generated +${support.value} ${active.element} dice.`,
        });
        if (support.usages !== null) {
          support.usages -= 1;
          if (support.usages <= 0) keep = false;
        }
      }

      if (keep) {
        nextSupports.push(support);
      }
    }
    owner.supports = nextSupports;
  }

  // 4. Advance round and transfer First-Player Priority
  state.round += 1;
  state.activePlayer = firstPlayer;
  state.firstPlayerNextRound = null;
}

/**
 * Pure End-Phase resolver:
 * - Resolves Summon ticks in priority order (damage, reactions, standby piercing, heal, shield, usage decrement)
 * - Resolves Support triggers (Favonius Cathedral, Timmie, Liben, Paimon, Jade Chamber)
 * - Clears Frozen & round-scoped flags
 * - Increments round and transfers First-Player Priority
 */
export function resolveEndPhase(
  state: GameState,
  _cardDb?: CardDatabase,
): ActionResult {
  const nextState = cloneGameState(state);
  const tracker = createTracker();
  resolveEndPhaseInPlace(nextState, tracker);
  return {
    state: nextState,
    events: tracker.events,
    totalDamage: tracker.totalDamage,
    reactionsTriggered: tracker.reactionsTriggered,
    kos: tracker.kos,
    legal: true,
  };
}

/**
 * Pure state transition for all 5 Genius Invokation TCG actions:
 * PLAY_CARD, ELEMENTAL_TUNING, SWITCH_CHARACTER, USE_SKILL, END_ROUND.
 */
export function applyAction(
  state: GameState,
  action: GameAction,
  cardDb: CardDatabase,
): ActionResult {
  if (state.winner !== null) {
    return illegalResult(state, `Game already ended (winner: ${state.winner}).`);
  }

  const currentActor = getPlayerState(state, state.activePlayer);
  if (currentActor.hasEndedRound) {
    return illegalResult(state, `${state.activePlayer} has already ended the round.`);
  }

  const nextState = cloneGameState(state);
  const actorId = nextState.activePlayer;
  const oppId = getOpponentId(actorId);
  const actor = getPlayerState(nextState, actorId);
  const opp = getPlayerState(nextState, oppId);
  const activeChar = getActiveCharacter(actor);
  const tracker = createTracker();

  switch (action.type) {
    case 'USE_SKILL': {
      if (!activeChar.alive) {
        return illegalResult(state, 'Active character is defeated.');
      }
      if (activeChar.frozen) {
        return illegalResult(state, `${activeChar.name} is Frozen and cannot act.`);
      }
      const charCard = cardDb.characters[activeChar.cardId];
      if (!charCard) {
        return illegalResult(state, `Unknown character card: ${activeChar.cardId}`);
      }
      const skill = charCard.skills[action.skillIndex];
      if (skill.cost.energy && activeChar.energy < skill.cost.energy) {
        return illegalResult(
          state,
          `Insufficient Energy (${activeChar.energy}/${skill.cost.energy}).`,
        );
      }

      const effective = getEffectiveSkillCost(actor, activeChar, skill);
      const payment = payCost(actor.dice, effective.cost, activeChar.element);
      if (!payment.ok) {
        return illegalResult(state, `Insufficient dice for ${skill.name}.`);
      }

      actor.dice = payment.remainingDice;
      if (effective.usedArtifact && activeChar.artifactCard) {
        activeChar.artifactCard.usedThisRound = true;
      }
      if (effective.usedNormalAttackFoodDiscount) {
        activeChar.normalAttackDiscountUsages = Math.max(
          0,
          activeChar.normalAttackDiscountUsages - 1,
        );
        if (activeChar.normalAttackDiscountUsages === 0) {
          activeChar.normalAttackDiscount = 0;
        }
      }
      if (effective.usedStatusSkillDiscount) {
        actor.combatStatus.nextSkillDiscountUsages = Math.max(
          0,
          actor.combatStatus.nextSkillDiscountUsages - 1,
        );
        if (actor.combatStatus.nextSkillDiscountUsages === 0) {
          actor.combatStatus.nextSkillDiscount = 0;
          actor.combatStatus.nextSkillDiscountType = 'any';
        }
      }

      executeSkillEffects(nextState, actorId, skill, tracker);
      nextState.turnCount += 1;
      advanceTurnAfterCombatAction(nextState);

      return {
        state: nextState,
        events: tracker.events,
        totalDamage: tracker.totalDamage,
        reactionsTriggered: tracker.reactionsTriggered,
        kos: tracker.kos,
        legal: true,
      };
    }

    case 'SWITCH_CHARACTER': {
      if (action.targetIndex === actor.activeIndex) {
        return illegalResult(state, 'Target character is already active.');
      }
      const targetChar = actor.characters[action.targetIndex];
      if (!targetChar.alive) {
        return illegalResult(state, `Cannot switch to defeated character ${targetChar.name}.`);
      }

      const effective = getEffectiveSwitchCost(actor);
      const payment = payCost(actor.dice, effective.cost, activeChar.element);
      if (!payment.ok) {
        return illegalResult(state, 'Insufficient dice to switch character.');
      }

      actor.dice = payment.remainingDice;
      if (effective.usedFastSwitchStatus) {
        actor.combatStatus.fastSwitchReady = false;
      }
      if (effective.katheryneSupportIndex !== null) {
        const kSup = actor.supports[effective.katheryneSupportIndex];
        kSup.usedThisRound = true;
        if (kSup.usages !== null) {
          kSup.usages -= 1;
        }
      }
      if (effective.usedSwitchDiscountStatus) {
        actor.combatStatus.switchDiscount = 0;
      }
      if (effective.dawnWinerySupportIndex !== null) {
        const dwSup = actor.supports[effective.dawnWinerySupportIndex];
        dwSup.usedThisRound = true;
        if (dwSup.usages !== null) {
          dwSup.usages -= 1;
        }
      }
      actor.supports = actor.supports.filter(
        (s) => s.usages === null || s.usages > 0,
      );

      actor.activeIndex = action.targetIndex;
      tracker.events.push({
        kind: 'switch',
        actor: actorId,
        targetPlayer: actorId,
        targetCharacterIndex: action.targetIndex,
        message: `Switched to ${targetChar.name}${effective.isFastAction ? ' (Fast Action)' : ''}.`,
      });

      // Liu Su trigger: switching to a character with 0 Energy grants +1 Energy (once per round)
      const liuSuIdx = actor.supports.findIndex(
        (s) =>
          s.kind === 'skill_energy_on_switch' &&
          !s.usedThisRound &&
          (s.usages === null || s.usages > 0),
      );
      if (liuSuIdx !== -1 && targetChar.energy === 0) {
        const liuSu = actor.supports[liuSuIdx];
        targetChar.energy = Math.min(targetChar.maxEnergy, targetChar.energy + liuSu.value);
        liuSu.usedThisRound = true;
        tracker.events.push({
          kind: 'support',
          actor: actorId,
          targetPlayer: actorId,
          targetCharacterIndex: action.targetIndex,
          amount: liuSu.value,
          message: `${liuSu.name} granted +${liuSu.value} Energy to ${targetChar.name}.`,
        });
        if (liuSu.usages !== null) {
          liuSu.usages -= 1;
          if (liuSu.usages <= 0) {
            actor.supports.splice(liuSuIdx, 1);
          }
        }
      }

      nextState.turnCount += 1;
      if (!effective.isFastAction) {
        advanceTurnAfterCombatAction(nextState);
      }

      return {
        state: nextState,
        events: tracker.events,
        totalDamage: tracker.totalDamage,
        reactionsTriggered: tracker.reactionsTriggered,
        kos: tracker.kos,
        legal: true,
      };
    }

    case 'ELEMENTAL_TUNING': {
      if (action.handIndex < 0 || action.handIndex >= actor.hand.length) {
        return illegalResult(state, 'Invalid hand index for Elemental Tuning.');
      }
      if (
        action.cardId !== undefined &&
        actor.hand[action.handIndex] !== action.cardId
      ) {
        return illegalResult(state, 'Card at handIndex does not match cardId.');
      }
      if (
        !canTune(actor.dice, actor.hand.length, activeChar.element, action.dieToDiscard)
      ) {
        return illegalResult(
          state,
          `Cannot tune ${action.dieToDiscard} into ${activeChar.element}.`,
        );
      }

      const tuned = applyTuning(actor.dice, activeChar.element, action.dieToDiscard);
      if (!tuned.ok) {
        return illegalResult(state, 'Elemental Tuning failed.');
      }

      const [discardedCardId] = actor.hand.splice(action.handIndex, 1);
      actor.dice = tuned.dice;
      nextState.turnCount += 1;
      tracker.events.push({
        kind: 'tuning',
        actor: actorId,
        element: activeChar.element,
        message: `Tuned 1 ${action.dieToDiscard} die into ${activeChar.element} (discarded ${discardedCardId}).`,
      });

      return {
        state: nextState,
        events: tracker.events,
        totalDamage: 0,
        reactionsTriggered: [],
        kos: 0,
        legal: true,
      };
    }

    case 'PLAY_CARD': {
      let handIdx = action.handIndex;
      if (handIdx !== undefined) {
        if (
          handIdx < 0 ||
          handIdx >= actor.hand.length ||
          actor.hand[handIdx] !== action.cardId
        ) {
          return illegalResult(state, `Card ${action.cardId} not found at handIndex ${handIdx}.`);
        }
      } else {
        handIdx = actor.hand.indexOf(action.cardId);
        if (handIdx === -1) {
          return illegalResult(state, `Card ${action.cardId} is not in hand.`);
        }
      }

      const card = cardDb.actions[action.cardId];
      if (!card) {
        return illegalResult(state, `Unknown action card: ${action.cardId}`);
      }

      const targetIndex: CharacterIndex =
        action.targetCharacterIndex ?? actor.activeIndex;
      const targetChar = actor.characters[targetIndex];

      if (card.category === 'food') {
        if (!targetChar.alive) {
          return illegalResult(state, 'Cannot feed a defeated character.');
        }
        if (targetChar.satiated) {
          return illegalResult(state, `${targetChar.name} is already Satiated this round.`);
        }
      }

      if (card.category === 'weapon' && card.weaponType) {
        if (!targetChar.alive || targetChar.weapon !== card.weaponType) {
          return illegalResult(
            state,
            `${targetChar.name} cannot equip ${card.name}.`,
          );
        }
      }

      const preconditionErr = validateCardEffectPreconditions(
        actor,
        opp,
        card,
        card.effect,
        targetIndex,
        action.targetSummonIndex,
        cardDb,
      );
      if (preconditionErr !== null) {
        return illegalResult(state, preconditionErr);
      }

      const cardCost = getEffectiveCardCost(actor, card);
      const payment = payCost(actor.dice, cardCost, activeChar.element);
      if (!payment.ok) {
        return illegalResult(state, `Insufficient dice to play ${card.name}.`);
      }

      actor.dice = payment.remainingDice;
      actor.hand.splice(handIdx, 1);

      tracker.events.push({
        kind: 'card',
        actor: actorId,
        message: `Played ${card.name}.`,
      });

      applyCardEffect(
        nextState,
        actorId,
        card,
        card.effect,
        targetIndex,
        action.targetSummonIndex,
        cardDb,
        tracker,
      );

      if (card.category === 'food') {
        targetChar.satiated = true;
      }

      nextState.turnCount += 1;
      if (!card.isFastAction) {
        advanceTurnAfterCombatAction(nextState);
      }

      return {
        state: nextState,
        events: tracker.events,
        totalDamage: tracker.totalDamage,
        reactionsTriggered: tracker.reactionsTriggered,
        kos: tracker.kos,
        legal: true,
      };
    }

    case 'END_ROUND': {
      actor.hasEndedRound = true;
      if (nextState.firstPlayerNextRound === null) {
        nextState.firstPlayerNextRound = actorId;
      }
      tracker.events.push({
        kind: 'end_round',
        actor: actorId,
        message: `${actorId} declared End of Round${nextState.firstPlayerNextRound === actorId ? ' (secured First-Player Priority)' : ''}.`,
      });

      nextState.turnCount += 1;
      if (opp.hasEndedRound) {
        resolveEndPhaseInPlace(nextState, tracker);
      } else {
        nextState.activePlayer = oppId;
      }

      return {
        state: nextState,
        events: tracker.events,
        totalDamage: tracker.totalDamage,
        reactionsTriggered: tracker.reactionsTriggered,
        kos: tracker.kos,
        legal: true,
      };
    }
  }
}

function cardNeedsCharacterTarget(card: ActionCard): boolean {
  if (card.requiresTargetCharacter) return true;
  if (
    card.category === 'weapon' ||
    card.category === 'artifact' ||
    card.category === 'food' ||
    card.category === 'talent'
  ) {
    return true;
  }
  const ef = card.effect;
  if (
    (ef.type === 'heal' ||
      ef.type === 'shield' ||
      ef.type === 'energyGain' ||
      ef.type === 'damageReduction') &&
    ef.target === 'selected'
  ) {
    return true;
  }
  return false;
}

/**
 * Enumerates all legal GameActions for `state.activePlayer`.
 * Deduplicates identical card IDs in hand to keep search branching lean.
 */
export function getLegalActions(
  state: GameState,
  cardDb: CardDatabase,
): GameAction[] {
  if (state.winner !== null) return [];
  const actor = getPlayerState(state, state.activePlayer);
  if (actor.hasEndedRound) return [];

  const opp = getPlayerState(state, getOpponentId(state.activePlayer));
  const activeChar = getActiveCharacter(actor);
  const actions: GameAction[] = [];

  // 1. Skills
  const charCard = cardDb.characters[activeChar.cardId];
  if (activeChar.alive && !activeChar.frozen && charCard) {
    for (const skillIndex of [0, 1, 2] as const) {
      const skill = charCard.skills[skillIndex];
      const effective = getEffectiveSkillCost(actor, activeChar, skill);
      if (
        canPayCost(actor.dice, effective.cost, activeChar.element, activeChar.energy)
      ) {
        actions.push({ type: 'USE_SKILL', skillIndex });
      }
    }
  }

  // 2. Switches
  const switchEff = getEffectiveSwitchCost(actor);
  if (canPayCost(actor.dice, switchEff.cost, activeChar.element)) {
    for (const idx of [0, 1, 2] as const) {
      if (idx !== actor.activeIndex && actor.characters[idx].alive) {
        actions.push({ type: 'SWITCH_CHARACTER', targetIndex: idx });
      }
    }
  }

  // 3. Play Cards (deduplicated by cardId)
  const seenCardIds = new Set<string>();
  for (let handIndex = 0; handIndex < actor.hand.length; handIndex += 1) {
    const cardId = actor.hand[handIndex];
    if (seenCardIds.has(cardId)) continue;
    seenCardIds.add(cardId);

    const card = cardDb.actions[cardId];
    if (!card) continue;

    const cardCost = getEffectiveCardCost(actor, card);
    if (!canPayCost(actor.dice, cardCost, activeChar.element)) continue;

    if (card.effect.type === 'removeOpponentSummon') {
      for (let sIdx = 0; sIdx < opp.summons.length; sIdx += 1) {
        actions.push({
          type: 'PLAY_CARD',
          cardId,
          handIndex,
          targetSummonIndex: sIdx,
        });
      }
      continue;
    }

    if (card.effect.type === 'summonUsageBonus') {
      for (let sIdx = 0; sIdx < actor.summons.length; sIdx += 1) {
        actions.push({
          type: 'PLAY_CARD',
          cardId,
          handIndex,
          targetSummonIndex: sIdx,
        });
      }
      continue;
    }

    if (cardNeedsCharacterTarget(card)) {
      for (const charIdx of [0, 1, 2] as const) {
        const candidate: GameAction = {
          type: 'PLAY_CARD',
          cardId,
          handIndex,
          targetCharacterIndex: charIdx,
        };
        const err = validateCardEffectPreconditions(
          actor,
          opp,
          card,
          card.effect,
          charIdx,
          undefined,
          cardDb,
        );
        if (err === null) {
          const targetChar = actor.characters[charIdx];
          if (card.category === 'food' && (!targetChar.alive || targetChar.satiated)) {
            continue;
          }
          if (
            card.category === 'weapon' &&
            card.weaponType &&
            (!targetChar.alive || targetChar.weapon !== card.weaponType)
          ) {
            continue;
          }
          actions.push(candidate);
        }
      }
    } else {
      const err = validateCardEffectPreconditions(
        actor,
        opp,
        card,
        card.effect,
        actor.activeIndex,
        undefined,
        cardDb,
      );
      if (err === null) {
        actions.push({ type: 'PLAY_CARD', cardId, handIndex });
      }
    }
  }

  // 4. Elemental Tuning (deduplicated by cardId + dieToDiscard)
  const seenTune = new Set<string>();
  for (let handIndex = 0; handIndex < actor.hand.length; handIndex += 1) {
    const cardId = actor.hand[handIndex];
    for (const el of ELEMENTS) {
      if (!canTune(actor.dice, actor.hand.length, activeChar.element, el)) {
        continue;
      }
      const key = `${cardId}:${el}`;
      if (seenTune.has(key)) continue;
      seenTune.add(key);
      actions.push({
        type: 'ELEMENTAL_TUNING',
        handIndex,
        cardId,
        dieToDiscard: el,
      });
    }
  }

  // 5. End Round
  actions.push({ type: 'END_ROUND' });

  return actions;
}

export { BURNING_FLAME_ID };
