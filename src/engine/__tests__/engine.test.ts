import { describe, expect, it } from 'vitest';
import {
  applyTuning,
  canPayCost,
  canTune,
  getEffectiveSkillCost,
  getEffectiveSwitchCost,
  payCost,
} from '../costs.ts';
import {
  BURNING_FLAME_ID,
  consumeDendroStatuses,
  createBurningFlameSummon,
  resolveElementalReaction,
} from '../reactions.ts';
import { applyAction, getLegalActions, resolveEndPhase } from '../reducer.ts';
import {
  countTotalDice,
  createDicePool,
  createInitialGameState,
  createSummonFromSpec,
  createSupportFromSpec,
  type ActionCard,
  type CardDatabase,
  type CharacterCard,
  type DiceType,
  type Element,
  type GameState,
  type SkillSpec,
} from '../types.ts';

function makeSkill(overrides: Partial<SkillSpec> & Pick<SkillSpec, 'id' | 'name' | 'type' | 'damage' | 'damageElement'>): SkillSpec {
  return {
    cost: { matching: 1 },
    energyGain: 1,
    description: overrides.name,
    ...overrides,
  };
}

function makeCharacter(
  id: string,
  name: string,
  element: Element,
  skills?: [SkillSpec, SkillSpec, SkillSpec],
): CharacterCard {
  const defaultSkills: [SkillSpec, SkillSpec, SkillSpec] = skills ?? [
    makeSkill({
      id: `${id}_na`,
      name: `${name} Normal`,
      type: 'normal',
      cost: { matching: 1, unaligned: 2 },
      damage: 2,
      damageElement: 'physical',
      energyGain: 1,
    }),
    makeSkill({
      id: `${id}_e`,
      name: `${name} Skill`,
      type: 'skill',
      cost: { matching: 3 },
      damage: 3,
      damageElement: element,
      energyGain: 1,
    }),
    makeSkill({
      id: `${id}_q`,
      name: `${name} Burst`,
      type: 'burst',
      cost: { matching: 3, energy: 2 },
      damage: 5,
      damageElement: element,
      energyGain: 0,
    }),
  ];

  return {
    id,
    name,
    element,
    weapon: 'sword',
    maxHp: 10,
    maxEnergy: 2,
    skills: defaultSkills,
  };
}

function createTestFixtures(): {
  cardDb: CardDatabase;
  chars: Record<Element, CharacterCard>;
  piercer: CharacterCard;
  actions: Record<string, ActionCard>;
} {
  const chars: Record<Element, CharacterCard> = {
    pyro: makeCharacter('char_pyro', 'Pyro Hero', 'pyro'),
    hydro: makeCharacter('char_hydro', 'Hydro Hero', 'hydro'),
    cryo: makeCharacter('char_cryo', 'Cryo Hero', 'cryo'),
    electro: makeCharacter('char_electro', 'Electro Hero', 'electro'),
    anemo: makeCharacter('char_anemo', 'Anemo Hero', 'anemo'),
    geo: makeCharacter('char_geo', 'Geo Hero', 'geo'),
    dendro: makeCharacter('char_dendro', 'Dendro Hero', 'dendro'),
  };

  const piercer = makeCharacter('char_piercer', 'Cryo Archer', 'cryo', [
    makeSkill({
      id: 'piercer_na',
      name: 'Frostflake Arrow',
      type: 'normal',
      cost: { matching: 1 },
      damage: 2,
      damageElement: 'cryo',
      piercingAllStandby: 2,
      energyGain: 1,
    }),
    makeSkill({
      id: 'piercer_e',
      name: 'Ice Lotus',
      type: 'skill',
      cost: { matching: 3 },
      damage: 1,
      damageElement: 'cryo',
      shieldGain: 2,
      energyGain: 1,
    }),
    makeSkill({
      id: 'piercer_q',
      name: 'Celestial Shower',
      type: 'burst',
      cost: { matching: 3, energy: 2 },
      damage: 2,
      damageElement: 'cryo',
      energyGain: 0,
    }),
  ]);

  const actions: Record<string, ActionCard> = {
    leave_it_to_me: {
      id: 'leave_it_to_me',
      name: 'Leave It to Me!',
      category: 'event',
      cost: {},
      isFastAction: true,
      description: 'Next switch is a Fast Action.',
      effect: { type: 'fastSwitch' },
    },
    changing_shifts: {
      id: 'changing_shifts',
      name: 'Changing Shifts',
      category: 'event',
      cost: {},
      isFastAction: true,
      description: 'Next switch costs 1 less die.',
      effect: { type: 'switchDiscount', amount: 1 },
    },
    katheryne: {
      id: 'katheryne',
      name: 'Katheryne',
      category: 'support',
      cost: { unaligned: 2 },
      isFastAction: true,
      description: 'Once per round, switching characters is a Fast Action.',
      effect: {
        type: 'supportEffect',
        supportSpec: {
          id: 'sup_katheryne',
          name: 'Katheryne',
          kind: 'fast_switch_once_per_round',
          value: 1,
        },
      },
    },
    dawn_winery: {
      id: 'dawn_winery',
      name: 'Dawn Winery',
      category: 'support',
      cost: { anySame: 2 },
      isFastAction: true,
      description: 'Once per round, switching characters costs 1 fewer die.',
      effect: {
        type: 'supportEffect',
        supportSpec: {
          id: 'sup_dawn_winery',
          name: 'Dawn Winery',
          kind: 'switch_discount_once_per_round',
          value: 1,
        },
      },
    },
    bestest_companion: {
      id: 'bestest_companion',
      name: 'The Bestest Travel Companion!',
      category: 'event',
      cost: { anySame: 2 },
      isFastAction: true,
      description: 'Convert 2 same dice into 2 Omni dice.',
      effect: { type: 'gainOmni', count: 2 },
    },
    sweet_madame: {
      id: 'sweet_madame',
      name: 'Sweet Madame',
      category: 'food',
      cost: {},
      isFastAction: true,
      description: 'Heal target character for 1 HP.',
      effect: { type: 'heal', amount: 1, target: 'selected', satiate: true },
    },
    lotus_flower_crisp: {
      id: 'lotus_flower_crisp',
      name: 'Lotus Flower Crisp',
      category: 'food',
      cost: { unaligned: 1 },
      isFastAction: true,
      description: 'Target takes -3 DMG on next hit this round.',
      effect: { type: 'damageReduction', amount: 3, usages: 1, target: 'selected' },
    },
    paimon: {
      id: 'paimon',
      name: 'Paimon',
      category: 'support',
      cost: { anySame: 3 },
      isFastAction: true,
      description: 'Create 2 Omni dice at start of next 2 rounds.',
      effect: {
        type: 'supportEffect',
        supportSpec: {
          id: 'sup_paimon',
          name: 'Paimon',
          kind: 'round_start_omni',
          usages: 2,
          value: 2,
        },
      },
    },
  };

  const cardDb: CardDatabase = {
    characters: {
      ...Object.fromEntries(Object.values(chars).map((c) => [c.id, c])),
      [piercer.id]: piercer,
    },
    actions,
  };

  return { cardDb, chars, piercer, actions };
}

function makeBattleState(
  pTeam: [CharacterCard, CharacterCard, CharacterCard],
  oTeam: [CharacterCard, CharacterCard, CharacterCard],
  playerDice: Partial<Record<DiceType, number>> = { omni: 8 },
  opponentDice: Partial<Record<DiceType, number>> = { omni: 8 },
  playerHand: string[] = [],
): GameState {
  return createInitialGameState(pTeam, oTeam, {
    round: 1,
    activePlayer: 'player',
    playerOptions: { dice: playerDice, hand: playerHand },
    opponentOptions: { dice: opponentDice },
  });
}

describe('1. Elemental Reactions & Shatter', () => {
  it('resolves Vaporize (+2 DMG) symmetrically and clears aura', () => {
    const r1 = resolveElementalReaction('hydro', 'pyro');
    expect(r1.reaction).toBe('vaporize');
    expect(r1.bonusDamage).toBe(2);
    expect(r1.newAura).toBeNull();

    const r2 = resolveElementalReaction('pyro', 'hydro');
    expect(r2.reaction).toBe('vaporize');
    expect(r2.bonusDamage).toBe(2);
    expect(r2.newAura).toBeNull();
  });

  it('resolves Melt (+2 DMG) symmetrically and clears aura', () => {
    const r1 = resolveElementalReaction('cryo', 'pyro');
    expect(r1.reaction).toBe('melt');
    expect(r1.bonusDamage).toBe(2);
    expect(r1.newAura).toBeNull();

    const r2 = resolveElementalReaction('pyro', 'cryo');
    expect(r2.reaction).toBe('melt');
    expect(r2.bonusDamage).toBe(2);
    expect(r2.newAura).toBeNull();
  });

  it('resolves Overloaded (+2 DMG + forced switch to next alive opponent character)', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.pyro, chars.hydro, chars.cryo],
      [chars.electro, chars.geo, chars.dendro],
      { pyro: 3 },
    );
    state.opponent.characters[0].aura = 'electro';

    const res = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(res.legal).toBe(true);
    expect(res.reactionsTriggered).toEqual(['overloaded']);
    // 3 base Pyro DMG + 2 Overloaded = 5 DMG
    expect(res.totalDamage).toBe(5);
    expect(res.state.opponent.characters[0].hp).toBe(5);
    expect(res.state.opponent.characters[0].aura).toBeNull();
    // Forced switch from index 0 to index 1
    expect(res.state.opponent.activeIndex).toBe(1);
  });

  it('does not double-switch on Overloaded KO and skips dead standby when forcing switch', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.pyro, chars.hydro, chars.cryo],
      [chars.electro, chars.geo, chars.dendro],
      { pyro: 6 },
    );
    state.opponent.characters[0].aura = 'electro';
    state.opponent.characters[1].alive = false;
    state.opponent.characters[1].hp = 0;

    // Non-KO forced switch skips dead index 1 -> switches to index 2
    const res1 = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(res1.state.opponent.activeIndex).toBe(2);

    // KO via Overloaded: auto-switches once to index 2, no double switch back
    state.opponent.characters[0].hp = 4;
    const res2 = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(res2.kos).toBe(1);
    expect(res2.state.opponent.characters[0].alive).toBe(false);
    expect(res2.state.opponent.activeIndex).toBe(2);
  });

  it('resolves Superconduct (+1 DMG + 1 Piercing DMG to standby characters, bypassing shields)', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.cryo, chars.pyro, chars.hydro],
      [chars.electro, chars.geo, chars.dendro],
      { cryo: 3 },
    );
    state.opponent.characters[0].aura = 'electro';
    // Opponent has shield, which absorbs active non-piercing hit only; standby piercing bypasses shields
    state.opponent.combatStatus.shield = 2;

    const res = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(res.legal).toBe(true);
    expect(res.reactionsTriggered).toEqual(['superconduct']);
    // Active takes 3 + 1 = 4, minus 2 shield = 2 HP lost (8 HP left)
    expect(res.state.opponent.characters[0].hp).toBe(8);
    expect(res.state.opponent.combatStatus.shield).toBe(0);
    // Standby characters each take 1 Piercing DMG
    expect(res.state.opponent.characters[1].hp).toBe(9);
    expect(res.state.opponent.characters[2].hp).toBe(9);
    expect(res.totalDamage).toBe(4);
  });

  it('resolves Electro-Charged (+1 DMG + 1 Piercing DMG to standby characters)', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.electro, chars.pyro, chars.cryo],
      [chars.hydro, chars.geo, chars.dendro],
      { electro: 3 },
    );
    state.opponent.characters[0].aura = 'hydro';

    const res = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(res.legal).toBe(true);
    expect(res.reactionsTriggered).toEqual(['electro_charged']);
    // Active: 3 + 1 = 4 DMG -> 6 HP; Standby: 1 Piercing DMG each -> 9 HP
    expect(res.state.opponent.characters[0].hp).toBe(6);
    expect(res.state.opponent.characters[1].hp).toBe(9);
    expect(res.state.opponent.characters[2].hp).toBe(9);
    expect(res.totalDamage).toBe(6);
  });

  it('resolves Frozen (+1 DMG + frozen lock until round end) and Shatter (+2 DMG on Physical/Pyro)', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.cryo, chars.pyro, chars.hydro],
      [chars.hydro, chars.geo, chars.dendro],
      { cryo: 3, pyro: 3, omni: 3 },
      { hydro: 6, omni: 2 },
    );
    state.opponent.characters[0].aura = 'hydro';

    // Cryo skill on Hydro aura -> Frozen
    const freezeRes = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(freezeRes.legal).toBe(true);
    expect(freezeRes.reactionsTriggered).toEqual(['frozen']);
    expect(freezeRes.totalDamage).toBe(4); // 3 + 1
    expect(freezeRes.state.opponent.characters[0].hp).toBe(6);
    expect(freezeRes.state.opponent.characters[0].frozen).toBe(true);
    expect(freezeRes.state.opponent.characters[0].aura).toBeNull();

    // Opponent turn: Frozen active character cannot USE_SKILL
    const frozenSkillAttempt = applyAction(
      freezeRes.state,
      { type: 'USE_SKILL', skillIndex: 1 },
      cardDb,
    );
    expect(frozenSkillAttempt.legal).toBe(false);

    // Non-Physical / Non-Pyro hit does NOT shatter
    const geoOnFrozen = resolveElementalReaction(null, 'geo', true);
    expect(geoOnFrozen.shatterTriggered).toBe(false);
    expect(geoOnFrozen.clearFrozen).toBe(false);
    expect(geoOnFrozen.bonusDamage).toBe(0);

    // Physical Shatter (+2 DMG and clears Frozen)
    const physShatter = resolveElementalReaction(null, 'physical', true);
    expect(physShatter.shatterTriggered).toBe(true);
    expect(physShatter.clearFrozen).toBe(true);
    expect(physShatter.bonusDamage).toBe(2);

    // Pyro Shatter via reducer (2 base + 2 Shatter = 4 DMG? Wait: Pyro skill is 3 base + 2 Shatter = 5 DMG)
    const afterOppEnd = applyAction(freezeRes.state, { type: 'END_ROUND' }, cardDb);
    // Switch player to Pyro (fast switch via direct status to stay on player turn)
    afterOppEnd.state.player.combatStatus.fastSwitchReady = true;
    const switchToPyro = applyAction(
      afterOppEnd.state,
      { type: 'SWITCH_CHARACTER', targetIndex: 1 },
      cardDb,
    );
    const pyroShatterRes = applyAction(
      switchToPyro.state,
      { type: 'USE_SKILL', skillIndex: 1 },
      cardDb,
    );
    expect(pyroShatterRes.legal).toBe(true);
    expect(pyroShatterRes.reactionsTriggered).toEqual(['shatter']);
    expect(pyroShatterRes.totalDamage).toBe(5); // 3 base Pyro + 2 Shatter
    expect(pyroShatterRes.state.opponent.characters[0].hp).toBe(1);
    expect(pyroShatterRes.state.opponent.characters[0].frozen).toBe(false);
    expect(pyroShatterRes.state.opponent.characters[0].aura).toBe('pyro');
  });

  it('resolves Swirl (spreads swirled aura + 1 elemental DMG to standby and chains reactions on standby)', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.anemo, chars.pyro, chars.hydro],
      [chars.pyro, chars.hydro, chars.cryo],
      { anemo: 3 },
    );
    state.opponent.characters[0].aura = 'pyro';
    state.opponent.characters[1].aura = 'hydro'; // Standby 1 will trigger Vaporize from Swirled Pyro!
    state.opponent.characters[2].aura = null; // Standby 2 receives Pyro aura + 1 DMG

    const res = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(res.legal).toBe(true);
    expect(res.reactionsTriggered).toEqual(['swirl', 'vaporize']);
    // Active takes 3 Anemo DMG -> 7 HP, aura cleared (Anemo never lingers)
    expect(res.state.opponent.characters[0].hp).toBe(7);
    expect(res.state.opponent.characters[0].aura).toBeNull();
    // Standby 1 takes 1 Pyro + 2 Vaporize = 3 DMG -> 7 HP, aura cleared
    expect(res.state.opponent.characters[1].hp).toBe(7);
    expect(res.state.opponent.characters[1].aura).toBeNull();
    // Standby 2 takes 1 Pyro DMG -> 9 HP, gains Pyro aura
    expect(res.state.opponent.characters[2].hp).toBe(9);
    expect(res.state.opponent.characters[2].aura).toBe('pyro');
    expect(res.totalDamage).toBe(7);
  });

  it('resolves Crystallize (+1 DMG + +1 Shield capped at 2)', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.geo, chars.pyro, chars.hydro],
      [chars.pyro, chars.hydro, chars.cryo],
      { geo: 9 },
    );
    state.opponent.hasEndedRound = true; // Keep turn on player for consecutive hits

    // Hit 1: Crystallize -> +1 shield (1)
    state.opponent.characters[0].aura = 'pyro';
    const r1 = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(r1.reactionsTriggered).toEqual(['crystallize']);
    expect(r1.totalDamage).toBe(4); // 3 + 1
    expect(r1.state.player.combatStatus.crystallizeShield).toBe(1);
    expect(r1.state.opponent.characters[0].aura).toBeNull();

    // Hit 2: Crystallize -> +1 shield (2)
    r1.state.opponent.characters[0].aura = 'hydro';
    const r2 = applyAction(r1.state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(r2.state.player.combatStatus.crystallizeShield).toBe(2);

    // Hit 3: Crystallize -> shield remains capped at 2
    r2.state.opponent.characters[0].aura = 'electro';
    const r3 = applyAction(r2.state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(r3.state.player.combatStatus.crystallizeShield).toBe(2);
  });

  it('resolves Burning (+1 DMG + summons Burning Flame dealing 1 Pyro DMG at End Phase)', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.pyro, chars.dendro, chars.hydro],
      [chars.dendro, chars.geo, chars.cryo],
      { pyro: 3 },
    );
    state.opponent.characters[0].aura = 'dendro';

    const res = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(res.legal).toBe(true);
    expect(res.reactionsTriggered).toEqual(['burning']);
    expect(res.totalDamage).toBe(4); // 3 + 1
    expect(res.state.opponent.characters[0].hp).toBe(6);
    expect(res.state.player.summons).toHaveLength(1);
    expect(res.state.player.summons[0].id).toBe(BURNING_FLAME_ID);
    expect(res.state.player.summons[0].usages).toBe(1);

    // End Phase ticks Burning Flame -> 1 Pyro DMG, applies Pyro aura, expires (0 usages)
    const endRes = resolveEndPhase(res.state, cardDb);
    expect(endRes.totalDamage).toBe(1);
    expect(endRes.state.opponent.characters[0].hp).toBe(5);
    expect(endRes.state.opponent.characters[0].aura).toBe('pyro');
    expect(endRes.state.player.summons).toHaveLength(0);
  });

  it('resolves Bloom (+1 DMG + Dendro Core +2 DMG on next Pyro/Electro hit)', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.hydro, chars.pyro, chars.electro],
      [chars.dendro, chars.geo, chars.cryo],
      { hydro: 3, pyro: 3, omni: 2 },
    );
    state.opponent.hasEndedRound = true;
    state.opponent.characters[0].aura = 'dendro';

    // Hydro hits Dendro -> Bloom
    const bloomRes = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(bloomRes.reactionsTriggered).toEqual(['bloom']);
    expect(bloomRes.totalDamage).toBe(4); // 3 + 1
    expect(bloomRes.state.player.combatStatus.dendroCore).toBe(1);

    // Non-Pyro/Electro hit does NOT consume Dendro Core
    const noConsume = consumeDendroStatuses(bloomRes.state.player.combatStatus, 'hydro');
    expect(noConsume.bonusDamage).toBe(0);
    expect(noConsume.dendroCoreConsumed).toBe(false);
    expect(noConsume.nextStatus.dendroCore).toBe(1);

    // Switch to Pyro and hit -> consumes Dendro Core for +2 DMG
    bloomRes.state.player.combatStatus.fastSwitchReady = true;
    const sw = applyAction(bloomRes.state, { type: 'SWITCH_CHARACTER', targetIndex: 1 }, cardDb);
    const pyroHit = applyAction(sw.state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(pyroHit.totalDamage).toBe(5); // 3 Pyro + 2 Dendro Core
    expect(pyroHit.state.player.combatStatus.dendroCore).toBe(0);
  });

  it('resolves Quicken (+1 DMG + Catalyzing Field +1 DMG on next 2 Electro/Dendro hits)', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.electro, chars.dendro, chars.pyro],
      [chars.geo, chars.hydro, chars.cryo],
      { electro: 12, dendro: 3 },
    );
    state.opponent.hasEndedRound = true;
    state.opponent.characters[0].aura = 'dendro';

    // Electro hits Dendro -> Quicken (creates Catalyzing Field with 2 usages)
    const qRes = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(qRes.legal).toBe(true);
    expect(qRes.reactionsTriggered).toEqual(['quicken']);
    expect(qRes.totalDamage).toBe(4); // 3 + 1
    expect(qRes.state.player.combatStatus.catalyzingField).toBe(2);

    // Pyro does NOT consume Catalyzing Field
    const pyroCheck = consumeDendroStatuses(qRes.state.player.combatStatus, 'pyro');
    expect(pyroCheck.bonusDamage).toBe(0);
    expect(pyroCheck.nextStatus.catalyzingField).toBe(2);

    // Electro hit 1 consumes 1 usage -> +1 DMG (3 + 1 = 4)
    const e1 = applyAction(qRes.state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(e1.legal).toBe(true);
    expect(e1.totalDamage).toBe(4);
    expect(e1.state.player.combatStatus.catalyzingField).toBe(1);

    // Electro hit 2 consumes final usage -> +1 DMG (3 + 1 = 4)
    e1.state.opponent.characters[0].hp = 10; // reset HP to verify exact bonus
    const e2 = applyAction(e1.state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(e2.legal).toBe(true);
    expect(e2.totalDamage).toBe(4);
    expect(e2.state.player.combatStatus.catalyzingField).toBe(0);

    // Electro hit 3 has no Catalyzing Field left -> base 3 DMG
    const e3 = applyAction(e2.state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(e3.legal).toBe(true);
    expect(e3.totalDamage).toBe(3);

    // Dendro hit also consumes Catalyzing Field for +1 DMG
    const dendroCons = consumeDendroStatuses(
      { ...qRes.state.player.combatStatus, catalyzingField: 1 },
      'dendro',
    );
    expect(dendroCons.bonusDamage).toBe(1);
    expect(dendroCons.catalyzingFieldConsumed).toBe(true);
    expect(dendroCons.nextStatus.catalyzingField).toBe(0);
  });

  it('enforces non-lingering Geo/Anemo auras and non-reacting Cryo + Dendro', () => {
    // Geo and Anemo never linger on a target with no aura
    expect(resolveElementalReaction(null, 'geo').newAura).toBeNull();
    expect(resolveElementalReaction(null, 'anemo').newAura).toBeNull();

    // Geo and Anemo do not react with Dendro and preserve Dendro aura
    const geoDendro = resolveElementalReaction('dendro', 'geo');
    expect(geoDendro.reaction).toBeNull();
    expect(geoDendro.bonusDamage).toBe(0);
    expect(geoDendro.newAura).toBe('dendro');

    const anemoDendro = resolveElementalReaction('dendro', 'anemo');
    expect(anemoDendro.reaction).toBeNull();
    expect(anemoDendro.swirlElement).toBeNull();
    expect(anemoDendro.newAura).toBe('dendro');

    // Cryo + Dendro do not react in either order
    const cryoOnDendro = resolveElementalReaction('dendro', 'cryo');
    expect(cryoOnDendro.reaction).toBeNull();
    expect(cryoOnDendro.bonusDamage).toBe(0);
    expect(cryoOnDendro.newAura).toBe('cryo');

    const dendroOnCryo = resolveElementalReaction('cryo', 'dendro');
    expect(dendroOnCryo.reaction).toBeNull();
    expect(dendroOnCryo.bonusDamage).toBe(0);
    expect(dendroOnCryo.newAura).toBe('dendro');

    // Physical does not apply or clear existing aura
    const physOnPyro = resolveElementalReaction('pyro', 'physical');
    expect(physOnPyro.reaction).toBeNull();
    expect(physOnPyro.newAura).toBe('pyro');
  });
});

describe('2. Dice & Cost Resolution', () => {
  it('pays matching costs using matching element first, then Omni fallback, without mutating input', () => {
    const pool = createDicePool({ pyro: 2, omni: 2, hydro: 1 });
    const res = payCost(pool, { matching: 3 }, 'pyro');

    expect(res.ok).toBe(true);
    expect(res.spent).toEqual(createDicePool({ pyro: 2, omni: 1 }));
    expect(res.remainingDice).toEqual(createDicePool({ omni: 1, hydro: 1 }));
    // Input pool must remain immutable
    expect(pool).toEqual(createDicePool({ pyro: 2, omni: 2, hydro: 1 }));

    // Fails cleanly when matching + omni < required
    const fail = payCost(pool, { matching: 5 }, 'pyro');
    expect(fail.ok).toBe(false);
    expect(fail.remainingDice).toEqual(pool);
  });

  it('greedily preserves active element and Omni when paying unaligned costs', () => {
    const pool = createDicePool({ pyro: 2, omni: 2, hydro: 1, cryo: 2 });
    // Pay 1 matching (pyro) + 2 unaligned -> should spend hydro:1 and cryo:1, preserving pyro:1 and omni:2
    const res = payCost(pool, { matching: 1, unaligned: 2 }, 'pyro');

    expect(res.ok).toBe(true);
    expect(res.spent).toEqual(createDicePool({ pyro: 1, hydro: 1, cryo: 1 }));
    expect(res.remainingDice).toEqual(createDicePool({ pyro: 1, cryo: 1, omni: 2 }));

    // When non-active dice are exhausted, spends active element before Omni
    const pool2 = createDicePool({ pyro: 2, omni: 2, geo: 1 });
    const res2 = payCost(pool2, { unaligned: 2 }, 'pyro');
    expect(res2.ok).toBe(true);
    expect(res2.spent).toEqual(createDicePool({ geo: 1, pyro: 1 }));
    expect(res2.remainingDice).toEqual(createDicePool({ pyro: 1, omni: 2 }));
  });

  it('resolves anySame (2-same-element) payment preferring non-active piles and minimizing Omni', () => {
    // Prefers non-active exact pile (cryo: 2) over active (pyro: 2) and larger non-active (hydro: 3)
    const pool1 = createDicePool({ pyro: 2, hydro: 3, cryo: 2, omni: 1 });
    const r1 = payCost(pool1, { anySame: 2 }, 'pyro');
    expect(r1.ok).toBe(true);
    expect(r1.spent).toEqual(createDicePool({ cryo: 2 }));
    expect(r1.remainingDice).toEqual(createDicePool({ pyro: 2, hydro: 3, omni: 1 }));

    // Uses Omni fallback when no element has 2 dice
    const pool2 = createDicePool({ pyro: 1, hydro: 1, omni: 1 });
    const r2 = payCost(pool2, { anySame: 2 }, 'pyro');
    expect(r2.ok).toBe(true);
    // Prefers non-active hydro:1 + omni:1 to preserve active pyro:1
    expect(r2.spent).toEqual(createDicePool({ hydro: 1, omni: 1 }));
    expect(r2.remainingDice).toEqual(createDicePool({ pyro: 1 }));

    // Fails when impossible to form 2 same dice
    const pool3 = createDicePool({ pyro: 1, hydro: 1, cryo: 1 });
    expect(canPayCost(pool3, { anySame: 2 }, 'pyro')).toBe(false);
  });

  it('validates energy in canPayCost and strict omni cost in payCost', () => {
    const pool = createDicePool({ pyro: 3, omni: 1 });
    expect(canPayCost(pool, { matching: 3, energy: 2 }, 'pyro', 1)).toBe(false);
    expect(canPayCost(pool, { matching: 3, energy: 2 }, 'pyro', 2)).toBe(true);

    expect(payCost(pool, { omni: 2 }, 'pyro').ok).toBe(false);
    expect(payCost(pool, { omni: 1 }, 'pyro').ok).toBe(true);
  });

  it('performs Elemental Tuning and rejects tuning Omni, active element, missing die, or empty hand', () => {
    const { cardDb, chars } = createTestFixtures();
    const dice = createDicePool({ pyro: 1, hydro: 2, omni: 2 });

    // Valid tune: hydro -> pyro
    expect(canTune(dice, 1, 'pyro', 'hydro')).toBe(true);
    const tuned = applyTuning(dice, 'pyro', 'hydro');
    expect(tuned.ok).toBe(true);
    expect(tuned.dice).toEqual(createDicePool({ pyro: 2, hydro: 1, omni: 2 }));

    // Reject tuning active element
    expect(canTune(dice, 1, 'pyro', 'pyro')).toBe(false);
    expect(applyTuning(dice, 'pyro', 'pyro').ok).toBe(false);

    // Reject tuning Omni die
    expect(canTune(dice, 1, 'pyro', 'omni')).toBe(false);
    expect(applyTuning(dice, 'pyro', 'omni').ok).toBe(false);

    // Reject when hand is empty or die count is 0
    expect(canTune(dice, 0, 'pyro', 'hydro')).toBe(false);
    expect(canTune(dice, 1, 'pyro', 'cryo')).toBe(false);

    // Full reducer action: discards 1 hand card + 1 off-element die -> +1 active element die (Fast Action)
    const state = makeBattleState(
      [chars.pyro, chars.hydro, chars.cryo],
      [chars.electro, chars.geo, chars.dendro],
      { hydro: 1, omni: 1 },
      { omni: 4 },
      ['sweet_madame'],
    );
    const tuneAction = applyAction(
      state,
      { type: 'ELEMENTAL_TUNING', handIndex: 0, dieToDiscard: 'hydro' },
      cardDb,
    );
    expect(tuneAction.legal).toBe(true);
    expect(tuneAction.state.player.hand).toHaveLength(0);
    expect(tuneAction.state.player.dice).toEqual(createDicePool({ pyro: 1, omni: 1 }));
    // Tuning is a Fast Action -> turn stays with player
    expect(tuneAction.state.activePlayer).toBe('player');

    // Reject tuning active element via reducer
    const badTune = applyAction(
      tuneAction.state,
      { type: 'ELEMENTAL_TUNING', handIndex: 0, dieToDiscard: 'pyro' },
      cardDb,
    );
    expect(badTune.legal).toBe(false);
  });

  it('handles Fast Switch and switch cost discounts (Leave It to Me!, Changing Shifts, Katheryne, Dawn Winery)', () => {
    const { cardDb, chars } = createTestFixtures();
    const baseState = makeBattleState(
      [chars.pyro, chars.hydro, chars.cryo],
      [chars.electro, chars.geo, chars.dendro],
      { pyro: 2, hydro: 2, geo: 2 },
      { omni: 4 },
      ['leave_it_to_me', 'changing_shifts', 'katheryne', 'dawn_winery'],
    );

    // 1. Leave It to Me! + Changing Shifts -> 0-cost Fast Switch (player keeps turn)
    const s1 = applyAction(baseState, { type: 'PLAY_CARD', cardId: 'leave_it_to_me' }, cardDb);
    const s2 = applyAction(s1.state, { type: 'PLAY_CARD', cardId: 'changing_shifts' }, cardDb);
    const eff1 = getEffectiveSwitchCost(s2.state.player);
    expect(eff1.isFastAction).toBe(true);
    expect(eff1.cost.unaligned).toBe(0);

    const diceBefore = countTotalDice(s2.state.player.dice);
    const sw1 = applyAction(s2.state, { type: 'SWITCH_CHARACTER', targetIndex: 1 }, cardDb);
    expect(sw1.legal).toBe(true);
    expect(sw1.state.player.activeIndex).toBe(1);
    expect(sw1.state.activePlayer).toBe('player'); // Fast Action kept turn!
    expect(countTotalDice(sw1.state.player.dice)).toBe(diceBefore); // 0 cost!
    expect(sw1.state.player.combatStatus.fastSwitchReady).toBe(false);
    expect(sw1.state.player.combatStatus.switchDiscount).toBe(0);

    // 2. Katheryne + Dawn Winery -> 0-cost Fast Switch once per round
    const s3 = applyAction(sw1.state, { type: 'PLAY_CARD', cardId: 'katheryne' }, cardDb);
    expect(s3.legal).toBe(true);
    const s4 = applyAction(s3.state, { type: 'PLAY_CARD', cardId: 'dawn_winery' }, cardDb);
    expect(s4.legal).toBe(true);
    const eff2 = getEffectiveSwitchCost(s4.state.player);
    expect(eff2.isFastAction).toBe(true);
    expect(eff2.katheryneSupportIndex).not.toBeNull();
    expect(eff2.cost.unaligned).toBe(0);
    expect(eff2.dawnWinerySupportIndex).not.toBeNull();

    const diceBefore2 = countTotalDice(s4.state.player.dice);
    const sw2 = applyAction(s4.state, { type: 'SWITCH_CHARACTER', targetIndex: 2 }, cardDb);
    expect(sw2.legal).toBe(true);
    expect(sw2.state.player.activeIndex).toBe(2);
    expect(sw2.state.activePlayer).toBe('player');
    expect(countTotalDice(sw2.state.player.dice)).toBe(diceBefore2);

    // Second switch in the same round: Katheryne & Dawn Winery already used -> Combat Action costing 1 die
    const eff3 = getEffectiveSwitchCost(sw2.state.player);
    expect(eff3.isFastAction).toBe(false);
    expect(eff3.cost.unaligned).toBe(1);

    sw2.state.player.dice = createDicePool({ geo: 1 });
    const sw3 = applyAction(sw2.state, { type: 'SWITCH_CHARACTER', targetIndex: 0 }, cardDb);
    expect(sw3.legal).toBe(true);
    expect(sw3.state.player.activeIndex).toBe(0);
    expect(sw3.state.activePlayer).toBe('opponent'); // Combat Action passed turn!
    expect(countTotalDice(sw3.state.player.dice)).toBe(0);

    // After End Phase, Katheryne and Dawn Winery reset `usedThisRound`
    const nextRound = resolveEndPhase(sw3.state, cardDb);
    const effNext = getEffectiveSwitchCost(nextRound.state.player);
    expect(effNext.isFastAction).toBe(true);
    expect(effNext.cost.unaligned).toBe(0);
  });

  it('computes artifact and normal-attack food skill discounts via getEffectiveSkillCost', () => {
    const { chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.pyro, chars.hydro, chars.cryo],
      [chars.electro, chars.geo, chars.dendro],
    );
    const active = state.player.characters[0];
    active.artifactCard = {
      cardId: 'crimson_witch',
      name: 'Crimson Witch',
      skillDiscount: 1,
      appliesTo: 'any',
      oncePerRound: true,
      usedThisRound: false,
      healOnSkill: 0,
      shieldOnRoundStart: 0,
    };
    active.normalAttackDiscount = 1;
    active.normalAttackDiscountUsages = 1;

    const effNa = getEffectiveSkillCost(state.player, active, chars.pyro.skills[0]);
    expect(effNa.usedArtifact).toBe(true);
    expect(effNa.usedNormalAttackFoodDiscount).toBe(true);
    // Original Normal Attack: 1 matching + 2 unaligned -> artifact -1 matching, food -1 unaligned => 0 matching + 1 unaligned
    expect(effNa.cost.matching).toBe(0);
    expect(effNa.cost.unaligned).toBe(1);
  });
});

describe('3. Reducer & End Phase', () => {
  it('absorbs non-Piercing DMG with shields (Crystallize first) while Piercing DMG bypasses shields', () => {
    const { cardDb, chars, piercer } = createTestFixtures();
    const state = makeBattleState(
      [piercer, chars.pyro, chars.hydro],
      [chars.electro, chars.geo, chars.dendro],
      { cryo: 3 },
    );
    state.opponent.combatStatus.crystallizeShield = 1;
    state.opponent.combatStatus.shield = 2;

    // Frostflake Arrow: 2 Cryo DMG to active (absorbed by 1 Crystallize + 1 regular Shield) + 2 Piercing to standby
    const res = applyAction(state, { type: 'USE_SKILL', skillIndex: 0 }, cardDb);
    expect(res.legal).toBe(true);
    expect(res.state.opponent.characters[0].hp).toBe(10); // fully absorbed
    expect(res.state.opponent.characters[0].aura).toBe('cryo'); // aura still applied
    expect(res.state.opponent.combatStatus.crystallizeShield).toBe(0);
    expect(res.state.opponent.combatStatus.shield).toBe(1); // 1 regular shield remains
    // Standby characters take 2 Piercing DMG each despite shields
    expect(res.state.opponent.characters[1].hp).toBe(8);
    expect(res.state.opponent.characters[2].hp).toBe(8);
  });

  it('hits original standby characters with piercingAllStandby even when primary hit KOs opponent active', () => {
    const { cardDb, chars, piercer } = createTestFixtures();
    const state = makeBattleState(
      [piercer, chars.pyro, chars.hydro],
      [chars.electro, chars.geo, chars.dendro],
      { cryo: 3 },
    );
    state.opponent.characters[0].hp = 2; // Primary 2 Cryo DMG will KO index 0

    const res = applyAction(state, { type: 'USE_SKILL', skillIndex: 0 }, cardDb);
    expect(res.legal).toBe(true);
    expect(res.kos).toBe(1);
    expect(res.state.opponent.characters[0].alive).toBe(false);
    expect(res.state.opponent.activeIndex).toBe(1);
    // Both original standby characters (1 and 2) MUST take 2 Piercing DMG
    expect(res.state.opponent.characters[1].hp).toBe(8);
    expect(res.state.opponent.characters[2].hp).toBe(8);
  });

  it('blocks Frozen character from USE_SKILL while allowing switch, tuning, cards, and end round', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.pyro, chars.hydro, chars.cryo],
      [chars.electro, chars.geo, chars.dendro],
      { pyro: 3, hydro: 2 },
      { omni: 4 },
      ['sweet_madame'],
    );
    state.player.characters[0].frozen = true;
    state.player.characters[0].hp = 7;

    // USE_SKILL rejected & omitted from getLegalActions
    const skillRes = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(skillRes.legal).toBe(false);
    const legal = getLegalActions(state, cardDb);
    expect(legal.some((a) => a.type === 'USE_SKILL')).toBe(false);
    expect(legal.some((a) => a.type === 'SWITCH_CHARACTER')).toBe(true);
    expect(legal.some((a) => a.type === 'ELEMENTAL_TUNING')).toBe(true);
    expect(legal.some((a) => a.type === 'END_ROUND')).toBe(true);

    // Can play card (heal)
    const cardRes = applyAction(
      state,
      { type: 'PLAY_CARD', cardId: 'sweet_madame', targetCharacterIndex: 0 },
      cardDb,
    );
    expect(cardRes.legal).toBe(true);
    expect(cardRes.state.player.characters[0].hp).toBe(8);

    // Can tune
    const tuneRes = applyAction(
      state,
      { type: 'ELEMENTAL_TUNING', handIndex: 0, dieToDiscard: 'hydro' },
      cardDb,
    );
    expect(tuneRes.legal).toBe(true);

    // Can switch out
    const swRes = applyAction(state, { type: 'SWITCH_CHARACTER', targetIndex: 1 }, cardDb);
    expect(swRes.legal).toBe(true);
    expect(swRes.state.player.activeIndex).toBe(1);

    // Can end round
    const endRes = applyAction(state, { type: 'END_ROUND' }, cardDb);
    expect(endRes.legal).toBe(true);
    expect(endRes.state.player.hasEndedRound).toBe(true);
  });

  it('auto-switches on KO and detects winner when all 3 opponent characters are KO-d', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.pyro, chars.hydro, chars.cryo],
      [chars.electro, chars.geo, chars.dendro],
      { pyro: 9 },
    );
    state.opponent.hasEndedRound = true;
    state.opponent.characters[0].hp = 3;
    state.opponent.characters[1].hp = 3;
    state.opponent.characters[2].hp = 3;

    // KO 1 -> auto-switch to index 1
    const k1 = applyAction(state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(k1.kos).toBe(1);
    expect(k1.state.opponent.characters[0].alive).toBe(false);
    expect(k1.state.opponent.activeIndex).toBe(1);
    expect(k1.state.winner).toBeNull();

    // KO 2 -> auto-switch to index 2
    const k2 = applyAction(k1.state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(k2.kos).toBe(1);
    expect(k2.state.opponent.characters[1].alive).toBe(false);
    expect(k2.state.opponent.activeIndex).toBe(2);
    expect(k2.state.winner).toBeNull();

    // KO 3 -> player wins; subsequent actions illegal
    const k3 = applyAction(k2.state, { type: 'USE_SKILL', skillIndex: 1 }, cardDb);
    expect(k3.kos).toBe(1);
    expect(k3.state.opponent.characters[2].alive).toBe(false);
    expect(k3.state.winner).toBe('player');

    const postWin = applyAction(k3.state, { type: 'END_ROUND' }, cardDb);
    expect(postWin.legal).toBe(false);
    expect(getLegalActions(k3.state, cardDb)).toEqual([]);
  });

  it('resolves End Phase: priority-ordered summon ticks, reactions, usage decrement/removal, clears frozen, advances round & transfers priority', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.pyro, chars.hydro, chars.cryo],
      [chars.electro, chars.geo, chars.dendro],
      { omni: 2 },
      { omni: 2 },
    );

    // Opponent ends round first -> opponent gets First-Player Priority for End Phase & Round 2!
    state.activePlayer = 'opponent';
    state.player.characters[0].hp = 2; // Opponent's summon will KO player's active if opponent ticks first
    state.player.characters[0].frozen = true;
    state.opponent.characters[0].hp = 10;
    state.opponent.characters[0].aura = 'hydro';

    // Opponent has a 2-DMG Electro summon (1 usage -> should expire)
    state.opponent.summons.push(
      createSummonFromSpec({
        id: 'oz',
        name: 'Oz',
        element: 'electro',
        damage: 2,
        usages: 1,
      }),
    );
    // Player has a 2-DMG Pyro summon (2 usages -> should decrement to 1 and trigger Vaporize on opponent's Hydro aura!)
    state.player.summons.push(
      createSummonFromSpec({
        id: 'guoba',
        name: 'Guoba',
        element: 'pyro',
        damage: 2,
        usages: 2,
      }),
    );

    // Opponent ends round -> claims firstPlayerNextRound = 'opponent'
    const oppEnd = applyAction(state, { type: 'END_ROUND' }, cardDb);
    expect(oppEnd.legal).toBe(true);
    expect(oppEnd.state.firstPlayerNextRound).toBe('opponent');
    expect(oppEnd.state.activePlayer).toBe('player');
    expect(oppEnd.state.round).toBe(1);

    // Player ends round -> triggers automatic End Phase!
    const bothEnd = applyAction(oppEnd.state, { type: 'END_ROUND' }, cardDb);
    expect(bothEnd.legal).toBe(true);

    // Verify priority order: opponent's Oz ticked BEFORE player's Guoba
    const damageEvents = bothEnd.events.filter((e) => e.kind === 'damage');
    expect(damageEvents[0].actor).toBe('opponent');
    expect(damageEvents[1].actor).toBe('player');

    // Opponent's Oz KO'd player[0] (2 HP), auto-switched player to index 1, and Oz expired (0 usages)
    expect(bothEnd.state.player.characters[0].alive).toBe(false);
    expect(bothEnd.state.player.activeIndex).toBe(1);
    expect(bothEnd.state.opponent.summons).toHaveLength(0);

    // Player's Guoba triggered Vaporize (2 + 2 = 4 DMG -> 6 HP) and decremented to 1 usage
    expect(bothEnd.reactionsTriggered).toContain('vaporize');
    expect(bothEnd.state.opponent.characters[0].hp).toBe(6);
    expect(bothEnd.state.player.summons).toHaveLength(1);
    expect(bothEnd.state.player.summons[0].usages).toBe(1);

    // Frozen cleared, round advanced to 2, activePlayer transferred to 'opponent' (first-player priority)
    expect(bothEnd.state.player.characters.every((c) => !c.frozen)).toBe(true);
    expect(bothEnd.state.round).toBe(2);
    expect(bothEnd.state.activePlayer).toBe('opponent');
    expect(bothEnd.state.firstPlayerNextRound).toBeNull();
    expect(bothEnd.state.player.hasEndedRound).toBe(false);
    expect(bothEnd.state.opponent.hasEndedRound).toBe(false);
  });

  it('handles Burning triggered by End-Phase summons without double-ticking or dropping Burning Flame', () => {
    const { cardDb, chars } = createTestFixtures();

    // Case A: Pyro summon hits Dendro aura during End Phase -> Burning Flame spawns and survives for next round (does not tick same End Phase)
    const stateA = makeBattleState(
      [chars.pyro, chars.dendro, chars.hydro],
      [chars.dendro, chars.geo, chars.cryo],
    );
    stateA.opponent.characters[0].aura = 'dendro';
    stateA.player.summons.push(
      createSummonFromSpec({
        id: 'guoba',
        name: 'Guoba',
        element: 'pyro',
        damage: 2,
        usages: 2,
      }),
    );

    const resA = resolveEndPhase(stateA, cardDb);
    expect(resA.reactionsTriggered).toEqual(['burning']);
    // Only Guoba's 2 + 1 Burning = 3 DMG this End Phase (Burning Flame must NOT tick immediately)
    expect(resA.totalDamage).toBe(3);
    expect(resA.state.opponent.characters[0].hp).toBe(7);
    expect(resA.state.player.summons.map((s) => s.id)).toEqual(['guoba', BURNING_FLAME_ID]);
    expect(resA.state.player.summons.find((s) => s.id === BURNING_FLAME_ID)?.usages).toBe(1);

    // Case B: Existing Burning Flame (1 usage) expires, then Dendro summon triggers Burning on that Pyro aura -> fresh Burning Flame persists!
    const stateB = makeBattleState(
      [chars.pyro, chars.dendro, chars.hydro],
      [chars.geo, chars.hydro, chars.cryo],
    );
    stateB.player.summons.push(
      createBurningFlameSummon(),
      createSummonFromSpec({
        id: 'cuilein',
        name: 'Cuilein-Anbar',
        element: 'dendro',
        damage: 2,
        usages: 2,
      }),
    );

    const resB = resolveEndPhase(stateB, cardDb);
    // Burning Flame deals 1 Pyro DMG (applies Pyro aura, expires) + Cuilein deals 2 + 1 Burning = 3 DMG (spawns fresh Burning Flame)
    expect(resB.reactionsTriggered).toEqual(['burning']);
    expect(resB.totalDamage).toBe(4);
    expect(resB.state.opponent.characters[0].hp).toBe(6);
    const remainingBf = resB.state.player.summons.find((s) => s.id === BURNING_FLAME_ID);
    expect(remainingBf).toBeDefined();
    expect(remainingBf?.usages).toBe(1);
  });

  it('resolves End-Phase and Round-Start support triggers (Favonius Cathedral, Paimon) without mutating input state', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.pyro, chars.hydro, chars.cryo],
      [chars.electro, chars.geo, chars.dendro],
      { omni: 0 },
    );
    state.player.characters[0].hp = 6;
    state.player.characters[0].frozen = true;
    state.player.supports.push(
      createSupportFromSpec('favonius_cathedral', {
        id: 'sup_cathedral',
        name: 'Favonius Cathedral',
        kind: 'end_phase_heal',
        usages: 2,
        value: 2,
      }),
      createSupportFromSpec('paimon', {
        id: 'sup_paimon',
        name: 'Paimon',
        kind: 'round_start_omni',
        usages: 2,
        value: 2,
      }),
    );

    const res = resolveEndPhase(state, cardDb);
    expect(res.legal).toBe(true);
    expect(res.state.player.characters[0].hp).toBe(8);
    expect(res.state.player.characters[0].frozen).toBe(false);
    expect(res.state.player.dice.omni).toBe(2);
    expect(res.state.round).toBe(2);

    // Original state must be untouched (immutability)
    expect(state.player.characters[0].hp).toBe(6);
    expect(state.player.characters[0].frozen).toBe(true);
    expect(state.player.dice.omni).toBe(0);
    expect(state.round).toBe(1);
  });

  it('hits original standby characters with summon piercingStandby when summon primary hit KOs opponent active', () => {
    const { cardDb, chars } = createTestFixtures();
    const state = makeBattleState(
      [chars.cryo, chars.pyro, chars.hydro],
      [chars.electro, chars.geo, chars.dendro],
    );
    state.opponent.characters[0].hp = 2; // Summon primary 2 Cryo DMG will KO index 0
    state.player.summons.push(
      createSummonFromSpec({
        id: 'sacred_cryo_pearl',
        name: 'Sacred Cryo Pearl',
        element: 'cryo',
        damage: 2,
        piercingStandby: 1,
        usages: 2,
      }),
    );

    const res = resolveEndPhase(state, cardDb);
    expect(res.kos).toBe(1);
    expect(res.state.opponent.characters[0].alive).toBe(false);
    expect(res.state.opponent.activeIndex).toBe(1);
    // Both original standby characters (1 and 2) take 1 Piercing DMG
    expect(res.state.opponent.characters[1].hp).toBe(9);
    expect(res.state.opponent.characters[2].hp).toBe(9);
  });
});
