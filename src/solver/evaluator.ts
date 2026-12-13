import {
  canPayCost,
  getEffectiveSkillCost,
  getEffectiveSwitchCost,
  payCost,
} from '../engine/costs.ts';
import {
  consumeDendroStatuses,
  resolveElementalReaction,
} from '../engine/reactions.ts';
import {
  countTotalDice,
  getActiveCharacter,
  getOpponentId,
  getPlayerState,
  getTotalShield,
  type AuraElement,
  type CardDatabase,
  type CharacterState,
  type DamageElement,
  type GameState,
  type PlayerId,
  type PlayerState,
  type ReactionType,
  type SkillSpec,
} from '../engine/types.ts';

export const TACTICAL_PRESETS = [
  'balanced',
  'aggressive',
  'defensive',
  'tempo',
] as const;

export type TacticalPreset = (typeof TACTICAL_PRESETS)[number];

export interface TacticalPresetMeta {
  id: TacticalPreset;
  label: string;
  description: string;
}

export const TACTICAL_PRESET_META: Record<TacticalPreset, TacticalPresetMeta> = {
  balanced: {
    id: 'balanced',
    label: 'Balanced',
    description: 'Lethal > KO > Reaction/DMG > Survival > Energy/Priority.',
  },
  aggressive: {
    id: 'aggressive',
    label: 'Aggressive',
    description: 'Maximizes damage, KO pressure, and Burst/Energy setup.',
  },
  defensive: {
    id: 'defensive',
    label: 'Defensive',
    description: 'Prioritizes HP, Shields, Healing, and avoiding opponent threats.',
  },
  tempo: {
    id: 'tempo',
    label: 'Tempo',
    description: 'Prioritizes Summons, Supports, dice efficiency, and First-Player Priority.',
  },
};

export function getTacticalPresetMeta(preset: TacticalPreset): TacticalPresetMeta {
  return TACTICAL_PRESET_META[preset];
}

export const THREAT_LEVELS = ['none', 'low', 'medium', 'high', 'lethal'] as const;

export type ThreatLevel = (typeof THREAT_LEVELS)[number];

export interface ThreatAssessment {
  level: ThreatLevel;
  estimatedMaxDamage: number;
  lethalRisk: boolean;
  reason: string;
}

export interface EvaluationBreakdown {
  preset: TacticalPreset;
  total: number;
  terminal: number;
  koAdvantage: number;
  hpAdvantage: number;
  shieldAndDefense: number;
  energyAdvantage: number;
  summonValue: number;
  supportValue: number;
  auraAndStatusValue: number;
  diceAndHandValue: number;
  firstPlayerPriority: number;
  threatPenalty: number;
  threat: ThreatAssessment;
}

interface PresetWeights {
  ko: number;
  myHp: number;
  oppDamage: number;
  lowHpRisk: number;
  shield: number;
  energy: number;
  burstReady: number;
  summon: number;
  support: number;
  equipment: number;
  auraSetup: number;
  frozen: number;
  status: number;
  dice: number;
  matchingDieBonus: number;
  handCard: number;
  cardDraw: number;
  firstPlayer: number;
  threatScale: number;
}

const PRESET_WEIGHTS: Record<TacticalPreset, PresetWeights> = {
  balanced: {
    ko: 135,
    myHp: 10,
    oppDamage: 12.5,
    lowHpRisk: 6,
    shield: 9,
    energy: 11,
    burstReady: 7,
    summon: 11.5,
    support: 9,
    equipment: 11,
    auraSetup: 10,
    frozen: 24,
    status: 10,
    dice: 3.0,
    matchingDieBonus: 0.7,
    handCard: 2.5,
    cardDraw: 7.5,
    firstPlayer: 16,
    threatScale: 1.0,
  },
  aggressive: {
    ko: 165,
    myHp: 6.5,
    oppDamage: 16.5,
    lowHpRisk: 3,
    shield: 5.5,
    energy: 15.5,
    burstReady: 11,
    summon: 12.5,
    support: 6,
    equipment: 13,
    auraSetup: 13.5,
    frozen: 20,
    status: 12,
    dice: 2.4,
    matchingDieBonus: 0.6,
    handCard: 2.0,
    cardDraw: 6.5,
    firstPlayer: 14,
    threatScale: 0.45,
  },
  defensive: {
    ko: 120,
    myHp: 16.5,
    oppDamage: 10,
    lowHpRisk: 14,
    shield: 16.5,
    energy: 9.5,
    burstReady: 5,
    summon: 10,
    support: 11,
    equipment: 11,
    auraSetup: 8,
    frozen: 28,
    status: 9,
    dice: 3.2,
    matchingDieBonus: 0.7,
    handCard: 2.8,
    cardDraw: 7.5,
    firstPlayer: 12,
    threatScale: 2.25,
  },
  tempo: {
    ko: 128,
    myHp: 10,
    oppDamage: 11.5,
    lowHpRisk: 6,
    shield: 8.5,
    energy: 11,
    burstReady: 6.5,
    summon: 19,
    support: 16.5,
    equipment: 14,
    auraSetup: 11,
    frozen: 24,
    status: 11,
    dice: 4.5,
    matchingDieBonus: 1.0,
    handCard: 3.0,
    cardDraw: 9.5,
    firstPlayer: 34,
    threatScale: 0.85,
  },
};

const TERMINAL_SCORE = 10000;

interface SkillThreatEstimate {
  netDamage: number;
  reaction: ReactionType | null;
  shatter: boolean;
  appliesFrozen: boolean;
  skillName: string;
  attackerName: string;
  viaFastSwitch: boolean;
}

function estimateSkillNetDamage(
  attacker: PlayerState,
  attackerChar: CharacterState,
  skill: SkillSpec,
  defender: PlayerState,
  defenderChar: CharacterState,
): {
  netDamage: number;
  reaction: ReactionType | null;
  shatter: boolean;
  appliesFrozen: boolean;
} {
  if (skill.damage <= 0) {
    return { netDamage: 0, reaction: null, shatter: false, appliesFrozen: false };
  }

  let damageElement: DamageElement = skill.damageElement;
  if (
    skill.type === 'normal' &&
    damageElement === 'physical' &&
    attackerChar.infusion !== null
  ) {
    damageElement = attackerChar.infusion.element;
  }

  let raw = skill.damage;
  if (attackerChar.weaponCard) {
    raw += attackerChar.weaponCard.damageBonus;
  }
  if (attackerChar.talentEquipped && attackerChar.talentBonusDamage > 0) {
    raw += attackerChar.talentBonusDamage;
  }
  if (skill.type === 'burst' && attackerChar.burstDamageBonus > 0) {
    raw += attackerChar.burstDamageBonus;
  }
  if (
    attacker.combatStatus.nextDamageBonusUsages > 0 &&
    attacker.combatStatus.nextDamageBonus > 0 &&
    (attacker.combatStatus.nextDamageBonusElement === 'any' ||
      attacker.combatStatus.nextDamageBonusElement === damageElement)
  ) {
    raw += attacker.combatStatus.nextDamageBonus;
  }

  const reactionRes = resolveElementalReaction(
    defenderChar.aura,
    damageElement,
    defenderChar.frozen,
  );
  raw += reactionRes.bonusDamage;

  const dendroRes = consumeDendroStatuses(attacker.combatStatus, damageElement);
  raw += dendroRes.bonusDamage;

  let net = Math.max(0, raw);
  if (
    defenderChar.damageReductionUsages > 0 &&
    defenderChar.damageReductionThisRound > 0 &&
    net > 0
  ) {
    net = Math.max(0, net - defenderChar.damageReductionThisRound);
  }

  const shields = getTotalShield(defender);
  net = Math.max(0, net - shields);

  return {
    netDamage: net,
    reaction: reactionRes.reaction,
    shatter: reactionRes.shatterTriggered,
    appliesFrozen: reactionRes.applyFrozen,
  };
}

function estimateSummonEndPhaseThreat(
  opp: PlayerState,
  me: PlayerState,
  myActive: CharacterState,
): { netDamage: number; reaction: ReactionType | null; sourceName: string } {
  let simAura: AuraElement | null = myActive.aura;
  let simFrozen = myActive.frozen;
  let simShield = getTotalShield(me);
  let simDr = myActive.damageReductionThisRound;
  let simDrUsages = myActive.damageReductionUsages;
  let totalNet = 0;
  let notableReaction: ReactionType | null = null;
  let primaryName = '';

  for (const summon of opp.summons) {
    if (summon.damage <= 0) continue;
    if (!primaryName) primaryName = summon.name;
    const rx = resolveElementalReaction(simAura, summon.element, simFrozen);
    simAura = rx.newAura;
    if (rx.applyFrozen) simFrozen = true;
    if (rx.clearFrozen) simFrozen = false;
    if (rx.reaction !== null && notableReaction === null) {
      notableReaction = rx.reaction;
    }

    let dmg = Math.max(0, summon.damage + rx.bonusDamage);
    if (simDrUsages > 0 && simDr > 0 && dmg > 0) {
      dmg = Math.max(0, dmg - simDr);
      simDrUsages -= 1;
      if (simDrUsages <= 0) simDr = 0;
    }
    if (simShield > 0 && dmg > 0) {
      const absorbed = Math.min(simShield, dmg);
      simShield -= absorbed;
      dmg -= absorbed;
    }
    totalNet += dmg;
  }

  return { netDamage: totalNet, reaction: notableReaction, sourceName: primaryName };
}

function formatReactionLabel(reaction: ReactionType | null, shatter: boolean): string {
  if (shatter && reaction !== null) {
    return `${reaction.replace('_', '-')} + shatter`;
  }
  if (shatter) return 'shatter';
  if (reaction !== null) return reaction.replace('_', '-');
  return '';
}

/**
 * Heuristic Opponent Threat Check.
 * Inspects opponent's visible dice pool, active character's energy/skills/burst
 * (plus fast-switch standby threats and End-Phase summon pressure), and our active
 * character's current aura, HP, shields, and damage reduction.
 */
export function computeOpponentThreat(
  state: GameState,
  perspective: PlayerId,
  cardDb: CardDatabase,
): ThreatAssessment {
  if (state.winner !== null) {
    return {
      level: 'none',
      estimatedMaxDamage: 0,
      lethalRisk: false,
      reason: 'Match is already decided.',
    };
  }

  const me = getPlayerState(state, perspective);
  const opp = getPlayerState(state, getOpponentId(perspective));
  const myActive = getActiveCharacter(me);

  if (!myActive.alive) {
    return {
      level: 'none',
      estimatedMaxDamage: 0,
      lethalRisk: false,
      reason: 'No active character on board.',
    };
  }

  const oppAnyAlive = opp.characters.some((c) => c.alive);
  if (!oppAnyAlive) {
    return {
      level: 'none',
      estimatedMaxDamage: 0,
      lethalRisk: false,
      reason: 'All opponent characters are defeated.',
    };
  }

  const summonThreat = estimateSummonEndPhaseThreat(opp, me, myActive);

  // If opponent already ended the round, only their End-Phase summons can hurt us this round.
  if (opp.hasEndedRound) {
    if (summonThreat.netDamage <= 0) {
      return {
        level: 'none',
        estimatedMaxDamage: 0,
        lethalRisk: false,
        reason: 'Opponent has ended the round.',
      };
    }
    const lethalRisk = summonThreat.netDamage >= myActive.hp;
    const level: ThreatLevel = lethalRisk
      ? 'lethal'
      : summonThreat.netDamage >= 4
        ? 'high'
        : summonThreat.netDamage >= 2
          ? 'medium'
          : 'low';
    const rxText = summonThreat.reaction ? ` (${summonThreat.reaction.replace('_', '-')})` : '';
    return {
      level,
      estimatedMaxDamage: summonThreat.netDamage,
      lethalRisk,
      reason: lethalRisk
        ? `Opponent summons (${summonThreat.sourceName}${rxText}) threaten ${summonThreat.netDamage} End-Phase DMG — KOs ${myActive.name} (${myActive.hp} HP).`
        : `Opponent summons (${summonThreat.sourceName}${rxText}) threaten ${summonThreat.netDamage} End-Phase DMG.`,
    };
  }

  const oppActive = getActiveCharacter(opp);

  const pickBetterThreat = (
    current: SkillThreatEstimate | null,
    candidate: SkillThreatEstimate | null,
  ): SkillThreatEstimate | null => {
    if (candidate === null) return current;
    if (current === null) return candidate;
    if (candidate.netDamage > current.netDamage) return candidate;
    if (
      candidate.netDamage === current.netDamage &&
      candidate.appliesFrozen &&
      !current.appliesFrozen
    ) {
      return candidate;
    }
    return current;
  };

  const evaluateCharacterSkills = (
    char: CharacterState,
    dicePool: PlayerState['dice'],
    viaFastSwitch: boolean,
  ): SkillThreatEstimate | null => {
    if (!char.alive || char.frozen) return null;
    let charBest: SkillThreatEstimate | null = null;
    const charCard = cardDb.characters[char.cardId];
    if (!charCard) {
      // Fallback heuristic if custom/missing card is not in DB
      const totalDice = countTotalDice(dicePool);
      if (totalDice >= 3) {
        const estRaw = char.energy >= char.maxEnergy ? 5 : 3;
        const rx = resolveElementalReaction(myActive.aura, char.element, myActive.frozen);
        const net = Math.max(0, estRaw + rx.bonusDamage - getTotalShield(me));
        charBest = {
          netDamage: net,
          reaction: rx.reaction,
          shatter: rx.shatterTriggered,
          appliesFrozen: rx.applyFrozen,
          skillName: char.energy >= char.maxEnergy ? 'Burst' : 'Elemental Skill',
          attackerName: char.name,
          viaFastSwitch,
        };
      }
      return charBest;
    }

    for (const skill of charCard.skills) {
      const effective = getEffectiveSkillCost(opp, char, skill);
      if (!canPayCost(dicePool, effective.cost, char.element, char.energy)) {
        continue;
      }
      const est = estimateSkillNetDamage(opp, char, skill, me, myActive);
      charBest = pickBetterThreat(charBest, {
        netDamage: est.netDamage,
        reaction: est.reaction,
        shatter: est.shatter,
        appliesFrozen: est.appliesFrozen,
        skillName: skill.name,
        attackerName: char.name,
        viaFastSwitch,
      });
    }
    return charBest;
  };

  // 1. Check opponent's current active character skills/burst
  let bestSkill: SkillThreatEstimate | null = evaluateCharacterSkills(
    oppActive,
    opp.dice,
    false,
  );

  // 2. If opponent has a Fast Switch ready (Leave It to Me! or Katheryne),
  //    they can switch + attack in a single action window.
  const oppSwitchEff = getEffectiveSwitchCost(opp);
  if (oppSwitchEff.isFastAction) {
    const switchPayment = payCost(opp.dice, oppSwitchEff.cost, oppActive.element);
    if (switchPayment.ok) {
      for (const idx of [0, 1, 2] as const) {
        if (idx === opp.activeIndex) continue;
        bestSkill = pickBetterThreat(
          bestSkill,
          evaluateCharacterSkills(opp.characters[idx], switchPayment.remainingDice, true),
        );
      }
    }
  }

  // Also factor in End-Phase summon lethal pressure if opponent's summons alone are more dangerous
  const maxSkillDmg = bestSkill ? bestSkill.netDamage : 0;
  const estimatedMaxDamage = Math.max(maxSkillDmg, summonThreat.netDamage);

  if (estimatedMaxDamage === 0 && !(bestSkill && bestSkill.appliesFrozen)) {
    const reason = oppActive.frozen
      ? `Opponent's ${oppActive.name} is Frozen and cannot attack.`
      : 'Opponent has no immediate damaging skill with current dice.';
    return {
      level: 'none',
      estimatedMaxDamage: 0,
      lethalRisk: false,
      reason,
    };
  }

  const lethalRisk = estimatedMaxDamage >= myActive.hp && estimatedMaxDamage > 0;
  const hasHighValueReaction =
    bestSkill !== null &&
    (bestSkill.shatter ||
      bestSkill.appliesFrozen ||
      bestSkill.reaction === 'vaporize' ||
      bestSkill.reaction === 'melt' ||
      bestSkill.reaction === 'overloaded');

  let level: ThreatLevel;
  if (lethalRisk) {
    level = 'lethal';
  } else if (
    estimatedMaxDamage >= 5 ||
    (estimatedMaxDamage >= myActive.hp - 1 && estimatedMaxDamage >= 3) ||
    (hasHighValueReaction && estimatedMaxDamage >= 4)
  ) {
    level = 'high';
  } else if (
    estimatedMaxDamage >= 3 ||
    (bestSkill !== null && (bestSkill.reaction !== null || bestSkill.appliesFrozen))
  ) {
    level = 'medium';
  } else {
    level = 'low';
  }

  let reason: string;
  if (bestSkill !== null && maxSkillDmg >= summonThreat.netDamage) {
    const rxLabel = formatReactionLabel(bestSkill.reaction, bestSkill.shatter);
    const rxPart = rxLabel ? ` (${rxLabel})` : '';
    const switchPart = bestSkill.viaFastSwitch ? ' via Fast Switch' : '';
    if (lethalRisk) {
      reason = `${bestSkill.attackerName}${switchPart} can use ${bestSkill.skillName}${rxPart} for ${bestSkill.netDamage} net DMG — KOs ${myActive.name} (${myActive.hp} HP).`;
    } else if (bestSkill.appliesFrozen) {
      reason = `${bestSkill.attackerName}${switchPart} can Freeze ${myActive.name} with ${bestSkill.skillName} for ${bestSkill.netDamage} net DMG.`;
    } else {
      reason = `${bestSkill.attackerName}${switchPart} threatens ${bestSkill.skillName}${rxPart} for ${bestSkill.netDamage} net DMG.`;
    }
  } else {
    const rxPart = summonThreat.reaction
      ? ` (${summonThreat.reaction.replace('_', '-')})`
      : '';
    reason = lethalRisk
      ? `Opponent summons (${summonThreat.sourceName}${rxPart}) threaten ${summonThreat.netDamage} End-Phase DMG — KOs ${myActive.name} (${myActive.hp} HP).`
      : `Opponent summons (${summonThreat.sourceName}${rxPart}) threaten ${summonThreat.netDamage} End-Phase DMG.`;
  }

  return {
    level,
    estimatedMaxDamage,
    lethalRisk,
    reason,
  };
}

function canTeamReactWithAura(player: PlayerState, aura: AuraElement): boolean {
  for (const char of player.characters) {
    if (!char.alive) continue;
    const rx = resolveElementalReaction(aura, char.element, false);
    if (rx.reaction !== null) return true;
  }
  return false;
}

function scoreSummonList(owner: PlayerState, opp: PlayerState): number {
  const oppActive = getActiveCharacter(opp);
  let total = 0;
  for (const s of owner.summons) {
    const effectiveUsages = Math.min(s.usages, 3) + Math.max(0, s.usages - 3) * 0.4;
    let perTick =
      s.damage * 1.0 +
      s.piercingStandby * 1.15 +
      s.heal * 0.85 +
      s.shield * 0.85;
    if (s.damage > 0 && oppActive.alive && oppActive.aura !== null) {
      const rx = resolveElementalReaction(oppActive.aura, s.element, oppActive.frozen);
      if (rx.reaction !== null || rx.shatterTriggered) {
        perTick += 0.6 + rx.bonusDamage * 0.4;
      }
    }
    total += effectiveUsages * perTick;
  }
  return total;
}

function scoreSupportList(owner: PlayerState): number {
  let total = 0;
  for (const sup of owner.supports) {
    const usagesFactor = sup.usages !== null ? Math.min(sup.usages, 3) : 2.2;
    switch (sup.kind) {
      case 'round_start_omni':
        total += sup.value * 1.15 * usagesFactor;
        break;
      case 'round_start_active_dice':
        total += sup.value * 0.8 * usagesFactor;
        break;
      case 'fast_switch_once_per_round':
        total += sup.usedThisRound ? 1.1 : 1.9;
        break;
      case 'switch_discount_once_per_round':
        total += sup.usedThisRound ? 1.0 : 1.7;
        break;
      case 'end_phase_heal':
        total += sup.value * 0.75 * usagesFactor;
        break;
      case 'counter_draw_omni':
      case 'counter_liben':
        total += 1.2 + sup.counters * 0.6;
        break;
      case 'skill_energy_on_switch':
        total += 1.2 * usagesFactor;
        break;
      case 'custom':
        total += 1.0 * usagesFactor;
        break;
    }
  }
  return total;
}

function scoreEquipment(owner: PlayerState): number {
  let total = 0;
  for (const c of owner.characters) {
    if (!c.alive) continue;
    if (c.weaponCard) {
      total +=
        1.1 +
        c.weaponCard.damageBonus * 0.9 +
        c.weaponCard.skillDiscount * 0.8 +
        c.weaponCard.energyOnSkill * 0.7 +
        c.weaponCard.bonusHeal * 0.5;
    }
    if (c.artifactCard) {
      total +=
        0.7 +
        c.artifactCard.skillDiscount * 0.85 +
        c.artifactCard.healOnSkill * 0.5 +
        c.artifactCard.shieldOnRoundStart * 0.7;
    }
    if (c.talentEquipped) {
      total += 1.0 + c.talentBonusDamage * 0.8;
    }
  }
  return total;
}

function scoreCombatStatuses(owner: PlayerState): number {
  const cs = owner.combatStatus;
  let total = 0;

  if (cs.dendroCore > 0) {
    const hasTrigger = owner.characters.some(
      (c) => c.alive && (c.element === 'pyro' || c.element === 'electro'),
    );
    total += cs.dendroCore * (hasTrigger ? 1.5 : 0.7);
  }
  if (cs.catalyzingField > 0) {
    const hasTrigger = owner.characters.some(
      (c) => c.alive && (c.element === 'electro' || c.element === 'dendro'),
    );
    total += cs.catalyzingField * (hasTrigger ? 0.95 : 0.4);
  }
  if (cs.nextDamageBonusUsages > 0 && cs.nextDamageBonus > 0) {
    total += cs.nextDamageBonus * Math.min(cs.nextDamageBonusUsages, 2) * 0.25;
  }
  if (cs.nextSkillDiscountUsages > 0 && cs.nextSkillDiscount > 0) {
    total += cs.nextSkillDiscount * Math.min(cs.nextSkillDiscountUsages, 2) * 0.2;
  }
  if (cs.fastSwitchReady) {
    total += 0.15;
  }
  if (cs.switchDiscount > 0) {
    total += cs.switchDiscount * 0.15;
  }

  for (const c of owner.characters) {
    if (!c.alive) continue;
    if (c.burstDamageBonus > 0) {
      total += c.burstDamageBonus * 0.75;
    }
    if (c.infusion !== null) {
      total += 0.7 * Math.min(c.infusion.roundsLeft, 2);
    }
    if (c.normalAttackDiscount > 0 && c.normalAttackDiscountUsages > 0) {
      total += c.normalAttackDiscount * Math.min(c.normalAttackDiscountUsages, 2) * 0.45;
    }
  }

  return total;
}

export function getThreatPenalty(
  threat: ThreatAssessment,
  preset: TacticalPreset,
): number {
  return computeThreatPenalty(threat, PRESET_WEIGHTS[preset]);
}

function computeThreatPenalty(
  threat: ThreatAssessment,
  weights: PresetWeights,
): number {
  let rawPenalty = 0;
  switch (threat.level) {
    case 'lethal':
      rawPenalty = 95 + threat.estimatedMaxDamage * 4;
      break;
    case 'high':
      rawPenalty = 30 + threat.estimatedMaxDamage * 3;
      break;
    case 'medium':
      rawPenalty = 12 + threat.estimatedMaxDamage * 2;
      break;
    case 'low':
      rawPenalty = threat.estimatedMaxDamage * 0.8;
      break;
    case 'none':
      rawPenalty = 0;
      break;
  }
  return -Math.round(rawPenalty * weights.threatScale * 10) / 10;
}

/**
 * Evaluates a GameState from `perspective`'s point of view under a given TacticalPreset.
 * Produces both the scalar `total` score and a detailed breakdown of each tactical factor.
 */
export function evaluateState(
  state: GameState,
  perspective: PlayerId,
  preset: TacticalPreset,
  cardDb: CardDatabase,
): EvaluationBreakdown {
  const weights = PRESET_WEIGHTS[preset];
  const me = getPlayerState(state, perspective);
  const oppId = getOpponentId(perspective);
  const opp = getPlayerState(state, oppId);

  const myAliveChars = me.characters.filter((c) => c.alive);
  const oppAliveChars = opp.characters.filter((c) => c.alive);

  const isWin = state.winner === perspective || oppAliveChars.length === 0;
  const isLoss = !isWin && (state.winner === oppId || myAliveChars.length === 0);

  const terminal = isWin ? TERMINAL_SCORE : isLoss ? -TERMINAL_SCORE : 0;

  const myKos = 3 - myAliveChars.length;
  const oppKos = 3 - oppAliveChars.length;
  const koAdvantage = (oppKos - myKos) * weights.ko;

  let myHpTotal = 0;
  let myLowHpPenalty = 0;
  for (const c of myAliveChars) {
    myHpTotal += c.hp;
    if (c.hp <= 2) {
      myLowHpPenalty += weights.lowHpRisk;
    }
  }

  let oppMaxHpTotal = 0;
  let oppHpTotal = 0;
  for (const c of opp.characters) {
    oppMaxHpTotal += c.maxHp;
    if (c.alive) {
      oppHpTotal += c.hp;
    }
  }
  const oppDamageDealt = oppMaxHpTotal - oppHpTotal;
  const hpAdvantage =
    myHpTotal * weights.myHp +
    oppDamageDealt * weights.oppDamage -
    myLowHpPenalty;

  const myActive = getActiveCharacter(me);
  const oppActive = getActiveCharacter(opp);

  const myDefense =
    getTotalShield(me) +
    (myActive.alive && myActive.damageReductionUsages > 0
      ? myActive.damageReductionThisRound * Math.min(myActive.damageReductionUsages, 2) * 0.75
      : 0);
  const oppDefense =
    getTotalShield(opp) +
    (oppActive.alive && oppActive.damageReductionUsages > 0
      ? oppActive.damageReductionThisRound * Math.min(oppActive.damageReductionUsages, 2) * 0.75
      : 0);
  const shieldAndDefense = (myDefense - oppDefense * 0.7) * weights.shield;

  let myEnergyScore = 0;
  for (const c of myAliveChars) {
    myEnergyScore += c.energy * weights.energy;
    if (c.energy >= c.maxEnergy && c.maxEnergy > 0) {
      myEnergyScore += weights.burstReady;
    }
  }
  let oppEnergyScore = 0;
  for (const c of oppAliveChars) {
    oppEnergyScore += c.energy * weights.energy * 0.6;
    if (c.energy >= c.maxEnergy && c.maxEnergy > 0) {
      oppEnergyScore += weights.burstReady * 0.6;
    }
  }
  const energyAdvantage = myEnergyScore - oppEnergyScore;

  const mySummonRaw = scoreSummonList(me, opp);
  const oppSummonRaw = scoreSummonList(opp, me);
  const summonValue = (mySummonRaw - oppSummonRaw * 0.85) * weights.summon;

  const mySupportRaw = scoreSupportList(me);
  const oppSupportRaw = scoreSupportList(opp);
  const myEquipRaw = scoreEquipment(me);
  const oppEquipRaw = scoreEquipment(opp);
  const supportValue =
    (mySupportRaw - oppSupportRaw * 0.7) * weights.support +
    (myEquipRaw - oppEquipRaw * 0.7) * weights.equipment;

  let auraAndStatusValue = 0;
  if (oppActive.alive) {
    if (oppActive.aura !== null && canTeamReactWithAura(me, oppActive.aura)) {
      auraAndStatusValue += weights.auraSetup;
    }
    if (oppActive.frozen) {
      auraAndStatusValue += weights.frozen;
    }
  }
  for (const idx of [0, 1, 2] as const) {
    if (idx === opp.activeIndex) continue;
    const sc = opp.characters[idx];
    if (sc.alive && sc.aura !== null && canTeamReactWithAura(me, sc.aura)) {
      auraAndStatusValue += weights.auraSetup * 0.35;
    }
  }
  if (myActive.alive) {
    if (myActive.aura !== null && canTeamReactWithAura(opp, myActive.aura)) {
      auraAndStatusValue -= weights.auraSetup * 0.55;
    }
    if (myActive.frozen) {
      auraAndStatusValue -= weights.frozen;
    }
  }
  auraAndStatusValue +=
    (scoreCombatStatuses(me) - scoreCombatStatuses(opp) * 0.7) * weights.status;

  const myDiceTotal = countTotalDice(me.dice);
  const myUsefulDice =
    me.dice.omni + (myActive.alive ? me.dice[myActive.element] : 0);
  // Card draw reduces deckCount; use (30 - deckCount) delta to reward draw cards like Strategize.
  const myDrawDelta = Math.max(0, 30 - me.deckCount);
  const oppDrawDelta = Math.max(0, 30 - opp.deckCount);
  const diceAndHandValue =
    myDiceTotal * weights.dice +
    myUsefulDice * weights.matchingDieBonus +
    me.hand.length * weights.handCard +
    (myDrawDelta - oppDrawDelta * 0.5) * weights.cardDraw;

  let firstPlayerPriority = 0;
  if (state.firstPlayerNextRound === perspective) {
    firstPlayerPriority = weights.firstPlayer;
  } else if (state.firstPlayerNextRound === oppId) {
    firstPlayerPriority = -weights.firstPlayer;
  }

  const threat: ThreatAssessment = isWin
    ? {
        level: 'none',
        estimatedMaxDamage: 0,
        lethalRisk: false,
        reason: 'Opponent is defeated.',
      }
    : computeOpponentThreat(state, perspective, cardDb);
  const threatPenalty = isWin ? 0 : computeThreatPenalty(threat, weights);

  const total =
    Math.round(
      (terminal +
        koAdvantage +
        hpAdvantage +
        shieldAndDefense +
        energyAdvantage +
        summonValue +
        supportValue +
        auraAndStatusValue +
        diceAndHandValue +
        firstPlayerPriority +
        threatPenalty) *
        10,
    ) / 10;

  return {
    preset,
    total,
    terminal,
    koAdvantage,
    hpAdvantage,
    shieldAndDefense,
    energyAdvantage,
    summonValue,
    supportValue,
    auraAndStatusValue,
    diceAndHandValue,
    firstPlayerPriority,
    threatPenalty,
    threat,
  };
}
