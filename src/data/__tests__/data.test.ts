import { describe, expect, it } from 'vitest';
import { applyAction, resolveEndPhase } from '../../engine/reducer.ts';
import {
  countTotalDice,
  createInitialGameState,
  createSummonFromSpec,
  ELEMENTS,
  type ActionCard,
  type CharacterCard,
  type Element,
} from '../../engine/types.ts';
import { STARTER_ACTION_MAP, STARTER_ACTIONS } from '../actions.ts';
import { STARTER_CHARACTER_MAP, STARTER_CHARACTERS } from '../characters.ts';
import {
  buildCardDatabase,
  createMatchStateFromPreset,
  deleteCustomAction,
  deleteCustomCharacter,
  deleteTeamPreset,
  exportBundleToJson,
  importBundleFromJson,
  isValidActionCard,
  isValidCharacterCard,
  isValidTeamPreset,
  loadCustomActions,
  loadCustomCharacters,
  loadTeamPresets,
  STARTER_PRESETS,
  upsertCustomAction,
  upsertCustomCharacter,
  upsertTeamPreset,
  type CustomCardBundle,
  type TeamPreset,
} from '../storage.ts';

describe('Phase 3 Data: Starter Characters', () => {
  it('defines 18 valid starter characters across all 7 elements with 3-skill kits', () => {
    expect(STARTER_CHARACTERS).toHaveLength(18);
    expect(Object.keys(STARTER_CHARACTER_MAP)).toHaveLength(18);

    const seenIds = new Set<string>();
    const coveredElements = new Set<Element>();

    for (const char of STARTER_CHARACTERS) {
      expect(seenIds.has(char.id)).toBe(false);
      seenIds.add(char.id);
      expect(STARTER_CHARACTER_MAP[char.id]).toBe(char);
      expect(isValidCharacterCard(char)).toBe(true);

      coveredElements.add(char.element);
      expect(char.maxHp).toBe(10);
      expect(char.maxEnergy).toBeGreaterThanOrEqual(2);
      expect(char.maxEnergy).toBeLessThanOrEqual(3);

      expect(char.skills).toHaveLength(3);
      expect(char.skills[0].type).toBe('normal');
      expect(char.skills[1].type).toBe('skill');
      expect(char.skills[2].type).toBe('burst');
      expect(char.skills[2].cost.energy).toBe(char.maxEnergy);

      for (const skill of char.skills) {
        if (skill.summonSpec) {
          expect(skill.summonId).toBe(skill.summonSpec.id);
        }
      }
    }

    for (const el of ELEMENTS) {
      expect(coveredElements.has(el)).toBe(true);
    }
  });

  it('executes all 54 starter character skills cleanly via applyAction and resolveEndPhase', () => {
    const cardDb = buildCardDatabase();
    const oppTeam: [CharacterCard, CharacterCard, CharacterCard] = [
      STARTER_CHARACTER_MAP.zhongli,
      STARTER_CHARACTER_MAP.noelle,
      STARTER_CHARACTER_MAP.ningguang,
    ];

    for (const char of STARTER_CHARACTERS) {
      const pTeam: [CharacterCard, CharacterCard, CharacterCard] = [
        char,
        STARTER_CHARACTER_MAP.bennett,
        STARTER_CHARACTER_MAP.xingqiu,
      ];

      for (const skillIndex of [0, 1, 2] as const) {
        const state = createInitialGameState(pTeam, oppTeam, {
          round: 1,
          activePlayer: 'player',
          playerOptions: { dice: { omni: 8 } },
          opponentOptions: { dice: { omni: 8 } },
        });
        state.player.characters[0].energy = char.maxEnergy;
        state.player.characters[0].hp = 6; // allow heal skills to heal

        const res = applyAction(state, { type: 'USE_SKILL', skillIndex }, cardDb);
        expect(res.legal, `${char.id} skill[${skillIndex}] failed: ${res.error ?? ''}`).toBe(true);

        const endRes = resolveEndPhase(res.state, cardDb);
        expect(endRes.legal).toBe(true);
      }
    }
  });
});

describe('Phase 3 Data: Starter Action Cards', () => {
  it('defines 28 valid starter action cards with unique IDs', () => {
    expect(STARTER_ACTIONS).toHaveLength(28);
    expect(Object.keys(STARTER_ACTION_MAP)).toHaveLength(28);

    const seenIds = new Set<string>();
    for (const card of STARTER_ACTIONS) {
      expect(seenIds.has(card.id)).toBe(false);
      seenIds.add(card.id);
      expect(STARTER_ACTION_MAP[card.id]).toBe(card);
      expect(isValidActionCard(card)).toBe(true);
    }
  });

  it('executes all 28 starter action cards cleanly via applyAction without throwing', () => {
    const cardDb = buildCardDatabase();
    // Team covers claymore (diluc), bow (fischl), sword (xingqiu) for all weapon cards
    const pTeam: [CharacterCard, CharacterCard, CharacterCard] = [
      STARTER_CHARACTER_MAP.diluc, // claymore (index 0)
      STARTER_CHARACTER_MAP.fischl, // bow (index 1)
      STARTER_CHARACTER_MAP.xingqiu, // sword (index 2)
    ];
    const oTeam: [CharacterCard, CharacterCard, CharacterCard] = [
      STARTER_CHARACTER_MAP.nahida,
      STARTER_CHARACTER_MAP.keqing,
      STARTER_CHARACTER_MAP.mona,
    ];

    for (const card of STARTER_ACTIONS) {
      const state = createInitialGameState(pTeam, oTeam, {
        round: 1,
        activePlayer: 'player',
        playerOptions: {
          dice: { pyro: 3, hydro: 2, electro: 2, omni: 4 },
          hand: [card.id],
          summons: [
            createSummonFromSpec({
              id: 'test_friendly_summon',
              name: 'Friendly Oz',
              element: 'electro',
              damage: 1,
              usages: 2,
            }),
          ],
        },
        opponentOptions: {
          dice: { omni: 4 },
          summons: [
            createSummonFromSpec({
              id: 'test_opp_summon',
              name: 'Opposing Guoba',
              element: 'pyro',
              damage: 2,
              usages: 2,
            }),
          ],
        },
      });

      // Give standby characters energy for Calx's Arts and damage for heals
      state.player.characters[0].hp = 6;
      state.player.characters[1].energy = 2;
      state.player.characters[2].energy = 2;

      let targetCharacterIndex: 0 | 1 | 2 = 0;
      if (card.weaponType === 'bow') targetCharacterIndex = 1;
      if (card.weaponType === 'sword') targetCharacterIndex = 2;

      const res = applyAction(
        state,
        {
          type: 'PLAY_CARD',
          cardId: card.id,
          handIndex: 0,
          targetCharacterIndex,
          targetSummonIndex: 0,
        },
        cardDb,
      );

      expect(res.legal, `Action card "${card.id}" failed: ${res.error ?? ''}`).toBe(true);
      expect(res.state.player.hand).toHaveLength(0);

      // Verify End Phase also resolves cleanly with the card's effect/support active
      const endRes = resolveEndPhase(res.state, cardDb);
      expect(endRes.legal).toBe(true);
    }
  });
});

describe('Phase 3 Data: Storage, Presets & Bundle Import/Export', () => {
  const customChar: CharacterCard = {
    id: 'custom_kazuha',
    name: 'Kaedehara Kazuha',
    element: 'anemo',
    weapon: 'sword',
    maxHp: 10,
    maxEnergy: 2,
    isCustom: true,
    skills: [
      {
        id: 'kazuha_na',
        name: 'Garyuu Bladework',
        type: 'normal',
        cost: { element: 'anemo', matching: 1, unaligned: 2 },
        damage: 2,
        damageElement: 'physical',
        energyGain: 1,
        description: 'Deals 2 Physical DMG.',
      },
      {
        id: 'kazuha_e',
        name: 'Chihayaburu',
        type: 'skill',
        cost: { element: 'anemo', matching: 3 },
        damage: 3,
        damageElement: 'anemo',
        energyGain: 1,
        bonusEffects: [{ type: 'switchToNext' }],
        description: 'Deals 3 Anemo DMG and switches to next character.',
      },
      {
        id: 'kazuha_q',
        name: 'Kazuha Slash',
        type: 'burst',
        cost: { element: 'anemo', matching: 3, energy: 2 },
        damage: 3,
        damageElement: 'anemo',
        energyGain: 0,
        description: 'Deals 3 Anemo DMG.',
      },
    ],
  };

  const customAction: ActionCard = {
    id: 'custom_adeptus',
    name: "Adeptus' Temptation",
    category: 'food',
    cost: { unaligned: 2 },
    isFastAction: true,
    requiresTargetCharacter: true,
    isCustom: true,
    description: 'Target character deals +3 DMG on their next Elemental Burst.',
    effect: {
      type: 'damageBonus',
      amount: 3,
      usages: 1,
      skillTypes: ['burst'],
    },
  };

  const customPreset: TeamPreset = {
    id: 'preset_custom_kazuha',
    name: 'Kazuha National',
    description: 'Custom test preset',
    playerCharacters: ['custom_kazuha', 'xiangling', 'bennett'],
    opponentCharacters: ['diluc', 'xingqiu', 'mona'],
    playerHand: ['custom_adeptus', 'leave_it_to_me'],
    isBuiltIn: false,
  };

  it('builds CardDatabase with starters and custom overrides', () => {
    const baseDb = buildCardDatabase();
    const baseCharCount = Object.keys(baseDb.characters).length;
    const baseActionCount = Object.keys(baseDb.actions).length;
    expect(baseCharCount).toBeGreaterThanOrEqual(150);
    expect(baseActionCount).toBeGreaterThanOrEqual(400);

    const extendedDb = buildCardDatabase([customChar], [customAction]);
    expect(Object.keys(extendedDb.characters)).toHaveLength(baseCharCount + 1);
    expect(Object.keys(extendedDb.actions)).toHaveLength(baseActionCount + 1);
    expect(extendedDb.characters.custom_kazuha.isCustom).toBe(true);
    expect(extendedDb.actions.custom_adeptus.isCustom).toBe(true);

    // Override an existing starter card ID
    const customDiluc: CharacterCard = {
      ...STARTER_CHARACTER_MAP.diluc,
      name: 'Diluc (Custom)',
    };
    const overrideDb = buildCardDatabase([customDiluc]);
    expect(overrideDb.characters.diluc.name).toBe('Diluc (Custom)');
    expect(overrideDb.characters.diluc.isCustom).toBe(true);
  });

  it('bootstraps valid initial match states for all STARTER_PRESETS and rejects unknown IDs', () => {
    expect(STARTER_PRESETS).toHaveLength(5);
    const cardDb = buildCardDatabase();

    for (const preset of STARTER_PRESETS) {
      expect(isValidTeamPreset(preset)).toBe(true);
      const state = createMatchStateFromPreset(preset, cardDb);

      expect(state.round).toBe(1);
      expect(state.activePlayer).toBe('player');
      expect(state.winner).toBeNull();

      expect(state.player.characters.map((c) => c.cardId)).toEqual(
        preset.playerCharacters,
      );
      expect(state.opponent.characters.map((c) => c.cardId)).toEqual(
        preset.opponentCharacters,
      );
      expect(state.player.characters.every((c) => c.alive && c.hp === 10)).toBe(true);
      expect(state.opponent.characters.every((c) => c.alive && c.hp === c.maxHp)).toBe(true);

      // 8 rolled starter dice each (2 omni + 3 active + 2 second + 1 third)
      expect(countTotalDice(state.player.dice)).toBe(8);
      expect(countTotalDice(state.opponent.dice)).toBe(8);
      expect(state.player.dice.omni).toBe(2);
      expect(state.opponent.dice.omni).toBe(2);

      // Valid hand cards & deck count
      expect(state.player.hand).toEqual(preset.playerHand);
      expect(state.player.deckCount).toBe(30 - preset.playerHand.length);
      expect(state.opponent.hand.length).toBeGreaterThan(0);
    }

    // Custom preset works when custom cards are in cardDb
    const extendedDb = buildCardDatabase([customChar], [customAction]);
    const customMatch = createMatchStateFromPreset(customPreset, extendedDb);
    expect(customMatch.player.characters[0].cardId).toBe('custom_kazuha');
    expect(customMatch.player.hand).toContain('custom_adeptus');

    // Unknown character ID throws
    const brokenPreset: TeamPreset = {
      ...STARTER_PRESETS[0],
      id: 'broken',
      playerCharacters: ['nonexistent_hero', 'diluc', 'bennett'],
    };
    expect(() => createMatchStateFromPreset(brokenPreset, cardDb)).toThrow(
      /Unknown character card ID/,
    );
  });

  it('round-trips CustomCardBundle via exportBundleToJson and importBundleFromJson', () => {
    const bundle: CustomCardBundle = {
      version: 1,
      characters: [customChar],
      actions: [customAction],
      presets: [customPreset],
    };

    const json = exportBundleToJson(bundle);
    const imported = importBundleFromJson(json);

    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.bundle.version).toBe(1);
      expect(imported.bundle.characters).toHaveLength(1);
      expect(imported.bundle.characters[0].id).toBe('custom_kazuha');
      expect(imported.bundle.characters[0].isCustom).toBe(true);
      expect(imported.bundle.actions).toHaveLength(1);
      expect(imported.bundle.actions[0].id).toBe('custom_adeptus');
      expect(imported.bundle.actions[0].isCustom).toBe(true);
      expect(imported.bundle.presets).toHaveLength(1);
      expect(imported.bundle.presets?.[0].id).toBe('preset_custom_kazuha');
      expect(imported.bundle.presets?.[0].isBuiltIn).toBe(false);
    }
  });

  it('rejects malformed JSON and invalid schemas in importBundleFromJson', () => {
    // Empty & invalid JSON syntax
    expect(importBundleFromJson('').ok).toBe(false);
    expect(importBundleFromJson('   ').ok).toBe(false);
    expect(importBundleFromJson('{bad json').ok).toBe(false);

    // Non-object roots
    expect(importBundleFromJson('[]').ok).toBe(false);
    expect(importBundleFromJson('null').ok).toBe(false);
    expect(importBundleFromJson('"hello"').ok).toBe(false);

    // Wrong version
    expect(
      importBundleFromJson(JSON.stringify({ version: 2, characters: [], actions: [] })).ok,
    ).toBe(false);

    // Non-array characters / actions / presets
    expect(
      importBundleFromJson(JSON.stringify({ version: 1, characters: {}, actions: [] })).ok,
    ).toBe(false);
    expect(
      importBundleFromJson(JSON.stringify({ version: 1, characters: [], actions: 'nope' })).ok,
    ).toBe(false);
    expect(
      importBundleFromJson(
        JSON.stringify({ version: 1, characters: [], actions: [], presets: {} }),
      ).ok,
    ).toBe(false);

    // Invalid CharacterCard (only 2 skills, invalid element)
    const badChar = { ...customChar, skills: customChar.skills.slice(0, 2) };
    expect(
      importBundleFromJson(
        JSON.stringify({ version: 1, characters: [badChar], actions: [] }),
      ).ok,
    ).toBe(false);

    const badElementChar = { ...customChar, element: 'quantum' };
    expect(
      importBundleFromJson(
        JSON.stringify({ version: 1, characters: [badElementChar], actions: [] }),
      ).ok,
    ).toBe(false);

    // Invalid ActionCard (unknown effect type & empty multi)
    const badAction = {
      ...customAction,
      effect: { type: 'explode_board', amount: 99 },
    };
    expect(
      importBundleFromJson(
        JSON.stringify({ version: 1, characters: [], actions: [badAction] }),
      ).ok,
    ).toBe(false);

    const emptyMultiAction = {
      ...customAction,
      effect: { type: 'multi', effects: [] },
    };
    expect(
      importBundleFromJson(
        JSON.stringify({ version: 1, characters: [], actions: [emptyMultiAction] }),
      ).ok,
    ).toBe(false);

    // Invalid TeamPreset (only 2 playerCharacters)
    const badPreset = { ...customPreset, playerCharacters: ['diluc', 'bennett'] };
    expect(
      importBundleFromJson(
        JSON.stringify({
          version: 1,
          characters: [],
          actions: [],
          presets: [badPreset],
        }),
      ).ok,
    ).toBe(false);
  });

  it('supports localStorage CRUD safely (both with mocked Storage and without)', () => {
    // Without localStorage (Node default), helpers degrade gracefully without throwing
    expect(loadCustomCharacters()).toEqual([]);
    expect(loadCustomActions()).toEqual([]);
    expect(loadTeamPresets()).toHaveLength(5);

    // Mock localStorage on globalThis for full CRUD test
    const backing = new Map<string, string>();
    const mockStorage: Storage = {
      get length() {
        return backing.size;
      },
      clear() {
        backing.clear();
      },
      getItem(key: string) {
        return backing.get(key) ?? null;
      },
      key(index: number) {
        return Array.from(backing.keys())[index] ?? null;
      },
      removeItem(key: string) {
        backing.delete(key);
      },
      setItem(key: string, value: string) {
        backing.set(key, value);
      },
    };

    const g = globalThis as { localStorage?: Storage };
    const prevStorage = g.localStorage;
    g.localStorage = mockStorage;
    try {
      expect(upsertCustomCharacter(customChar)).toHaveLength(1);
      expect(loadCustomCharacters()[0].id).toBe('custom_kazuha');
      expect(deleteCustomCharacter('custom_kazuha')).toHaveLength(0);

      expect(upsertCustomAction(customAction)).toHaveLength(1);
      expect(loadCustomActions()[0].id).toBe('custom_adeptus');
      expect(deleteCustomAction('custom_adeptus')).toHaveLength(0);

      const withPreset = upsertTeamPreset(customPreset);
      expect(withPreset).toHaveLength(6); // 5 built-in + 1 custom
      const afterDelete = deleteTeamPreset('preset_custom_kazuha');
      expect(afterDelete).toHaveLength(5);
    } finally {
      if (prevStorage === undefined) {
        delete g.localStorage;
      } else {
        g.localStorage = prevStorage;
      }
    }
  });
});
