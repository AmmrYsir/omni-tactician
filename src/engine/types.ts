export const ELEMENTS = [
  'pyro',
  'hydro',
  'cryo',
  'electro',
  'anemo',
  'geo',
  'dendro',
] as const;

export type Element = (typeof ELEMENTS)[number];

export const DICE_TYPES = [
  'pyro',
  'hydro',
  'cryo',
  'electro',
  'anemo',
  'geo',
  'dendro',
  'omni',
] as const;

export type DiceType = (typeof DICE_TYPES)[number];

export type DicePool = Record<DiceType, number>;

export const AURA_ELEMENTS = [
  'pyro',
  'hydro',
  'cryo',
  'electro',
  'dendro',
] as const;

export type AuraElement = (typeof AURA_ELEMENTS)[number];

export type DamageElement = Element | 'physical';

export const WEAPON_TYPES = [
  'sword',
  'claymore',
  'polearm',
  'bow',
  'catalyst',
] as const;

export type WeaponType = (typeof WEAPON_TYPES)[number];

export type PlayerId = 'player' | 'opponent';

export type CharacterIndex = 0 | 1 | 2;

export interface CostSpec {
  element?: Element;
  matching?: number;
  unaligned?: number;
  omni?: number;
  energy?: number;
  anySame?: number;
}

export const SKILL_TYPES = ['normal', 'skill', 'burst'] as const;

export type SkillType = (typeof SKILL_TYPES)[number];

export interface SummonSpec {
  id: string;
  name: string;
  element: Element;
  damage: number;
  heal?: number;
  shield?: number;
  piercingStandby?: number;
  usages: number;
  maxUsages?: number;
  description?: string;
}

export type SkillBonusEffect =
  | { type: 'infuse'; element: Element; durationRounds: number }
  | { type: 'damageBonus'; amount: number; element?: Element | 'any'; usages: number }
  | { type: 'draw'; count: number }
  | { type: 'switchToNext' }
  | { type: 'forceOpponentSwitch' }
  | { type: 'selfDamage'; amount: number }
  | { type: 'extraEnergy'; amount: number };

export interface SkillSpec {
  id: string;
  name: string;
  type: SkillType;
  cost: CostSpec;
  damage: number;
  damageElement: DamageElement;
  energyGain: number;
  shieldGain?: number;
  healActive?: number;
  healTeam?: number;
  summonId?: string;
  summonSpec?: SummonSpec;
  selfAura?: AuraElement;
  piercingAllStandby?: number;
  bonusEffects?: SkillBonusEffect[];
  description: string;
}

export interface CharacterCard {
  id: string;
  name: string;
  element: Element;
  weapon: WeaponType;
  maxHp: number;
  maxEnergy: number;
  skills: [SkillSpec, SkillSpec, SkillSpec];
  imageUrl?: string;
  isCustom?: boolean;
  isEnemy?: boolean;
}

export const ACTION_CARD_CATEGORIES = [
  'event',
  'support',
  'weapon',
  'artifact',
  'talent',
  'food',
] as const;

export type ActionCardCategory = (typeof ACTION_CARD_CATEGORIES)[number];

export const SUPPORT_KINDS = [
  'fast_switch_once_per_round',
  'switch_discount_once_per_round',
  'end_phase_heal',
  'round_start_omni',
  'round_start_active_dice',
  'counter_draw_omni',
  'counter_liben',
  'skill_energy_on_switch',
  'custom',
] as const;

export type SupportKind = (typeof SUPPORT_KINDS)[number];

export interface SupportSpec {
  id: string;
  name: string;
  kind: SupportKind;
  usages?: number;
  counters?: number;
  triggerAt?: number;
  value?: number;
  description?: string;
}

export type ActionCardEffect =
  | {
      type: 'heal';
      amount: number;
      target: 'active' | 'selected' | 'all';
      satiate?: boolean;
    }
  | {
      type: 'shield';
      amount: number;
      target?: 'active' | 'selected';
      maxStack?: number;
    }
  | { type: 'draw'; count: number }
  | { type: 'gainOmni'; count: number }
  | { type: 'gainActiveElementDice'; count: number }
  | { type: 'fastSwitch' }
  | { type: 'switchDiscount'; amount: number }
  | {
      type: 'nextSkillDiscount';
      amount: number;
      skillType?: SkillType | 'any';
      usages?: number;
    }
  | { type: 'energyGain'; amount: number; target?: 'active' | 'selected' }
  | {
      type: 'transferEnergy';
      amount: number;
      from: 'standby' | 'active';
      to: 'active' | 'standby';
    }
  | {
      type: 'damageBonus';
      amount: number;
      usages?: number;
      skillTypes?: SkillType[];
      element?: Element | 'any';
    }
  | {
      type: 'damageReduction';
      amount: number;
      usages?: number;
      target?: 'active' | 'selected';
    }
  | { type: 'summonUsageBonus'; amount: number }
  | { type: 'removeOpponentSummon'; count?: number }
  | {
      type: 'weaponBonus';
      weaponType: WeaponType;
      damageBonus: number;
      skillDiscount?: number;
      bonusHeal?: number;
      energyOnSkill?: number;
    }
  | {
      type: 'artifactDiscount';
      skillDiscount: number;
      appliesTo?: SkillType | 'any';
      oncePerRound?: boolean;
      healOnSkill?: number;
      shieldOnRoundStart?: number;
    }
  | { type: 'supportEffect'; supportSpec: SupportSpec }
  | {
      type: 'talent';
      characterId?: string;
      bonusDamage?: number;
      skillIndex?: 1 | 2;
      immediateSkill?: boolean;
      energyGain?: number;
      draw?: number;
    }
  | { type: 'multi'; effects: ActionCardEffect[] };

export interface ActionCard {
  id: string;
  name: string;
  category: ActionCardCategory;
  cost: CostSpec;
  isFastAction: boolean;
  requiresTargetCharacter?: boolean;
  weaponType?: WeaponType;
  characterId?: string;
  description: string;
  effect: ActionCardEffect;
  imageUrl?: string;
  isCustom?: boolean;
}

export interface EquippedWeapon {
  cardId: string;
  name: string;
  weaponType: WeaponType;
  damageBonus: number;
  skillDiscount: number;
  bonusHeal: number;
  energyOnSkill: number;
}

export interface EquippedArtifact {
  cardId: string;
  name: string;
  skillDiscount: number;
  appliesTo: SkillType | 'any';
  oncePerRound: boolean;
  usedThisRound: boolean;
  healOnSkill: number;
  shieldOnRoundStart: number;
}

export interface CharacterInfusion {
  element: Element;
  roundsLeft: number;
}

export interface CharacterState {
  id: string;
  cardId: string;
  name: string;
  element: Element;
  weapon: WeaponType;
  hp: number;
  maxHp: number;
  energy: number;
  maxEnergy: number;
  aura: AuraElement | null;
  frozen: boolean;
  alive: boolean;
  satiated: boolean;
  weaponCard: EquippedWeapon | null;
  artifactCard: EquippedArtifact | null;
  talentEquipped: boolean;
  talentBonusDamage: number;
  damageReductionThisRound: number;
  damageReductionUsages: number;
  normalAttackDiscount: number;
  normalAttackDiscountUsages: number;
  burstDamageBonus: number;
  infusion: CharacterInfusion | null;
}

export interface SummonState {
  id: string;
  name: string;
  element: Element;
  damage: number;
  heal: number;
  shield: number;
  piercingStandby: number;
  usages: number;
  maxUsages: number;
}

export interface SupportState {
  id: string;
  cardId: string;
  name: string;
  kind: SupportKind;
  usages: number | null;
  counters: number;
  triggerAt: number | null;
  value: number;
  usedThisRound: boolean;
}

export interface CombatStatus {
  dendroCore: number;
  catalyzingField: number;
  shield: number;
  crystallizeShield: number;
  fastSwitchReady: boolean;
  switchDiscount: number;
  nextSkillDiscount: number;
  nextSkillDiscountType: SkillType | 'any';
  nextSkillDiscountUsages: number;
  nextDamageBonus: number;
  nextDamageBonusUsages: number;
  nextDamageBonusElement: Element | 'any';
}

export interface PlayerState {
  id: PlayerId;
  characters: [CharacterState, CharacterState, CharacterState];
  activeIndex: CharacterIndex;
  dice: DicePool;
  hand: string[];
  deckCount: number;
  summons: SummonState[];
  supports: SupportState[];
  combatStatus: CombatStatus;
  hasEndedRound: boolean;
}

export interface CardDatabase {
  characters: Record<string, CharacterCard>;
  actions: Record<string, ActionCard>;
}

export interface GameState {
  round: number;
  activePlayer: PlayerId;
  firstPlayerNextRound: PlayerId | null;
  player: PlayerState;
  opponent: PlayerState;
  winner: PlayerId | null;
  turnCount: number;
}

export type GameAction =
  | {
      type: 'PLAY_CARD';
      cardId: string;
      handIndex?: number;
      targetCharacterIndex?: CharacterIndex;
      targetSummonIndex?: number;
    }
  | {
      type: 'ELEMENTAL_TUNING';
      handIndex: number;
      dieToDiscard: Element;
      cardId?: string;
    }
  | {
      type: 'SWITCH_CHARACTER';
      targetIndex: CharacterIndex;
    }
  | {
      type: 'USE_SKILL';
      skillIndex: 0 | 1 | 2;
    }
  | {
      type: 'END_ROUND';
    };

export const REACTION_TYPES = [
  'vaporize',
  'melt',
  'overloaded',
  'superconduct',
  'electro_charged',
  'frozen',
  'shatter',
  'swirl',
  'crystallize',
  'burning',
  'bloom',
  'quicken',
] as const;

export type ReactionType = (typeof REACTION_TYPES)[number];

export type CombatEventKind =
  | 'damage'
  | 'reaction'
  | 'heal'
  | 'shield'
  | 'ko'
  | 'switch'
  | 'summon'
  | 'support'
  | 'card'
  | 'tuning'
  | 'end_round'
  | 'end_phase'
  | 'status'
  | 'dice';

export interface CombatEvent {
  kind: CombatEventKind;
  actor: PlayerId;
  message: string;
  amount?: number;
  element?: DamageElement;
  reaction?: ReactionType;
  targetPlayer?: PlayerId;
  targetCharacterIndex?: CharacterIndex;
}

export interface ActionResult {
  state: GameState;
  events: CombatEvent[];
  totalDamage: number;
  reactionsTriggered: ReactionType[];
  kos: number;
  legal: boolean;
  error?: string;
}

export const MAX_SUMMONS = 4;
export const MAX_SUPPORTS = 4;
export const MAX_CRYSTALLIZE_SHIELD = 2;
export const MAX_DENDRO_CORES = 2;
export const MAX_CATALYZING_FIELD = 2;

export function createEmptyDicePool(): DicePool {
  return {
    pyro: 0,
    hydro: 0,
    cryo: 0,
    electro: 0,
    anemo: 0,
    geo: 0,
    dendro: 0,
    omni: 0,
  };
}

export function createDicePool(partial?: Partial<DicePool>): DicePool {
  const pool = createEmptyDicePool();
  if (!partial) return pool;
  for (const key of DICE_TYPES) {
    const val = partial[key];
    if (typeof val === 'number' && val > 0) {
      pool[key] = Math.floor(val);
    }
  }
  return pool;
}

export function cloneDicePool(pool: DicePool): DicePool {
  return {
    pyro: pool.pyro,
    hydro: pool.hydro,
    cryo: pool.cryo,
    electro: pool.electro,
    anemo: pool.anemo,
    geo: pool.geo,
    dendro: pool.dendro,
    omni: pool.omni,
  };
}

export function countTotalDice(pool: DicePool): number {
  let total = 0;
  for (const key of DICE_TYPES) {
    total += pool[key];
  }
  return total;
}

export function createDefaultCombatStatus(): CombatStatus {
  return {
    dendroCore: 0,
    catalyzingField: 0,
    shield: 0,
    crystallizeShield: 0,
    fastSwitchReady: false,
    switchDiscount: 0,
    nextSkillDiscount: 0,
    nextSkillDiscountType: 'any',
    nextSkillDiscountUsages: 0,
    nextDamageBonus: 0,
    nextDamageBonusUsages: 0,
    nextDamageBonusElement: 'any',
  };
}

export function createCharacterState(card: CharacterCard): CharacterState {
  return {
    id: card.id,
    cardId: card.id,
    name: card.name,
    element: card.element,
    weapon: card.weapon,
    hp: card.maxHp,
    maxHp: card.maxHp,
    energy: 0,
    maxEnergy: card.maxEnergy,
    aura: null,
    frozen: false,
    alive: true,
    satiated: false,
    weaponCard: null,
    artifactCard: null,
    talentEquipped: false,
    talentBonusDamage: 0,
    damageReductionThisRound: 0,
    damageReductionUsages: 0,
    normalAttackDiscount: 0,
    normalAttackDiscountUsages: 0,
    burstDamageBonus: 0,
    infusion: null,
  };
}

export interface CreatePlayerOptions {
  activeIndex?: CharacterIndex;
  dice?: Partial<DicePool>;
  hand?: string[];
  deckCount?: number;
  summons?: SummonState[];
  supports?: SupportState[];
  combatStatus?: Partial<CombatStatus>;
  hasEndedRound?: boolean;
}

export function createPlayerState(
  id: PlayerId,
  cards: [CharacterCard, CharacterCard, CharacterCard],
  options: CreatePlayerOptions = {},
): PlayerState {
  return {
    id,
    characters: [
      createCharacterState(cards[0]),
      createCharacterState(cards[1]),
      createCharacterState(cards[2]),
    ],
    activeIndex: options.activeIndex ?? 0,
    dice: createDicePool(options.dice),
    hand: options.hand ? [...options.hand] : [],
    deckCount: options.deckCount ?? 25,
    summons: options.summons ? options.summons.map((s) => ({ ...s })) : [],
    supports: options.supports ? options.supports.map((s) => ({ ...s })) : [],
    combatStatus: {
      ...createDefaultCombatStatus(),
      ...(options.combatStatus ?? {}),
    },
    hasEndedRound: options.hasEndedRound ?? false,
  };
}

export interface CreateGameOptions {
  round?: number;
  activePlayer?: PlayerId;
  firstPlayerNextRound?: PlayerId | null;
  playerOptions?: CreatePlayerOptions;
  opponentOptions?: CreatePlayerOptions;
}

export function createInitialGameState(
  playerCards: [CharacterCard, CharacterCard, CharacterCard],
  opponentCards: [CharacterCard, CharacterCard, CharacterCard],
  options: CreateGameOptions = {},
): GameState {
  return {
    round: options.round ?? 1,
    activePlayer: options.activePlayer ?? 'player',
    firstPlayerNextRound: options.firstPlayerNextRound ?? null,
    player: createPlayerState('player', playerCards, options.playerOptions),
    opponent: createPlayerState('opponent', opponentCards, options.opponentOptions),
    winner: null,
    turnCount: 0,
  };
}

function cloneCharacterState(c: CharacterState): CharacterState {
  return {
    ...c,
    weaponCard: c.weaponCard ? { ...c.weaponCard } : null,
    artifactCard: c.artifactCard ? { ...c.artifactCard } : null,
    infusion: c.infusion ? { ...c.infusion } : null,
  };
}

export function clonePlayerState(p: PlayerState): PlayerState {
  return {
    ...p,
    characters: [
      cloneCharacterState(p.characters[0]),
      cloneCharacterState(p.characters[1]),
      cloneCharacterState(p.characters[2]),
    ],
    dice: cloneDicePool(p.dice),
    hand: [...p.hand],
    summons: p.summons.map((s) => ({ ...s })),
    supports: p.supports.map((s) => ({ ...s })),
    combatStatus: { ...p.combatStatus },
  };
}

export function cloneGameState(state: GameState): GameState {
  return {
    ...state,
    player: clonePlayerState(state.player),
    opponent: clonePlayerState(state.opponent),
  };
}

export function getOpponentId(id: PlayerId): PlayerId {
  return id === 'player' ? 'opponent' : 'player';
}

export function getPlayerState(state: GameState, id: PlayerId): PlayerState {
  return id === 'player' ? state.player : state.opponent;
}

export function getActiveCharacter(player: PlayerState): CharacterState {
  return player.characters[player.activeIndex];
}

export function getTotalShield(player: PlayerState): number {
  return player.combatStatus.crystallizeShield + player.combatStatus.shield;
}

export function isAuraElement(el: DamageElement): el is AuraElement {
  return (
    el === 'pyro' ||
    el === 'hydro' ||
    el === 'cryo' ||
    el === 'electro' ||
    el === 'dendro'
  );
}

export function getNextAliveCharacterIndex(
  player: PlayerState,
  fromIndex: CharacterIndex = player.activeIndex,
): CharacterIndex | null {
  for (let offset = 1; offset <= 2; offset += 1) {
    const candidate = ((fromIndex + offset) % 3) as CharacterIndex;
    if (player.characters[candidate].alive) {
      return candidate;
    }
  }
  return null;
}

export function createSummonFromSpec(spec: SummonSpec): SummonState {
  return {
    id: spec.id,
    name: spec.name,
    element: spec.element,
    damage: spec.damage,
    heal: spec.heal ?? 0,
    shield: spec.shield ?? 0,
    piercingStandby: spec.piercingStandby ?? 0,
    usages: spec.usages,
    maxUsages: spec.maxUsages ?? Math.max(spec.usages, 2),
  };
}

export function createSupportFromSpec(
  cardId: string,
  spec: SupportSpec,
): SupportState {
  return {
    id: spec.id,
    cardId,
    name: spec.name,
    kind: spec.kind,
    usages: spec.usages ?? null,
    counters: spec.counters ?? 0,
    triggerAt: spec.triggerAt ?? null,
    value: spec.value ?? 1,
    usedThisRound: false,
  };
}
