import { useMemo, useState, type CSSProperties } from 'react';
import { canPayCost, getEffectiveCardCost } from '../engine/costs.ts';
import {
  countTotalDice,
  createEmptyDicePool,
  getActiveCharacter,
  type CardDatabase,
  type CharacterIndex,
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
  const [cardQuery, setCardQuery] = useState('');

  const player = state.player;
  const activeChar = getActiveCharacter(player);
  const totalDice = countTotalDice(player.dice);
  const offElementDice = useMemo(
    () => getOffElementDice(player.dice, activeChar.element),
    [player.dice, activeChar.element],
  );

  // Always evaluate rerolls from player's perspective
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
    <div className="dice-hand-stack">
      {/* Player Dice Pool & Reroll Advisor */}
      <section className="panel" aria-label="Player Dice Pool">
        <div className="panel-header">
          <h2 className="panel-title">
            <StatIcon kind="dice" size={14} />
            <span>Dice Pool</span>
          </h2>
          <div className="inline-row" style={{ gap: 5 }}>
            <span
              className={`dice-count-badge ${totalDice === 8 ? 'exact' : totalDice > 8 ? 'over' : ''}`}
            >
              {totalDice} / 8
            </span>
            <button
              type="button"
              className="cmd-btn"
              style={{ padding: '3px 8px', fontSize: 11.5 }}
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
              style={{ padding: '3px 8px', fontSize: 11.5 }}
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

        <div className="panel-body">
          <div className="dice-grid">
            {DICE_DISPLAY_ORDER.map((die) => {
              const count = player.dice[die];
              const isActiveEl = die === activeChar.element;
              const isOmni = die === 'omni';
              return (
                <div
                  key={die}
                  className={`dice-row ${isActiveEl ? 'is-active-el' : ''} ${isOmni ? 'is-omni' : ''}`}
                  style={{ '--die-color': DICE_COLORS[die] } as CSSProperties}
                >
                  <span className="dice-label">
                    <ElementIcon element={die} size={15} />
                    <span>{DICE_LABELS[die]}</span>
                  </span>
                  <span className="inline-row" style={{ gap: 4 }}>
                    <button
                      type="button"
                      className="mini-btn"
                      onClick={() =>
                        onUpdateState(adjustSideDice(state, 'player', die, -1))
                      }
                      disabled={count <= 0}
                      aria-label={`Decrease ${DICE_LABELS[die]} dice`}
                    >
                      −
                    </button>
                    <span className={`dice-val ${count === 0 ? 'zero' : ''}`}>
                      {count}
                    </span>
                    <button
                      type="button"
                      className="mini-btn"
                      onClick={() =>
                        onUpdateState(adjustSideDice(state, 'player', die, 1))
                      }
                      aria-label={`Increase ${DICE_LABELS[die]} dice`}
                    >
                      +
                    </button>
                  </span>
                </div>
              );
            })}
          </div>

          {/* Roll Phase Reroll Advisor */}
          <div className="reroll-box" aria-label="Roll Phase Reroll Advisor">
            <div className="reroll-head">
              <span className="reroll-title">Roll Phase Reroll Advisor</span>
              <button
                type="button"
                className="cmd-btn primary"
                style={{ padding: '3px 9px', fontSize: 11 }}
                disabled={rerollAdvice.rerollCount <= 0}
                onClick={handleSimulateReroll}
              >
                Simulate Reroll ({rerollAdvice.rerollCount})
              </button>
            </div>

            <div className="reroll-groups">
              <div className="reroll-group">
                <div className="reroll-group-label keep">
                  Keep ({rerollAdvice.keepCount})
                </div>
                <div className="dice-chip-list">
                  {keepEntries.length === 0 ? (
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>None</span>
                  ) : (
                    keepEntries.map((die) => (
                      <span key={die} className="die-chip">
                        <ElementIcon element={die} size={12} />
                        <span>×{rerollAdvice.keep[die]}</span>
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div className="reroll-group">
                <div className="reroll-group-label reroll">
                  Reroll ({rerollAdvice.rerollCount})
                </div>
                <div className="dice-chip-list">
                  {rerollEntries.length === 0 ? (
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>None</span>
                  ) : (
                    rerollEntries.map((die) => (
                      <span key={die} className="die-chip">
                        <ElementIcon element={die} size={12} />
                        <span>×{rerollAdvice.reroll[die]}</span>
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="reroll-reason">{rerollAdvice.reason}</div>
          </div>
        </div>
      </section>

      {/* Hand & Elemental Tuning */}
      <section className="panel" aria-label="Hand and Elemental Tuning">
        <div className="panel-header">
          <h2 className="panel-title">
            <span>Hand ({player.hand.length})</span>
          </h2>
          <button
            type="button"
            className={`cmd-btn ${showAddPicker ? 'primary' : ''}`}
            style={{ padding: '3px 9px', fontSize: 11.5 }}
            onClick={() => setShowAddPicker((v) => !v)}
          >
            {showAddPicker ? 'Done' : '+ Add Card to Hand'}
          </button>
        </div>

        <div className="panel-body">
          {showAddPicker && (
            <div className="card-picker-box" style={{ marginTop: 0, marginBottom: 10 }}>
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
                {filteredActionCards.length === 0 && (
                  <div style={{ padding: 8, textAlign: 'center', color: 'var(--text-muted)' }}>
                    No matching action cards.
                  </div>
                )}
              </div>
            </div>
          )}

          {player.hand.length === 0 ? (
            <div className="empty-state">
              No cards in hand. Click <strong>+ Add Card to Hand</strong> to sync your live hand.
            </div>
          ) : (
            <div className="hand-list">
              {player.hand.map((cardId, handIdx) => {
                const card = cardDb.actions[cardId];
                if (!card) {
                  return (
                    <div key={`${cardId}-${handIdx}`} className="hand-card">
                      <div className="hand-card-head">
                        <span className="hand-card-name">Unknown Card ({cardId})</span>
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
                const targetIdx: CharacterIndex =
                  cardTargets[handIdx] ?? player.activeIndex;
                const canTuneNow =
                  !player.hasEndedRound &&
                  state.winner === null &&
                  offElementDice.length > 0;
                const isPickingTuneDie = tuningHandIndex === handIdx;

                return (
                  <div key={`${cardId}-${handIdx}`} className="hand-card">
                    <div className="hand-card-head">
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 5 }}>
                        <span className="hand-card-name">{card.name}</span>
                        <span className="cat-badge">{CATEGORY_LABELS[card.category]}</span>
                        {card.isFastAction && (
                          <span className="fast-badge" title="Fast Action">
                            <StatIcon kind="fast" size={10} />
                            Fast
                          </span>
                        )}
                      </div>
                      <span className="cost-pills">
                        {costPills.length === 0 ? (
                          <span className="cost-pill free">0</span>
                        ) : (
                          costPills.map((pill, pIdx) => (
                            <span key={pIdx} className="cost-pill" title={pill.label}>
                              {pill.kind === 'matching' && pill.element && (
                                <ElementIcon element={pill.element} size={11} />
                              )}
                              {pill.kind === 'omni' && (
                                <ElementIcon element="omni" size={11} />
                              )}
                              <span>
                                {pill.amount}
                                {pill.kind === 'anySame' ? '≡' : ''}
                              </span>
                            </span>
                          ))
                        )}
                      </span>
                    </div>

                    <div className="hand-card-desc">{card.description}</div>

                    {needsTarget && (
                      <div className="inline-row" style={{ gap: 4 }}>
                        <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
                          Target:
                        </span>
                        {([0, 1, 2] as const).map((cIdx) => {
                          const ch = player.characters[cIdx];
                          return (
                            <button
                              key={cIdx}
                              type="button"
                              className={`toggle-chip ${targetIdx === cIdx ? 'active' : ''}`}
                              style={{ padding: '1px 6px', fontSize: 10.5 }}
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
                        style={{ padding: '3px 9px', fontSize: 11.5 }}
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
                        className={`cmd-btn ${isPickingTuneDie ? 'amber' : ''}`}
                        style={{ padding: '3px 9px', fontSize: 11.5 }}
                        disabled={!canTuneNow}
                        onClick={() => handleTuneClick(handIdx, cardId)}
                        title={
                          canTuneNow
                            ? `Elemental Tuning: discard card + 1 off-element die → +1 ${ELEMENT_LABELS[activeChar.element]} die`
                            : 'No off-element dice available to tune'
                        }
                      >
                        Tune → {ELEMENT_LABELS[activeChar.element]}
                      </button>

                      <button
                        type="button"
                        className="cmd-btn"
                        style={{ padding: '3px 8px', fontSize: 11, marginLeft: 'auto' }}
                        onClick={() => handleRemoveCard(handIdx)}
                        title="Remove card from hand without paying"
                      >
                        Remove
                      </button>
                    </div>

                    {isPickingTuneDie && offElementDice.length > 1 && (
                      <div className="tune-picker">
                        <span style={{ color: 'var(--text-secondary)' }}>Discard die:</span>
                        {offElementDice.map((el) => (
                          <button
                            key={el}
                            type="button"
                            className="cmd-btn"
                            style={{ padding: '2px 6px', fontSize: 11 }}
                            onClick={() => {
                              onTuneCard(handIdx, cardId, el);
                              setTuningHandIndex(null);
                            }}
                          >
                            <ElementIcon element={el} size={12} />
                            <span>
                              {ELEMENT_LABELS[el]} ({player.dice[el]})
                            </span>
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
    </div>
  );
}
