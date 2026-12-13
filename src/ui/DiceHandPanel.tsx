import { useMemo, useState, type CSSProperties } from 'react';
import { canPayCost, getEffectiveCardCost } from '../engine/costs.ts';
import {
  countTotalDice,
  createEmptyDicePool,
  getActiveCharacter,
  type CardDatabase,
  type CharacterIndex,
  type DiceType,
  type Element,
  type GameState,
} from '../engine/types.ts';
import { adviseRerolls } from '../solver/reroll.ts';
import { ElementIcon, StatIcon } from './ElementIcon.tsx';
import {
  adjustSideDice,
  cardNeedsCharacterTarget,
  CATEGORY_LABELS,
  DICE_COLORS,
  DICE_DISPLAY_ORDER,
  DICE_LABELS,
  ELEMENT_LABELS,
  getActionCardImageUrl,
  getCostPills,
  getOffElementDice,
  rollRandomDice,
  setSideDicePool,
  simulateRecommendedReroll,
  updatePlayerSide,
} from './helpers.ts';

interface DiceHandPanelProps {
  state: GameState;
  cardDb: CardDatabase;
  onUpdateState: (nextState: GameState, description?: string) => void;
  onPlayCard: (handIndex: number, cardId: string, targetCharIndex?: CharacterIndex) => void;
  onTuneCard: (handIndex: number, cardId: string, dieToDiscard: Element) => void;
}

export function DiceHandPanel({
  state,
  cardDb,
  onUpdateState,
  onPlayCard,
  onTuneCard,
}: DiceHandPanelProps) {
  const [tuningHandIndex, setTuningHandIndex] = useState<number | null>(null);
  const [cardTargets, setCardTargets] = useState<Record<number, CharacterIndex>>({});
  const [showAddPicker, setShowAddPicker] = useState(false);
  const [showDiceEditor, setShowDiceEditor] = useState(false);
  const [cardQuery, setCardQuery] = useState('');

  const player = state.player;
  const activeChar = getActiveCharacter(player);
  const totalDice = countTotalDice(player.dice);
  const offElementDice = useMemo(
    () => getOffElementDice(player.dice, activeChar.element),
    [player.dice, activeChar.element],
  );

  // Flatten dice pool into visual octagonal tokens (capped at 16 for clean display)
  const diceTokens = useMemo(() => {
    const tokens: DiceType[] = [];
    for (const die of DICE_DISPLAY_ORDER) {
      const count = player.dice[die];
      for (let i = 0; i < count && tokens.length < 16; i += 1) {
        tokens.push(die);
      }
    }
    return tokens;
  }, [player.dice]);

  const rerollAdvice = useMemo(() => {
    const playerState: GameState =
      state.activePlayer === 'player'
        ? state
        : { ...state, activePlayer: 'player' };
    return adviseRerolls(playerState, cardDb);
  }, [state, cardDb]);

  const filteredActionCards = useMemo(() => {
    const q = cardQuery.trim().toLowerCase();
    return Object.values(cardDb.actions)
      .filter((card) => {
        if (!q) return true;
        return (
          card.name.toLowerCase().includes(q) ||
          card.category.toLowerCase().includes(q) ||
          card.description.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [cardDb, cardQuery]);

  const keepEntries = DICE_DISPLAY_ORDER.filter((d) => rerollAdvice.keep[d] > 0);
  const rerollEntries = DICE_DISPLAY_ORDER.filter((d) => rerollAdvice.reroll[d] > 0);

  const handleSimulateReroll = () => {
    if (rerollAdvice.rerollCount <= 0) return;
    const nextDice = simulateRecommendedReroll(player.dice, rerollAdvice.reroll);
    onUpdateState(
      setSideDicePool(state, 'player', nextDice),
      `Simulated reroll of ${rerollAdvice.rerollCount} recommended ${rerollAdvice.rerollCount === 1 ? 'die' : 'dice'}.`,
    );
  };

  const handleTuneClick = (handIndex: number, cardId: string) => {
    if (offElementDice.length === 0) return;
    if (offElementDice.length === 1) {
      onTuneCard(handIndex, cardId, offElementDice[0]);
      setTuningHandIndex(null);
      return;
    }
    setTuningHandIndex((curr) => (curr === handIndex ? null : handIndex));
  };

  const handleRemoveCard = (handIndex: number) => {
    const cardName = cardDb.actions[player.hand[handIndex]]?.name ?? 'card';
    onUpdateState(
      updatePlayerSide(state, 'player', (p) => {
        p.hand.splice(handIndex, 1);
      }),
      `Removed ${cardName} from hand.`,
    );
    setTuningHandIndex(null);
  };

  const handleAddCardToHand = (cardId: string) => {
    const cardName = cardDb.actions[cardId]?.name ?? cardId;
    onUpdateState(
      updatePlayerSide(state, 'player', (p) => {
        p.hand.push(cardId);
      }),
      `Added ${cardName} to hand.`,
    );
  };

  return (
    <section className="tavern-panel" aria-label="Dice Tray and Action Hand">
      <div className="tavern-panel-head">
        <h2 className="tavern-title">
          <StatIcon kind="dice" size={14} />
          <span>Dice Tray &amp; Hand</span>
        </h2>
        <div className="inline-row" style={{ gap: 6 }}>
          <span
            className={`dice-count-badge ${totalDice === 8 ? 'exact' : totalDice > 8 ? 'over' : ''}`}
          >
            {totalDice} / 8
          </span>
          <button
            type="button"
            className={`cmd-btn ${showDiceEditor ? 'primary' : ''}`}
            style={{ padding: '3px 8px', fontSize: 11 }}
            onClick={() => setShowDiceEditor((v) => !v)}
          >
            {showDiceEditor ? 'Hide Editor' : 'Edit Dice'}
          </button>
          <button
            type="button"
            className="cmd-btn gold"
            style={{ padding: '3px 9px', fontSize: 11 }}
            onClick={() =>
              onUpdateState(
                setSideDicePool(state, 'player', rollRandomDice(8)),
                'Rolled 8 random Elemental Dice.',
              )
            }
          >
            Roll 8
          </button>
          <button
            type="button"
            className="cmd-btn"
            style={{ padding: '3px 8px', fontSize: 11 }}
            onClick={() =>
              onUpdateState(
                setSideDicePool(state, 'player', createEmptyDicePool()),
                'Cleared player dice pool.',
              )
            }
            disabled={totalDice === 0}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="tavern-body">
        {/* Visual Octagonal Dice Tray */}
        <div className="dice-tray-visual" aria-label="Visual Dice Pool">
          {diceTokens.length === 0 ? (
            <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
              Dice pool empty — click <strong>Roll 8</strong> or <strong>Edit Dice</strong>.
            </span>
          ) : (
            diceTokens.map((die, idx) => (
              <button
                key={`${die}-${idx}`}
                type="button"
                className="dice-gem-token"
                style={{ '--die-color': DICE_COLORS[die] } as CSSProperties}
                onClick={() => onUpdateState(adjustSideDice(state, 'player', die, -1))}
                title={`${DICE_LABELS[die]} die — click to remove 1`}
                aria-label={`Remove one ${DICE_LABELS[die]} die`}
              >
                <span className="dice-gem-ring" />
                <span className="dice-gem-octagon">
                  <ElementIcon element={die} size={18} />
                </span>
              </button>
            ))
          )}
        </div>

        {/* Expandable 8-Element +/- Grid */}
        {showDiceEditor && (
          <div className="dice-edit-grid">
            {DICE_DISPLAY_ORDER.map((die) => {
              const count = player.dice[die];
              return (
                <div key={die} className="dice-edit-cell">
                  <span className="inline-row" style={{ gap: 4 }}>
                    <ElementIcon element={die} size={13} />
                    <span>{DICE_LABELS[die].slice(0, 4)}</span>
                  </span>
                  <span className="inline-row" style={{ gap: 3 }}>
                    <button
                      type="button"
                      className="mini-btn"
                      onClick={() => onUpdateState(adjustSideDice(state, 'player', die, -1))}
                      disabled={count <= 0}
                      aria-label={`Decrease ${DICE_LABELS[die]} dice`}
                    >
                      −
                    </button>
                    <strong>{count}</strong>
                    <button
                      type="button"
                      className="mini-btn"
                      onClick={() => onUpdateState(adjustSideDice(state, 'player', die, 1))}
                      aria-label={`Increase ${DICE_LABELS[die]} dice`}
                    >
                      +
                    </button>
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Roll Phase Reroll Advisor */}
        <div
          className={`reroll-strip ${rerollAdvice.rerollCount > 0 ? 'has-rerolls' : ''}`}
          aria-label="Roll Phase Reroll Advisor"
        >
          <div className="reroll-head">
            <span className="reroll-title">
              {rerollAdvice.rerollCount === 0
                ? `✓ Roll Advisor: Keep all ${rerollAdvice.keepCount}`
                : `⟳ Roll Advisor: Keep ${rerollAdvice.keepCount} • Reroll ${rerollAdvice.rerollCount}`}
            </span>
            <button
              type="button"
              className="cmd-btn primary"
              style={{ padding: '2px 8px', fontSize: 11 }}
              disabled={rerollAdvice.rerollCount <= 0}
              onClick={handleSimulateReroll}
            >
              Simulate Reroll ({rerollAdvice.rerollCount})
            </button>
          </div>

          <div className="inline-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
            <div className="dice-chip-list">
              <span style={{ fontSize: 10.5, color: '#6ee7b7', fontWeight: 700 }}>KEEP:</span>
              {keepEntries.length === 0 ? (
                <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>None</span>
              ) : (
                keepEntries.map((die) => (
                  <span key={die} className="die-chip">
                    <ElementIcon element={die} size={11} />
                    <span>×{rerollAdvice.keep[die]}</span>
                  </span>
                ))
              )}
              {rerollEntries.length > 0 && (
                <>
                  <span style={{ fontSize: 10.5, color: '#fde68a', fontWeight: 700, marginLeft: 4 }}>
                    REROLL:
                  </span>
                  {rerollEntries.map((die) => (
                    <span key={die} className="die-chip">
                      <ElementIcon element={die} size={11} />
                      <span>×{rerollAdvice.reroll[die]}</span>
                    </span>
                  ))}
                </>
              )}
            </div>
          </div>

          <div className="reroll-reason">{rerollAdvice.reason}</div>
        </div>

        {/* Action Hand Section */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 12,
            marginBottom: 8,
          }}
        >
          <span className="zone-label" style={{ fontSize: 11, color: 'var(--gold)' }}>
            Action Hand ({player.hand.length} Cards)
          </span>
          <button
            type="button"
            className={`cmd-btn ${showAddPicker ? 'primary' : ''}`}
            style={{ padding: '3px 9px', fontSize: 11 }}
            onClick={() => setShowAddPicker((v) => !v)}
          >
            {showAddPicker ? 'Done' : '+ Add Card'}
          </button>
        </div>

        {showAddPicker && (
          <div className="card-picker-box">
            <input
              type="text"
              className="search-input"
              placeholder="Search action cards by name, category, or effect..."
              value={cardQuery}
              onChange={(e) => setCardQuery(e.target.value)}
              aria-label="Search action cards"
            />
            <div className="picker-results">
              {filteredActionCards.map((card) => {
                const pills = getCostPills(card.cost);
                return (
                  <button
                    key={card.id}
                    type="button"
                    className="picker-item"
                    onClick={() => handleAddCardToHand(card.id)}
                    title={card.description}
                  >
                    <span style={{ minWidth: 0 }}>
                      <strong>{card.name}</strong>{' '}
                      <span className="cat-badge">{CATEGORY_LABELS[card.category]}</span>
                    </span>
                    <span className="cost-pills">
                      {pills.length === 0 ? (
                        <span className="cost-pill free">0</span>
                      ) : (
                        pills.map((p, i) => (
                          <span key={i} className="cost-pill">
                            {p.amount}
                          </span>
                        ))
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {player.hand.length === 0 ? (
          <div className="empty-state">
            No cards in hand. Click <strong>+ Add Card</strong> to sync your live hand.
          </div>
        ) : (
          <div className="hand-grid">
            {player.hand.map((cardId, handIdx) => {
              const card = cardDb.actions[cardId];
              if (!card) {
                return (
                  <div key={`${cardId}-${handIdx}`} className="hand-card-tile">
                    <div className="hand-card-head">
                      <span className="hand-card-name">Unknown ({cardId})</span>
                      <button
                        type="button"
                        className="icon-x-btn"
                        onClick={() => handleRemoveCard(handIdx)}
                        aria-label="Remove unknown card"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                );
              }

              const cost = getEffectiveCardCost(player, card);
              const costPills = getCostPills(cost);
              const canAfford =
                !player.hasEndedRound &&
                state.winner === null &&
                canPayCost(player.dice, cost, activeChar.element);
              const needsTarget = cardNeedsCharacterTarget(card);
              const targetIdx: CharacterIndex = cardTargets[handIdx] ?? player.activeIndex;
              const canTuneNow =
                !player.hasEndedRound &&
                state.winner === null &&
                offElementDice.length > 0;
              const isPickingTuneDie = tuningHandIndex === handIdx;

              return (
                <div
                  key={`${cardId}-${handIdx}`}
                  className="hand-card-tile"
                  title={`${card.name} (${CATEGORY_LABELS[card.category]}) — ${card.description}`}
                >
                  <div className="hand-card-art-wrap">
                    <img
                      className="hand-card-art"
                      src={getActionCardImageUrl(card.id, cardDb)}
                      alt={card.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="hand-card-art-scrim" />
                    <span className="hand-card-cost-corner">
                      {costPills.length === 0 ? (
                        <span className="cost-pill free">0</span>
                      ) : (
                        costPills.map((pill, pIdx) => (
                          <span key={pIdx} className="cost-pill" title={pill.label}>
                            {pill.kind === 'matching' && pill.element && (
                              <ElementIcon element={pill.element} size={10} />
                            )}
                            {pill.kind === 'omni' && <ElementIcon element="omni" size={10} />}
                            <span>
                              {pill.amount}
                              {pill.kind === 'anySame' ? '≡' : ''}
                            </span>
                          </span>
                        ))
                      )}
                    </span>
                    <button
                      type="button"
                      className="hand-card-remove"
                      onClick={() => handleRemoveCard(handIdx)}
                      title="Remove card from hand"
                      aria-label={`Remove ${card.name}`}
                    >
                      ×
                    </button>
                    {card.isFastAction && (
                      <span className="hand-card-fast-tag" title="Fast Action">
                        <StatIcon kind="fast" size={9} />
                      </span>
                    )}
                    <div className="hand-card-title-overlay">{card.name}</div>
                  </div>

                  {needsTarget && (
                    <div className="inline-row" style={{ gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                      {([0, 1, 2] as const).map((cIdx) => {
                        const ch = player.characters[cIdx];
                        return (
                          <button
                            key={cIdx}
                            type="button"
                            className={`toggle-chip ${targetIdx === cIdx ? 'active' : ''}`}
                            style={{ padding: '1px 4px', fontSize: 9.5 }}
                            disabled={!ch.alive}
                            onClick={() =>
                              setCardTargets((prev) => ({
                                ...prev,
                                [handIdx]: cIdx,
                              }))
                            }
                          >
                            {ch.name.split(' ')[0]}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="hand-card-actions">
                    <button
                      type="button"
                      className="cmd-btn primary"
                      style={{ padding: '2px 5px', fontSize: 10.5, flex: 1 }}
                      disabled={!canAfford}
                      onClick={() => {
                        setTuningHandIndex(null);
                        onPlayCard(handIdx, cardId, needsTarget ? targetIdx : undefined);
                      }}
                    >
                      Play
                    </button>

                    <button
                      type="button"
                      className={`cmd-btn ${isPickingTuneDie ? 'gold' : ''}`}
                      style={{ padding: '2px 5px', fontSize: 10.5, flex: 1 }}
                      disabled={!canTuneNow}
                      onClick={() => handleTuneClick(handIdx, cardId)}
                      title={
                        canTuneNow
                          ? `Elemental Tuning: discard card + 1 off-element die → +1 ${ELEMENT_LABELS[activeChar.element]} die`
                          : 'No off-element dice available to tune'
                      }
                    >
                      Tune
                    </button>
                  </div>

                  {isPickingTuneDie && offElementDice.length > 1 && (
                    <div className="tune-picker">
                      {offElementDice.map((el) => (
                        <button
                          key={el}
                          type="button"
                          className="cmd-btn"
                          style={{ padding: '2px 5px', fontSize: 10.5 }}
                          onClick={() => {
                            onTuneCard(handIdx, cardId, el);
                            setTuningHandIndex(null);
                          }}
                        >
                          <ElementIcon element={el} size={11} />
                          <span>{player.dice[el]}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
