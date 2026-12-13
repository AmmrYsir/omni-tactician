import {
  isAuraElement,
  type AuraElement,
  type CombatStatus,
  type DamageElement,
  type ReactionType,
  type SummonState,
} from './types.ts';

export const BURNING_FLAME_ID = 'burning_flame';

export interface ReactionResolution {
  reaction: ReactionType | null;
  shatterTriggered: boolean;
  bonusDamage: number;
  newAura: AuraElement | null;
  clearFrozen: boolean;
  applyFrozen: boolean;
  forceSwitch: boolean;
  standbyPiercingDamage: number;
  swirlElement: AuraElement | null;
  crystallizeShield: number;
  spawnBurningFlame: boolean;
  createDendroCore: boolean;
  createCatalyzingField: boolean;
}

export interface DendroStatusConsumption {
  bonusDamage: number;
  dendroCoreConsumed: boolean;
  catalyzingFieldConsumed: boolean;
  nextStatus: CombatStatus;
}

function isSwirlableOrCrystallizable(
  aura: AuraElement,
): aura is 'pyro' | 'hydro' | 'cryo' | 'electro' {
  return (
    aura === 'pyro' || aura === 'hydro' || aura === 'cryo' || aura === 'electro'
  );
}

export function createBurningFlameSummon(): SummonState {
  return {
    id: BURNING_FLAME_ID,
    name: 'Burning Flame',
    element: 'pyro',
    damage: 1,
    heal: 0,
    shield: 0,
    piercingStandby: 0,
    usages: 1,
    maxUsages: 2,
  };
}

/**
 * Resolves Genius Invokation TCG Elemental Reactions and Frozen/Shatter rules.
 *
 * - Geo & Anemo never linger as auras.
 * - Physical never applies or reacts with an elemental aura, but triggers Shatter (+2 DMG) on Frozen targets.
 * - Pyro on a Frozen target triggers Shatter (+2 DMG and clears Frozen) in addition to any aura interaction.
 * - Cryo + Dendro do not react in GITCG; incoming aura cleanly replaces the existing aura.
 */
export function resolveElementalReaction(
  existingAura: AuraElement | null,
  incomingElement: DamageElement,
  targetFrozen = false,
): ReactionResolution {
  const result: ReactionResolution = {
    reaction: null,
    shatterTriggered: false,
    bonusDamage: 0,
    newAura: existingAura,
    clearFrozen: false,
    applyFrozen: false,
    forceSwitch: false,
    standbyPiercingDamage: 0,
    swirlElement: null,
    crystallizeShield: 0,
    spawnBurningFlame: false,
    createDendroCore: false,
    createCatalyzingField: false,
  };

  // Shatter: Physical or Pyro attack against a Frozen character deals +2 DMG and removes Frozen.
  if (
    targetFrozen &&
    (incomingElement === 'physical' || incomingElement === 'pyro')
  ) {
    result.shatterTriggered = true;
    result.clearFrozen = true;
    result.bonusDamage += 2;
  }

  // Physical never applies or reacts with elemental auras.
  if (incomingElement === 'physical') {
    return result;
  }

  // Target has no existing aura: apply if AuraElement, otherwise (anemo/geo) do not linger.
  if (existingAura === null) {
    result.newAura = isAuraElement(incomingElement) ? incomingElement : null;
    return result;
  }

  // Same element refreshes existing aura without a reaction.
  if (existingAura === incomingElement) {
    result.newAura = existingAura;
    return result;
  }

  // Anemo: Swirls Pyro/Hydro/Cryo/Electro; does not react with Dendro and never lingers.
  if (incomingElement === 'anemo') {
    if (isSwirlableOrCrystallizable(existingAura)) {
      result.reaction = 'swirl';
      result.swirlElement = existingAura;
      result.newAura = null;
    } else {
      result.newAura = existingAura;
    }
    return result;
  }

  // Geo: Crystallizes Pyro/Hydro/Cryo/Electro; does not react with Dendro and never lingers.
  if (incomingElement === 'geo') {
    if (isSwirlableOrCrystallizable(existingAura)) {
      result.reaction = 'crystallize';
      result.bonusDamage += 1;
      result.crystallizeShield = 1;
      result.newAura = null;
    } else {
      result.newAura = existingAura;
    }
    return result;
  }

  // Symmetric pairwise reaction lookup among {pyro, hydro, cryo, electro, dendro}.
  const has = (a: AuraElement, b: AuraElement): boolean =>
    (existingAura === a && incomingElement === b) ||
    (existingAura === b && incomingElement === a);

  if (has('pyro', 'hydro')) {
    result.reaction = 'vaporize';
    result.bonusDamage += 2;
    result.newAura = null;
  } else if (has('pyro', 'cryo')) {
    result.reaction = 'melt';
    result.bonusDamage += 2;
    result.newAura = null;
  } else if (has('pyro', 'electro')) {
    result.reaction = 'overloaded';
    result.bonusDamage += 2;
    result.forceSwitch = true;
    result.newAura = null;
  } else if (has('cryo', 'electro')) {
    result.reaction = 'superconduct';
    result.bonusDamage += 1;
    result.standbyPiercingDamage = 1;
    result.newAura = null;
  } else if (has('hydro', 'electro')) {
    result.reaction = 'electro_charged';
    result.bonusDamage += 1;
    result.standbyPiercingDamage = 1;
    result.newAura = null;
  } else if (has('hydro', 'cryo')) {
    result.reaction = 'frozen';
    result.bonusDamage += 1;
    result.applyFrozen = true;
    result.newAura = null;
  } else if (has('pyro', 'dendro')) {
    result.reaction = 'burning';
    result.bonusDamage += 1;
    result.spawnBurningFlame = true;
    result.newAura = null;
  } else if (has('hydro', 'dendro')) {
    result.reaction = 'bloom';
    result.bonusDamage += 1;
    result.createDendroCore = true;
    result.newAura = null;
  } else if (has('electro', 'dendro')) {
    result.reaction = 'quicken';
    result.bonusDamage += 1;
    result.createCatalyzingField = true;
    result.newAura = null;
  } else if (has('cryo', 'dendro')) {
    // Dendro + Cryo do not react in GITCG.
    result.newAura = incomingElement;
  }

  return result;
}

/**
 * Evaluates and consumes attacker's Dendro Core and Catalyzing Field combat statuses
 * when dealing elemental damage.
 *
 * - Dendro Core: +2 DMG on next Pyro or Electro hit (consumes 1 usage).
 * - Catalyzing Field: +1 DMG on next Electro or Dendro hit (consumes 1 usage).
 */
export function consumeDendroStatuses(
  status: CombatStatus,
  incomingElement: DamageElement,
): DendroStatusConsumption {
  let bonusDamage = 0;
  let dendroCoreConsumed = false;
  let catalyzingFieldConsumed = false;
  const nextStatus: CombatStatus = { ...status };

  if (
    nextStatus.dendroCore > 0 &&
    (incomingElement === 'pyro' || incomingElement === 'electro')
  ) {
    bonusDamage += 2;
    nextStatus.dendroCore -= 1;
    dendroCoreConsumed = true;
  }

  if (
    nextStatus.catalyzingField > 0 &&
    (incomingElement === 'electro' || incomingElement === 'dendro')
  ) {
    bonusDamage += 1;
    nextStatus.catalyzingField -= 1;
    catalyzingFieldConsumed = true;
  }

  return {
    bonusDamage,
    dendroCoreConsumed,
    catalyzingFieldConsumed,
    nextStatus,
  };
}

export const REACTION_DISPLAY_NAMES: Record<ReactionType, string> = {
  vaporize: 'Vaporize',
  melt: 'Melt',
  overloaded: 'Overloaded',
  superconduct: 'Superconduct',
  electro_charged: 'Electro-Charged',
  frozen: 'Frozen',
  shatter: 'Shatter',
  swirl: 'Swirl',
  crystallize: 'Crystallize',
  burning: 'Burning',
  bloom: 'Bloom',
  quicken: 'Quicken',
};

export function getReactionDisplayName(reaction: ReactionType): string {
  return REACTION_DISPLAY_NAMES[reaction];
}
