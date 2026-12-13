import { describe, expect, it } from 'vitest';
import { STARTER_CHARACTER_MAP } from '../../data/characters.ts';
import {
  buildCardDatabase,
  createMatchStateFromPreset,
  STARTER_PRESETS,
} from '../../data/storage.ts';
import {
  countTotalDice,
  createDicePool,
  createInitialGameState,
  createSummonFromSpec,
  DICE_TYPES,
  type CharacterCard,
  type GameState,
} from '../../engine/types.ts';
import {
  computeOpponentThreat,
  evaluateState,
  TACTICAL_PRESETS,
} from '../evaluator.ts';
import { adviseRerolls } from '../reroll.ts';
import { solveRound } from '../search.ts';
import { handleSolverWorkerRequest } from '../worker.ts';

const cardDb = buildCardDatabase();

function makeState(
  pIds: [string, string, string],
  oIds: [string, string, string],
  playerDice: Partial<Record<(typeof DICE_TYPES)[number], number>>,
  opponentDice: Partial<Record<(typeof DICE_TYPES)[number], number>> = {},
  playerHand: string[] = [],
): GameState {
  const pTeam: [CharacterCard, CharacterCard, CharacterCard] = [
    STARTER_CHARACTER_MAP[pIds[0]],
    STARTER_CHARACTER_MAP[pIds[1]],
    STARTER_CHARACTER_MAP[pIds[2]],
  ];
  const oTeam: [CharacterCard, CharacterCard, CharacterCard] = [
    STARTER_CHARACTER_MAP[oIds[0]],
    STARTER_CHARACTER_MAP[oIds[1]],
    STARTER_CHARACTER_MAP[oIds[2]],
  ];
  return createInitialGameState(pTeam, oTeam, {
    round: 2,
    activePlayer: 'player',
    playerOptions: { dice: playerDice, hand: playerHand },
    opponentOptions: { dice: opponentDice },
  });
}

describe('1. Lethal Line Detection', () => {
  it('finds Elemental Tuning -> Skill -> Vaporize Reaction KO lethal line', () => {
    // Diluc has 2 Pyro + 1 Cryo die (cannot pay Searing Onslaught's 3 Pyro without tuning!)
    // Opponent's last alive character has 5 HP and Hydro aura -> Tune Cryo->Pyro + Searing Onslaught = 3 + 2 Vaporize = 5 DMG LETHAL!
    const state = makeState(
      ['diluc', 'xingqiu', 'bennett'],
      ['mona', 'zhongli', 'ningguang'],
      { pyro: 2, cryo: 1 },
      { hydro: 3 },
      ['sweet_madame'],
    );
    state.opponent.characters[0].hp = 5;
    state.opponent.characters[0].aura = 'hydro';
    state.opponent.characters[1].alive = false;
    state.opponent.characters[1].hp = 0;
    state.opponent.characters[2].alive = false;
    state.opponent.characters[2].hp = 0;

    const lines = solveRound(state, cardDb, { preset: 'balanced' });
    expect(lines.length).toBeGreaterThan(0);

    const best = lines[0];
    expect(best.isLethal).toBe(true);
    expect(best.score).toBeGreaterThanOrEqual(10000);
    expect(best.kos).toBe(1);
    expect(best.totalDamage).toBe(5);
    expect(best.reactions).toContain('vaporize');
    expect(best.steps).toHaveLength(2);
    expect(best.steps[0].action.type).toBe('ELEMENTAL_TUNING');
    expect(best.steps[1].action).toEqual({ type: 'USE_SKILL', skillIndex: 1 });
    expect(best.finalState.winner).toBe('player');
  });

  it('detects End-Phase Summon Lethal (summoning Guoba + End Round to KO last opponent via Vaporize)', () => {
    // Xiangling has 3 Pyro dice; opponent's last alive character has 4 HP and Hydro aura.
    // Xiangling's Normal Attack deals 2 Physical (not lethal); Guoba Skill (0 immediate DMG) + End Round
    // triggers Guoba's 2 Pyro + 2 Vaporize = 4 DMG at End Phase -> LETHAL!
    const state = makeState(
      ['xiangling', 'bennett', 'xingqiu'],
      ['mona', 'fischl', 'keqing'],
      { pyro: 3 },
      { hydro: 0 },
    );
    state.opponent.characters[0].hp = 4;
    state.opponent.characters[0].aura = 'hydro';
    state.opponent.characters[1].alive = false;
    state.opponent.characters[1].hp = 0;
    state.opponent.characters[2].alive = false;
    state.opponent.characters[2].hp = 0;

    const lines = solveRound(state, cardDb, { preset: 'balanced' });
    expect(lines.length).toBeGreaterThan(0);

    const best = lines[0];
    expect(best.isLethal).toBe(true);
    expect(best.score).toBeGreaterThanOrEqual(10000);
    expect(best.expectedEndPhaseDamage).toBe(4);
    expect(best.kos).toBe(1);
    expect(best.reactions).toContain('vaporize');
    expect(best.steps[0].action).toEqual({ type: 'USE_SKILL', skillIndex: 1 });
  });
});

describe('2. Tactical Preset Differentiation', () => {
  it('differentiates aggressive vs defensive choices when active character faces lethal threat', () => {
    // Player active Diluc has 4 HP + Hydro aura, facing Opponent Diluc with 3 Pyro dice (5 DMG Vaporize lethal!).
    // Player has 3 Pyro dice + 1 Hydro die + Lotus Flower Crisp (1 die, -3 DMG DR) + Sweet Madame (0 die, +1 HP) + Leave It to Me! (0 die, Fast Switch).
    // - Defensive should prioritize neutralizing the lethal threat (Lotus Flower Crisp / safe switch / heal).
    // - Aggressive should maximize damage/KO pressure or evaluate aggressive offense significantly higher relative to defense.
    const state = makeState(
      ['diluc', 'zhongli', 'bennett'],
      ['diluc', 'xingqiu', 'mona'],
      { pyro: 3, geo: 1 },
      { pyro: 3 },
      ['lotus_flower_crisp', 'leave_it_to_me'],
    );
    state.player.characters[0].hp = 4;
    state.player.characters[0].aura = 'hydro';
    state.opponent.characters[0].hp = 8;

    const aggLines = solveRound(state, cardDb, { preset: 'aggressive' });
    const defLines = solveRound(state, cardDb, { preset: 'defensive' });

    expect(aggLines.length).toBeGreaterThan(0);
    expect(defLines.length).toBeGreaterThan(0);

    // Defensive #1 line must neutralize the lethal threat (threat.lethalRisk === false)
    expect(defLines[0].threat.lethalRisk).toBe(false);
    expect(defLines[0].threat.level).not.toBe('lethal');

    // Aggressive vs Defensive evaluateState weights differ markedly on exposed vs protected states
    const exposedEvalAgg = evaluateState(state, 'player', 'aggressive', cardDb);
    const exposedEvalDef = evaluateState(state, 'player', 'defensive', cardDb);
    expect(Math.abs(exposedEvalDef.threatPenalty)).toBeGreaterThan(
      Math.abs(exposedEvalAgg.threatPenalty) * 3,
    );

    // Aggressive prioritizes damage when choosing between pure offense (3 Pyro skill) vs pure defense (switch away from lethal)
    const pureChoiceState = makeState(
      ['diluc', 'zhongli', 'xingqiu'],
      ['diluc', 'xingqiu', 'mona'],
      { pyro: 3 },
      { pyro: 3 },
      [],
    );
    pureChoiceState.player.characters[0].hp = 4;
    pureChoiceState.player.characters[0].aura = 'hydro';
    pureChoiceState.opponent.characters[0].hp = 8; // Survives Diluc's 3-DMG skill, keeping lethal Vaporize threat live!

    const aggPure = solveRound(pureChoiceState, cardDb, { preset: 'aggressive' });
    const defPure = solveRound(pureChoiceState, cardDb, { preset: 'defensive' });

    // Aggressive attacks with Diluc despite lethal risk back
    expect(aggPure[0].steps[0].action).toEqual({ type: 'USE_SKILL', skillIndex: 1 });
    expect(aggPure[0].totalDamage).toBeGreaterThanOrEqual(3);
    // Defensive switches away from the exposed 4-HP Hydro-aura Diluc to survive
    expect(defPure[0].steps[0].action.type).toBe('SWITCH_CHARACTER');
    expect(defPure[0].threat.lethalRisk).toBe(false);
  });

  it('differentiates tempo vs aggressive priorities on supports, summons, and First-Player Priority', () => {
    // Player has 2 Pyro + 1 Omni (3 dice total) and Jade Chamber (1 unaligned -> +2 active dice every round) in hand.
    // Choice: spend all 3 dice on Diluc's immediate 3-DMG Searing Onslaught vs invest in Jade Chamber + dice efficiency + First-Player Priority.
    const state = makeState(
      ['diluc', 'xiangling', 'xingqiu'],
      ['zhongli', 'noelle', 'ningguang'],
      { pyro: 2, omni: 1 },
      { geo: 2 },
      ['jade_chamber'],
    );
    state.opponent.characters[0].hp = 10;

    const aggLines = solveRound(state, cardDb, { preset: 'aggressive' });
    const tempoLines = solveRound(state, cardDb, { preset: 'tempo' });

    expect(aggLines.length).toBeGreaterThan(0);
    expect(tempoLines.length).toBeGreaterThan(0);

    // Aggressive attacks immediately with Diluc's 3-DMG Searing Onslaught
    expect(aggLines[0].steps[0].action).toEqual({ type: 'USE_SKILL', skillIndex: 1 });
    expect(aggLines[0].totalDamage).toBeGreaterThanOrEqual(3);

    // Tempo plays Jade Chamber (permanent dice-ramp support) + claims First-Player Priority
    expect(tempoLines[0].steps[0].action).toMatchObject({
      type: 'PLAY_CARD',
      cardId: 'jade_chamber',
    });
    expect(tempoLines[0].claimsFirstPlayer).toBe(true);

    // Verify all 4 tactical presets run cleanly
    for (const preset of TACTICAL_PRESETS) {
      const lines = solveRound(state, cardDb, { preset });
      expect(lines.length).toBeGreaterThan(0);
    }
  });
});

describe('3. Opponent Threat Check', () => {
  it('detects lethal reaction threat, Fast-Switch standby threat, Frozen safety, and End-Phase summon threat', () => {
    // 1. Direct Vaporize lethal threat: Opponent Diluc (3 Pyro) vs Player active (5 HP, Hydro aura)
    const state = makeState(
      ['xingqiu', 'zhongli', 'bennett'],
      ['diluc', 'fischl', 'mona'],
      { hydro: 3 },
      { pyro: 3 },
    );
    state.player.characters[0].hp = 5;
    state.player.characters[0].aura = 'hydro';

    const threat1 = computeOpponentThreat(state, 'player', cardDb);
    expect(threat1.level).toBe('lethal');
    expect(threat1.lethalRisk).toBe(true);
    expect(threat1.estimatedMaxDamage).toBe(5);
    expect(threat1.reason.toLowerCase()).toContain('vaporize');

    // Adding 2 shields reduces net damage from 5 to 3 -> no longer lethal
    state.player.combatStatus.shield = 2;
    const threatShielded = computeOpponentThreat(state, 'player', cardDb);
    expect(threatShielded.lethalRisk).toBe(false);
    expect(threatShielded.estimatedMaxDamage).toBe(3);

    // 2. Fast-Switch standby threat: Opponent Mona is active (0 Hydro dice) with Fast Switch ready,
    //    standby Diluc can Fast Switch in + Searing Onslaught for 5 DMG Vaporize lethal!
    const fsState = makeState(
      ['xingqiu', 'zhongli', 'bennett'],
      ['mona', 'diluc', 'fischl'],
      { hydro: 3 },
      { pyro: 3, geo: 1 },
    );
    fsState.player.characters[0].hp = 5;
    fsState.player.characters[0].aura = 'hydro';
    fsState.opponent.combatStatus.fastSwitchReady = true;

    const fsThreat = computeOpponentThreat(fsState, 'player', cardDb);
    expect(fsThreat.level).toBe('lethal');
    expect(fsThreat.lethalRisk).toBe(true);
    expect(fsThreat.estimatedMaxDamage).toBe(5);
    expect(fsThreat.reason).toContain('Fast Switch');

    // 3. Frozen opponent active character with no fast switch -> no threat
    const frozenOppState = makeState(
      ['xingqiu', 'zhongli', 'bennett'],
      ['diluc', 'fischl', 'mona'],
      { hydro: 3 },
      { pyro: 6 },
    );
    frozenOppState.opponent.characters[0].frozen = true;
    const frozenThreat = computeOpponentThreat(frozenOppState, 'player', cardDb);
    expect(frozenThreat.level).toBe('none');
    expect(frozenThreat.estimatedMaxDamage).toBe(0);
    expect(frozenThreat.lethalRisk).toBe(false);

    // 4. Opponent already ended round, but has Guoba threatening End-Phase Vaporize KO (4 DMG vs 4 HP)
    const summonThreatState = makeState(
      ['xingqiu', 'zhongli', 'bennett'],
      ['xiangling', 'fischl', 'mona'],
      { hydro: 3 },
      { pyro: 6 },
    );
    summonThreatState.opponent.hasEndedRound = true;
    summonThreatState.player.characters[0].hp = 4;
    summonThreatState.player.characters[0].aura = 'hydro';
    summonThreatState.opponent.summons.push(
      createSummonFromSpec({
        id: 'guoba',
        name: 'Guoba',
        element: 'pyro',
        damage: 2,
        usages: 2,
      }),
    );

    const epThreat = computeOpponentThreat(summonThreatState, 'player', cardDb);
    expect(epThreat.level).toBe('lethal');
    expect(epThreat.lethalRisk).toBe(true);
    expect(epThreat.estimatedMaxDamage).toBe(4);
  });

  it('penalizes leaving low-HP active exposed when a safer shield/switch line exists', () => {
    const state = makeState(
      ['xingqiu', 'zhongli', 'bennett'],
      ['diluc', 'mona', 'fischl'],
      { hydro: 2, geo: 1 },
      { pyro: 3 },
      ['lotus_flower_crisp'],
    );
    state.player.characters[0].hp = 4;
    state.player.characters[0].aura = 'hydro';

    // With 2 Hydro + 1 Geo, player cannot cast Xingqiu's 3-Hydro skill anyway,
    // and staying on 4-HP Xingqiu with Hydro aura gets Vaporize-KO'd by Diluc (5 DMG).
    // Solver must pick a line that avoids lethal exposure (Lotus Flower Crisp or Switch to Zhongli).
    const lines = solveRound(state, cardDb, { preset: 'balanced' });
    expect(lines.length).toBeGreaterThan(0);
    expect(lines[0].threat.lethalRisk).toBe(false);
    expect(lines[0].threat.level).not.toBe('lethal');
  });
});

describe('4. Roll Phase Reroll Advisor', () => {
  function assertDicePartitionInvariant(state: GameState, advice: ReturnType<typeof adviseRerolls>): void {
    const pool = state.player.dice;
    for (const d of DICE_TYPES) {
      expect(advice.keep[d]).toBeGreaterThanOrEqual(0);
      expect(advice.reroll[d]).toBeGreaterThanOrEqual(0);
      expect(advice.keep[d] + advice.reroll[d]).toBe(pool[d]);
    }
    expect(advice.keepCount).toBe(countTotalDice(advice.keep));
    expect(advice.rerollCount).toBe(countTotalDice(advice.reroll));
    expect(advice.keepCount + advice.rerollCount).toBe(countTotalDice(pool));
    expect(advice.keep.omni).toBe(pool.omni);
    expect(advice.reroll.omni).toBe(0);
  }

  it('always keeps Omni and active element while rerolling unrelated off-element dice', () => {
    const state = makeState(
      ['diluc', 'xingqiu', 'bennett'],
      ['nahida', 'fischl', 'keqing'],
      { omni: 2, pyro: 2, anemo: 2, geo: 1, dendro: 1 },
      {},
      ['leave_it_to_me'],
    );

    const advice = adviseRerolls(state, cardDb);
    assertDicePartitionInvariant(state, advice);

    expect(advice.keep).toEqual(createDicePool({ omni: 2, pyro: 2 }));
    expect(advice.reroll).toEqual(createDicePool({ anemo: 2, geo: 1, dendro: 1 }));
    expect(advice.targetElements[0]).toBe('pyro');
    expect(advice.reason.length).toBeGreaterThan(0);
  });

  it('keeps matching piles for playable anySame hand cards like Paimon and respects preferredTargetElements', () => {
    // Diluc active (Pyro), has Paimon (anySame: 3) in hand, rolled 2 Omni + 1 Pyro + 3 Geo + 2 Anemo
    // Active support dice = 2 omni + 1 pyro = 3 >= 2, so should keep 3 Geo for Paimon and reroll 2 Anemo!
    const state = makeState(
      ['diluc', 'xingqiu', 'bennett'],
      ['nahida', 'fischl', 'keqing'],
      { omni: 2, pyro: 1, geo: 3, anemo: 2 },
      {},
      ['paimon'],
    );

    const advice = adviseRerolls(state, cardDb);
    assertDicePartitionInvariant(state, advice);
    expect(advice.keep.omni).toBe(2);
    expect(advice.keep.pyro).toBe(1);
    expect(advice.keep.geo).toBe(3);
    expect(advice.reroll.anemo).toBe(2);

    // Explicit preferredTargetElements overrides primary focus
    const prefAdvice = adviseRerolls(state, cardDb, ['hydro']);
    assertDicePartitionInvariant(state, prefAdvice);
    expect(prefAdvice.targetElements[0]).toBe('hydro');
  });

  it('handles empty dice pools and frozen active escape swaps cleanly', () => {
    const emptyState = makeState(
      ['diluc', 'xingqiu', 'bennett'],
      ['nahida', 'fischl', 'keqing'],
      {},
    );
    const emptyAdvice = adviseRerolls(emptyState, cardDb);
    assertDicePartitionInvariant(emptyState, emptyAdvice);
    expect(emptyAdvice.keepCount).toBe(0);
    expect(emptyAdvice.rerollCount).toBe(0);

    // Active Diluc is Frozen -> advisor keeps standby Xingqiu's Hydro dice for escape swap
    const frozenState = makeState(
      ['diluc', 'xingqiu', 'bennett'],
      ['kamisato_ayaka', 'mona', 'ganyu'],
      { omni: 1, pyro: 1, hydro: 3, geo: 3 },
    );
    frozenState.player.characters[0].frozen = true;
    const frozenAdvice = adviseRerolls(frozenState, cardDb);
    assertDicePartitionInvariant(frozenState, frozenAdvice);
    expect(frozenAdvice.keep.hydro).toBe(3);
    expect(frozenAdvice.reroll.geo).toBe(3);
  });
});

describe('5. Solver Worker Request Handler', () => {
  it('returns ranked deterministic lines with matching request ID and handles terminal states', () => {
    const state = createMatchStateFromPreset(STARTER_PRESETS[0], cardDb);

    const res1 = handleSolverWorkerRequest({
      id: 42,
      state,
      cardDb,
      options: { preset: 'balanced', maxResults: 5 },
    });
    const res2 = handleSolverWorkerRequest({
      id: 42,
      state,
      cardDb,
      options: { preset: 'balanced', maxResults: 5 },
    });

    expect(res1.id).toBe(42);
    expect(res1.error).toBeUndefined();
    expect(res1.durationMs).toBeGreaterThanOrEqual(0);
    expect(res1.lines.length).toBeGreaterThanOrEqual(1);
    expect(res1.lines.length).toBeLessThanOrEqual(5);

    // Lines are sorted descending by score
    for (let i = 1; i < res1.lines.length; i += 1) {
      expect(res1.lines[i - 1].score).toBeGreaterThanOrEqual(res1.lines[i].score);
    }

    // Deterministic across runs
    expect(res1.lines.map((l) => ({ id: l.id, score: l.score, labels: l.steps.map((s) => s.label) }))).toEqual(
      res2.lines.map((l) => ({ id: l.id, score: l.score, labels: l.steps.map((s) => s.label) })),
    );

    // Terminal state returns empty lines cleanly
    const finishedState: GameState = { ...state, winner: 'player' };
    const resDone = handleSolverWorkerRequest({
      id: 99,
      state: finishedState,
      cardDb,
    });
    expect(resDone.id).toBe(99);
    expect(resDone.error).toBeUndefined();
    expect(resDone.lines).toEqual([]);
  });
});
