import { STARTER_ACTION_MAP } from '../data/actions.ts';
import { STARTER_CHARACTER_MAP } from '../data/characters.ts';
import { STARTER_ENEMY_MAP } from '../data/enemies.ts';
import { applyAction } from '../engine/reducer.ts';
import { createBurningFlameSummon } from '../engine/reactions.ts';
import {
  cloneDicePool,
  cloneGameState,
  createCharacterState,
  createEmptyDicePool,
  createSummonFromSpec,
  DICE_TYPES,
  ELEMENTS,
  MAX_CATALYZING_FIELD,
  MAX_CRYSTALLIZE_SHIELD,
  MAX_DENDRO_CORES,
  MAX_SUMMONS,
  type ActionCard,
  type ActionCardCategory,
  type ActionResult,
  type AuraElement,
  type CardDatabase,
  type CharacterIndex,
  type CostSpec,
  type DamageElement,
  type DicePool,
  type DiceType,
  type Element,
  type GameAction,
  type GameState,
  type PlayerId,
  type ReactionType,
  type SummonState,
} from '../engine/types.ts';
import type { ThreatLevel } from '../solver/evaluator.ts';
import type { SolverLine } from '../solver/search.ts';

export const ELEMENT_COLORS: Record<Element, string> = {
  pyro: '#ef4444',
  hydro: '#38bdf8',
  cryo: '#67e8f9',
  electro: '#c084fc',
  anemo: '#34d399',
  geo: '#fbbf24',
  dendro: '#84cc16',
};

export const DICE_COLORS: Record<DiceType, string> = {
  ...ELEMENT_COLORS,
  omni: '#f8fafc',
};

export const DAMAGE_ELEMENT_COLORS: Record<DamageElement, string> = {
  ...ELEMENT_COLORS,
  physical: '#cbd5e1',
};

export const ELEMENT_LABELS: Record<Element, string> = {
  pyro: 'Pyro',
  hydro: 'Hydro',
  cryo: 'Cryo',
  electro: 'Electro',
  anemo: 'Anemo',
  geo: 'Geo',
  dendro: 'Dendro',
};

export const DICE_LABELS: Record<DiceType, string> = {
  ...ELEMENT_LABELS,
  omni: 'Omni',
};

export const DICE_DISPLAY_ORDER: readonly DiceType[] = [
  'omni',
  'pyro',
  'hydro',
  'cryo',
  'electro',
  'anemo',
  'geo',
  'dendro',
];

export const CATEGORY_LABELS: Record<ActionCardCategory, string> = {
  event: 'Event',
  support: 'Support',
  weapon: 'Weapon',
  artifact: 'Artifact',
  talent: 'Talent',
  food: 'Food',
};

export const REACTION_COLORS: Record<ReactionType, string> = {
  vaporize: '#fb7185',
  melt: '#f87171',
  overloaded: '#f43f5e',
  superconduct: '#a5b4fc',
  electro_charged: '#c084fc',
  frozen: '#67e8f9',
  shatter: '#94a3b8',
  swirl: '#34d399',
  crystallize: '#fbbf24',
  burning: '#fb923c',
  bloom: '#84cc16',
  quicken: '#a3e635',
};

export const THREAT_META: Record<
  ThreatLevel,
  { label: string; className: string }
> = {
  none: { label: 'Safe', className: 'threat-none' },
  low: { label: 'Low Risk', className: 'threat-low' },
  medium: { label: 'Caution', className: 'threat-medium' },
  high: { label: 'High Threat', className: 'threat-high' },
  lethal: { label: 'Lethal Risk', className: 'threat-lethal' },
};

export interface CostPill {
  kind: 'omni' | 'matching' | 'anySame' | 'unaligned' | 'energy';
  amount: number;
  element?: Element;
  label: string;
}

export function getCostPills(
  cost: CostSpec,
  fallbackElement?: Element,
): CostPill[] {
  const pills: CostPill[] = [];
  if (cost.omni && cost.omni > 0) {
    pills.push({ kind: 'omni', amount: cost.omni, label: `${cost.omni} Omni` });
  }
  if (cost.matching && cost.matching > 0) {
    const el = cost.element ?? fallbackElement;
    pills.push({
      kind: 'matching',
      amount: cost.matching,
      element: el,
      label: `${cost.matching} ${el ? ELEMENT_LABELS[el] : 'Match'}`,
    });
  }
  if (cost.anySame && cost.anySame > 0) {
    pills.push({
      kind: 'anySame',
      amount: cost.anySame,
      label: `${cost.anySame} Same`,
    });
  }
  if (cost.unaligned && cost.unaligned > 0) {
    pills.push({
      kind: 'unaligned',
      amount: cost.unaligned,
      label: `${cost.unaligned} Any`,
    });
  }
  if (cost.energy && cost.energy > 0) {
    pills.push({
      kind: 'energy',
      amount: cost.energy,
      label: `${cost.energy} Energy`,
    });
  }
  return pills;
}

export function cardNeedsCharacterTarget(card: ActionCard): boolean {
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

export function rollRandomDice(count = 8): DicePool {
  const pool = createEmptyDicePool();
  for (let i = 0; i < count; i += 1) {
    const face = DICE_TYPES[Math.floor(Math.random() * DICE_TYPES.length)];
    pool[face] += 1;
  }
  return pool;
}

export function simulateRecommendedReroll(
  current: DicePool,
  rerollPool: DicePool,
): DicePool {
  const next = cloneDicePool(current);
  let totalReroll = 0;
  for (const key of DICE_TYPES) {
    const take = Math.min(next[key], rerollPool[key]);
    next[key] -= take;
    totalReroll += take;
  }
  for (let i = 0; i < totalReroll; i += 1) {
    const face = DICE_TYPES[Math.floor(Math.random() * DICE_TYPES.length)];
    next[face] += 1;
  }
  return next;
}

export function getAvailableSummonTemplates(
  cardDb: CardDatabase,
): SummonState[] {
  const map = new Map<string, SummonState>();
  const burning = createBurningFlameSummon();
  map.set(burning.id, burning);

  for (const char of Object.values(cardDb.characters)) {
    for (const skill of char.skills) {
      if (skill.summonSpec && !map.has(skill.summonSpec.id)) {
        map.set(skill.summonSpec.id, createSummonFromSpec(skill.summonSpec));
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export function updatePlayerSide(
  state: GameState,
  side: PlayerId,
  mutator: (player: GameState['player']) => void,
): GameState {
  const next = cloneGameState(state);
  const target = side === 'player' ? next.player : next.opponent;
  mutator(target);

  // Re-evaluate winner flag cleanly after manual HP edits
  const playerAlive = next.player.characters.some((c) => c.alive);
  const oppAlive = next.opponent.characters.some((c) => c.alive);
  if (!playerAlive && oppAlive) {
    next.winner = 'opponent';
  } else if (!oppAlive && playerAlive) {
    next.winner = 'player';
  } else if (playerAlive && oppAlive) {
    next.winner = null;
  }

  return next;
}

export function adjustCharacterHp(
  state: GameState,
  side: PlayerId,
  charIndex: CharacterIndex,
  delta: number,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    const ch = p.characters[charIndex];
    const nextHp = Math.max(0, Math.min(ch.maxHp, ch.hp + delta));
    ch.hp = nextHp;
    ch.alive = nextHp > 0;
    if (!ch.alive) {
      ch.aura = null;
      ch.frozen = false;
      if (p.activeIndex === charIndex) {
        const aliveIdx = ([0, 1, 2] as const).find(
          (i) => i !== charIndex && p.characters[i].alive,
        );
        if (aliveIdx !== undefined) {
          p.activeIndex = aliveIdx;
        }
      }
    }
  });
}

export function setCharacterEnergy(
  state: GameState,
  side: PlayerId,
  charIndex: CharacterIndex,
  energy: number,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    const ch = p.characters[charIndex];
    ch.energy = Math.max(0, Math.min(ch.maxEnergy, energy));
  });
}

export function toggleCharacterAura(
  state: GameState,
  side: PlayerId,
  charIndex: CharacterIndex,
  aura: AuraElement,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    const ch = p.characters[charIndex];
    if (!ch.alive) return;
    ch.aura = ch.aura === aura ? null : aura;
  });
}

export function toggleCharacterFrozen(
  state: GameState,
  side: PlayerId,
  charIndex: CharacterIndex,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    const ch = p.characters[charIndex];
    if (!ch.alive) return;
    ch.frozen = !ch.frozen;
  });
}

export function setActiveCharacterSlot(
  state: GameState,
  side: PlayerId,
  charIndex: CharacterIndex,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    if (!p.characters[charIndex].alive) return;
    p.activeIndex = charIndex;
  });
}

export function replaceCharacterSlot(
  state: GameState,
  side: PlayerId,
  charIndex: CharacterIndex,
  cardId: string,
  cardDb: CardDatabase,
): GameState {
  const card = cardDb.characters[cardId];
  if (!card) return state;
  return updatePlayerSide(state, side, (p) => {
    p.characters[charIndex] = createCharacterState(card);
  });
}

export function adjustSideShield(
  state: GameState,
  side: PlayerId,
  kind: 'shield' | 'crystallizeShield',
  delta: number,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    if (kind === 'crystallizeShield') {
      p.combatStatus.crystallizeShield = Math.max(
        0,
        Math.min(MAX_CRYSTALLIZE_SHIELD, p.combatStatus.crystallizeShield + delta),
      );
    } else {
      p.combatStatus.shield = Math.max(
        0,
        Math.min(12, p.combatStatus.shield + delta),
      );
    }
  });
}

export function adjustSideDice(
  state: GameState,
  side: PlayerId,
  die: DiceType,
  delta: number,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    p.dice[die] = Math.max(0, Math.min(16, p.dice[die] + delta));
  });
}

export function setSideDicePool(
  state: GameState,
  side: PlayerId,
  dice: DicePool,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    p.dice = cloneDicePool(dice);
  });
}

export function adjustSummonUsages(
  state: GameState,
  side: PlayerId,
  summonIndex: number,
  delta: number,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    const s = p.summons[summonIndex];
    if (!s) return;
    const next = s.usages + delta;
    if (next <= 0) {
      p.summons.splice(summonIndex, 1);
    } else {
      s.usages = Math.min(Math.max(s.maxUsages, 6), next);
    }
  });
}

export function removeSummonAt(
  state: GameState,
  side: PlayerId,
  summonIndex: number,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    p.summons.splice(summonIndex, 1);
  });
}

export function addSummonTemplate(
  state: GameState,
  side: PlayerId,
  template: SummonState,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    const existing = p.summons.find((s) => s.id === template.id);
    if (existing) {
      existing.usages = Math.max(existing.usages, template.usages);
      return;
    }
    if (p.summons.length >= MAX_SUMMONS) return;
    p.summons.push({ ...template });
  });
}

export function removeSupportAt(
  state: GameState,
  side: PlayerId,
  supportIndex: number,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    p.supports.splice(supportIndex, 1);
  });
}

export function adjustCombatStatusCounter(
  state: GameState,
  side: PlayerId,
  field: 'dendroCore' | 'catalyzingField',
  delta: number,
): GameState {
  return updatePlayerSide(state, side, (p) => {
    const max = field === 'dendroCore' ? MAX_DENDRO_CORES : MAX_CATALYZING_FIELD;
    p.combatStatus[field] = Math.max(
      0,
      Math.min(max, p.combatStatus[field] + delta),
    );
  });
}

export function toggleCombatStatusFlag(
  state: GameState,
  side: PlayerId,
  flag: 'fastSwitchReady' | 'switchDiscount',
): GameState {
  return updatePlayerSide(state, side, (p) => {
    if (flag === 'fastSwitchReady') {
      p.combatStatus.fastSwitchReady = !p.combatStatus.fastSwitchReady;
    } else {
      p.combatStatus.switchDiscount = p.combatStatus.switchDiscount > 0 ? 0 : 1;
    }
  });
}

export function getOffElementDice(
  dice: DicePool,
  activeElement: Element,
): Element[] {
  return ELEMENTS.filter((el) => el !== activeElement && dice[el] > 0);
}

/**
 * Applies a single player action cleanly (ensuring activePlayer is 'player' if the player
 * hasn't ended round, so live companion users don't get blocked after their previous combat action).
 */
export function applyPlayerAction(
  state: GameState,
  action: GameAction,
  cardDb: CardDatabase,
): ActionResult {
  const prepared: GameState =
    state.activePlayer === 'player'
      ? state
      : { ...state, activePlayer: 'player' };
  return applyAction(prepared, action, cardDb);
}

/**
 * Applies steps 0..upToStepIndex from a SolverLine sequentially, mirroring
 * solveRound's perspective handling between multi-step player actions.
 */
export function applySolverLinePrefix(
  state: GameState,
  line: SolverLine,
  upToStepIndex: number,
  cardDb: CardDatabase,
  perspective: PlayerId = 'player',
): {
  ok: boolean;
  state: GameState;
  appliedCount: number;
  summary: string;
  error?: string;
} {
  let current = state;
  const targetCount = Math.min(upToStepIndex + 1, line.steps.length);
  const appliedLabels: string[] = [];

  for (let i = 0; i < targetCount; i += 1) {
    const step = line.steps[i];
    const prepared: GameState =
      current.activePlayer === perspective
        ? current
        : { ...current, activePlayer: perspective };
    const res = applyAction(prepared, step.action, cardDb);
    if (!res.legal) {
      return {
        ok: false,
        state: current,
        appliedCount: i,
        summary: appliedLabels.join(' → '),
        error: res.error ?? `Could not apply step ${i + 1}: ${step.label}`,
      };
    }
    current = res.state;
    appliedLabels.push(step.label);
  }

  return {
    ok: true,
    state: current,
    appliedCount: targetCount,
    summary:
      appliedLabels.length === 1
        ? `Applied: ${appliedLabels[0]}`
        : `Applied ${appliedLabels.length} steps: ${appliedLabels.join(' → ')}`,
  };
}

export function slugifyId(input: string, prefix: string): string {
  const clean = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return clean ? `${prefix}_${clean}` : `${prefix}_${Date.now()}`;
}

export function getCharacterCardImageUrl(
  cardId: string,
  cardDb?: CardDatabase,
): string {
  if (STARTER_CHARACTER_MAP[cardId] || STARTER_ENEMY_MAP[cardId]) {
    return `/cards/characters/${cardId}.png`;
  }
  return cardDb?.characters[cardId]?.imageUrl ?? `/cards/characters/${cardId}.png`;
}

export function getActionCardImageUrl(
  cardId: string,
  cardDb?: CardDatabase,
): string {
  if (STARTER_ACTION_MAP[cardId]) {
    return `/cards/actions/${cardId}.png`;
  }
  return cardDb?.actions[cardId]?.imageUrl ?? `/cards/actions/${cardId}.png`;
}
