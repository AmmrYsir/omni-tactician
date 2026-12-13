import { useMemo, useState, type CSSProperties } from 'react';
import { canPayCost, getEffectiveSkillCost } from '../engine/costs.ts';
import {
  AURA_ELEMENTS,
  countTotalDice,
  createEmptyDicePool,
  getActiveCharacter,
  getTotalShield,
  MAX_SUMMONS,
  type CardDatabase,
  type CharacterIndex,
  type CharacterState,
  type GameState,
  type PlayerId,
  type PlayerState,
  type SkillSpec,
} from '../engine/types.ts';
import { ElementIcon, StatIcon } from './ElementIcon.tsx';
import {
  addSummonTemplate,
  adjustCharacterHp,
  adjustCombatStatusCounter,
  adjustSideDice,
  adjustSideShield,
  adjustSummonUsages,
  DICE_DISPLAY_ORDER,
  DICE_LABELS,
  ELEMENT_COLORS,
  ELEMENT_LABELS,
  getAvailableSummonTemplates,
  getCostPills,
  removeSummonAt,
  removeSupportAt,
  replaceCharacterSlot,
  rollRandomDice,
  setActiveCharacterSlot,
  setCharacterEnergy,
  setSideDicePool,
  toggleCharacterAura,
  toggleCharacterFrozen,
  toggleCombatStatusFlag,
  updatePlayerSide,
} from './helpers.ts';

interface BoardViewProps {
  state: GameState;
  cardDb: CardDatabase;
  onUpdateState: (nextState: GameState, description?: string) => void;
  onUsePlayerSkill: (skillIndex: 0 | 1 | 2) => void;
}

function CostPillsView({
  skill,
  charElement,
  player,
  char,
}: {
  skill: SkillSpec;
  charElement: CharacterState['element'];
  player: PlayerState;
  char: CharacterState;
}) {
  const effective = getEffectiveSkillCost(player, char, skill);
  const pills = getCostPills(effective.cost, charElement);
  if (pills.length === 0) {
    return (
      <span className="cost-pills">
        <span className="cost-pill free">0</span>
      </span>
    );
  }
  return (
    <span className="cost-pills">
      {pills.map((pill, idx) => (
        <span
          key={`${pill.kind}-${idx}`}
          className={`cost-pill ${pill.kind === 'energy' ? 'energy' : ''}`}
          title={pill.label}
        >
          {pill.kind === 'matching' && pill.element ? (
            <ElementIcon element={pill.element} size={11} />
          ) : pill.kind === 'omni' ? (
            <ElementIcon element="omni" size={11} />
          ) : pill.kind === 'energy' ? (
            <StatIcon kind="energy" size={10} />
          ) : null}
          <span>{pill.amount}</span>
        </span>
      ))}
    </span>
  );
}

interface SideBoardProps {
  side: PlayerId;
  player: PlayerState;
  state: GameState;
  cardDb: CardDatabase;
  sortedCharacters: { id: string; name: string; element: CharacterState['element'] }[];
  summonTemplates: ReturnType<typeof getAvailableSummonTemplates>;
  onUpdateState: (nextState: GameState, description?: string) => void;
  onUsePlayerSkill?: (skillIndex: 0 | 1 | 2) => void;
}

function SideBoard({
  side,
  player,
  state,
  cardDb,
  sortedCharacters,
  summonTemplates,
  onUpdateState,
  onUsePlayerSkill,
}: SideBoardProps) {
  const [showOppDiceEditor, setShowOppDiceEditor] = useState(false);
  const [selectedSummonId, setSelectedSummonId] = useState('');

  const isPlayer = side === 'player';
  const activeChar = getActiveCharacter(player);
  const activeCard = cardDb.characters[activeChar.cardId];
  const totalDice = countTotalDice(player.dice);
  const totalShield = getTotalShield(player);
  const cs = player.combatStatus;

  const handleAddSummon = (summonId: string) => {
    if (!summonId) return;
    const tpl = summonTemplates.find((s) => s.id === summonId);
    if (!tpl) return;
    onUpdateState(
      addSummonTemplate(state, side, tpl),
      `Added ${tpl.name} summon to ${isPlayer ? 'your' : "opponent's"} board.`,
    );
    setSelectedSummonId('');
  };

  return (
    <section
      className={`side-board ${isPlayer ? 'is-player' : 'is-opponent'}`}
      aria-label={isPlayer ? 'Your Board' : 'Opponent Board'}
    >
      {/* Side Header */}
      <div className="side-header">
        <div className="side-title-row">
          <span className={`side-label ${side}`}>
            {isPlayer ? 'Your Board' : 'Opponent Board'}
          </span>
          <button
            type="button"
            className={`toggle-chip ${player.hasEndedRound ? 'ended' : ''}`}
            onClick={() =>
              onUpdateState(
                updatePlayerSide(state, side, (p) => {
                  p.hasEndedRound = !p.hasEndedRound;
                }),
                `${isPlayer ? 'You' : 'Opponent'} marked as ${player.hasEndedRound ? 'Active' : 'Ended Round'}.`,
              )
            }
            title="Toggle whether this side has declared End of Round"
          >
            {player.hasEndedRound ? 'Ended Round' : 'In Round'}
          </button>
        </div>

        <div className="side-controls">
          {/* Shield Stepper */}
          <div className="mini-stepper" title="Active Shield (absorbs damage on Active Character)">
            <StatIcon kind="shield" size={13} />
            <span>Shield</span>
            <button
              type="button"
              className="mini-btn"
              onClick={() => onUpdateState(adjustSideShield(state, side, 'shield', -1))}
              disabled={cs.shield <= 0}
              aria-label="Decrease shield"
            >
              −
            </button>
            <strong>{cs.shield}</strong>
            <button
              type="button"
              className="mini-btn"
              onClick={() => onUpdateState(adjustSideShield(state, side, 'shield', 1))}
              aria-label="Increase shield"
            >
              +
            </button>
          </div>

          {/* Crystallize Shield Stepper */}
          <div className="mini-stepper" title="Crystallize Shield (max 2, absorbed first)">
            <ElementIcon element="geo" size={12} />
            <span>Cryst</span>
            <button
              type="button"
              className="mini-btn"
              onClick={() =>
                onUpdateState(adjustSideShield(state, side, 'crystallizeShield', -1))
              }
              disabled={cs.crystallizeShield <= 0}
              aria-label="Decrease crystallize shield"
            >
              −
            </button>
            <strong>{cs.crystallizeShield}</strong>
            <button
              type="button"
              className="mini-btn"
              onClick={() =>
                onUpdateState(adjustSideShield(state, side, 'crystallizeShield', 1))
              }
              disabled={cs.crystallizeShield >= 2}
              aria-label="Increase crystallize shield"
            >
              +
            </button>
          </div>

          {totalShield > 0 && (
            <span className="micro-badge dr" title="Total active shield protection">
              Total {totalShield}
            </span>
          )}

          {/* Opponent Visible Dice Quick Control */}
          {!isPlayer && (
            <div className="mini-stepper" title="Opponent visible dice (powers Opponent Threat Check)">
              <StatIcon kind="dice" size={13} />
              <span>Dice</span>
              <button
                type="button"
                className="mini-btn"
                onClick={() => {
                  const targetDie =
                    player.dice.omni > 0
                      ? 'omni'
                      : player.dice[activeChar.element] > 0
                        ? activeChar.element
                        : DICE_DISPLAY_ORDER.find((d) => player.dice[d] > 0);
                  if (targetDie) {
                    onUpdateState(adjustSideDice(state, 'opponent', targetDie, -1));
                  }
                }}
                disabled={totalDice <= 0}
                aria-label="Remove one opponent die"
              >
                −
              </button>
              <strong>{totalDice}</strong>
              <button
                type="button"
                className="mini-btn"
                onClick={() =>
                  onUpdateState(adjustSideDice(state, 'opponent', activeChar.element, 1))
                }
                aria-label="Add one opponent active-element die"
              >
                +
              </button>
              <button
                type="button"
                className={`toggle-chip ${showOppDiceEditor ? 'active' : ''}`}
                onClick={() => setShowOppDiceEditor((v) => !v)}
                style={{ padding: '1px 6px', marginLeft: 2 }}
              >
                {showOppDiceEditor ? 'Hide' : 'Edit'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Opponent Dice Detailed Editor */}
      {!isPlayer && showOppDiceEditor && (
        <div className="opp-dice-drawer">
          {DICE_DISPLAY_ORDER.map((die) => (
            <div key={die} className="opp-dice-chip">
              <ElementIcon element={die} size={13} />
              <span style={{ color: 'var(--text-secondary)' }}>
                {DICE_LABELS[die].slice(0, 4)}
              </span>
              <button
                type="button"
                className="mini-btn"
                onClick={() => onUpdateState(adjustSideDice(state, 'opponent', die, -1))}
                disabled={player.dice[die] <= 0}
                aria-label={`Decrease opponent ${die} dice`}
              >
                −
              </button>
              <strong>{player.dice[die]}</strong>
              <button
                type="button"
                className="mini-btn"
                onClick={() => onUpdateState(adjustSideDice(state, 'opponent', die, 1))}
                aria-label={`Increase opponent ${die} dice`}
              >
                +
              </button>
            </div>
          ))}
          <button
            type="button"
            className="cmd-btn"
            style={{ padding: '3px 7px', fontSize: 11 }}
            onClick={() =>
              onUpdateState(
                setSideDicePool(state, 'opponent', rollRandomDice(8)),
                'Rolled 8 opponent dice.',
              )
            }
          >
            Roll 8
          </button>
          <button
            type="button"
            className="cmd-btn"
            style={{ padding: '3px 7px', fontSize: 11 }}
            onClick={() =>
              onUpdateState(
                setSideDicePool(state, 'opponent', createEmptyDicePool()),
                'Cleared opponent dice.',
              )
            }
          >
            Clear
          </button>
        </div>
      )}

      {/* 3 Character Cards */}
      <div className="char-grid">
        {([0, 1, 2] as const).map((idx: CharacterIndex) => {
          const char = player.characters[idx];
          const isActive = player.activeIndex === idx;
          const hpPct = char.maxHp > 0 ? Math.round((char.hp / char.maxHp) * 100) : 0;
          const hpTone = hpPct > 55 ? 'healthy' : hpPct > 25 ? 'warn' : 'critical';
          const elColor = ELEMENT_COLORS[char.element];

          return (
            <article
              key={`${side}-${idx}`}
              className={`char-card ${isActive ? 'is-active' : ''} ${!char.alive ? 'is-ko' : ''} ${char.frozen ? 'is-frozen' : ''}`}
              style={{ '--char-el-color': elColor } as CSSProperties}
            >
              {/* Top Row: Element Icon + Character Selector + Active/Set Active */}
              <div className="char-top-row">
                <div className="char-select-wrap">
                  <ElementIcon element={char.element} size={17} />
                  <select
                    className="char-select"
                    value={char.cardId}
                    aria-label={`${isPlayer ? 'Player' : 'Opponent'} slot ${idx + 1} character`}
                    onChange={(e) =>
                      onUpdateState(
                        replaceCharacterSlot(state, side, idx, e.target.value, cardDb),
                        `Swapped slot ${idx + 1} to ${cardDb.characters[e.target.value]?.name ?? e.target.value}.`,
                      )
                    }
                  >
                    {sortedCharacters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({ELEMENT_LABELS[c.element]})
                      </option>
                    ))}
                  </select>
                </div>

                {isActive ? (
                  <span className="active-badge">ACTIVE</span>
                ) : (
                  <button
                    type="button"
                    className="set-active-btn"
                    disabled={!char.alive}
                    onClick={() =>
                      onUpdateState(
                        setActiveCharacterSlot(state, side, idx),
                        `Synced active ${isPlayer ? 'character' : 'opponent'} to ${char.name}.`,
                      )
                    }
                    title="Manually sync this character as Active (0 dice)"
                  >
                    Set Active
                  </button>
                )}
              </div>

              {/* HP Bar & Steppers */}
              <div className="hp-row">
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => onUpdateState(adjustCharacterHp(state, side, idx, -1))}
                  disabled={char.hp <= 0}
                  aria-label={`Decrease ${char.name} HP`}
                >
                  −
                </button>
                <div className="hp-bar-wrap">
                  <div className="hp-label-line">
                    <span className="inline-row" style={{ gap: 4 }}>
                      <StatIcon kind="hp" size={12} />
                      <strong>
                        {char.hp} / {char.maxHp}
                      </strong>
                    </span>
                    {!char.alive && <span className="ko-banner">KO</span>}
                  </div>
                  <div className="hp-track">
                    <div
                      className={`hp-fill ${hpTone}`}
                      style={{ width: `${hpPct}%` }}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => onUpdateState(adjustCharacterHp(state, side, idx, 1))}
                  disabled={char.hp >= char.maxHp}
                  aria-label={`Increase ${char.name} HP`}
                >
                  +
                </button>
              </div>

              {/* Energy Pips & Frozen Toggle */}
              <div className="energy-frozen-row">
                <div className="energy-pips" aria-label={`${char.name} energy`}>
                  {Array.from({ length: char.maxEnergy }, (_, pipIdx) => {
                    const level = pipIdx + 1;
                    const filled = char.energy >= level;
                    return (
                      <button
                        key={level}
                        type="button"
                        className={`energy-pip ${filled ? 'filled' : ''}`}
                        onClick={() =>
                          onUpdateState(
                            setCharacterEnergy(
                              state,
                              side,
                              idx,
                              char.energy === level ? level - 1 : level,
                            ),
                          )
                        }
                        title={`Set Energy to ${char.energy === level ? level - 1 : level} / ${char.maxEnergy}`}
                        aria-label={`Energy ${level} of ${char.maxEnergy}`}
                      >
                        {filled && <StatIcon kind="energy" size={10} />}
                      </button>
                    );
                  })}
                  <span style={{ fontSize: 10.5, color: 'var(--text-muted)', marginLeft: 2 }}>
                    {char.energy}/{char.maxEnergy}
                  </span>
                </div>

                <button
                  type="button"
                  className={`frozen-btn ${char.frozen ? 'is-frozen' : ''}`}
                  disabled={!char.alive}
                  onClick={() =>
                    onUpdateState(toggleCharacterFrozen(state, side, idx))
                  }
                  title="Toggle Frozen status"
                >
                  <StatIcon kind="frozen" size={12} />
                  <span>{char.frozen ? 'Frozen' : 'Freeze'}</span>
                </button>
              </div>

              {/* 1-Click Elemental Aura Pills */}
              <div className="aura-row" role="group" aria-label={`${char.name} elemental aura`}>
                {AURA_ELEMENTS.map((aura) => {
                  const isApplied = char.aura === aura;
                  return (
                    <button
                      key={aura}
                      type="button"
                      className={`aura-pill ${isApplied ? 'active' : ''}`}
                      style={{ '--aura-color': ELEMENT_COLORS[aura] } as CSSProperties}
                      disabled={!char.alive}
                      onClick={() =>
                        onUpdateState(toggleCharacterAura(state, side, idx, aura))
                      }
                      title={`${isApplied ? 'Clear' : 'Apply'} ${ELEMENT_LABELS[aura]} Aura`}
                      aria-pressed={isApplied}
                    >
                      <ElementIcon element={aura} size={13} />
                    </button>
                  );
                })}
              </div>

              {/* Equipment / Status Micro-Badges */}
              {(char.weaponCard ||
                char.artifactCard ||
                char.talentEquipped ||
                char.infusion ||
                char.damageReductionUsages > 0 ||
                char.satiated ||
                char.normalAttackDiscountUsages > 0) && (
                <div className="char-badges">
                  {char.weaponCard && (
                    <span className="micro-badge buff" title={char.weaponCard.name}>
                      ⚔ {char.weaponCard.name}
                    </span>
                  )}
                  {char.artifactCard && (
                    <span className="micro-badge buff" title={char.artifactCard.name}>
                      ✦ {char.artifactCard.name}
                    </span>
                  )}
                  {char.talentEquipped && (
                    <span className="micro-badge buff">Talent</span>
                  )}
                  {char.infusion && (
                    <span className="micro-badge buff">
                      {ELEMENT_LABELS[char.infusion.element]} Infuse ({char.infusion.roundsLeft}r)
                    </span>
                  )}
                  {char.damageReductionUsages > 0 && (
                    <span className="micro-badge dr">
                      −{char.damageReductionThisRound} DMG
                    </span>
                  )}
                  {char.normalAttackDiscountUsages > 0 && (
                    <span className="micro-badge buff">
                      NA −{char.normalAttackDiscount} ({char.normalAttackDiscountUsages})
                    </span>
                  )}
                  {char.satiated && (
                    <span className="micro-badge">Satiated</span>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Active Character Quick Skills Strip */}
      {activeCard && activeChar.alive && (
        <div className="skills-strip">
          {([0, 1, 2] as const).map((skillIdx) => {
            const skill = activeCard.skills[skillIdx];
            const effective = getEffectiveSkillCost(player, activeChar, skill);
            const affordable =
              !activeChar.frozen &&
              canPayCost(player.dice, effective.cost, activeChar.element, activeChar.energy);
            const tag =
              skill.type === 'burst'
                ? 'Burst'
                : skill.type === 'skill'
                  ? 'Skill'
                  : 'Normal';

            return (
              <button
                key={skill.id}
                type="button"
                className={`skill-btn ${skill.type === 'burst' ? 'is-burst' : ''}`}
                disabled={!isPlayer || !affordable || player.hasEndedRound || state.winner !== null}
                onClick={() => onUsePlayerSkill?.(skillIdx)}
                title={`${skill.name} — ${skill.description}`}
              >
                <div className="skill-btn-head">
                  <span className="skill-type-tag">{tag}</span>
                  <CostPillsView
                    skill={skill}
                    charElement={activeChar.element}
                    player={player}
                    char={activeChar}
                  />
                </div>
                <span className="skill-name">{skill.name}</span>
                <div className="skill-meta">
                  <span className="inline-row" style={{ gap: 3 }}>
                    <ElementIcon element={skill.damageElement} size={12} />
                    <strong>
                      {skill.damage > 0 ? `${skill.damage} DMG` : 'Utility'}
                    </strong>
                  </span>
                  {skill.energyGain > 0 && (
                    <span style={{ color: '#fde68a', fontSize: 10.5 }}>
                      +{skill.energyGain}E
                    </span>
                  )}
                  {skill.summonSpec && (
                    <span style={{ color: '#7dd3fc', fontSize: 10.5 }}>
                      +{skill.summonSpec.name}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Summons Strip */}
      <div className="zone-strip">
        <span className="zone-label">Summons ({player.summons.length}/{MAX_SUMMONS})</span>
        {player.summons.map((summon, sIdx) => (
          <div
            key={`${summon.id}-${sIdx}`}
            className="summon-chip"
            style={{ '--summon-color': ELEMENT_COLORS[summon.element] } as CSSProperties}
          >
            <ElementIcon element={summon.element} size={13} />
            <strong>{summon.name}</strong>
            {summon.damage > 0 && (
              <span style={{ color: '#fca5a5' }}>{summon.damage} DMG</span>
            )}
            {summon.heal > 0 && (
              <span style={{ color: '#86efac' }}>+{summon.heal} HP</span>
            )}
            {summon.shield > 0 && (
              <span style={{ color: '#fde68a' }}>+{summon.shield} Shd</span>
            )}
            <button
              type="button"
              className="mini-btn"
              onClick={() => onUpdateState(adjustSummonUsages(state, side, sIdx, -1))}
              aria-label={`Decrease ${summon.name} usages`}
            >
              −
            </button>
            <span>{summon.usages}u</span>
            <button
              type="button"
              className="mini-btn"
              onClick={() => onUpdateState(adjustSummonUsages(state, side, sIdx, 1))}
              aria-label={`Increase ${summon.name} usages`}
            >
              +
            </button>
            <button
              type="button"
              className="icon-x-btn"
              onClick={() => onUpdateState(removeSummonAt(state, side, sIdx))}
              title={`Remove ${summon.name}`}
              aria-label={`Remove ${summon.name}`}
            >
              ×
            </button>
          </div>
        ))}
        {player.summons.length < MAX_SUMMONS && (
          <select
            className="inline-select"
            value={selectedSummonId}
            onChange={(e) => handleAddSummon(e.target.value)}
            aria-label={`Add summon to ${side}`}
          >
            <option value="">+ Add Summon</option>
            {summonTemplates.map((tpl) => (
              <option key={tpl.id} value={tpl.id}>
                {tpl.name} ({ELEMENT_LABELS[tpl.element]}, {tpl.damage} DMG, {tpl.usages}u)
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Supports & Combat Statuses Strip */}
      <div className="zone-strip">
        <span className="zone-label">Statuses &amp; Supports</span>

        {/* Dendro Core */}
        <div className="mini-stepper" title="Dendro Core (+2 DMG on next Pyro/Electro hit)">
          <ElementIcon element="dendro" size={12} />
          <span>Core</span>
          <button
            type="button"
            className="mini-btn"
            onClick={() =>
              onUpdateState(adjustCombatStatusCounter(state, side, 'dendroCore', -1))
            }
            disabled={cs.dendroCore <= 0}
            aria-label="Decrease Dendro Core"
          >
            −
          </button>
          <strong>{cs.dendroCore}</strong>
          <button
            type="button"
            className="mini-btn"
            onClick={() =>
              onUpdateState(adjustCombatStatusCounter(state, side, 'dendroCore', 1))
            }
            disabled={cs.dendroCore >= 2}
            aria-label="Increase Dendro Core"
          >
            +
          </button>
        </div>

        {/* Catalyzing Field */}
        <div className="mini-stepper" title="Catalyzing Field (+1 DMG on next Electro/Dendro hit)">
          <ElementIcon element="electro" size={12} />
          <span>Cat</span>
          <button
            type="button"
            className="mini-btn"
            onClick={() =>
              onUpdateState(adjustCombatStatusCounter(state, side, 'catalyzingField', -1))
            }
            disabled={cs.catalyzingField <= 0}
            aria-label="Decrease Catalyzing Field"
          >
            −
          </button>
          <strong>{cs.catalyzingField}</strong>
          <button
            type="button"
            className="mini-btn"
            onClick={() =>
              onUpdateState(adjustCombatStatusCounter(state, side, 'catalyzingField', 1))
            }
            disabled={cs.catalyzingField >= 2}
            aria-label="Increase Catalyzing Field"
          >
            +
          </button>
        </div>

        {/* Fast Switch & Switch Discount toggles */}
        <button
          type="button"
          className={`toggle-chip ${cs.fastSwitchReady ? 'active' : ''}`}
          onClick={() =>
            onUpdateState(toggleCombatStatusFlag(state, side, 'fastSwitchReady'))
          }
          title="Leave It to Me! — Next Switch is a Fast Action"
        >
          <StatIcon kind="fast" size={11} />
          <span>Fast Switch</span>
        </button>

        <button
          type="button"
          className={`toggle-chip ${cs.switchDiscount > 0 ? 'active' : ''}`}
          onClick={() =>
            onUpdateState(toggleCombatStatusFlag(state, side, 'switchDiscount'))
          }
          title="Changing Shifts — Next Switch costs 1 fewer die"
        >
          <span>Switch −1</span>
        </button>

        {cs.nextDamageBonusUsages > 0 && cs.nextDamageBonus > 0 && (
          <span className="micro-badge buff">
            +{cs.nextDamageBonus} DMG ({cs.nextDamageBonusUsages}u)
          </span>
        )}

        {cs.nextSkillDiscountUsages > 0 && cs.nextSkillDiscount > 0 && (
          <span className="micro-badge buff">
            Skill −{cs.nextSkillDiscount} ({cs.nextSkillDiscountUsages}u)
          </span>
        )}

        {player.supports.map((sup, supIdx) => (
          <div key={`${sup.id}-${supIdx}`} className="support-chip">
            <strong>{sup.name}</strong>
            {sup.usages !== null && (
              <span style={{ color: 'var(--text-secondary)' }}>{sup.usages}u</span>
            )}
            {sup.triggerAt !== null && (
              <span style={{ color: '#fde68a' }}>
                {sup.counters}/{sup.triggerAt}
              </span>
            )}
            {sup.usedThisRound && (
              <span style={{ color: 'var(--text-muted)', fontSize: 10 }}>used</span>
            )}
            <button
              type="button"
              className="icon-x-btn"
              onClick={() => onUpdateState(removeSupportAt(state, side, supIdx))}
              title={`Remove ${sup.name}`}
              aria-label={`Remove ${sup.name}`}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BoardView({
  state,
  cardDb,
  onUpdateState,
  onUsePlayerSkill,
}: BoardViewProps) {
  const sortedCharacters = useMemo(
    () =>
      Object.values(cardDb.characters)
        .map((c) => ({ id: c.id, name: c.name, element: c.element }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    [cardDb],
  );

  const summonTemplates = useMemo(
    () => getAvailableSummonTemplates(cardDb),
    [cardDb],
  );

  return (
    <div className="board-stack">
      <SideBoard
        side="opponent"
        player={state.opponent}
        state={state}
        cardDb={cardDb}
        sortedCharacters={sortedCharacters}
        summonTemplates={summonTemplates}
        onUpdateState={onUpdateState}
      />
      <SideBoard
        side="player"
        player={state.player}
        state={state}
        cardDb={cardDb}
        sortedCharacters={sortedCharacters}
        summonTemplates={summonTemplates}
        onUpdateState={onUpdateState}
        onUsePlayerSkill={onUsePlayerSkill}
      />
    </div>
  );
}
