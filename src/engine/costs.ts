import {
  cloneDicePool,
  createEmptyDicePool,
  ELEMENTS,
  type ActionCard,
  type CharacterState,
  type CostSpec,
  type DicePool,
  type DiceType,
  type Element,
  type PlayerState,
  type SkillSpec,
} from './types.ts';

export interface PayCostResult {
  ok: boolean;
  remainingDice: DicePool;
  spent: DicePool;
}

export interface TuningResult {
  ok: boolean;
  dice: DicePool;
}

export interface EffectiveSwitchCost {
  cost: CostSpec;
  isFastAction: boolean;
  usedFastSwitchStatus: boolean;
  katheryneSupportIndex: number | null;
  usedSwitchDiscountStatus: boolean;
  dawnWinerySupportIndex: number | null;
}

export interface EffectiveSkillCost {
  cost: CostSpec;
  usedArtifact: boolean;
  usedWeapon: boolean;
  usedNormalAttackFoodDiscount: boolean;
  usedStatusSkillDiscount: boolean;
}

export function getTotalDiceCost(cost: CostSpec): number {
  return (
    (cost.omni ?? 0) +
    (cost.matching ?? 0) +
    (cost.anySame ?? 0) +
    (cost.unaligned ?? 0)
  );
}

/**
 * Resolves payment of a CostSpec from a DicePool without mutating the input pool.
 *
 * Spending priority:
 * 1. Strictly `omni` dice.
 * 2. `matching` dice: matching element first, then `omni`.
 * 3. `anySame` dice (N dice of the same element, omni substitutes): minimizes omni used,
 *    prefers non-active elements to preserve activeElement dice.
 * 4. `unaligned` dice: greedily spends non-active, non-omni dice first (smallest piles first),
 *    then activeElement dice, then omni as last resort.
 */
export function payCost(
  dice: DicePool,
  cost: CostSpec,
  activeElement: Element,
): PayCostResult {
  const remaining = cloneDicePool(dice);
  const spent = createEmptyDicePool();

  // 1. Strictly omni cost
  const omniRequired = cost.omni ?? 0;
  if (omniRequired > 0) {
    if (remaining.omni < omniRequired) {
      return { ok: false, remainingDice: cloneDicePool(dice), spent: createEmptyDicePool() };
    }
    remaining.omni -= omniRequired;
    spent.omni += omniRequired;
  }

  // 2. Matching elemental dice (matching element first, then omni)
  const matchingRequired = cost.matching ?? 0;
  if (matchingRequired > 0) {
    const matchElement = cost.element ?? activeElement;
    const fromElement = Math.min(remaining[matchElement], matchingRequired);
    remaining[matchElement] -= fromElement;
    spent[matchElement] += fromElement;

    const shortfall = matchingRequired - fromElement;
    if (shortfall > 0) {
      if (remaining.omni < shortfall) {
        return { ok: false, remainingDice: cloneDicePool(dice), spent: createEmptyDicePool() };
      }
      remaining.omni -= shortfall;
      spent.omni += shortfall;
    }
  }

  // 3. anySame (N dice of any single same element; omni can substitute)
  const anySameRequired = cost.anySame ?? 0;
  if (anySameRequired > 0) {
    let bestElement: Element | null = null;
    let bestOmniNeeded = Number.POSITIVE_INFINITY;
    let bestIsActive = true;
    let bestSurplus = Number.POSITIVE_INFINITY;

    for (const el of ELEMENTS) {
      const avail = remaining[el];
      const omniNeeded = Math.max(0, anySameRequired - avail);
      if (omniNeeded > remaining.omni) {
        continue;
      }
      const isActive = el === activeElement;
      const surplus = Math.max(0, avail - anySameRequired);

      const isBetter =
        bestElement === null ||
        omniNeeded < bestOmniNeeded ||
        (omniNeeded === bestOmniNeeded && !isActive && bestIsActive) ||
        (omniNeeded === bestOmniNeeded &&
          isActive === bestIsActive &&
          surplus < bestSurplus);

      if (isBetter) {
        bestElement = el;
        bestOmniNeeded = omniNeeded;
        bestIsActive = isActive;
        bestSurplus = surplus;
      }
    }

    if (bestElement === null) {
      return { ok: false, remainingDice: cloneDicePool(dice), spent: createEmptyDicePool() };
    }

    const fromElement = Math.min(remaining[bestElement], anySameRequired);
    remaining[bestElement] -= fromElement;
    spent[bestElement] += fromElement;

    if (bestOmniNeeded > 0) {
      remaining.omni -= bestOmniNeeded;
      spent.omni += bestOmniNeeded;
    }
  }

  // 4. Unaligned dice (spend non-active, non-omni first; preserve active element & omni)
  let unalignedRemaining = cost.unaligned ?? 0;
  if (unalignedRemaining > 0) {
    const nonActiveElements = ELEMENTS.filter(
      (el) => el !== activeElement && remaining[el] > 0,
    ).sort((a, b) => remaining[a] - remaining[b]);

    for (const el of nonActiveElements) {
      if (unalignedRemaining <= 0) break;
      const take = Math.min(remaining[el], unalignedRemaining);
      remaining[el] -= take;
      spent[el] += take;
      unalignedRemaining -= take;
    }

    if (unalignedRemaining > 0 && remaining[activeElement] > 0) {
      const take = Math.min(remaining[activeElement], unalignedRemaining);
      remaining[activeElement] -= take;
      spent[activeElement] += take;
      unalignedRemaining -= take;
    }

    if (unalignedRemaining > 0 && remaining.omni > 0) {
      const take = Math.min(remaining.omni, unalignedRemaining);
      remaining.omni -= take;
      spent.omni += take;
      unalignedRemaining -= take;
    }

    if (unalignedRemaining > 0) {
      return { ok: false, remainingDice: cloneDicePool(dice), spent: createEmptyDicePool() };
    }
  }

  return {
    ok: true,
    remainingDice: remaining,
    spent,
  };
}

export function canPayCost(
  dice: DicePool,
  cost: CostSpec,
  activeElement: Element,
  energyAvailable?: number,
): boolean {
  if (
    cost.energy !== undefined &&
    cost.energy > 0 &&
    energyAvailable !== undefined &&
    energyAvailable < cost.energy
  ) {
    return false;
  }
  return payCost(dice, cost, activeElement).ok;
}

/**
 * Checks whether Elemental Tuning is legal:
 * requires >= 1 card in hand and >= 1 die of `dieToDiscard` (which cannot be omni or activeElement).
 */
export function canTune(
  dice: DicePool,
  handCount: number,
  activeElement: Element,
  dieToDiscard: DiceType,
): boolean {
  if (handCount <= 0) return false;
  if (dieToDiscard === 'omni' || dieToDiscard === activeElement) return false;
  return dice[dieToDiscard] > 0;
}

/**
 * Returns a new DicePool with 1 `dieToDiscard` converted to 1 `activeElement` die.
 */
export function applyTuning(
  dice: DicePool,
  activeElement: Element,
  dieToDiscard: DiceType,
): TuningResult {
  if (
    dieToDiscard === 'omni' ||
    dieToDiscard === activeElement ||
    dice[dieToDiscard] <= 0
  ) {
    return { ok: false, dice: cloneDicePool(dice) };
  }
  const next = cloneDicePool(dice);
  next[dieToDiscard] -= 1;
  next[activeElement] += 1;
  return { ok: true, dice: next };
}

function applyCostDiscount(
  cost: CostSpec,
  discount: number,
  mode: 'unaligned_first' | 'matching_first' | 'unaligned_only',
): { cost: CostSpec; applied: boolean } {
  if (discount <= 0) {
    return { cost, applied: false };
  }
  const next: CostSpec = { ...cost };
  let left = discount;
  let applied = false;

  if (mode === 'unaligned_only') {
    const cur = next.unaligned ?? 0;
    if (cur > 0) {
      const cut = Math.min(cur, left);
      next.unaligned = cur - cut;
      applied = cut > 0;
    }
    return { cost: next, applied };
  }

  if (mode === 'matching_first') {
    const curMatch = next.matching ?? 0;
    if (curMatch > 0 && left > 0) {
      const cut = Math.min(curMatch, left);
      next.matching = curMatch - cut;
      left -= cut;
      applied = true;
    }
    const curUnaligned = next.unaligned ?? 0;
    if (curUnaligned > 0 && left > 0) {
      const cut = Math.min(curUnaligned, left);
      next.unaligned = curUnaligned - cut;
      left -= cut;
      applied = true;
    }
    return { cost: next, applied };
  }

  // unaligned_first
  const curUnaligned = next.unaligned ?? 0;
  if (curUnaligned > 0 && left > 0) {
    const cut = Math.min(curUnaligned, left);
    next.unaligned = curUnaligned - cut;
    left -= cut;
    applied = true;
  }
  const curMatch = next.matching ?? 0;
  if (curMatch > 0 && left > 0) {
    const cut = Math.min(curMatch, left);
    next.matching = curMatch - cut;
    left -= cut;
    applied = true;
  }
  return { cost: next, applied };
}

/**
 * Computes effective switch cost and Fast Action status accounting for:
 * - Leave It to Me! (`combatStatus.fastSwitchReady`)
 * - Katheryne (`fast_switch_once_per_round`)
 * - Changing Shifts (`combatStatus.switchDiscount`)
 * - Dawn Winery (`switch_discount_once_per_round`)
 */
export function getEffectiveSwitchCost(player: PlayerState): EffectiveSwitchCost {
  let unaligned = 1;
  let isFastAction = false;
  let usedFastSwitchStatus = false;
  let katheryneSupportIndex: number | null = null;
  let usedSwitchDiscountStatus = false;
  let dawnWinerySupportIndex: number | null = null;

  if (player.combatStatus.fastSwitchReady) {
    isFastAction = true;
    usedFastSwitchStatus = true;
  } else {
    const kIndex = player.supports.findIndex(
      (s) =>
        s.kind === 'fast_switch_once_per_round' &&
        !s.usedThisRound &&
        (s.usages === null || s.usages > 0),
    );
    if (kIndex !== -1) {
      isFastAction = true;
      katheryneSupportIndex = kIndex;
    }
  }

  if (player.combatStatus.switchDiscount > 0 && unaligned > 0) {
    unaligned = Math.max(0, unaligned - player.combatStatus.switchDiscount);
    usedSwitchDiscountStatus = true;
  }

  if (unaligned > 0) {
    const dwIndex = player.supports.findIndex(
      (s) =>
        s.kind === 'switch_discount_once_per_round' &&
        !s.usedThisRound &&
        (s.usages === null || s.usages > 0),
    );
    if (dwIndex !== -1) {
      const discount = player.supports[dwIndex].value;
      unaligned = Math.max(0, unaligned - discount);
      dawnWinerySupportIndex = dwIndex;
    }
  }

  return {
    cost: { unaligned },
    isFastAction,
    usedFastSwitchStatus,
    katheryneSupportIndex,
    usedSwitchDiscountStatus,
    dawnWinerySupportIndex,
  };
}

/**
 * Computes effective skill cost accounting for equipped Artifact, Weapon,
 * Food Normal-Attack discounts (Northern Smoked Chicken / Minty Meat Rolls),
 * and CombatStatus skill discounts.
 */
export function getEffectiveSkillCost(
  player: PlayerState,
  character: CharacterState,
  skill: SkillSpec,
): EffectiveSkillCost {
  let cost: CostSpec = {
    ...skill.cost,
    element: skill.cost.element ?? character.element,
  };

  let usedArtifact = false;
  let usedWeapon = false;
  let usedNormalAttackFoodDiscount = false;
  let usedStatusSkillDiscount = false;

  // Artifact discount (e.g., Elemental Artifact: -1 matching die once per round)
  const artifact = character.artifactCard;
  if (
    artifact &&
    artifact.skillDiscount > 0 &&
    (!artifact.oncePerRound || !artifact.usedThisRound) &&
    (artifact.appliesTo === 'any' || artifact.appliesTo === skill.type)
  ) {
    const res = applyCostDiscount(cost, artifact.skillDiscount, 'matching_first');
    if (res.applied) {
      cost = res.cost;
      usedArtifact = true;
    }
  }

  // Weapon skill discount (if any)
  const weapon = character.weaponCard;
  if (weapon && weapon.skillDiscount > 0) {
    const res = applyCostDiscount(cost, weapon.skillDiscount, 'unaligned_first');
    if (res.applied) {
      cost = res.cost;
      usedWeapon = true;
    }
  }

  // Food Normal Attack discount (Northern Smoked Chicken / Minty Meat Rolls)
  if (
    skill.type === 'normal' &&
    character.normalAttackDiscount > 0 &&
    character.normalAttackDiscountUsages > 0
  ) {
    const res = applyCostDiscount(
      cost,
      character.normalAttackDiscount,
      'unaligned_only',
    );
    if (res.applied) {
      cost = res.cost;
      usedNormalAttackFoodDiscount = true;
    }
  }

  // CombatStatus nextSkillDiscount
  const cs = player.combatStatus;
  if (
    cs.nextSkillDiscount > 0 &&
    cs.nextSkillDiscountUsages > 0 &&
    (cs.nextSkillDiscountType === 'any' || cs.nextSkillDiscountType === skill.type)
  ) {
    const res = applyCostDiscount(cost, cs.nextSkillDiscount, 'unaligned_first');
    if (res.applied) {
      cost = res.cost;
      usedStatusSkillDiscount = true;
    }
  }

  return {
    cost,
    usedArtifact,
    usedWeapon,
    usedNormalAttackFoodDiscount,
    usedStatusSkillDiscount,
  };
}

export function getEffectiveCardCost(
  _player: PlayerState,
  card: ActionCard,
): CostSpec {
  return { ...card.cost };
}
