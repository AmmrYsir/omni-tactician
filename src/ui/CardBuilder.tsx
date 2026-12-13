import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  exportBundleToJson,
  importBundleFromJson,
  type CustomCardBundle,
  type TeamPreset,
} from '../data/storage.ts';
import {
  ACTION_CARD_CATEGORIES,
  ELEMENTS,
  WEAPON_TYPES,
  type ActionCard,
  type ActionCardCategory,
  type ActionCardEffect,
  type CharacterCard,
  type CostSpec,
  type DamageElement,
  type Element,
  type SkillSpec,
  type WeaponType,
} from '../engine/types.ts';
import { ElementIcon } from './ElementIcon.tsx';
import { CATEGORY_LABELS, ELEMENT_LABELS, slugifyId } from './helpers.ts';

interface CardBuilderProps {
  isOpen: boolean;
  onClose: () => void;
  customCharacters: CharacterCard[];
  customActions: ActionCard[];
  customPresets: TeamPreset[];
  onSaveCharacter: (card: CharacterCard) => void;
  onDeleteCharacter: (id: string) => void;
  onSaveAction: (card: ActionCard) => void;
  onDeleteAction: (id: string) => void;
  onImportBundle: (bundle: CustomCardBundle) => void;
}

type BuilderTab = 'character' | 'action' | 'json';

type EffectPresetKind =
  | 'heal'
  | 'shield'
  | 'gainOmni'
  | 'fastSwitch'
  | 'switchDiscount'
  | 'damageBonus'
  | 'damageReduction'
  | 'energyGain'
  | 'draw';

interface CharFormState {
  id: string;
  name: string;
  element: Element;
  weapon: WeaponType;
  maxHp: number;
  maxEnergy: number;
  normalName: string;
  normalMatch: number;
  normalUnaligned: number;
  normalDmg: number;
  normalEl: DamageElement;
  skillName: string;
  skillMatch: number;
  skillUnaligned: number;
  skillDmg: number;
  skillSummonEnabled: boolean;
  skillSummonName: string;
  skillSummonDmg: number;
  skillSummonUsages: number;
  burstName: string;
  burstMatch: number;
  burstEnergy: number;
  burstDmg: number;
  burstSummonEnabled: boolean;
  burstSummonName: string;
  burstSummonDmg: number;
  burstSummonUsages: number;
}

interface ActionFormState {
  id: string;
  name: string;
  category: ActionCardCategory;
  matching: number;
  costElement: Element | '';
  unaligned: number;
  anySame: number;
  omni: number;
  isFastAction: boolean;
  effectKind: EffectPresetKind;
  effectAmount: number;
  effectUsages: number;
  description: string;
}

function createEmptyCharForm(): CharFormState {
  return {
    id: '',
    name: '',
    element: 'pyro',
    weapon: 'sword',
    maxHp: 10,
    maxEnergy: 2,
    normalName: 'Normal Attack',
    normalMatch: 1,
    normalUnaligned: 2,
    normalDmg: 2,
    normalEl: 'physical',
    skillName: 'Elemental Skill',
    skillMatch: 3,
    skillUnaligned: 0,
    skillDmg: 3,
    skillSummonEnabled: false,
    skillSummonName: '',
    skillSummonDmg: 1,
    skillSummonUsages: 2,
    burstName: 'Elemental Burst',
    burstMatch: 3,
    burstEnergy: 2,
    burstDmg: 5,
    burstSummonEnabled: false,
    burstSummonName: '',
    burstSummonDmg: 2,
    burstSummonUsages: 2,
  };
}

function charCardToForm(card: CharacterCard): CharFormState {
  const [n, s, b] = card.skills;
  return {
    id: card.id,
    name: card.name,
    element: card.element,
    weapon: card.weapon,
    maxHp: card.maxHp,
    maxEnergy: card.maxEnergy,
    normalName: n.name,
    normalMatch: n.cost.matching ?? 1,
    normalUnaligned: n.cost.unaligned ?? 2,
    normalDmg: n.damage,
    normalEl: n.damageElement,
    skillName: s.name,
    skillMatch: s.cost.matching ?? 3,
    skillUnaligned: s.cost.unaligned ?? 0,
    skillDmg: s.damage,
    skillSummonEnabled: Boolean(s.summonSpec),
    skillSummonName: s.summonSpec?.name ?? '',
    skillSummonDmg: s.summonSpec?.damage ?? 1,
    skillSummonUsages: s.summonSpec?.usages ?? 2,
    burstName: b.name,
    burstMatch: b.cost.matching ?? 3,
    burstEnergy: b.cost.energy ?? card.maxEnergy,
    burstDmg: b.damage,
    burstSummonEnabled: Boolean(b.summonSpec),
    burstSummonName: b.summonSpec?.name ?? '',
    burstSummonDmg: b.summonSpec?.damage ?? 2,
    burstSummonUsages: b.summonSpec?.usages ?? 2,
  };
}

function createEmptyActionForm(): ActionFormState {
  return {
    id: '',
    name: '',
    category: 'event',
    matching: 0,
    costElement: '',
    unaligned: 1,
    anySame: 0,
    omni: 0,
    isFastAction: true,
    effectKind: 'gainOmni',
    effectAmount: 1,
    effectUsages: 1,
    description: '',
  };
}

function actionCardToForm(card: ActionCard): ActionFormState {
  const ef = card.effect;
  let effectKind: EffectPresetKind = 'gainOmni';
  let effectAmount = 1;
  let effectUsages = 1;

  switch (ef.type) {
    case 'heal':
      effectKind = 'heal';
      effectAmount = ef.amount;
      break;
    case 'shield':
      effectKind = 'shield';
      effectAmount = ef.amount;
      break;
    case 'gainOmni':
      effectKind = 'gainOmni';
      effectAmount = ef.count;
      break;
    case 'fastSwitch':
      effectKind = 'fastSwitch';
      effectAmount = 1;
      break;
    case 'switchDiscount':
      effectKind = 'switchDiscount';
      effectAmount = ef.amount;
      break;
    case 'damageBonus':
      effectKind = 'damageBonus';
      effectAmount = ef.amount;
      effectUsages = ef.usages ?? 1;
      break;
    case 'damageReduction':
      effectKind = 'damageReduction';
      effectAmount = ef.amount;
      effectUsages = ef.usages ?? 1;
      break;
    case 'energyGain':
      effectKind = 'energyGain';
      effectAmount = ef.amount;
      break;
    case 'draw':
      effectKind = 'draw';
      effectAmount = ef.count;
      break;
    default:
      break;
  }

  return {
    id: card.id,
    name: card.name,
    category: card.category,
    matching: card.cost.matching ?? 0,
    costElement: card.cost.element ?? '',
    unaligned: card.cost.unaligned ?? 0,
    anySame: card.cost.anySame ?? 0,
    omni: card.cost.omni ?? 0,
    isFastAction: card.isFastAction,
    effectKind,
    effectAmount,
    effectUsages,
    description: card.description,
  };
}

function buildActionEffect(
  kind: EffectPresetKind,
  amount: number,
  usages: number,
  category: ActionCardCategory,
): { effect: ActionCardEffect; requiresTarget: boolean; autoDesc: string } {
  const amt = Math.max(1, Math.floor(amount));
  const use = Math.max(1, Math.floor(usages));

  switch (kind) {
    case 'heal':
      return {
        effect: {
          type: 'heal',
          amount: amt,
          target: 'selected',
          satiate: category === 'food',
        },
        requiresTarget: true,
        autoDesc: `Heal target character for ${amt} HP.`,
      };
    case 'shield':
      return {
        effect: { type: 'shield', amount: amt, target: 'active' },
        requiresTarget: false,
        autoDesc: `Grant +${amt} Shield to your Active Character.`,
      };
    case 'gainOmni':
      return {
        effect: { type: 'gainOmni', count: amt },
        requiresTarget: false,
        autoDesc: `Create ${amt} Omni ${amt === 1 ? 'Die' : 'Dice'}.`,
      };
    case 'fastSwitch':
      return {
        effect: { type: 'fastSwitch' },
        requiresTarget: false,
        autoDesc: 'Next Switch Character is treated as a Fast Action.',
      };
    case 'switchDiscount':
      return {
        effect: { type: 'switchDiscount', amount: amt },
        requiresTarget: false,
        autoDesc: `Next Switch Character costs ${amt} fewer Elemental Die.`,
      };
    case 'damageBonus':
      return {
        effect: { type: 'damageBonus', amount: amt, usages: use, element: 'any' },
        requiresTarget: false,
        autoDesc: `Next ${use} attack(s) deal +${amt} DMG.`,
      };
    case 'damageReduction':
      return {
        effect: {
          type: 'damageReduction',
          amount: amt,
          usages: use,
          target: 'selected',
        },
        requiresTarget: true,
        autoDesc: `Target character takes -${amt} DMG on the next ${use} hit(s).`,
      };
    case 'energyGain':
      return {
        effect: { type: 'energyGain', amount: amt, target: 'selected' },
        requiresTarget: true,
        autoDesc: `Target character gains +${amt} Energy.`,
      };
    case 'draw':
      return {
        effect: { type: 'draw', count: amt },
        requiresTarget: false,
        autoDesc: `Draw ${amt} ${amt === 1 ? 'card' : 'cards'}.`,
      };
  }
}

export function CardBuilder({
  isOpen,
  onClose,
  customCharacters,
  customActions,
  customPresets,
  onSaveCharacter,
  onDeleteCharacter,
  onSaveAction,
  onDeleteAction,
  onImportBundle,
}: CardBuilderProps) {
  const [tab, setTab] = useState<BuilderTab>('character');
  const [charForm, setCharForm] = useState<CharFormState>(createEmptyCharForm);
  const [actionForm, setActionForm] = useState<ActionFormState>(createEmptyActionForm);
  const [importText, setImportText] = useState('');
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    null,
  );

  // Close modal on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const exportJson = exportBundleToJson({
    version: 1,
    characters: customCharacters,
    actions: customActions,
    presets: customPresets,
  });

  const handleSaveCharSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = charForm.name.trim();
    if (!name) {
      setFeedback({ kind: 'err', text: 'Character name is required.' });
      return;
    }

    const id = charForm.id || slugifyId(name, 'custom_char');
    const maxHp = Math.max(1, Math.min(30, Math.floor(charForm.maxHp)));
    const maxEnergy = Math.max(1, Math.min(5, Math.floor(charForm.maxEnergy)));

    const normalSkill: SkillSpec = {
      id: `${id}_normal`,
      name: charForm.normalName.trim() || 'Normal Attack',
      type: 'normal',
      cost: {
        element: charForm.element,
        matching: Math.max(0, Math.floor(charForm.normalMatch)),
        unaligned: Math.max(0, Math.floor(charForm.normalUnaligned)),
      },
      damage: Math.max(0, Math.floor(charForm.normalDmg)),
      damageElement: charForm.normalEl,
      energyGain: 1,
      description: `Deals ${Math.max(0, Math.floor(charForm.normalDmg))} ${charForm.normalEl === 'physical' ? 'Physical' : ELEMENT_LABELS[charForm.normalEl]} DMG.`,
    };

    const skillSummonId = `${id}_skill_summon`;
    const elementalSkill: SkillSpec = {
      id: `${id}_skill`,
      name: charForm.skillName.trim() || 'Elemental Skill',
      type: 'skill',
      cost: {
        element: charForm.element,
        matching: Math.max(0, Math.floor(charForm.skillMatch)),
        ...(charForm.skillUnaligned > 0
          ? { unaligned: Math.floor(charForm.skillUnaligned) }
          : {}),
      },
      damage: Math.max(0, Math.floor(charForm.skillDmg)),
      damageElement: charForm.element,
      energyGain: 1,
      ...(charForm.skillSummonEnabled
        ? {
            summonId: skillSummonId,
            summonSpec: {
              id: skillSummonId,
              name: charForm.skillSummonName.trim() || `${name} Summon`,
              element: charForm.element,
              damage: Math.max(0, Math.floor(charForm.skillSummonDmg)),
              usages: Math.max(1, Math.floor(charForm.skillSummonUsages)),
              maxUsages: Math.max(1, Math.floor(charForm.skillSummonUsages)),
            },
          }
        : {}),
      description: `Deals ${Math.max(0, Math.floor(charForm.skillDmg))} ${ELEMENT_LABELS[charForm.element]} DMG${charForm.skillSummonEnabled ? ` and summons ${charForm.skillSummonName.trim() || `${name} Summon`}` : ''}.`,
    };

    const burstSummonId = `${id}_burst_summon`;
    const burstSkill: SkillSpec = {
      id: `${id}_burst`,
      name: charForm.burstName.trim() || 'Elemental Burst',
      type: 'burst',
      cost: {
        element: charForm.element,
        matching: Math.max(0, Math.floor(charForm.burstMatch)),
        energy: Math.max(0, Math.min(maxEnergy, Math.floor(charForm.burstEnergy))),
      },
      damage: Math.max(0, Math.floor(charForm.burstDmg)),
      damageElement: charForm.element,
      energyGain: 0,
      ...(charForm.burstSummonEnabled
        ? {
            summonId: burstSummonId,
            summonSpec: {
              id: burstSummonId,
              name: charForm.burstSummonName.trim() || `${name} Burst Summon`,
              element: charForm.element,
              damage: Math.max(0, Math.floor(charForm.burstSummonDmg)),
              usages: Math.max(1, Math.floor(charForm.burstSummonUsages)),
              maxUsages: Math.max(1, Math.floor(charForm.burstSummonUsages)),
            },
          }
        : {}),
      description: `Deals ${Math.max(0, Math.floor(charForm.burstDmg))} ${ELEMENT_LABELS[charForm.element]} DMG${charForm.burstSummonEnabled ? ` and summons ${charForm.burstSummonName.trim() || `${name} Burst Summon`}` : ''}.`,
    };

    const card: CharacterCard = {
      id,
      name,
      element: charForm.element,
      weapon: charForm.weapon,
      maxHp,
      maxEnergy,
      skills: [normalSkill, elementalSkill, burstSkill],
      isCustom: true,
    };

    onSaveCharacter(card);
    setCharForm(charCardToForm(card));
    setFeedback({ kind: 'ok', text: `Saved custom character "${card.name}".` });
  };

  const handleSaveActionSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = actionForm.name.trim();
    if (!name) {
      setFeedback({ kind: 'err', text: 'Action card name is required.' });
      return;
    }

    const id = actionForm.id || slugifyId(name, 'custom_action');
    const cost: CostSpec = {};
    if (actionForm.matching > 0) {
      cost.matching = Math.floor(actionForm.matching);
      if (actionForm.costElement) {
        cost.element = actionForm.costElement;
      }
    }
    if (actionForm.unaligned > 0) cost.unaligned = Math.floor(actionForm.unaligned);
    if (actionForm.anySame > 0) cost.anySame = Math.floor(actionForm.anySame);
    if (actionForm.omni > 0) cost.omni = Math.floor(actionForm.omni);

    const built = buildActionEffect(
      actionForm.effectKind,
      actionForm.effectAmount,
      actionForm.effectUsages,
      actionForm.category,
    );

    const card: ActionCard = {
      id,
      name,
      category: actionForm.category,
      cost,
      isFastAction: actionForm.isFastAction,
      requiresTargetCharacter: built.requiresTarget,
      description: actionForm.description.trim() || built.autoDesc,
      effect: built.effect,
      isCustom: true,
    };

    onSaveAction(card);
    setActionForm(actionCardToForm(card));
    setFeedback({ kind: 'ok', text: `Saved custom action card "${card.name}".` });
  };

  const handleCopyExport = async () => {
    try {
      await navigator.clipboard.writeText(exportJson);
      setFeedback({ kind: 'ok', text: 'Copied JSON bundle to clipboard.' });
    } catch {
      setFeedback({
        kind: 'err',
        text: 'Clipboard access denied — select and copy from the JSON box.',
      });
    }
  };

  const handleDownloadExport = () => {
    const blob = new Blob([exportJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'omni-tactician-bundle.json';
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ kind: 'ok', text: 'Downloaded omni-tactician-bundle.json.' });
  };

  const handleImportJsonString = (raw: string) => {
    const res = importBundleFromJson(raw);
    if (!res.ok) {
      setFeedback({ kind: 'err', text: res.error });
      return;
    }
    onImportBundle(res.bundle);
    const presetCount = res.bundle.presets?.length ?? 0;
    setFeedback({
      kind: 'ok',
      text: `Imported ${res.bundle.characters.length} character(s), ${res.bundle.actions.length} action card(s), and ${presetCount} preset(s).`,
    });
    setImportText('');
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      handleImportJsonString(content);
    };
    reader.onerror = () => {
      setFeedback({ kind: 'err', text: 'Failed to read uploaded JSON file.' });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="card-builder-title"
      >
        <div className="modal-header">
          <h2 id="card-builder-title" className="modal-title">
            Custom Card Builder &amp; Bundle Manager
          </h2>
          <button
            type="button"
            className="cmd-btn"
            onClick={onClose}
            aria-label="Close Card Builder"
          >
            Close (Esc)
          </button>
        </div>

        <div className="modal-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'character'}
            className={`modal-tab ${tab === 'character' ? 'active' : ''}`}
            onClick={() => {
              setTab('character');
              setFeedback(null);
            }}
          >
            Custom Character ({customCharacters.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'action'}
            className={`modal-tab ${tab === 'action' ? 'active' : ''}`}
            onClick={() => {
              setTab('action');
              setFeedback(null);
            }}
          >
            Custom Action Card ({customActions.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'json'}
            className={`modal-tab ${tab === 'json' ? 'active' : ''}`}
            onClick={() => {
              setTab('json');
              setFeedback(null);
            }}
          >
            Import / Export JSON
          </button>
        </div>

        <div className="modal-body">
          {feedback && (
            <div className={`feedback-msg ${feedback.kind}`}>{feedback.text}</div>
          )}

          {/* TAB 1: CUSTOM CHARACTER */}
          {tab === 'character' && (
            <div className="builder-grid">
              <div className="saved-list">
                <div className="inline-row" style={{ justifyContent: 'space-between' }}>
                  <strong style={{ fontSize: 12 }}>Saved Characters</strong>
                  <button
                    type="button"
                    className="cmd-btn"
                    style={{ padding: '2px 7px', fontSize: 11 }}
                    onClick={() => {
                      setCharForm(createEmptyCharForm());
                      setFeedback(null);
                    }}
                  >
                    + New
                  </button>
                </div>
                {customCharacters.length === 0 ? (
                  <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                    No custom characters saved yet.
                  </span>
                ) : (
                  customCharacters.map((c) => (
                    <div
                      key={c.id}
                      className={`saved-item ${charForm.id === c.id ? 'selected' : ''}`}
                    >
                      <button
                        type="button"
                        style={{
                          background: 'transparent',
                          border: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          padding: 0,
                          textAlign: 'left',
                          flex: 1,
                        }}
                        onClick={() => {
                          setCharForm(charCardToForm(c));
                          setFeedback(null);
                        }}
                      >
                        <ElementIcon element={c.element} size={14} />
                        <span>{c.name}</span>
                      </button>
                      <button
                        type="button"
                        className="icon-x-btn"
                        title={`Delete ${c.name}`}
                        onClick={() => {
                          onDeleteCharacter(c.id);
                          if (charForm.id === c.id) {
                            setCharForm(createEmptyCharForm());
                          }
                          setFeedback({ kind: 'ok', text: `Deleted "${c.name}".` });
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleSaveCharSubmit} className="form-grid">
                <label className="form-field full">
                  <span>Character Name</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Furina"
                    value={charForm.name}
                    onChange={(e) =>
                      setCharForm((f) => ({ ...f, name: e.target.value }))
                    }
                  />
                </label>

                <label className="form-field">
                  <span>Element</span>
                  <select
                    value={charForm.element}
                    onChange={(e) =>
                      setCharForm((f) => ({
                        ...f,
                        element: e.target.value as Element,
                      }))
                    }
                  >
                    {ELEMENTS.map((el) => (
                      <option key={el} value={el}>
                        {ELEMENT_LABELS[el]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-field">
                  <span>Weapon Type</span>
                  <select
                    value={charForm.weapon}
                    onChange={(e) =>
                      setCharForm((f) => ({
                        ...f,
                        weapon: e.target.value as WeaponType,
                      }))
                    }
                  >
                    {WEAPON_TYPES.map((w) => (
                      <option key={w} value={w}>
                        {w[0].toUpperCase() + w.slice(1)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-field">
                  <span>Max HP</span>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={charForm.maxHp}
                    onChange={(e) =>
                      setCharForm((f) => ({ ...f, maxHp: Number(e.target.value) }))
                    }
                  />
                </label>

                <label className="form-field">
                  <span>Max Energy</span>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={charForm.maxEnergy}
                    onChange={(e) =>
                      setCharForm((f) => ({
                        ...f,
                        maxEnergy: Number(e.target.value),
                      }))
                    }
                  />
                </label>

                {/* Normal Attack */}
                <div className="skill-fieldset full">
                  <span className="skill-fieldset-title">Normal Attack</span>
                  <div className="form-grid">
                    <label className="form-field">
                      <span>Name</span>
                      <input
                        type="text"
                        value={charForm.normalName}
                        onChange={(e) =>
                          setCharForm((f) => ({ ...f, normalName: e.target.value }))
                        }
                      />
                    </label>
                    <label className="form-field">
                      <span>DMG Element</span>
                      <select
                        value={charForm.normalEl}
                        onChange={(e) =>
                          setCharForm((f) => ({
                            ...f,
                            normalEl: e.target.value as DamageElement,
                          }))
                        }
                      >
                        <option value="physical">Physical</option>
                        {ELEMENTS.map((el) => (
                          <option key={el} value={el}>
                            {ELEMENT_LABELS[el]}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="form-field">
                      <span>Matching / Unaligned Dice</span>
                      <div className="inline-row">
                        <input
                          type="number"
                          min={0}
                          max={6}
                          style={{ width: 65 }}
                          value={charForm.normalMatch}
                          onChange={(e) =>
                            setCharForm((f) => ({
                              ...f,
                              normalMatch: Number(e.target.value),
                            }))
                          }
                        />
                        <span>+</span>
                        <input
                          type="number"
                          min={0}
                          max={6}
                          style={{ width: 65 }}
                          value={charForm.normalUnaligned}
                          onChange={(e) =>
                            setCharForm((f) => ({
                              ...f,
                              normalUnaligned: Number(e.target.value),
                            }))
                          }
                        />
                      </div>
                    </label>
                    <label className="form-field">
                      <span>Damage</span>
                      <input
                        type="number"
                        min={0}
                        max={12}
                        value={charForm.normalDmg}
                        onChange={(e) =>
                          setCharForm((f) => ({
                            ...f,
                            normalDmg: Number(e.target.value),
                          }))
                        }
                      />
                    </label>
                  </div>
                </div>

                {/* Elemental Skill */}
                <div className="skill-fieldset full">
                  <span className="skill-fieldset-title">Elemental Skill</span>
                  <div className="form-grid">
                    <label className="form-field">
                      <span>Name</span>
                      <input
                        type="text"
                        value={charForm.skillName}
                        onChange={(e) =>
                          setCharForm((f) => ({ ...f, skillName: e.target.value }))
                        }
                      />
                    </label>
                    <label className="form-field">
                      <span>Damage</span>
                      <input
                        type="number"
                        min={0}
                        max={12}
                        value={charForm.skillDmg}
                        onChange={(e) =>
                          setCharForm((f) => ({
                            ...f,
                            skillDmg: Number(e.target.value),
                          }))
                        }
                      />
                    </label>
                    <label className="form-field">
                      <span>Matching Dice</span>
                      <input
                        type="number"
                        min={0}
                        max={6}
                        value={charForm.skillMatch}
                        onChange={(e) =>
                          setCharForm((f) => ({
                            ...f,
                            skillMatch: Number(e.target.value),
                          }))
                        }
                      />
                    </label>
                    <label className="form-field">
                      <span>Unaligned Dice</span>
                      <input
                        type="number"
                        min={0}
                        max={6}
                        value={charForm.skillUnaligned}
                        onChange={(e) =>
                          setCharForm((f) => ({
                            ...f,
                            skillUnaligned: Number(e.target.value),
                          }))
                        }
                      />
                    </label>
                  </div>
                  <label className="inline-row" style={{ fontSize: 12 }}>
                    <input
                      type="checkbox"
                      checked={charForm.skillSummonEnabled}
                      onChange={(e) =>
                        setCharForm((f) => ({
                          ...f,
                          skillSummonEnabled: e.target.checked,
                        }))
                      }
                    />
                    <span>Creates End-Phase Summon</span>
                  </label>
                  {charForm.skillSummonEnabled && (
                    <div className="form-grid">
                      <label className="form-field full">
                        <span>Summon Name</span>
                        <input
                          type="text"
                          placeholder="e.g. Salon Members"
                          value={charForm.skillSummonName}
                          onChange={(e) =>
                            setCharForm((f) => ({
                              ...f,
                              skillSummonName: e.target.value,
                            }))
                          }
                        />
                      </label>
                      <label className="form-field">
                        <span>Summon DMG</span>
                        <input
                          type="number"
                          min={0}
                          max={8}
                          value={charForm.skillSummonDmg}
                          onChange={(e) =>
                            setCharForm((f) => ({
                              ...f,
                              skillSummonDmg: Number(e.target.value),
                            }))
                          }
                        />
                      </label>
                      <label className="form-field">
                        <span>Usages</span>
                        <input
                          type="number"
                          min={1}
                          max={6}
                          value={charForm.skillSummonUsages}
                          onChange={(e) =>
                            setCharForm((f) => ({
                              ...f,
                              skillSummonUsages: Number(e.target.value),
                            }))
                          }
                        />
                      </label>
                    </div>
                  )}
                </div>

                {/* Elemental Burst */}
                <div className="skill-fieldset full">
                  <span className="skill-fieldset-title">Elemental Burst</span>
                  <div className="form-grid">
                    <label className="form-field">
                      <span>Name</span>
                      <input
                        type="text"
                        value={charForm.burstName}
                        onChange={(e) =>
                          setCharForm((f) => ({ ...f, burstName: e.target.value }))
                        }
                      />
                    </label>
                    <label className="form-field">
                      <span>Damage</span>
                      <input
                        type="number"
                        min={0}
                        max={15}
                        value={charForm.burstDmg}
                        onChange={(e) =>
                          setCharForm((f) => ({
                            ...f,
                            burstDmg: Number(e.target.value),
                          }))
                        }
                      />
                    </label>
                    <label className="form-field">
                      <span>Matching Dice</span>
                      <input
                        type="number"
                        min={0}
                        max={6}
                        value={charForm.burstMatch}
                        onChange={(e) =>
                          setCharForm((f) => ({
                            ...f,
                            burstMatch: Number(e.target.value),
                          }))
                        }
                      />
                    </label>
                    <label className="form-field">
                      <span>Energy Cost</span>
                      <input
                        type="number"
                        min={1}
                        max={5}
                        value={charForm.burstEnergy}
                        onChange={(e) =>
                          setCharForm((f) => ({
                            ...f,
                            burstEnergy: Number(e.target.value),
                          }))
                        }
                      />
                    </label>
                  </div>
                  <label className="inline-row" style={{ fontSize: 12 }}>
                    <input
                      type="checkbox"
                      checked={charForm.burstSummonEnabled}
                      onChange={(e) =>
                        setCharForm((f) => ({
                          ...f,
                          burstSummonEnabled: e.target.checked,
                        }))
                      }
                    />
                    <span>Creates End-Phase Summon</span>
                  </label>
                  {charForm.burstSummonEnabled && (
                    <div className="form-grid">
                      <label className="form-field full">
                        <span>Summon Name</span>
                        <input
                          type="text"
                          placeholder="e.g. Burst Summon"
                          value={charForm.burstSummonName}
                          onChange={(e) =>
                            setCharForm((f) => ({
                              ...f,
                              burstSummonName: e.target.value,
                            }))
                          }
                        />
                      </label>
                      <label className="form-field">
                        <span>Summon DMG</span>
                        <input
                          type="number"
                          min={0}
                          max={8}
                          value={charForm.burstSummonDmg}
                          onChange={(e) =>
                            setCharForm((f) => ({
                              ...f,
                              burstSummonDmg: Number(e.target.value),
                            }))
                          }
                        />
                      </label>
                      <label className="form-field">
                        <span>Usages</span>
                        <input
                          type="number"
                          min={1}
                          max={6}
                          value={charForm.burstSummonUsages}
                          onChange={(e) =>
                            setCharForm((f) => ({
                              ...f,
                              burstSummonUsages: Number(e.target.value),
                            }))
                          }
                        />
                      </label>
                    </div>
                  )}
                </div>

                <div className="inline-row full" style={{ justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="cmd-btn"
                    onClick={() => setCharForm(createEmptyCharForm())}
                  >
                    Reset Form
                  </button>
                  <button type="submit" className="cmd-btn primary">
                    {charForm.id ? 'Update Character' : 'Save Custom Character'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: CUSTOM ACTION CARD */}
          {tab === 'action' && (
            <div className="builder-grid">
              <div className="saved-list">
                <div className="inline-row" style={{ justifyContent: 'space-between' }}>
                  <strong style={{ fontSize: 12 }}>Saved Action Cards</strong>
                  <button
                    type="button"
                    className="cmd-btn"
                    style={{ padding: '2px 7px', fontSize: 11 }}
                    onClick={() => {
                      setActionForm(createEmptyActionForm());
                      setFeedback(null);
                    }}
                  >
                    + New
                  </button>
                </div>
                {customActions.length === 0 ? (
                  <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                    No custom action cards saved yet.
                  </span>
                ) : (
                  customActions.map((a) => (
                    <div
                      key={a.id}
                      className={`saved-item ${actionForm.id === a.id ? 'selected' : ''}`}
                    >
                      <button
                        type="button"
                        style={{
                          background: 'transparent',
                          border: 'none',
                          padding: 0,
                          textAlign: 'left',
                          flex: 1,
                        }}
                        onClick={() => {
                          setActionForm(actionCardToForm(a));
                          setFeedback(null);
                        }}
                      >
                        {a.name}
                      </button>
                      <button
                        type="button"
                        className="icon-x-btn"
                        title={`Delete ${a.name}`}
                        onClick={() => {
                          onDeleteAction(a.id);
                          if (actionForm.id === a.id) {
                            setActionForm(createEmptyActionForm());
                          }
                          setFeedback({ kind: 'ok', text: `Deleted "${a.name}".` });
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleSaveActionSubmit} className="form-grid">
                <label className="form-field full">
                  <span>Action Card Name</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Adeptus' Temptation"
                    value={actionForm.name}
                    onChange={(e) =>
                      setActionForm((f) => ({ ...f, name: e.target.value }))
                    }
                  />
                </label>

                <label className="form-field">
                  <span>Category</span>
                  <select
                    value={actionForm.category}
                    onChange={(e) =>
                      setActionForm((f) => ({
                        ...f,
                        category: e.target.value as ActionCardCategory,
                      }))
                    }
                  >
                    {ACTION_CARD_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {CATEGORY_LABELS[cat]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-field">
                  <span>Action Timing</span>
                  <label className="inline-row" style={{ paddingTop: 6 }}>
                    <input
                      type="checkbox"
                      checked={actionForm.isFastAction}
                      onChange={(e) =>
                        setActionForm((f) => ({
                          ...f,
                          isFastAction: e.target.checked,
                        }))
                      }
                    />
                    <span>Fast Action (does not pass turn)</span>
                  </label>
                </label>

                <label className="form-field">
                  <span>Unaligned Dice Cost</span>
                  <input
                    type="number"
                    min={0}
                    max={6}
                    value={actionForm.unaligned}
                    onChange={(e) =>
                      setActionForm((f) => ({
                        ...f,
                        unaligned: Number(e.target.value),
                      }))
                    }
                  />
                </label>

                <label className="form-field">
                  <span>Same-Element Cost (anySame)</span>
                  <input
                    type="number"
                    min={0}
                    max={6}
                    value={actionForm.anySame}
                    onChange={(e) =>
                      setActionForm((f) => ({
                        ...f,
                        anySame: Number(e.target.value),
                      }))
                    }
                  />
                </label>

                <label className="form-field">
                  <span>Matching Cost + Element</span>
                  <div className="inline-row">
                    <input
                      type="number"
                      min={0}
                      max={6}
                      style={{ width: 65 }}
                      value={actionForm.matching}
                      onChange={(e) =>
                        setActionForm((f) => ({
                          ...f,
                          matching: Number(e.target.value),
                        }))
                      }
                    />
                    <select
                      value={actionForm.costElement}
                      onChange={(e) =>
                        setActionForm((f) => ({
                          ...f,
                          costElement: e.target.value as Element | '',
                        }))
                      }
                    >
                      <option value="">Active El</option>
                      {ELEMENTS.map((el) => (
                        <option key={el} value={el}>
                          {ELEMENT_LABELS[el]}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                <label className="form-field">
                  <span>Strict Omni Cost</span>
                  <input
                    type="number"
                    min={0}
                    max={6}
                    value={actionForm.omni}
                    onChange={(e) =>
                      setActionForm((f) => ({ ...f, omni: Number(e.target.value) }))
                    }
                  />
                </label>

                <label className="form-field">
                  <span>Effect Preset</span>
                  <select
                    value={actionForm.effectKind}
                    onChange={(e) =>
                      setActionForm((f) => ({
                        ...f,
                        effectKind: e.target.value as EffectPresetKind,
                      }))
                    }
                  >
                    <option value="gainOmni">Gain Omni Dice</option>
                    <option value="heal">Heal Target Character</option>
                    <option value="shield">Grant Active Shield</option>
                    <option value="fastSwitch">Fast Switch Ready</option>
                    <option value="switchDiscount">Switch Cost Discount</option>
                    <option value="damageBonus">Damage Bonus (Next Hits)</option>
                    <option value="damageReduction">Damage Reduction (Food/Buff)</option>
                    <option value="energyGain">Energy Gain</option>
                    <option value="draw">Draw Cards</option>
                  </select>
                </label>

                <label className="form-field">
                  <span>Amount / Value</span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    disabled={actionForm.effectKind === 'fastSwitch'}
                    value={actionForm.effectAmount}
                    onChange={(e) =>
                      setActionForm((f) => ({
                        ...f,
                        effectAmount: Number(e.target.value),
                      }))
                    }
                  />
                </label>

                {(actionForm.effectKind === 'damageBonus' ||
                  actionForm.effectKind === 'damageReduction') && (
                  <label className="form-field">
                    <span>Usages</span>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={actionForm.effectUsages}
                      onChange={(e) =>
                        setActionForm((f) => ({
                          ...f,
                          effectUsages: Number(e.target.value),
                        }))
                      }
                    />
                  </label>
                )}

                <label className="form-field full">
                  <span>Description (optional — auto-generated if left blank)</span>
                  <input
                    type="text"
                    placeholder="Concise card effect description..."
                    value={actionForm.description}
                    onChange={(e) =>
                      setActionForm((f) => ({ ...f, description: e.target.value }))
                    }
                  />
                </label>

                <div className="inline-row full" style={{ justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="cmd-btn"
                    onClick={() => setActionForm(createEmptyActionForm())}
                  >
                    Reset Form
                  </button>
                  <button type="submit" className="cmd-btn primary">
                    {actionForm.id ? 'Update Action Card' : 'Save Action Card'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 3: IMPORT / EXPORT JSON */}
          {tab === 'json' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="skill-fieldset">
                <div className="inline-row" style={{ justifyContent: 'space-between' }}>
                  <span className="skill-fieldset-title">
                    Export Custom Cards &amp; Saved Presets (v1 JSON)
                  </span>
                  <div className="inline-row">
                    <button
                      type="button"
                      className="cmd-btn"
                      onClick={handleCopyExport}
                    >
                      Copy JSON
                    </button>
                    <button
                      type="button"
                      className="cmd-btn primary"
                      onClick={handleDownloadExport}
                    >
                      Download .json
                    </button>
                  </div>
                </div>
                <label className="form-field">
                  <textarea readOnly value={exportJson} aria-label="Exported bundle JSON" />
                </label>
              </div>

              <div className="skill-fieldset">
                <div className="inline-row" style={{ justifyContent: 'space-between' }}>
                  <span className="skill-fieldset-title">Import JSON Bundle</span>
                  <label className="cmd-btn" style={{ cursor: 'pointer' }}>
                    <span>Upload .json File</span>
                    <input
                      type="file"
                      accept=".json,application/json"
                      onChange={handleImportFile}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>
                <label className="form-field">
                  <span>Paste Omni Tactician Bundle JSON below:</span>
                  <textarea
                    placeholder='{"version": 1, "characters": [], "actions": [], "presets": []}'
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                  />
                </label>
                <div className="inline-row" style={{ justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="cmd-btn primary"
                    disabled={importText.trim().length === 0}
                    onClick={() => handleImportJsonString(importText)}
                  >
                    Validate &amp; Import Bundle
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
