import { resolveElementalReaction } from '../engine/reactions.ts';
import {
  countTotalDice,
  createEmptyDicePool,
  DICE_TYPES,
  ELEMENTS,
  getActiveCharacter,
  getOpponentId,
  getPlayerState,
  type CardDatabase,
  type CharacterState,
  type DicePool,
  type Element,
  type GameState,
} from '../engine/types.ts';

export interface RerollAdvice {
  keep: DicePool;
  reroll: DicePool;
  keepCount: number;
  rerollCount: number;
  targetElements: Element[];
  reason: string;
}

function capitalize(word: string): string {
  return word.length > 0 ? word[0].toUpperCase() + word.slice(1) : word;
}

function rankStandbyCharacters(
  characters: [CharacterState, CharacterState, CharacterState],
  activeIndex: number,
  oppActive: CharacterState,
): CharacterState[] {
  const standby = characters.filter(
    (c, idx) => idx !== activeIndex && c.alive,
  );
  standby.sort((a, b) => {
    let scoreA = 0;
    let scoreB = 0;
    if (a.energy >= a.maxEnergy) scoreA += 3;
    if (b.energy >= b.maxEnergy) scoreB += 3;
    if (oppActive.alive && oppActive.aura !== null) {
      const rxA = resolveElementalReaction(oppActive.aura, a.element, oppActive.frozen);
      const rxB = resolveElementalReaction(oppActive.aura, b.element, oppActive.frozen);
      if (rxA.reaction !== null) scoreA += 2 + rxA.bonusDamage;
      if (rxB.reaction !== null) scoreB += 2 + rxB.bonusDamage;
    }
    if (scoreB !== scoreA) return scoreB - scoreA;
    return b.hp - a.hp;
  });
  return standby;
}

/**
 * Roll Phase Reroll Advisor.
 * Analyzes active character's element, standby characters' elements, hand cards'
 * elemental / same-element costs, and Omni dice (always kept) to recommend exact
 * `keep` and `reroll` DicePools summing to the active player's current dice pool.
 */
export function adviseRerolls(
  state: GameState,
  cardDb: CardDatabase,
  preferredTargetElements?: Element[],
): RerollAdvice {
  const actor = getPlayerState(state, state.activePlayer);
  const opp = getPlayerState(state, getOpponentId(state.activePlayer));
  const activeChar = getActiveCharacter(actor);
  const oppActive = getActiveCharacter(opp);
  const pool = actor.dice;
  const totalDice = countTotalDice(pool);

  const keep = createEmptyDicePool();
  const reroll = createEmptyDicePool();

  // Build ordered, deduplicated targetElements
  const targetElements: Element[] = [];
  const addTarget = (el: Element): void => {
    if (!targetElements.includes(el)) {
      targetElements.push(el);
    }
  };

  if (preferredTargetElements && preferredTargetElements.length > 0) {
    for (const el of preferredTargetElements) {
      addTarget(el);
    }
  }
  if (activeChar.alive) {
    addTarget(activeChar.element);
  }

  // Inspect hand cards for explicit matching elemental costs & anySame requirements
  const explicitCardElementDemand: Partial<Record<Element, number>> = {};
  const anySameDemands: number[] = [];

  for (const cardId of actor.hand) {
    const card = cardDb.actions[cardId];
    if (!card) continue;
    if (card.cost.element !== undefined && (card.cost.matching ?? 0) > 0) {
      const el = card.cost.element;
      const needed = card.cost.matching ?? 0;
      explicitCardElementDemand[el] = Math.max(
        explicitCardElementDemand[el] ?? 0,
        needed,
      );
      addTarget(el);
    }
    if (card.cost.anySame !== undefined && card.cost.anySame >= 2) {
      anySameDemands.push(card.cost.anySame);
    }
  }

  const rankedStandby = rankStandbyCharacters(
    actor.characters,
    actor.activeIndex,
    oppActive,
  );
  for (const sc of rankedStandby) {
    addTarget(sc.element);
  }

  if (totalDice === 0) {
    return {
      keep,
      reroll,
      keepCount: 0,
      rerollCount: 0,
      targetElements,
      reason: 'No dice in pool to keep or reroll.',
    };
  }

  const reasonParts: string[] = [];

  // 1. Always keep all Omni dice
  if (pool.omni > 0) {
    keep.omni = pool.omni;
    reasonParts.push(`Keep ${pool.omni} Omni`);
  }

  // 2. Keep preferred target elements (if caller specified them) and active character's element
  const keptPrimaryElements = new Set<Element>();
  const keepElementDice = (el: Element, maxToKeep: number): number => {
    const available = pool[el] - keep[el];
    if (available <= 0 || maxToKeep <= 0) return 0;
    const take = Math.min(available, maxToKeep);
    keep[el] += take;
    return take;
  };

  if (preferredTargetElements && preferredTargetElements.length > 0) {
    for (const el of preferredTargetElements) {
      const taken = keepElementDice(el, pool[el]);
      if (taken > 0) {
        keptPrimaryElements.add(el);
        reasonParts.push(`keep ${taken} ${capitalize(el)} (target)`);
      }
    }
  } else if (activeChar.alive) {
    const taken = keepElementDice(activeChar.element, pool[activeChar.element]);
    if (taken > 0) {
      keptPrimaryElements.add(activeChar.element);
      reasonParts.push(
        `keep ${taken} ${capitalize(activeChar.element)} for ${activeChar.name}`,
      );
    }
  }

  // 3. Keep explicit matching elemental dice needed by hand cards (e.g. talent/resonance)
  for (const el of ELEMENTS) {
    const needed = explicitCardElementDemand[el] ?? 0;
    if (needed > 0 && !keptPrimaryElements.has(el)) {
      const taken = keepElementDice(el, needed);
      if (taken > 0) {
        reasonParts.push(`keep ${taken} ${capitalize(el)} for hand card cost`);
      }
    }
  }

  // 4. Evaluate standby character elements (useful for planned swaps or when active is frozen/low HP)
  const activeSupportDice =
    keep.omni + (activeChar.alive ? keep[activeChar.element] : 0);
  const activeNeedsEscape =
    !activeChar.alive || activeChar.frozen || activeChar.hp <= 3;

  for (const sc of rankedStandby) {
    if (keep[sc.element] >= pool[sc.element]) continue;
    const remainingOfEl = pool[sc.element] - keep[sc.element];
    if (remainingOfEl <= 0) continue;

    // Keep standby element if active needs to swap out, or we rolled a solid pile (>=2)
    // and already have active/omni coverage (or rolled >=3 for a full skill on swap).
    const strongStandbyPile =
      remainingOfEl >= 3 ||
      (remainingOfEl >= 2 && (activeSupportDice >= 3 || activeNeedsEscape));

    if (activeNeedsEscape || strongStandbyPile) {
      const cap = activeNeedsEscape ? remainingOfEl : Math.min(remainingOfEl, 3);
      const taken = keepElementDice(sc.element, cap);
      if (taken > 0) {
        reasonParts.push(
          `keep ${taken} ${capitalize(sc.element)} for ${sc.name} swap`,
        );
      }
    }
  }

  // 5. Evaluate `anySame` hand cards (e.g., Paimon 3-same, Wolf's Gravestone 3-same, Favonius Cathedral 2-same)
  if (anySameDemands.length > 0) {
    anySameDemands.sort((a, b) => b - a);
    const highestAnySame = anySameDemands[0];
    // Find a non-kept off-element pile that already satisfies `highestAnySame` exactly or cleanly
    const candidateEl = ELEMENTS.find(
      (el) => pool[el] - keep[el] >= highestAnySame,
    );
    if (candidateEl !== undefined && activeSupportDice >= 2) {
      const taken = keepElementDice(candidateEl, highestAnySame);
      if (taken > 0) {
        reasonParts.push(
          `keep ${taken} ${capitalize(candidateEl)} for ${highestAnySame}-same card cost`,
        );
      }
    }
  }

  // 6. Everything not kept goes into `reroll`
  for (const d of DICE_TYPES) {
    reroll[d] = Math.max(0, pool[d] - keep[d]);
  }

  const keepCount = countTotalDice(keep);
  const rerollCount = countTotalDice(reroll);

  if (rerollCount > 0) {
    const primaryTarget = targetElements[0] ?? activeChar.element;
    reasonParts.push(
      `reroll ${rerollCount} off-element ${rerollCount === 1 ? 'die' : 'dice'} to fish for ${capitalize(primaryTarget)}/Omni`,
    );
  } else {
    reasonParts.push('all dice are useful — no reroll needed');
  }

  const reason =
    reasonParts.length > 0
      ? `${reasonParts[0][0].toUpperCase()}${reasonParts.join('; ').slice(1)}.`
      : 'Reroll all off-element dice for Omni and active character element.';

  return {
    keep,
    reroll,
    keepCount,
    rerollCount,
    targetElements,
    reason,
  };
}
