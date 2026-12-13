import {
  getEffectiveCardCost,
  getEffectiveSkillCost,
  getEffectiveSwitchCost,
  getTotalDiceCost,
} from '../engine/costs.ts';
import {
  applyAction,
  getLegalActions,
  resolveEndPhase,
} from '../engine/reducer.ts';
import {
  cloneDicePool,
  countTotalDice,
  DICE_TYPES,
  getActiveCharacter,
  getOpponentId,
  getPlayerState,
  type ActionCard,
  type ActionCardEffect,
  type CardDatabase,
  type CharacterState,
  type DicePool,
  type Element,
  type GameAction,
  type GameState,
  type PlayerId,
  type PlayerState,
  type ReactionType,
} from '../engine/types.ts';
import {
  computeOpponentThreat,
  evaluateState,
  getThreatPenalty,
  type TacticalPreset,
  type ThreatAssessment,
} from './evaluator.ts';

export interface SolverStep {
  action: GameAction;
  label: string;
  isFastAction: boolean;
  damage: number;
  reactions: ReactionType[];
  kos: number;
}

/**
 * Ranked round-level action line produced by `solveRound`.
 *
 * `finalState` is always the exact `GameState` immediately after executing all `steps`
 * in the line (so Click-to-Apply matches step-by-step). When `END_ROUND` has not yet
 * triggered End Phase (opponent still active) or for non-terminal leaves, `solveRound`
 * simulates `resolveEndPhase` on a clone to accurately credit End-Phase summon damage,
 * reactions, and lethal into `expectedEndPhaseDamage`, `kos`, `isLethal`, and `score`.
 */
export interface SolverLine {
  id: string;
  steps: SolverStep[];
  score: number;
  totalDamage: number;
  expectedEndPhaseDamage: number;
  kos: number;
  reactions: ReactionType[];
  threat: ThreatAssessment;
  remainingDice: DicePool;
  claimsFirstPlayer: boolean;
  isLethal: boolean;
  finalState: GameState;
}

export interface SolverOptions {
  beamWidth?: number;
  maxDepth?: number;
  maxResults?: number;
  preset?: TacticalPreset;
}

const DEFAULT_BEAM_WIDTH = 40;
const DEFAULT_MAX_DEPTH = 7;
const DEFAULT_MAX_RESULTS = 5;
const DEFAULT_PRESET: TacticalPreset = 'balanced';

interface SearchNode {
  /** Exact state immediately after executing `steps`. */
  state: GameState;
  steps: SolverStep[];
  directDamage: number;
  directKos: number;
  directReactions: ReactionType[];
  endPhaseAlreadyResolved: boolean;
  resolvedEndPhaseDamage: number;
  resolvedEndPhaseKos: number;
  resolvedEndPhaseReactions: ReactionType[];
  claimsFirstPlayer: boolean;
  endedRound: boolean;
  combatActionsCount: number;
  consecutiveTunings: number;
  lastStepWasPlainSwitch: boolean;
  firstCombatThreatPenalty: number;
  /** Canonical action sequence key for deterministic tie-breaking. */
  actionKey: string;
  /** Compact key of major combat decisions for result diversity. */
  combatKey: string;
  signature: string;
}

interface ScoredCandidate {
  node: SearchNode;
  score: number;
  expectedEndPhaseDamage: number;
  totalKos: number;
  allReactions: ReactionType[];
  threat: ThreatAssessment;
  isLethal: boolean;
}

function capitalize(word: string): string {
  return word.length > 0 ? word[0].toUpperCase() + word.slice(1) : word;
}

function formatActionLabel(
  stateBefore: GameState,
  action: GameAction,
  cardDb: CardDatabase,
  isFastAction: boolean,
): string {
  const actor = getPlayerState(stateBefore, stateBefore.activePlayer);
  const opp = getPlayerState(stateBefore, getOpponentId(stateBefore.activePlayer));
  const activeChar = getActiveCharacter(actor);

  switch (action.type) {
    case 'USE_SKILL': {
      const card = cardDb.characters[activeChar.cardId];
      const skill = card?.skills[action.skillIndex];
      const skillName = skill?.name ?? `Skill ${action.skillIndex + 1}`;
      const tag =
        action.skillIndex === 2
          ? 'Burst'
          : action.skillIndex === 1
            ? 'Skill'
            : 'Normal';
      return `${activeChar.name}: ${skillName} (${tag})`;
    }
    case 'SWITCH_CHARACTER': {
      const target = actor.characters[action.targetIndex];
      return `Switch → ${target.name}${isFastAction ? ' (Fast)' : ''}`;
    }
    case 'PLAY_CARD': {
      const card = cardDb.actions[action.cardId];
      const name = card?.name ?? action.cardId;
      if (action.targetCharacterIndex !== undefined) {
        const target = actor.characters[action.targetCharacterIndex];
        return `Play ${name} → ${target.name}`;
      }
      if (action.targetSummonIndex !== undefined) {
        const isOppSummon = card?.effect.type === 'removeOpponentSummon';
        const pool = isOppSummon ? opp.summons : actor.summons;
        const summon = pool[action.targetSummonIndex];
        if (summon) {
          return `Play ${name} (${summon.name})`;
        }
      }
      return `Play ${name}`;
    }
    case 'ELEMENTAL_TUNING': {
      const discardedId = action.cardId ?? actor.hand[action.handIndex] ?? 'card';
      const discardedName = cardDb.actions[discardedId]?.name ?? discardedId;
      return `Tune ${capitalize(action.dieToDiscard)} → ${capitalize(activeChar.element)} (discard ${discardedName})`;
    }
    case 'END_ROUND':
      return 'End Round';
  }
}

function isActionFast(
  stateBefore: GameState,
  action: GameAction,
  cardDb: CardDatabase,
): boolean {
  const actor = getPlayerState(stateBefore, stateBefore.activePlayer);
  switch (action.type) {
    case 'ELEMENTAL_TUNING':
      return true;
    case 'PLAY_CARD':
      return cardDb.actions[action.cardId]?.isFastAction ?? true;
    case 'SWITCH_CHARACTER':
      return getEffectiveSwitchCost(actor).isFastAction;
    case 'USE_SKILL':
    case 'END_ROUND':
      return false;
  }
}

function serializeAction(action: GameAction): string {
  switch (action.type) {
    case 'USE_SKILL':
      return `U${action.skillIndex}`;
    case 'SWITCH_CHARACTER':
      return `S${action.targetIndex}`;
    case 'PLAY_CARD':
      return `P:${action.cardId}:${action.targetCharacterIndex ?? '-'}:${action.targetSummonIndex ?? '-'}`;
    case 'ELEMENTAL_TUNING':
      return `T:${action.dieToDiscard}:${action.cardId ?? action.handIndex}`;
    case 'END_ROUND':
      return 'E';
  }
}

function computeStateSignature(state: GameState, perspective: PlayerId): string {
  const me = getPlayerState(state, perspective);
  const opp = getPlayerState(state, getOpponentId(perspective));

  const encodeDice = (d: DicePool): string =>
    DICE_TYPES.map((k) => d[k]).join(',');

  const encodeChar = (c: CharacterState): string =>
    `${c.hp}/${c.energy}/${c.aura ?? '-'}/${c.frozen ? 1 : 0}/${c.alive ? 1 : 0}/${c.satiated ? 1 : 0}/${c.weaponCard?.cardId ?? '-'}/${c.artifactCard ? `${c.artifactCard.cardId}:${c.artifactCard.usedThisRound ? 1 : 0}` : '-'}/${c.talentEquipped ? 1 : 0}/${c.damageReductionThisRound}:${c.damageReductionUsages}/${c.normalAttackDiscount}:${c.normalAttackDiscountUsages}/${c.burstDamageBonus}/${c.infusion ? `${c.infusion.element}:${c.infusion.roundsLeft}` : '-'}`;

  const encodeSummons = (p: PlayerState): string =>
    p.summons.map((s) => `${s.id}:${s.usages}`).join('|');

  const encodeSupports = (p: PlayerState): string =>
    p.supports
      .map(
        (s) =>
          `${s.cardId}:${s.usages ?? 'n'}:${s.counters}:${s.usedThisRound ? 1 : 0}`,
      )
      .join('|');

  const encodeStatus = (p: PlayerState): string => {
    const cs = p.combatStatus;
    return `${cs.dendroCore},${cs.catalyzingField},${cs.shield},${cs.crystallizeShield},${cs.fastSwitchReady ? 1 : 0},${cs.switchDiscount},${cs.nextSkillDiscount}:${cs.nextSkillDiscountType}:${cs.nextSkillDiscountUsages},${cs.nextDamageBonus}:${cs.nextDamageBonusElement}:${cs.nextDamageBonusUsages}`;
  };

  const sortedHand = [...me.hand].sort().join(',');

  return [
    state.winner ?? '-',
    state.firstPlayerNextRound ?? '-',
    me.activeIndex,
    me.hasEndedRound ? 1 : 0,
    me.deckCount,
    encodeDice(me.dice),
    sortedHand,
    me.characters.map(encodeChar).join(';'),
    encodeSummons(me),
    encodeSupports(me),
    encodeStatus(me),
    opp.activeIndex,
    opp.hasEndedRound ? 1 : 0,
    opp.characters.map((c) => `${c.hp}/${c.energy}/${c.aura ?? '-'}/${c.frozen ? 1 : 0}/${c.alive ? 1 : 0}`).join(';'),
    encodeSummons(opp),
    `${opp.combatStatus.shield},${opp.combatStatus.crystallizeShield}`,
  ].join('#');
}

function estimateCardKeepValue(
  card: ActionCard | undefined,
  actor: PlayerState,
  activeChar: CharacterState,
): number {
  if (!card) return 0;
  const cost = getTotalDiceCost(getEffectiveCardCost(actor, card));
  let value = 3;

  if (cost === 0) value += 4;
  else if (cost === 1) value += 2;
  else if (cost >= 3) value -= 1;

  if (card.category === 'food') {
    const allSatiated = actor.characters.every((c) => !c.alive || c.satiated);
    if (allSatiated) value -= 6;
  }

  if (card.category === 'weapon' && card.weaponType) {
    const hasMatch = actor.characters.some(
      (c) => c.alive && c.weapon === card.weaponType,
    );
    if (!hasMatch) value -= 8;
  }

  if (card.category === 'talent' && card.characterId) {
    const hasMatch = actor.characters.some(
      (c) => c.alive && c.cardId === card.characterId,
    );
    if (!hasMatch) value -= 8;
  }

  switch (card.effect.type) {
    case 'gainOmni':
    case 'gainActiveElementDice':
    case 'fastSwitch':
    case 'switchDiscount':
    case 'draw':
    case 'energyGain':
    case 'transferEnergy':
      value += 3;
      break;
    case 'heal': {
      const anyDamaged = actor.characters.some((c) => c.alive && c.hp < c.maxHp);
      if (!anyDamaged) value -= 4;
      break;
    }
    case 'removeOpponentSummon':
      value += 1;
      break;
    default:
      break;
  }

  if (
    card.cost.element !== undefined &&
    card.cost.element === activeChar.element
  ) {
    value += 1;
  }

  return value;
}

function isRedundantCardPlay(
  actor: PlayerState,
  card: ActionCard,
  effect: ActionCardEffect,
  targetCharIndex: number,
): boolean {
  const targetChar = actor.characters[targetCharIndex];
  switch (effect.type) {
    case 'heal': {
      if (effect.target === 'all') {
        return actor.characters.every((c) => !c.alive || c.hp >= c.maxHp);
      }
      const c =
        effect.target === 'active' ? getActiveCharacter(actor) : targetChar;
      return c.hp >= c.maxHp;
    }
    case 'energyGain': {
      const c =
        effect.target === 'selected' ? targetChar : getActiveCharacter(actor);
      return c.energy >= c.maxEnergy;
    }
    case 'transferEnergy': {
      if (effect.to === 'active') {
        const active = getActiveCharacter(actor);
        return active.energy >= active.maxEnergy;
      }
      return false;
    }
    case 'fastSwitch':
      return actor.combatStatus.fastSwitchReady;
    case 'switchDiscount':
      return actor.combatStatus.switchDiscount >= 1;
    case 'weaponBonus':
      return targetChar.weaponCard?.cardId === card.id;
    case 'artifactDiscount':
      return targetChar.artifactCard?.cardId === card.id;
    case 'multi':
      return effect.effects.every((sub) =>
        isRedundantCardPlay(actor, card, sub, targetCharIndex),
      );
    default:
      return false;
  }
}

function computeMaxMatchingNeededForActive(
  actor: PlayerState,
  activeChar: CharacterState,
  cardDb: CardDatabase,
): { maxMatching: number; minSkillTotalCost: number } {
  let maxMatching = 0;
  let minSkillTotalCost = Number.POSITIVE_INFINITY;

  const charCard = cardDb.characters[activeChar.cardId];
  if (charCard && !activeChar.frozen) {
    for (const skill of charCard.skills) {
      if (
        skill.cost.energy !== undefined &&
        skill.cost.energy > 0 &&
        activeChar.energy < skill.cost.energy
      ) {
        // Still allow burst tuning if active char is 1 energy away and could gain energy via card
        if (activeChar.energy + 1 < skill.cost.energy) {
          continue;
        }
      }
      const eff = getEffectiveSkillCost(actor, activeChar, skill);
      const matchEl = eff.cost.element ?? activeChar.element;
      if (matchEl === activeChar.element) {
        maxMatching = Math.max(maxMatching, eff.cost.matching ?? 0);
      }
      minSkillTotalCost = Math.min(minSkillTotalCost, getTotalDiceCost(eff.cost));
    }
  }

  // Also check if any card in hand explicitly needs activeChar.element matching dice
  for (const cardId of actor.hand) {
    const card = cardDb.actions[cardId];
    if (!card) continue;
    const cost = getEffectiveCardCost(actor, card);
    if (
      cost.matching !== undefined &&
      cost.matching > 0 &&
      (cost.element === undefined || cost.element === activeChar.element)
    ) {
      maxMatching = Math.max(maxMatching, cost.matching);
    }
  }

  return {
    maxMatching,
    minSkillTotalCost: Number.isFinite(minSkillTotalCost) ? minSkillTotalCost : 1,
  };
}

function pruneActions(
  node: SearchNode,
  stateForActor: GameState,
  legalActions: GameAction[],
  cardDb: CardDatabase,
): GameAction[] {
  const actor = getPlayerState(stateForActor, stateForActor.activePlayer);
  const activeChar = getActiveCharacter(actor);
  const totalDice = countTotalDice(actor.dice);
  const { maxMatching, minSkillTotalCost } = computeMaxMatchingNeededForActive(
    actor,
    activeChar,
    cardDb,
  );
  const availableMatching = actor.dice[activeChar.element] + actor.dice.omni;

  const teammateElements = new Set<Element>();
  for (const c of actor.characters) {
    if (c.alive) teammateElements.add(c.element);
  }

  // Collect candidate tuning actions separately so we can aggressively prune dominated ones
  const nonTuning: GameAction[] = [];
  const tuningActions: Extract<GameAction, { type: 'ELEMENTAL_TUNING' }>[] = [];

  for (const action of legalActions) {
    switch (action.type) {
      case 'SWITCH_CHARACTER': {
        // Avoid switching back-to-back without performing an action in between
        if (node.lastStepWasPlainSwitch) {
          continue;
        }
        nonTuning.push(action);
        break;
      }
      case 'PLAY_CARD': {
        const card = cardDb.actions[action.cardId];
        if (!card) continue;
        const targetIdx = action.targetCharacterIndex ?? actor.activeIndex;
        if (isRedundantCardPlay(actor, card, card.effect, targetIdx)) {
          continue;
        }
        nonTuning.push(action);
        break;
      }
      case 'ELEMENTAL_TUNING': {
        tuningActions.push(action);
        break;
      }
      case 'USE_SKILL':
      case 'END_ROUND': {
        nonTuning.push(action);
        break;
      }
    }
  }

  // Prune dominated tuning moves
  if (
    tuningActions.length > 0 &&
    node.consecutiveTunings < 3 &&
    totalDice >= minSkillTotalCost &&
    availableMatching < maxMatching
  ) {
    // Pick the best 2 distinct off-element dice to discard (prefer non-teammate elements, smallest pile)
    const distinctElements = Array.from(
      new Set(tuningActions.map((a) => a.dieToDiscard)),
    );
    distinctElements.sort((a, b) => {
      const aTeam = teammateElements.has(a) ? 1 : 0;
      const bTeam = teammateElements.has(b) ? 1 : 0;
      if (aTeam !== bTeam) return aTeam - bTeam;
      const diffCount = actor.dice[a] - actor.dice[b];
      if (diffCount !== 0) return diffCount;
      return a.localeCompare(b);
    });
    const allowedElements = new Set(distinctElements.slice(0, 2));

    // Pick the 2 lowest-keep-value distinct cards in hand to sacrifice for tuning
    const distinctCardIds = Array.from(
      new Set(
        tuningActions.map(
          (a) => a.cardId ?? actor.hand[a.handIndex] ?? '',
        ),
      ),
    );
    distinctCardIds.sort((a, b) => {
      const va = estimateCardKeepValue(cardDb.actions[a], actor, activeChar);
      const vb = estimateCardKeepValue(cardDb.actions[b], actor, activeChar);
      if (va !== vb) return va - vb;
      return a.localeCompare(b);
    });
    const allowedCards = new Set(distinctCardIds.slice(0, 2));

    for (const action of tuningActions) {
      const cid = action.cardId ?? actor.hand[action.handIndex] ?? '';
      if (allowedElements.has(action.dieToDiscard) && allowedCards.has(cid)) {
        nonTuning.push(action);
      }
    }
  }

  return nonTuning;
}

function scoreNode(
  node: SearchNode,
  perspective: PlayerId,
  preset: TacticalPreset,
  cardDb: CardDatabase,
): ScoredCandidate {
  const oppId = getOpponentId(perspective);
  const directWin = node.state.winner === perspective;
  const directLoss = node.state.winner === oppId;

  // Case 1: Match already ended directly (immediate combat lethal or self-loss)
  if (directWin || directLoss) {
    const breakdown = evaluateState(node.state, perspective, preset, cardDb);
    if (directWin) {
      // Prioritize fastest, cleanest lethal (do not pad with pointless setup cards before winning)
      const meFinal = getPlayerState(node.state, perspective);
      const myHpLeft = meFinal.characters.reduce(
        (sum, c) => sum + (c.alive ? c.hp : 0),
        0,
      );
      const cleanLethalScore =
        10000 +
        500 -
        node.steps.length * 15 +
        countTotalDice(meFinal.dice) * 2 +
        meFinal.hand.length * 1.5 +
        myHpLeft * 0.5;
      return {
        node,
        score: Math.round(cleanLethalScore * 10) / 10,
        expectedEndPhaseDamage: node.resolvedEndPhaseDamage,
        totalKos: node.directKos + node.resolvedEndPhaseKos,
        allReactions: [...node.directReactions, ...node.resolvedEndPhaseReactions],
        threat: breakdown.threat,
        isLethal: true,
      };
    }
    return {
      node,
      score: Math.round(breakdown.total * 10) / 10,
      expectedEndPhaseDamage: node.resolvedEndPhaseDamage,
      totalKos: node.directKos + node.resolvedEndPhaseKos,
      allReactions: [...node.directReactions, ...node.resolvedEndPhaseReactions],
      threat: breakdown.threat,
      isLethal: false,
    };
  }

  // Case 2: End Phase already resolved inside applyAction (opponent had ended round first)
  if (node.endPhaseAlreadyResolved) {
    const evalState: GameState = {
      ...node.state,
      firstPlayerNextRound: node.claimsFirstPlayer ? perspective : oppId,
    };
    const breakdown = evaluateState(evalState, perspective, preset, cardDb);
    const liveThreat: ThreatAssessment = {
      level: 'none',
      estimatedMaxDamage: 0,
      lethalRisk: false,
      reason: 'Opponent has ended the round.',
    };
    // Swap out next-round threat penalty since opponent already finished this round
    const adjustedScore =
      breakdown.total - breakdown.threatPenalty - node.steps.length * 0.1;
    return {
      node,
      score: Math.round(adjustedScore * 10) / 10,
      expectedEndPhaseDamage: node.resolvedEndPhaseDamage,
      totalKos: node.directKos + node.resolvedEndPhaseKos,
      allReactions: [...node.directReactions, ...node.resolvedEndPhaseReactions],
      threat: liveThreat,
      isLethal: node.state.winner === perspective,
    };
  }

  // Case 3: Simulate resolveEndPhase on a clone to credit summon ticks, reactions, and lethal
  const endRes = resolveEndPhase(node.state, cardDb);
  let epDamage = 0;
  let epKos = 0;
  const epReactions: ReactionType[] = [];

  for (const ev of endRes.events) {
    if (ev.actor !== perspective) continue;
    if (ev.kind === 'damage' && ev.amount !== undefined) {
      epDamage += ev.amount;
    } else if (ev.kind === 'ko') {
      epKos += 1;
    } else if (ev.kind === 'reaction' && ev.reaction !== undefined) {
      epReactions.push(ev.reaction);
    }
  }

  const endPhaseLethal = endRes.state.winner === perspective;
  const evalState: GameState = {
    ...endRes.state,
    firstPlayerNextRound: node.state.firstPlayerNextRound,
  };
  const breakdown = evaluateState(evalState, perspective, preset, cardDb);

  // Use live current-round threat on node.state (pre-End-Phase, preserving Lotus DR / opp.hasEndedRound)
  const liveThreat: ThreatAssessment = endPhaseLethal
    ? {
        level: 'none',
        estimatedMaxDamage: 0,
        lethalRisk: false,
        reason: 'End-Phase summons defeat remaining opponent characters.',
      }
    : computeOpponentThreat(node.state, perspective, cardDb);
  const liveThreatPenalty = endPhaseLethal
    ? 0
    : getThreatPenalty(liveThreat, preset);

  // If multiple Combat Actions were taken while opponent was active, factor in first-turn exposure
  const exposurePenalty =
    node.combatActionsCount > 1 && !endPhaseLethal
      ? node.firstCombatThreatPenalty * 0.55
      : 0;

  const adjustedTotal = endPhaseLethal
    ? 10000 +
      100 -
      node.steps.length * 15 +
      countTotalDice(getPlayerState(node.state, perspective).dice) * 2 +
      getPlayerState(node.state, perspective).hand.length * 1.5
    : breakdown.total -
      breakdown.threatPenalty +
      liveThreatPenalty +
      exposurePenalty -
      node.steps.length * 0.1;

  return {
    node,
    score: Math.round(adjustedTotal * 10) / 10,
    expectedEndPhaseDamage: epDamage,
    totalKos: node.directKos + epKos,
    allReactions: [...node.directReactions, ...epReactions],
    threat: liveThreat,
    isLethal: endPhaseLethal,
  };
}

function compareCandidates(a: ScoredCandidate, b: ScoredCandidate): number {
  if (b.score !== a.score) return b.score - a.score;
  if (a.isLethal !== b.isLethal) return a.isLethal ? -1 : 1;
  if (b.totalKos !== a.totalKos) return b.totalKos - a.totalKos;
  const dmgA = a.node.directDamage + a.expectedEndPhaseDamage;
  const dmgB = b.node.directDamage + b.expectedEndPhaseDamage;
  if (dmgB !== dmgA) return dmgB - dmgA;
  if (a.node.steps.length !== b.node.steps.length) {
    return a.node.steps.length - b.node.steps.length;
  }
  return a.node.actionKey.localeCompare(b.node.actionKey);
}

/**
 * Deterministic Beam Search for optimal Genius Invokation TCG round action sequences.
 *
 * Explores Fast Actions (Elemental Tuning, Fast Action cards, Fast Switches) and
 * Combat Actions (Skills, Bursts, Switches, End Round) for `state.activePlayer`,
 * prunes dominated tuning/switch/redundant-card moves, deduplicates equivalent states,
 * simulates End Phase summon resolution for scoring, and returns top distinct ranked lines.
 */
export function solveRound(
  state: GameState,
  cardDb: CardDatabase,
  options: SolverOptions = {},
): SolverLine[] {
  if (state.winner !== null) return [];

  const perspective = state.activePlayer;
  const initialActor = getPlayerState(state, perspective);
  if (initialActor.hasEndedRound) return [];

  const beamWidth = Math.max(1, options.beamWidth ?? DEFAULT_BEAM_WIDTH);
  const maxDepth = Math.max(1, options.maxDepth ?? DEFAULT_MAX_DEPTH);
  const maxResults = Math.max(1, options.maxResults ?? DEFAULT_MAX_RESULTS);
  const preset = options.preset ?? DEFAULT_PRESET;

  const root: SearchNode = {
    state,
    steps: [],
    directDamage: 0,
    directKos: 0,
    directReactions: [],
    endPhaseAlreadyResolved: false,
    resolvedEndPhaseDamage: 0,
    resolvedEndPhaseKos: 0,
    resolvedEndPhaseReactions: [],
    claimsFirstPlayer: state.firstPlayerNextRound === perspective,
    endedRound: false,
    combatActionsCount: 0,
    consecutiveTunings: 0,
    lastStepWasPlainSwitch: false,
    firstCombatThreatPenalty: 0,
    actionKey: '',
    combatKey: '',
    signature: computeStateSignature(state, perspective),
  };

  let beam: SearchNode[] = [root];
  const completed: ScoredCandidate[] = [];
  const bestSeenScoreBySig = new Map<string, number>();

  for (let depth = 1; depth <= maxDepth; depth += 1) {
    if (beam.length === 0) break;

    const nextCandidatesMap = new Map<string, ScoredCandidate>();

    for (const node of beam) {
      if (node.endedRound || node.state.winner !== null) continue;

      // Ensure perspective is activePlayer for generating our subsequent actions in the round
      const stateForActor: GameState =
        node.state.activePlayer === perspective
          ? node.state
          : { ...node.state, activePlayer: perspective };

      const legalActions = getLegalActions(stateForActor, cardDb);
      const prunedActions = pruneActions(node, stateForActor, legalActions, cardDb);

      for (const action of prunedActions) {
        const fast = isActionFast(stateForActor, action, cardDb);
        const oppEndedBefore = getPlayerState(
          stateForActor,
          getOpponentId(perspective),
        ).hasEndedRound;
        const firstPlayerBefore = stateForActor.firstPlayerNextRound;

        const res = applyAction(stateForActor, action, cardDb);
        if (!res.legal) continue;

        const label = formatActionLabel(stateForActor, action, cardDb, fast);
        const endPhaseTriggeredNow =
          action.type === 'END_ROUND' && oppEndedBefore;

        let stepDamage = 0;
        let stepKos = 0;
        const stepReactions: ReactionType[] = [];
        let epDamage = node.resolvedEndPhaseDamage;
        let epKos = node.resolvedEndPhaseKos;
        const epReactions = [...node.resolvedEndPhaseReactions];

        if (endPhaseTriggeredNow) {
          for (const ev of res.events) {
            if (ev.actor !== perspective) continue;
            if (ev.kind === 'damage' && ev.amount !== undefined) {
              epDamage += ev.amount;
            } else if (ev.kind === 'ko') {
              epKos += 1;
            } else if (ev.kind === 'reaction' && ev.reaction !== undefined) {
              epReactions.push(ev.reaction);
            }
          }
        } else {
          stepDamage = res.totalDamage;
          stepKos = res.kos;
          stepReactions.push(...res.reactionsTriggered);
        }

        const step: SolverStep = {
          action,
          label,
          isFastAction: fast,
          damage: stepDamage,
          reactions: stepReactions,
          kos: stepKos,
        };

        const isCombatAction = !fast && action.type !== 'END_ROUND';
        const nextCombatCount = node.combatActionsCount + (isCombatAction ? 1 : 0);

        let firstCombatThreatPenalty = node.firstCombatThreatPenalty;
        if (
          isCombatAction &&
          node.combatActionsCount === 0 &&
          res.state.winner === null &&
          !oppEndedBefore
        ) {
          const firstThreat = computeOpponentThreat(res.state, perspective, cardDb);
          if (firstThreat.level === 'lethal' || firstThreat.level === 'high') {
            firstCombatThreatPenalty = getThreatPenalty(firstThreat, preset);
          }
        }

        const claimedFirst =
          node.claimsFirstPlayer ||
          (action.type === 'END_ROUND' && firstPlayerBefore === null);

        const liuSuTriggered =
          action.type === 'SWITCH_CHARACTER' &&
          res.events.some((ev) => ev.kind === 'support');

        const serialized = serializeAction(action);
        const nextActionKey = node.actionKey
          ? `${node.actionKey}>${serialized}`
          : serialized;
        const nextCombatKey =
          action.type === 'ELEMENTAL_TUNING'
            ? node.combatKey
            : node.combatKey
              ? `${node.combatKey}>${serialized}`
              : serialized;

        const childNode: SearchNode = {
          state: res.state,
          steps: [...node.steps, step],
          directDamage: node.directDamage + stepDamage,
          directKos: node.directKos + stepKos,
          directReactions: [...node.directReactions, ...stepReactions],
          endPhaseAlreadyResolved: endPhaseTriggeredNow,
          resolvedEndPhaseDamage: epDamage,
          resolvedEndPhaseKos: epKos,
          resolvedEndPhaseReactions: epReactions,
          claimsFirstPlayer: claimedFirst,
          endedRound: action.type === 'END_ROUND',
          combatActionsCount: nextCombatCount,
          consecutiveTunings:
            action.type === 'ELEMENTAL_TUNING' ? node.consecutiveTunings + 1 : 0,
          lastStepWasPlainSwitch:
            action.type === 'SWITCH_CHARACTER' && !liuSuTriggered,
          firstCombatThreatPenalty,
          actionKey: nextActionKey,
          combatKey: nextCombatKey,
          signature: computeStateSignature(res.state, perspective),
        };

        const scored = scoreNode(childNode, perspective, preset, cardDb);

        if (childNode.endedRound || childNode.state.winner !== null) {
          completed.push(scored);
          continue;
        }

        // Deduplicate equivalent permutations within this depth by canonical state signature
        const prevDepthBest = nextCandidatesMap.get(childNode.signature);
        if (prevDepthBest === undefined || compareCandidates(scored, prevDepthBest) < 0) {
          // Also skip states already reached at an earlier depth with >= score
          const earlierBest = bestSeenScoreBySig.get(childNode.signature);
          if (earlierBest === undefined || scored.score > earlierBest + 0.05) {
            nextCandidatesMap.set(childNode.signature, scored);
          }
        }
      }
    }

    const sortedNext = Array.from(nextCandidatesMap.values()).sort(compareCandidates);
    const kept = sortedNext.slice(0, beamWidth);

    for (const c of kept) {
      const prev = bestSeenScoreBySig.get(c.node.signature);
      if (prev === undefined || c.score > prev) {
        bestSeenScoreBySig.set(c.node.signature, c.score);
      }
    }

    beam = kept.map((c) => c.node);

    // On the final depth, also collect surviving non-ended leaves so deep combos compete
    if (depth === maxDepth) {
      for (const c of kept) {
        completed.push(c);
      }
    }
  }

  completed.sort(compareCandidates);

  // Select top distinct lines:
  // Pass 1: distinct final state signature AND distinct major combat-action sequence
  const selected: ScoredCandidate[] = [];
  const usedSignatures = new Set<string>();
  const usedCombatKeys = new Set<string>();
  const usedActionKeys = new Set<string>();

  for (const cand of completed) {
    if (selected.length >= maxResults) break;
    if (
      usedSignatures.has(cand.node.signature) ||
      usedCombatKeys.has(cand.node.combatKey)
    ) {
      continue;
    }
    selected.push(cand);
    usedSignatures.add(cand.node.signature);
    usedCombatKeys.add(cand.node.combatKey);
    usedActionKeys.add(cand.node.actionKey);
  }

  // Pass 2: if fewer than maxResults, fill with distinct final states / distinct action sequences
  if (selected.length < maxResults) {
    for (const cand of completed) {
      if (selected.length >= maxResults) break;
      if (usedActionKeys.has(cand.node.actionKey)) continue;
      if (usedSignatures.has(cand.node.signature)) continue;
      selected.push(cand);
      usedSignatures.add(cand.node.signature);
      usedActionKeys.add(cand.node.actionKey);
    }
  }

  return selected.map((cand, index): SolverLine => {
    const finalPlayer = getPlayerState(cand.node.state, perspective);
    return {
      id: `line-${index + 1}`,
      steps: cand.node.steps,
      score: cand.score,
      totalDamage: cand.node.directDamage,
      expectedEndPhaseDamage: cand.expectedEndPhaseDamage,
      kos: cand.totalKos,
      reactions: cand.allReactions,
      threat: cand.threat,
      remainingDice: cloneDicePool(finalPlayer.dice),
      claimsFirstPlayer: cand.node.claimsFirstPlayer,
      isLethal: cand.isLethal,
      finalState: cand.node.state,
    };
  });
}
