import {
  ACTION_CARD_CATEGORIES,
  AURA_ELEMENTS,
  createEmptyDicePool,
  createInitialGameState,
  ELEMENTS,
  SKILL_TYPES,
  SUPPORT_KINDS,
  WEAPON_TYPES,
  type ActionCard,
  type ActionCardCategory,
  type ActionCardEffect,
  type AuraElement,
  type CardDatabase,
  type CharacterCard,
  type CostSpec,
  type DamageElement,
  type DicePool,
  type Element,
  type GameState,
  type SkillBonusEffect,
  type SkillSpec,
  type SkillType,
  type SummonSpec,
  type SupportKind,
  type SupportSpec,
  type WeaponType,
} from '../engine/types.ts';
import { STARTER_ACTION_MAP, STARTER_ACTIONS } from './actions.ts';
import { CATALOG_ACTIONS } from './catalogActions.ts';
import { CATALOG_CHARACTERS } from './catalogCharacters.ts';
import { CATALOG_ENEMIES } from './catalogEnemies.ts';
import { STARTER_CHARACTER_MAP, STARTER_CHARACTERS } from './characters.ts';
import { STARTER_ENEMIES } from './enemies.ts';

export interface TeamPreset {
  id: string;
  name: string;
  description?: string;
  playerCharacters: [string, string, string];
  opponentCharacters: [string, string, string];
  playerHand: string[];
  isBuiltIn?: boolean;
}

export interface CustomCardBundle {
  version: 1;
  characters: CharacterCard[];
  actions: ActionCard[];
  presets?: TeamPreset[];
}

export type ImportBundleResult =
  | { ok: true; bundle: CustomCardBundle }
  | { ok: false; error: string };

export const STARTER_PRESETS: readonly TeamPreset[] = [
  {
    id: 'preset_vaporize_vs_quicken',
    name: 'Pyro Vaporize vs Quicken Aggravate',
    description:
      'Classic Diluc / Xingqiu / Bennett Vaporize core facing Nahida / Fischl / Keqing Quicken pressure.',
    playerCharacters: ['diluc', 'xingqiu', 'bennett'],
    opponentCharacters: ['nahida', 'fischl', 'keqing'],
    playerHand: [
      'bestest_travel_companion',
      'leave_it_to_me',
      'changing_shifts',
      'paimon',
      'lotus_flower_crisp',
    ],
    isBuiltIn: true,
  },
  {
    id: 'preset_freeze_vs_geo',
    name: 'Freeze Ayaka vs Geo Hypercarry',
    description:
      'Kamisato Ayaka / Mona / Ganyu Freeze control against Noelle / Ningguang / Zhongli Geo shields.',
    playerCharacters: ['kamisato_ayaka', 'mona', 'ganyu'],
    opponentCharacters: ['noelle', 'ningguang', 'zhongli'],
    playerHand: [
      'bestest_travel_companion',
      'strategize',
      'katheryne',
      'minty_meat_rolls',
      'sweet_madame',
    ],
    isBuiltIn: true,
  },
  {
    id: 'preset_overload_vs_national',
    name: 'Overload Electro-Charged vs National Xiangling',
    description:
      'Raiden Shogun / Fischl / Sucrose tempo Swirl & summons versus Xiangling / Xingqiu / Hu Tao.',
    playerCharacters: ['raiden_shogun', 'fischl', 'sucrose'],
    opponentCharacters: ['xiangling', 'xingqiu', 'hu_tao'],
    playerHand: [
      'quick_knit',
      'send_off',
      'calxs_arts',
      'dawn_winery',
      'northern_smoked_chicken',
    ],
    isBuiltIn: true,
  },
  {
    id: 'preset_pve_mitachurl_ambush',
    name: 'PvE: Hilichurl & Mitachurl Ambush',
    description:
      'Tavern Challenge matchup against Blazing Axe Mitachurl, Ice Shieldwall Mitachurl, and Electro Hilichurl Shooter.',
    playerCharacters: ['diluc', 'xingqiu', 'bennett'],
    opponentCharacters: [
      'blazing_axe_mitachurl',
      'ice_shieldwall_mitachurl',
      'electro_hilichurl_shooter',
    ],
    playerHand: [
      'bestest_travel_companion',
      'leave_it_to_me',
      'changing_shifts',
      'paimon',
      'lotus_flower_crisp',
    ],
    isBuiltIn: true,
  },
  {
    id: 'preset_pve_fatui_squad',
    name: 'PvE: Fatui Skirmisher Squad',
    description:
      'Tavern Challenge matchup against Fatui Pyroslinger, Hydrogunner, and Cryogunner.',
    playerCharacters: ['kamisato_ayaka', 'mona', 'ganyu'],
    opponentCharacters: [
      'fatui_pyroslinger',
      'fatui_hydrogunner',
      'fatui_cryogunner',
    ],
    playerHand: [
      'bestest_travel_companion',
      'strategize',
      'katheryne',
      'minty_meat_rolls',
      'sweet_madame',
    ],
    isBuiltIn: true,
  },
];

const STORAGE_KEYS = {
  characters: 'omni_tactician:custom_characters:v1',
  actions: 'omni_tactician:custom_actions:v1',
  presets: 'omni_tactician:team_presets:v1',
} as const;

const DEFAULT_OPPONENT_HAND: readonly string[] = [
  'bestest_travel_companion',
  'leave_it_to_me',
  'strategize',
  'sweet_madame',
];

function getStorage(): Storage | null {
  try {
    if (typeof globalThis === 'undefined') return null;
    const storage = (globalThis as { localStorage?: Storage }).localStorage;
    if (!storage) return null;
    const probeKey = '__omni_tactician_probe__';
    storage.setItem(probeKey, '1');
    storage.removeItem(probeKey);
    return storage;
  } catch {
    return null;
  }
}

function readJsonArray<T>(
  key: string,
  validator: (value: unknown) => value is T,
): T[] {
  const storage = getStorage();
  if (!storage) return [];
  try {
    const raw = storage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(validator);
  } catch {
    return [];
  }
}

function writeJsonArray(key: string, items: readonly unknown[]): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota or serialization errors in restricted environments
  }
}

// =========================================================================
// RUNTIME SCHEMA VALIDATORS
// =========================================================================

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isNonNegativeInt(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    Number.isFinite(value) &&
    value >= 0
  );
}

function isPositiveInt(value: unknown): value is number {
  return isNonNegativeInt(value) && value > 0;
}

function isElement(value: unknown): value is Element {
  return typeof value === 'string' && (ELEMENTS as readonly string[]).includes(value);
}

function isAuraElement(value: unknown): value is AuraElement {
  return (
    typeof value === 'string' &&
    (AURA_ELEMENTS as readonly string[]).includes(value)
  );
}

function isDamageElement(value: unknown): value is DamageElement {
  return value === 'physical' || isElement(value);
}

function isWeaponType(value: unknown): value is WeaponType {
  return (
    typeof value === 'string' &&
    (WEAPON_TYPES as readonly string[]).includes(value)
  );
}

function isSkillType(value: unknown): value is SkillType {
  return (
    typeof value === 'string' &&
    (SKILL_TYPES as readonly string[]).includes(value)
  );
}

function isActionCardCategory(value: unknown): value is ActionCardCategory {
  return (
    typeof value === 'string' &&
    (ACTION_CARD_CATEGORIES as readonly string[]).includes(value)
  );
}

function isSupportKind(value: unknown): value is SupportKind {
  return (
    typeof value === 'string' &&
    (SUPPORT_KINDS as readonly string[]).includes(value)
  );
}

function isValidCostSpec(value: unknown): value is CostSpec {
  if (!isRecord(value)) return false;
  if (value.element !== undefined && !isElement(value.element)) return false;
  if (value.matching !== undefined && !isNonNegativeInt(value.matching)) {
    return false;
  }
  if (value.unaligned !== undefined && !isNonNegativeInt(value.unaligned)) {
    return false;
  }
  if (value.omni !== undefined && !isNonNegativeInt(value.omni)) return false;
  if (value.energy !== undefined && !isNonNegativeInt(value.energy)) {
    return false;
  }
  if (value.anySame !== undefined && !isNonNegativeInt(value.anySame)) {
    return false;
  }
  return true;
}

function isValidSummonSpec(value: unknown): value is SummonSpec {
  if (!isRecord(value)) return false;
  if (!isNonEmptyString(value.id)) return false;
  if (!isNonEmptyString(value.name)) return false;
  if (!isElement(value.element)) return false;
  if (!isNonNegativeInt(value.damage)) return false;
  if (value.heal !== undefined && !isNonNegativeInt(value.heal)) return false;
  if (value.shield !== undefined && !isNonNegativeInt(value.shield)) {
    return false;
  }
  if (
    value.piercingStandby !== undefined &&
    !isNonNegativeInt(value.piercingStandby)
  ) {
    return false;
  }
  if (!isPositiveInt(value.usages)) return false;
  if (value.maxUsages !== undefined && !isPositiveInt(value.maxUsages)) {
    return false;
  }
  if (value.description !== undefined && typeof value.description !== 'string') {
    return false;
  }
  return true;
}

function isValidSkillBonusEffect(value: unknown): value is SkillBonusEffect {
  if (!isRecord(value) || typeof value.type !== 'string') return false;
  switch (value.type) {
    case 'infuse':
      return isElement(value.element) && isPositiveInt(value.durationRounds);
    case 'damageBonus':
      return (
        isPositiveInt(value.amount) &&
        isPositiveInt(value.usages) &&
        (value.element === undefined ||
          value.element === 'any' ||
          isElement(value.element))
      );
    case 'draw':
      return isPositiveInt(value.count);
    case 'switchToNext':
    case 'forceOpponentSwitch':
      return true;
    case 'selfDamage':
    case 'extraEnergy':
      return isPositiveInt(value.amount);
    default:
      return false;
  }
}

function isValidSkillSpec(value: unknown): value is SkillSpec {
  if (!isRecord(value)) return false;
  if (!isNonEmptyString(value.id)) return false;
  if (!isNonEmptyString(value.name)) return false;
  if (!isSkillType(value.type)) return false;
  if (!isValidCostSpec(value.cost)) return false;
  if (!isNonNegativeInt(value.damage)) return false;
  if (!isDamageElement(value.damageElement)) return false;
  if (!isNonNegativeInt(value.energyGain)) return false;
  if (value.shieldGain !== undefined && !isNonNegativeInt(value.shieldGain)) {
    return false;
  }
  if (value.healActive !== undefined && !isNonNegativeInt(value.healActive)) {
    return false;
  }
  if (value.healTeam !== undefined && !isNonNegativeInt(value.healTeam)) {
    return false;
  }
  if (value.summonId !== undefined && !isNonEmptyString(value.summonId)) {
    return false;
  }
  if (value.summonSpec !== undefined && !isValidSummonSpec(value.summonSpec)) {
    return false;
  }
  if (value.selfAura !== undefined && !isAuraElement(value.selfAura)) {
    return false;
  }
  if (
    value.piercingAllStandby !== undefined &&
    !isNonNegativeInt(value.piercingAllStandby)
  ) {
    return false;
  }
  if (value.bonusEffects !== undefined) {
    if (
      !Array.isArray(value.bonusEffects) ||
      !value.bonusEffects.every(isValidSkillBonusEffect)
    ) {
      return false;
    }
  }
  if (typeof value.description !== 'string') return false;
  return true;
}

export function isValidCharacterCard(value: unknown): value is CharacterCard {
  if (!isRecord(value)) return false;
  if (!isNonEmptyString(value.id)) return false;
  if (!isNonEmptyString(value.name)) return false;
  if (!isElement(value.element)) return false;
  if (!isWeaponType(value.weapon)) return false;
  if (!isPositiveInt(value.maxHp)) return false;
  if (!isNonNegativeInt(value.maxEnergy)) return false;
  if (!Array.isArray(value.skills) || value.skills.length !== 3) return false;
  if (!value.skills.every(isValidSkillSpec)) return false;
  if (value.isCustom !== undefined && typeof value.isCustom !== 'boolean') {
    return false;
  }
  return true;
}

function isValidSupportSpec(value: unknown): value is SupportSpec {
  if (!isRecord(value)) return false;
  if (!isNonEmptyString(value.id)) return false;
  if (!isNonEmptyString(value.name)) return false;
  if (!isSupportKind(value.kind)) return false;
  if (value.usages !== undefined && !isPositiveInt(value.usages)) return false;
  if (value.counters !== undefined && !isNonNegativeInt(value.counters)) {
    return false;
  }
  if (value.triggerAt !== undefined && !isPositiveInt(value.triggerAt)) {
    return false;
  }
  if (value.value !== undefined && !isNonNegativeInt(value.value)) return false;
  if (value.description !== undefined && typeof value.description !== 'string') {
    return false;
  }
  return true;
}

function isValidActionCardEffect(
  value: unknown,
  depth = 0,
): value is ActionCardEffect {
  if (depth > 4) return false;
  if (!isRecord(value) || typeof value.type !== 'string') return false;
  switch (value.type) {
    case 'heal':
      return (
        isPositiveInt(value.amount) &&
        (value.target === 'active' ||
          value.target === 'selected' ||
          value.target === 'all') &&
        (value.satiate === undefined || typeof value.satiate === 'boolean')
      );
    case 'shield':
      return (
        isPositiveInt(value.amount) &&
        (value.target === undefined ||
          value.target === 'active' ||
          value.target === 'selected') &&
        (value.maxStack === undefined || isPositiveInt(value.maxStack))
      );
    case 'draw':
    case 'gainOmni':
    case 'gainActiveElementDice':
      return isPositiveInt(value.count);
    case 'fastSwitch':
      return true;
    case 'switchDiscount':
    case 'summonUsageBonus':
      return isPositiveInt(value.amount);
    case 'nextSkillDiscount':
      return (
        isPositiveInt(value.amount) &&
        (value.skillType === undefined ||
          value.skillType === 'any' ||
          isSkillType(value.skillType)) &&
        (value.usages === undefined || isPositiveInt(value.usages))
      );
    case 'energyGain':
      return (
        isPositiveInt(value.amount) &&
        (value.target === undefined ||
          value.target === 'active' ||
          value.target === 'selected')
      );
    case 'transferEnergy':
      return (
        isPositiveInt(value.amount) &&
        (value.from === 'standby' || value.from === 'active') &&
        (value.to === 'active' || value.to === 'standby')
      );
    case 'damageBonus':
      return (
        isPositiveInt(value.amount) &&
        (value.usages === undefined || isPositiveInt(value.usages)) &&
        (value.skillTypes === undefined ||
          (Array.isArray(value.skillTypes) &&
            value.skillTypes.every(isSkillType))) &&
        (value.element === undefined ||
          value.element === 'any' ||
          isElement(value.element))
      );
    case 'damageReduction':
      return (
        isPositiveInt(value.amount) &&
        (value.usages === undefined || isPositiveInt(value.usages)) &&
        (value.target === undefined ||
          value.target === 'active' ||
          value.target === 'selected')
      );
    case 'removeOpponentSummon':
      return value.count === undefined || isPositiveInt(value.count);
    case 'weaponBonus':
      return (
        isWeaponType(value.weaponType) &&
        isNonNegativeInt(value.damageBonus) &&
        (value.skillDiscount === undefined ||
          isNonNegativeInt(value.skillDiscount)) &&
        (value.bonusHeal === undefined || isNonNegativeInt(value.bonusHeal)) &&
        (value.energyOnSkill === undefined ||
          isNonNegativeInt(value.energyOnSkill))
      );
    case 'artifactDiscount':
      return (
        isNonNegativeInt(value.skillDiscount) &&
        (value.appliesTo === undefined ||
          value.appliesTo === 'any' ||
          isSkillType(value.appliesTo)) &&
        (value.oncePerRound === undefined ||
          typeof value.oncePerRound === 'boolean') &&
        (value.healOnSkill === undefined ||
          isNonNegativeInt(value.healOnSkill)) &&
        (value.shieldOnRoundStart === undefined ||
          isNonNegativeInt(value.shieldOnRoundStart))
      );
    case 'supportEffect':
      return isValidSupportSpec(value.supportSpec);
    case 'talent':
      return (
        (value.characterId === undefined || isNonEmptyString(value.characterId)) &&
        (value.bonusDamage === undefined ||
          isNonNegativeInt(value.bonusDamage)) &&
        (value.skillIndex === undefined ||
          value.skillIndex === 1 ||
          value.skillIndex === 2) &&
        (value.immediateSkill === undefined ||
          typeof value.immediateSkill === 'boolean') &&
        (value.energyGain === undefined || isNonNegativeInt(value.energyGain)) &&
        (value.draw === undefined || isNonNegativeInt(value.draw))
      );
    case 'multi':
      return (
        Array.isArray(value.effects) &&
        value.effects.length > 0 &&
        value.effects.every((sub) => isValidActionCardEffect(sub, depth + 1))
      );
    default:
      return false;
  }
}

export function isValidActionCard(value: unknown): value is ActionCard {
  if (!isRecord(value)) return false;
  if (!isNonEmptyString(value.id)) return false;
  if (!isNonEmptyString(value.name)) return false;
  if (!isActionCardCategory(value.category)) return false;
  if (!isValidCostSpec(value.cost)) return false;
  if (typeof value.isFastAction !== 'boolean') return false;
  if (
    value.requiresTargetCharacter !== undefined &&
    typeof value.requiresTargetCharacter !== 'boolean'
  ) {
    return false;
  }
  if (value.weaponType !== undefined && !isWeaponType(value.weaponType)) {
    return false;
  }
  if (value.characterId !== undefined && !isNonEmptyString(value.characterId)) {
    return false;
  }
  if (typeof value.description !== 'string') return false;
  if (!isValidActionCardEffect(value.effect)) return false;
  if (value.isCustom !== undefined && typeof value.isCustom !== 'boolean') {
    return false;
  }
  return true;
}

export function isValidTeamPreset(value: unknown): value is TeamPreset {
  if (!isRecord(value)) return false;
  if (!isNonEmptyString(value.id)) return false;
  if (!isNonEmptyString(value.name)) return false;
  if (value.description !== undefined && typeof value.description !== 'string') {
    return false;
  }
  if (
    !Array.isArray(value.playerCharacters) ||
    value.playerCharacters.length !== 3 ||
    !value.playerCharacters.every(isNonEmptyString)
  ) {
    return false;
  }
  if (
    !Array.isArray(value.opponentCharacters) ||
    value.opponentCharacters.length !== 3 ||
    !value.opponentCharacters.every(isNonEmptyString)
  ) {
    return false;
  }
  if (
    !Array.isArray(value.playerHand) ||
    !value.playerHand.every(isNonEmptyString)
  ) {
    return false;
  }
  if (value.isBuiltIn !== undefined && typeof value.isBuiltIn !== 'boolean') {
    return false;
  }
  return true;
}

// =========================================================================
// LOCALSTORAGE CRUD HELPERS
// =========================================================================

export function loadCustomCharacters(): CharacterCard[] {
  return readJsonArray(STORAGE_KEYS.characters, isValidCharacterCard);
}

export function saveCustomCharacters(
  characters: readonly CharacterCard[],
): void {
  const valid = characters
    .filter(isValidCharacterCard)
    .map((c) => ({ ...c, isCustom: true }));
  writeJsonArray(STORAGE_KEYS.characters, valid);
}

export function upsertCustomCharacter(
  character: CharacterCard,
): CharacterCard[] {
  const normalized: CharacterCard = { ...character, isCustom: true };
  const current = loadCustomCharacters();
  const idx = current.findIndex((c) => c.id === normalized.id);
  const next =
    idx === -1
      ? [...current, normalized]
      : current.map((c, i) => (i === idx ? normalized : c));
  saveCustomCharacters(next);
  return next;
}

export function deleteCustomCharacter(characterId: string): CharacterCard[] {
  const next = loadCustomCharacters().filter((c) => c.id !== characterId);
  saveCustomCharacters(next);
  return next;
}

export function loadCustomActions(): ActionCard[] {
  return readJsonArray(STORAGE_KEYS.actions, isValidActionCard);
}

export function saveCustomActions(actions: readonly ActionCard[]): void {
  const valid = actions
    .filter(isValidActionCard)
    .map((a) => ({ ...a, isCustom: true }));
  writeJsonArray(STORAGE_KEYS.actions, valid);
}

export function upsertCustomAction(action: ActionCard): ActionCard[] {
  const normalized: ActionCard = { ...action, isCustom: true };
  const current = loadCustomActions();
  const idx = current.findIndex((a) => a.id === normalized.id);
  const next =
    idx === -1
      ? [...current, normalized]
      : current.map((a, i) => (i === idx ? normalized : a));
  saveCustomActions(next);
  return next;
}

export function deleteCustomAction(actionId: string): ActionCard[] {
  const next = loadCustomActions().filter((a) => a.id !== actionId);
  saveCustomActions(next);
  return next;
}

export function loadTeamPresets(): TeamPreset[] {
  const saved = readJsonArray(STORAGE_KEYS.presets, isValidTeamPreset).map(
    (p) => ({ ...p, isBuiltIn: false }),
  );
  const savedById = new Map(saved.map((p) => [p.id, p]));
  const builtIn = STARTER_PRESETS.filter((p) => !savedById.has(p.id)).map(
    (p) => ({
      ...p,
      playerCharacters: [...p.playerCharacters] as [string, string, string],
      opponentCharacters: [...p.opponentCharacters] as [string, string, string],
      playerHand: [...p.playerHand],
      isBuiltIn: true,
    }),
  );
  return [...builtIn, ...saved];
}

export function saveTeamPresets(presets: readonly TeamPreset[]): void {
  const customOnly = presets
    .filter((p) => !p.isBuiltIn && isValidTeamPreset(p))
    .map((p) => ({ ...p, isBuiltIn: false }));
  writeJsonArray(STORAGE_KEYS.presets, customOnly);
}

export function upsertTeamPreset(preset: TeamPreset): TeamPreset[] {
  const normalized: TeamPreset = {
    ...preset,
    playerCharacters: [...preset.playerCharacters] as [string, string, string],
    opponentCharacters: [...preset.opponentCharacters] as [
      string,
      string,
      string,
    ],
    playerHand: [...preset.playerHand],
    isBuiltIn: false,
  };
  const saved = readJsonArray(STORAGE_KEYS.presets, isValidTeamPreset);
  const idx = saved.findIndex((p) => p.id === normalized.id);
  const nextSaved =
    idx === -1
      ? [...saved, normalized]
      : saved.map((p, i) => (i === idx ? normalized : p));
  writeJsonArray(STORAGE_KEYS.presets, nextSaved);
  return loadTeamPresets();
}

export function deleteTeamPreset(presetId: string): TeamPreset[] {
  const nextSaved = readJsonArray(
    STORAGE_KEYS.presets,
    isValidTeamPreset,
  ).filter((p) => p.id !== presetId);
  writeJsonArray(STORAGE_KEYS.presets, nextSaved);
  return loadTeamPresets();
}

// =========================================================================
// CARD DATABASE & JSON IMPORT / EXPORT
// =========================================================================

export function buildCardDatabase(
  customCharacters: readonly CharacterCard[] = [],
  customActions: readonly ActionCard[] = [],
): CardDatabase {
  const characters: Record<string, CharacterCard> = {};
  for (const card of CATALOG_CHARACTERS) {
    characters[card.id] = card;
  }
  for (const card of CATALOG_ENEMIES) {
    characters[card.id] = card;
  }
  for (const card of STARTER_CHARACTERS) {
    characters[card.id] = card;
  }
  for (const card of STARTER_ENEMIES) {
    characters[card.id] = card;
  }
  for (const card of customCharacters) {
    characters[card.id] = { ...card, isCustom: true };
  }

  const actions: Record<string, ActionCard> = {};
  for (const card of CATALOG_ACTIONS) {
    actions[card.id] = card;
  }
  for (const card of STARTER_ACTIONS) {
    actions[card.id] = card;
  }
  for (const card of customActions) {
    actions[card.id] = { ...card, isCustom: true };
  }

  return { characters, actions };
}

export function exportBundleToJson(bundle: CustomCardBundle): string {
  const payload: CustomCardBundle = {
    version: 1,
    characters: [...bundle.characters],
    actions: [...bundle.actions],
    ...(bundle.presets !== undefined ? { presets: [...bundle.presets] } : {}),
  };
  return JSON.stringify(payload, null, 2);
}

export function importBundleFromJson(json: string): ImportBundleResult {
  if (typeof json !== 'string' || json.trim().length === 0) {
    return { ok: false, error: 'Bundle JSON must be a non-empty string.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid JSON syntax.';
    return { ok: false, error: `Failed to parse JSON: ${message}` };
  }

  if (!isRecord(parsed)) {
    return { ok: false, error: 'Bundle root must be a JSON object.' };
  }

  if (parsed.version !== 1) {
    return {
      ok: false,
      error: `Unsupported bundle version: ${String(parsed.version)} (expected 1).`,
    };
  }

  if (!Array.isArray(parsed.characters)) {
    return { ok: false, error: 'Bundle field "characters" must be an array.' };
  }
  for (let i = 0; i < parsed.characters.length; i += 1) {
    if (!isValidCharacterCard(parsed.characters[i])) {
      return {
        ok: false,
        error: `Invalid CharacterCard at characters[${i}].`,
      };
    }
  }

  if (!Array.isArray(parsed.actions)) {
    return { ok: false, error: 'Bundle field "actions" must be an array.' };
  }
  for (let i = 0; i < parsed.actions.length; i += 1) {
    if (!isValidActionCard(parsed.actions[i])) {
      return {
        ok: false,
        error: `Invalid ActionCard at actions[${i}].`,
      };
    }
  }

  let presets: TeamPreset[] | undefined;
  if (parsed.presets !== undefined) {
    if (!Array.isArray(parsed.presets)) {
      return {
        ok: false,
        error: 'Optional bundle field "presets" must be an array.',
      };
    }
    for (let i = 0; i < parsed.presets.length; i += 1) {
      if (!isValidTeamPreset(parsed.presets[i])) {
        return {
          ok: false,
          error: `Invalid TeamPreset at presets[${i}].`,
        };
      }
    }
    presets = (parsed.presets as TeamPreset[]).map((p) => ({
      ...p,
      isBuiltIn: false,
    }));
  }

  const bundle: CustomCardBundle = {
    version: 1,
    characters: (parsed.characters as CharacterCard[]).map((c) => ({
      ...c,
      isCustom: true,
    })),
    actions: (parsed.actions as ActionCard[]).map((a) => ({
      ...a,
      isCustom: true,
    })),
    ...(presets !== undefined ? { presets } : {}),
  };

  return { ok: true, bundle };
}

// =========================================================================
// MATCH STATE BOOTSTRAP
// =========================================================================

function resolveCharacterCard(
  id: string,
  cardDb: CardDatabase,
): CharacterCard {
  const card = cardDb.characters[id] ?? STARTER_CHARACTER_MAP[id];
  if (!card) {
    throw new Error(`Unknown character card ID in preset: "${id}".`);
  }
  return card;
}

function buildStarterDicePool(
  team: readonly [CharacterCard, CharacterCard, CharacterCard],
): DicePool {
  const pool = createEmptyDicePool();
  // 8 total dice: 2 Omni + 3 active element + 2 second char element + 1 third char element
  pool.omni += 2;
  pool[team[0].element] += 3;
  pool[team[1].element] += 2;
  pool[team[2].element] += 1;
  return pool;
}

export function createMatchStateFromPreset(
  preset: TeamPreset,
  cardDb: CardDatabase,
): GameState {
  const playerCards: [CharacterCard, CharacterCard, CharacterCard] = [
    resolveCharacterCard(preset.playerCharacters[0], cardDb),
    resolveCharacterCard(preset.playerCharacters[1], cardDb),
    resolveCharacterCard(preset.playerCharacters[2], cardDb),
  ];

  const opponentCards: [CharacterCard, CharacterCard, CharacterCard] = [
    resolveCharacterCard(preset.opponentCharacters[0], cardDb),
    resolveCharacterCard(preset.opponentCharacters[1], cardDb),
    resolveCharacterCard(preset.opponentCharacters[2], cardDb),
  ];

  const playerHand = preset.playerHand.filter(
    (cardId) =>
      cardDb.actions[cardId] !== undefined ||
      STARTER_ACTION_MAP[cardId] !== undefined,
  );

  const opponentHand = DEFAULT_OPPONENT_HAND.filter(
    (cardId) => cardDb.actions[cardId] !== undefined,
  );

  const playerDice = buildStarterDicePool(playerCards);
  const opponentDice = buildStarterDicePool(opponentCards);

  return createInitialGameState(playerCards, opponentCards, {
    round: 1,
    activePlayer: 'player',
    playerOptions: {
      activeIndex: 0,
      dice: playerDice,
      hand: playerHand,
      deckCount: Math.max(0, 30 - playerHand.length),
    },
    opponentOptions: {
      activeIndex: 0,
      dice: opponentDice,
      hand: opponentHand,
      deckCount: Math.max(0, 30 - opponentHand.length),
    },
  });
}
