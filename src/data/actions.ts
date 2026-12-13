import type { ActionCard } from '../engine/types.ts';

export const STARTER_ACTIONS: readonly ActionCard[] = [
  // =========================================================================
  // EVENTS & FOOD (13)
  // =========================================================================
  {
    id: 'bestest_travel_companion',
    name: 'The Bestest Travel Companion!',
    category: 'event',
    cost: { unaligned: 2 },
    isFastAction: true,
    description: 'Spend 2 Unaligned Dice to generate 2 Omni Dice.',
    effect: { type: 'gainOmni', count: 2 },
  },
  {
    id: 'leave_it_to_me',
    name: 'Leave It to Me!',
    category: 'event',
    cost: {},
    isFastAction: true,
    description:
      'The next time you Switch Characters, it is treated as a Fast Action instead of a Combat Action.',
    effect: { type: 'fastSwitch' },
  },
  {
    id: 'changing_shifts',
    name: 'Changing Shifts',
    category: 'event',
    cost: {},
    isFastAction: true,
    description:
      'The next time you Switch Characters, spend 1 fewer Elemental Die.',
    effect: { type: 'switchDiscount', amount: 1 },
  },
  {
    id: 'strategize',
    name: 'Strategize',
    category: 'event',
    cost: { unaligned: 1 },
    isFastAction: true,
    description: 'Draw 2 cards.',
    effect: { type: 'draw', count: 2 },
  },
  {
    id: 'i_havent_lost_yet',
    name: "I Haven't Lost Yet!",
    category: 'event',
    cost: {},
    isFastAction: true,
    description:
      'Create 1 Omni Die and your Active Character gains +1 Energy.',
    effect: {
      type: 'multi',
      effects: [
        { type: 'gainOmni', count: 1 },
        { type: 'energyGain', amount: 1, target: 'active' },
      ],
    },
  },
  {
    id: 'calxs_arts',
    name: "Calx's Arts",
    category: 'event',
    cost: { unaligned: 1 },
    isFastAction: true,
    description:
      'Shift up to 2 Energy from your standby characters to your Active Character.',
    effect: {
      type: 'transferEnergy',
      amount: 2,
      from: 'standby',
      to: 'active',
    },
  },
  {
    id: 'when_the_crane_returned',
    name: 'When the Crane Returned',
    category: 'event',
    cost: { unaligned: 1 },
    isFastAction: true,
    description:
      'Prepares a free Fast Switch (next switch costs 1 fewer die and is a Fast Action).',
    effect: {
      type: 'multi',
      effects: [{ type: 'fastSwitch' }, { type: 'switchDiscount', amount: 1 }],
    },
  },
  {
    id: 'quick_knit',
    name: 'Quick Knit',
    category: 'event',
    cost: { unaligned: 1 },
    isFastAction: true,
    description: 'Choose 1 of your Summons and grant it +1 Usage.',
    effect: { type: 'summonUsageBonus', amount: 1 },
  },
  {
    id: 'send_off',
    name: 'Send Off',
    category: 'event',
    cost: { unaligned: 2 },
    isFastAction: true,
    description:
      'Choose 1 Summon on the opposing side and reduce its Usage(s) by 2.',
    effect: { type: 'removeOpponentSummon', count: 2 },
  },
  {
    id: 'lotus_flower_crisp',
    name: 'Lotus Flower Crisp',
    category: 'food',
    cost: { unaligned: 1 },
    isFastAction: true,
    requiresTargetCharacter: true,
    description:
      'During this Round, the target character takes -3 DMG the next time they take damage. (Satiates target)',
    effect: {
      type: 'damageReduction',
      amount: 3,
      usages: 1,
      target: 'selected',
    },
  },
  {
    id: 'sweet_madame',
    name: 'Sweet Madame',
    category: 'food',
    cost: {},
    isFastAction: true,
    requiresTargetCharacter: true,
    description: 'Heal the target character for 1 HP. (Satiates target)',
    effect: { type: 'heal', amount: 1, target: 'selected', satiate: true },
  },
  {
    id: 'minty_meat_rolls',
    name: 'Minty Meat Rolls',
    category: 'food',
    cost: { unaligned: 1 },
    isFastAction: true,
    requiresTargetCharacter: true,
    description:
      "During this Round, the target character's next 3 Normal Attacks cost 1 fewer Unaligned Die. (Satiates target)",
    effect: {
      type: 'nextSkillDiscount',
      amount: 1,
      skillType: 'normal',
      usages: 3,
    },
  },
  {
    id: 'northern_smoked_chicken',
    name: 'Northern Smoked Chicken',
    category: 'food',
    cost: {},
    isFastAction: true,
    requiresTargetCharacter: true,
    description:
      "During this Round, the target character's next Normal Attack costs 1 fewer Unaligned Die. (Satiates target)",
    effect: {
      type: 'nextSkillDiscount',
      amount: 1,
      skillType: 'normal',
      usages: 1,
    },
  },

  // =========================================================================
  // SUPPORTS (9): 8 Core + Liu Su
  // =========================================================================
  {
    id: 'paimon',
    name: 'Paimon',
    category: 'support',
    cost: { anySame: 3 },
    isFastAction: true,
    description: 'Action Phase Start: Create 2 Omni Dice. Usage(s): 2.',
    effect: {
      type: 'supportEffect',
      supportSpec: {
        id: 'paimon',
        name: 'Paimon',
        kind: 'round_start_omni',
        usages: 2,
        value: 2,
        description: 'Action Phase Start: +2 Omni Dice (2 usages).',
      },
    },
  },
  {
    id: 'timmie',
    name: 'Timmie',
    category: 'support',
    cost: {},
    isFastAction: true,
    description:
      'Gains 1 Pigeon each End Phase. At 3 Pigeons, discard to draw 1 card and create 1 Omni Die.',
    effect: {
      type: 'supportEffect',
      supportSpec: {
        id: 'timmie',
        name: 'Timmie',
        kind: 'counter_draw_omni',
        counters: 0,
        triggerAt: 3,
        value: 1,
        description: 'At 3 counters: +1 Omni Die and draw 1 card.',
      },
    },
  },
  {
    id: 'katheryne',
    name: 'Katheryne',
    category: 'support',
    cost: { unaligned: 2 },
    isFastAction: true,
    description:
      'Once per Round: Your Switch Character action becomes a Fast Action.',
    effect: {
      type: 'supportEffect',
      supportSpec: {
        id: 'katheryne',
        name: 'Katheryne',
        kind: 'fast_switch_once_per_round',
        value: 1,
        description: 'Once per Round: Switch Character is a Fast Action.',
      },
    },
  },
  {
    id: 'liben',
    name: 'Liben',
    category: 'support',
    cost: {},
    isFastAction: true,
    description:
      'End Phase: Collects unused Elemental Dice (max 1 per element). At 3 collected, discard to draw 2 cards and gain 2 Omni Dice.',
    effect: {
      type: 'supportEffect',
      supportSpec: {
        id: 'liben',
        name: 'Liben',
        kind: 'counter_liben',
        counters: 0,
        triggerAt: 3,
        value: 2,
        description: 'Collects unused dice; at 3, +2 Omni Dice and draw 2 cards.',
      },
    },
  },
  {
    id: 'jade_chamber',
    name: 'Jade Chamber',
    category: 'support',
    cost: { unaligned: 1 },
    isFastAction: true,
    description:
      'Round Start: Generates 2 Elemental Dice matching your Active Character.',
    effect: {
      type: 'supportEffect',
      supportSpec: {
        id: 'jade_chamber',
        name: 'Jade Chamber',
        kind: 'round_start_active_dice',
        value: 2,
        description: 'Round Start: +2 Active Element Dice.',
      },
    },
  },
  {
    id: 'dawn_winery',
    name: 'Dawn Winery',
    category: 'support',
    cost: { anySame: 2 },
    isFastAction: true,
    description:
      'Once per Round: Spend 1 fewer Elemental Die when you Switch Characters.',
    effect: {
      type: 'supportEffect',
      supportSpec: {
        id: 'dawn_winery',
        name: 'Dawn Winery',
        kind: 'switch_discount_once_per_round',
        value: 1,
        description: 'Once per Round: Switch Character costs 1 fewer die.',
      },
    },
  },
  {
    id: 'parametric_transformer',
    name: 'Parametric Transformer',
    category: 'support',
    cost: { unaligned: 2 },
    isFastAction: true,
    description:
      'Converts elemental energy to generate 3 Active-Element Dice at the start of the next Round (Usage: 1).',
    effect: {
      type: 'supportEffect',
      supportSpec: {
        id: 'parametric_transformer',
        name: 'Parametric Transformer',
        kind: 'round_start_active_dice',
        usages: 1,
        value: 3,
        description: 'Next Round Start: +3 Active Element Dice (1 usage).',
      },
    },
  },
  {
    id: 'favonius_cathedral',
    name: 'Favonius Cathedral',
    category: 'support',
    cost: { anySame: 2 },
    isFastAction: true,
    description:
      'End Phase: Heal your Active Character for 2 HP. Usage(s): 2.',
    effect: {
      type: 'supportEffect',
      supportSpec: {
        id: 'favonius_cathedral',
        name: 'Favonius Cathedral',
        kind: 'end_phase_heal',
        usages: 2,
        value: 2,
        description: 'End Phase: Heal Active Character for 2 HP (2 usages).',
      },
    },
  },
  {
    id: 'liu_su',
    name: 'Liu Su',
    category: 'support',
    cost: { unaligned: 1 },
    isFastAction: true,
    description:
      'Once per Round: After switching to a character with 0 Energy, they gain +1 Energy. Usage(s): 2.',
    effect: {
      type: 'supportEffect',
      supportSpec: {
        id: 'liu_su',
        name: 'Liu Su',
        kind: 'skill_energy_on_switch',
        usages: 2,
        value: 1,
        description:
          'Once per Round: Switching to a 0-Energy character grants +1 Energy (2 usages).',
      },
    },
  },

  // =========================================================================
  // EQUIPMENT — WEAPONS & ARTIFACTS (6)
  // =========================================================================
  {
    id: 'wolfs_gravestone',
    name: "Wolf's Gravestone",
    category: 'weapon',
    weaponType: 'claymore',
    cost: { anySame: 3 },
    isFastAction: true,
    requiresTargetCharacter: true,
    description:
      'Claymore only. Equipped character deals +2 DMG (models base +1 and finisher bonus).',
    effect: {
      type: 'weaponBonus',
      weaponType: 'claymore',
      damageBonus: 2,
    },
  },
  {
    id: 'skyward_harp',
    name: 'Skyward Harp',
    category: 'weapon',
    weaponType: 'bow',
    cost: { anySame: 3 },
    isFastAction: true,
    requiresTargetCharacter: true,
    description: 'Bow only. Equipped character deals +1 DMG.',
    effect: {
      type: 'weaponBonus',
      weaponType: 'bow',
      damageBonus: 1,
    },
  },
  {
    id: 'sacrificial_sword',
    name: 'Sacrificial Sword',
    category: 'weapon',
    weaponType: 'sword',
    cost: { anySame: 3 },
    isFastAction: true,
    requiresTargetCharacter: true,
    description:
      'Sword only. Equipped character deals +1 DMG and spends 1 fewer die on skills.',
    effect: {
      type: 'weaponBonus',
      weaponType: 'sword',
      damageBonus: 1,
      skillDiscount: 1,
    },
  },
  {
    id: 'gamblers_earrings',
    name: "Gambler's Earrings",
    category: 'artifact',
    cost: { unaligned: 1 },
    isFastAction: true,
    requiresTargetCharacter: true,
    description:
      'Once per Round: Equipped character spends 1 fewer matching die when using a skill.',
    effect: {
      type: 'artifactDiscount',
      skillDiscount: 1,
      appliesTo: 'any',
      oncePerRound: true,
    },
  },
  {
    id: 'instructors_cap',
    name: "Instructor's Cap",
    category: 'artifact',
    cost: { unaligned: 2 },
    isFastAction: true,
    requiresTargetCharacter: true,
    description:
      'Equipped character spends 1 fewer matching die when using Elemental Skills.',
    effect: {
      type: 'artifactDiscount',
      skillDiscount: 1,
      appliesTo: 'skill',
      oncePerRound: false,
    },
  },
  {
    id: 'tenacity_of_the_millelith',
    name: 'Tenacity of the Millelith',
    category: 'artifact',
    cost: { anySame: 3 },
    isFastAction: true,
    requiresTargetCharacter: true,
    description:
      'Action Phase Start: Grants +2 Shield to your Active Character.',
    effect: {
      type: 'artifactDiscount',
      skillDiscount: 0,
      appliesTo: 'any',
      oncePerRound: true,
      shieldOnRoundStart: 2,
    },
  },
];

export const STARTER_ACTION_MAP: Record<string, ActionCard> =
  Object.fromEntries(STARTER_ACTIONS.map((card) => [card.id, card]));
