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
  getCharacterCardImageUrl,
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

interface CharacterRosterOption {
  id: string;
  name: string;
  element: CharacterState['element'];
  isEnemy: boolean;
}

interface SideBoardProps {
  side: PlayerId;
  player: PlayerState;
  state: GameState;
  cardDb: CardDatabase;
  sortedCharacters: CharacterRosterOption[];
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
  const isMonsterBoard = player.characters.some(
    (ch) => Boolean(cardDb.characters[ch.cardId]?.isEnemy),
  );

  const characterOptions = useMemo(
    () => sortedCharacters.filter((c) => !c.isEnemy),
    [sortedCharacters],
  );
  const enemyOptions = useMemo(
    () => sortedCharacters.filter((c) => c.isEnemy),
    [sortedCharacters],
  );

  const handleToggleMonsterBoard = () => {
    const targetIds: [string, string, string] = isMonsterBoard
      ? ['nahida', 'fischl', 'keqing']
      : ['blazing_axe_mitachurl', 'ice_shieldwall_mitachurl', 'electro_hilichurl_shooter'];
    let next = state;
    for (let i = 0; i < 3; i += 1) {
      const slotIdx = i as CharacterIndex;
      if (cardDb.characters[targetIds[i]]) {
        next = replaceCharacterSlot(next, 'opponent', slotIdx, targetIds[i], cardDb);
      }
    }
    onUpdateState(
      next,
      isMonsterBoard
        ? 'Switched Opponent Board to Character cards.'
        : 'Switched Opponent Board to PvE Monster cards.',
    );
  };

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
    <section aria-label={isPlayer ? 'Your Board' : 'Opponent Board'}>
      {/* Ornamental Divider Title + Side Controls */}
      <div className="board-banner" style={{ marginBottom: 10 }}>
        <div className="board-divider-title">
          <span className="board-divider-label">
            {isPlayer ? 'Your Board' : 'Opponent Board'}
          </span>
        </div>

        <div className="board-header-controls">
          {!isPlayer && (
            <button
              type="button"
              className={`toggle-chip ${isMonsterBoard ? 'active' : ''}`}
              onClick={handleToggleMonsterBoard}
              title="Switch Opponent Board between Character cards and PvE Monster / Enemy cards"
            >
              <span>{isMonsterBoard ? 'Monsters' : 'vs Monsters'}</span>
            </button>
          )}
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

          <div className="mini-stepper" title="Active Shield">
            <StatIcon kind="shield" size={12} />
            <span>{cs.shield}</span>
            <button
              type="button"
              className="mini-btn"
              onClick={() => onUpdateState(adjustSideShield(state, side, 'shield', -1))}
              disabled={cs.shield <= 0}
              aria-label="Decrease shield"
            >
              −
            </button>
            <button
              type="button"
              className="mini-btn"
              onClick={() => onUpdateState(adjustSideShield(state, side, 'shield', 1))}
              aria-label="Increase shield"
            >
              +
            </button>
          </div>

          <div className="mini-stepper" title="Crystallize Shield (max 2)">
            <ElementIcon element="geo" size={11} />
            <span>{cs.crystallizeShield}</span>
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
              Shield {totalShield}
            </span>
          )}

          {!isPlayer && (
            <div className="mini-stepper" title="Opponent visible dice (powers Opponent Threat Check)">
              <StatIcon kind="dice" size={12} />
              <strong>{totalDice}</strong>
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
                style={{ padding: '1px 6px', border: 'none' }}
              >
                {showOppDiceEditor ? 'Hide' : 'Edit'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Opponent Dice Detailed Editor */}
      {!isPlayer && showOppDiceEditor && (
        <div className="opp-dice-drawer" style={{ marginBottom: 10 }}>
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

      {/* 3 GITCG Character Cards */}
      <div className="tcg-char-grid">
        {([0, 1, 2] as const).map((idx: CharacterIndex) => {
          const char = player.characters[idx];
          const isActive = player.activeIndex === idx;
          const hpPct = char.maxHp > 0 ? Math.round((char.hp / char.maxHp) * 100) : 0;
          const hpTone = hpPct > 55 ? 'healthy' : hpPct > 25 ? 'warn' : 'critical';
          const elColor = ELEMENT_COLORS[char.element];

          return (
            <div key={`${side}-${idx}`} className="tcg-card-wrap">
              <article
                className={`tcg-card ${isActive ? 'is-active' : ''} ${!char.alive ? 'is-ko' : ''} ${char.frozen ? 'is-frozen' : ''}`}
                style={{ '--char-el-color': elColor } as CSSProperties}
              >
                {/* Official GITCG Character Card Art (falls back cleanly to elemental emblem for custom cards) */}
                <img
                  className="tcg-card-art"
                  src={getCharacterCardImageUrl(char.cardId, cardDb)}
                  alt={char.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div className="tcg-card-scrim" />

                {/* Top-Left Crimson HP Gem */}
                <div
                  className={`hp-gem ${hpTone}`}
                  title={`${char.name}: ${char.hp} / ${char.maxHp} HP`}
                >
                  {char.hp}
                </div>

                {/* Top-Center Elemental Crest */}
                <div className="card-el-crest">
                  <ElementIcon element={char.element} size={15} />
                </div>

                {/* Right-Edge Vertical Energy Crystal Rail */}
                <div className="energy-rail" aria-label={`${char.name} energy`}>
                  {Array.from({ length: char.maxEnergy }, (_, pipIdx) => {
                    const level = pipIdx + 1;
                    const filled = char.energy >= level;
                    return (
                      <button
                        key={level}
                        type="button"
                        className={`energy-crystal ${filled ? 'filled' : ''}`}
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
                        title={`Energy ${char.energy}/${char.maxEnergy} — click to set ${char.energy === level ? level - 1 : level}`}
                        aria-label={`Energy ${level} of ${char.maxEnergy}`}
                      >
                        {filled && <StatIcon kind="energy" size={9} />}
                      </button>
                    );
                  })}
                </div>

                {/* Center Fallback Emblem Ring (visible if custom card has no art) & Character Nameplate */}
                <div className="tcg-portrait-area">
                  <div className="tcg-emblem-ring">
                    <ElementIcon element={char.element} size={28} />
                  </div>
                </div>

                {/* Bottom Nameplate + Micro-Controls */}
                <div className="tcg-card-bottom">
                  <select
                    className="char-select-inline"
                    value={char.cardId}
                    aria-label={`${isPlayer ? 'Player' : 'Opponent'} slot ${idx + 1} character`}
                    onChange={(e) =>
                      onUpdateState(
                        replaceCharacterSlot(state, side, idx, e.target.value, cardDb),
                        `Swapped slot ${idx + 1} to ${cardDb.characters[e.target.value]?.name ?? e.target.value}.`,
                      )
                    }
                  >
                    {isPlayer ? (
                      characterOptions.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))
                    ) : (
                      <>
                        <optgroup label="Monsters / Enemies">
                          {enemyOptions.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Characters">
                          {characterOptions.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </optgroup>
                      </>
                    )}
                  </select>

                <div className="tcg-card-controls">
                  <div className="hp-micro-group">
                    <button
                      type="button"
                      className="micro-step-btn"
                      onClick={() => onUpdateState(adjustCharacterHp(state, side, idx, -1))}
                      disabled={char.hp <= 0}
                      aria-label={`Decrease ${char.name} HP`}
                    >
                      −
                    </button>
                    <button
                      type="button"
                      className="micro-step-btn"
                      onClick={() => onUpdateState(adjustCharacterHp(state, side, idx, 1))}
                      disabled={char.hp >= char.maxHp}
                      aria-label={`Increase ${char.name} HP`}
                    >
                      +
                    </button>
                  </div>

                  {isActive ? (
                    <span className="active-tag">Active</span>
                  ) : (
                    <button
                      type="button"
                      className="set-active-pill"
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

                  <button
                    type="button"
                    className={`freeze-pill ${char.frozen ? 'is-frozen' : ''}`}
                    disabled={!char.alive}
                    onClick={() => onUpdateState(toggleCharacterFrozen(state, side, idx))}
                    title="Toggle Frozen status"
                  >
                    <StatIcon kind="frozen" size={11} />
                    {char.frozen && <span>Frozen</span>}
                  </button>
                </div>
                </div>

                {!char.alive && (
                  <div className="ko-overlay-pill">
                    <span>KO</span>
                  </div>
                )}
              </article>

              {/* 1-Click Elemental Aura Pills */}
              <div className="aura-pill-bar" role="group" aria-label={`${char.name} elemental aura`}>
                {AURA_ELEMENTS.map((aura) => {
                  const isApplied = char.aura === aura;
                  return (
                    <button
                      key={aura}
                      type="button"
                      className={`aura-dot-btn ${isApplied ? 'active' : ''}`}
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

              {/* Equipment / Buff Badges */}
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
                  {char.talentEquipped && <span className="micro-badge buff">Talent</span>}
                  {char.infusion && (
                    <span className="micro-badge buff">
                      {ELEMENT_LABELS[char.infusion.element]} Infuse ({char.infusion.roundsLeft}r)
                    </span>
                  )}
                  {char.damageReductionUsages > 0 && (
                    <span className="micro-badge dr">−{char.damageReductionThisRound} DMG</span>
                  )}
                  {char.normalAttackDiscountUsages > 0 && (
                    <span className="micro-badge buff">
                      NA −{char.normalAttackDiscount} ({char.normalAttackDiscountUsages})
                    </span>
                  )}
                  {char.satiated && <span className="micro-badge">Satiated</span>}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Player Active Character Horizontal Skill Bar */}
      {isPlayer && activeCard && activeChar.alive && (
        <div className="skills-strip" style={{ marginTop: 10 }}>
          {([0, 1, 2] as const).map((skillIdx) => {
            const skill = activeCard.skills[skillIdx];
            const effective = getEffectiveSkillCost(player, activeChar, skill);
            const affordable =
              !activeChar.frozen &&
              canPayCost(player.dice, effective.cost, activeChar.element, activeChar.energy);
            const tag =
              skill.type === 'burst'
                ? 'Elemental Burst'
                : skill.type === 'skill'
                  ? 'Elemental Skill'
                  : 'Normal Attack';

            return (
              <button
                key={skill.id}
                type="button"
                className={`skill-btn ${skill.type === 'burst' ? 'is-burst' : ''}`}
                disabled={!affordable || player.hasEndedRound || state.winner !== null}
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
                  <span className="inline-row" style={{ gap: 4 }}>
                    <ElementIcon element={skill.damageElement} size={13} />
                    <strong>{skill.damage > 0 ? `${skill.damage} DMG` : 'Utility'}</strong>
                  </span>
                  {skill.energyGain > 0 && (
                    <span style={{ color: '#fde68a', fontSize: 10.5 }}>
                      +{skill.energyGain} Energy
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

      {/* Summons & Combat Statuses */}
      <div className="zone-strip" style={{ marginTop: 8 }}>
        <span className="zone-label">Summons ({player.summons.length}/{MAX_SUMMONS})</span>
        {player.summons.map((summon, sIdx) => (
          <div
            key={`${summon.id}-${sIdx}`}
            className="summon-chip"
            style={{ '--summon-color': ELEMENT_COLORS[summon.element] } as CSSProperties}
          >
            <ElementIcon element={summon.element} size={12} />
            <strong>{summon.name}</strong>
            {summon.damage > 0 && <span style={{ color: '#fca5a5' }}>{summon.damage} DMG</span>}
            {summon.heal > 0 && <span style={{ color: '#86efac' }}>+{summon.heal} HP</span>}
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

        <span className="zone-label" style={{ marginLeft: 6 }}>Statuses</span>
        <div className="mini-stepper" title="Dendro Core (+2 DMG on next Pyro/Electro hit)">
          <ElementIcon element="dendro" size={11} />
          <span>Core {cs.dendroCore}</span>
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

        <div className="mini-stepper" title="Catalyzing Field (+1 DMG on next Electro/Dendro hit)">
          <ElementIcon element="electro" size={11} />
          <span>Cat {cs.catalyzingField}</span>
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

        <button
          type="button"
          className={`toggle-chip ${cs.fastSwitchReady ? 'active' : ''}`}
          onClick={() =>
            onUpdateState(toggleCombatStatusFlag(state, side, 'fastSwitchReady'))
          }
          title="Leave It to Me! — Next Switch is a Fast Action"
        >
          <StatIcon kind="fast" size={10} />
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
        .map((c) => ({
          id: c.id,
          name: c.name,
          element: c.element,
          isEnemy: Boolean(c.isEnemy),
        }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    [cardDb],
  );

  const summonTemplates = useMemo(
    () => getAvailableSummonTemplates(cardDb),
    [cardDb],
  );

  return (
    <div className="duel-arena">
      <SideBoard
        side="opponent"
        player={state.opponent}
        state={state}
        cardDb={cardDb}
        sortedCharacters={sortedCharacters}
        summonTemplates={summonTemplates}
        onUpdateState={onUpdateState}
      />
      <div className="clash-strip">
        <div className="clash-group">
          <span className="zone-label">Duel Field</span>
          <span style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
            Round {state.round} •{' '}
            {state.activePlayer === 'player' ? 'Your Action' : "Opponent's Action"}
          </span>
        </div>
        <div className="clash-group">
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
            Click Energy diamonds, Aura pills, or Set Active to sync live board
          </span>
        </div>
      </div>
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
