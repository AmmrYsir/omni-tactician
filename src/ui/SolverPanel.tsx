import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { getReactionDisplayName } from '../engine/reactions.ts';
import {
  countTotalDice,
  type CardDatabase,
  type GameState,
  type ReactionType,
} from '../engine/types.ts';
import {
  TACTICAL_PRESET_META,
  TACTICAL_PRESETS,
  type TacticalPreset,
} from '../solver/evaluator.ts';
import type { SolverLine } from '../solver/search.ts';
import {
  handleSolverWorkerRequest,
  type SolverWorkerRequest,
  type SolverWorkerResponse,
} from '../solver/worker.ts';
import { ElementIcon, StatIcon } from './ElementIcon.tsx';
import {
  DICE_DISPLAY_ORDER,
  REACTION_COLORS,
  THREAT_META,
} from './helpers.ts';

interface SolverPanelProps {
  state: GameState;
  cardDb: CardDatabase;
  preset: TacticalPreset;
  onChangePreset: (preset: TacticalPreset) => void;
  onApplyLinePrefix: (line: SolverLine, upToStepIndex: number) => void;
}

function summarizeReactions(reactions: ReactionType[]): { rx: ReactionType; count: number }[] {
  const counts = new Map<ReactionType, number>();
  for (const r of reactions) {
    counts.set(r, (counts.get(r) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([rx, count]) => ({ rx, count }));
}

interface SolveOutput {
  stateRef: GameState;
  cardDbRef: CardDatabase;
  preset: TacticalPreset;
  lines: SolverLine[];
  durationMs: number | null;
  error: string | null;
}

export function SolverPanel({
  state,
  cardDb,
  preset,
  onChangePreset,
  onApplyLinePrefix,
}: SolverPanelProps) {
  const [solveOutput, setSolveOutput] = useState<SolveOutput | null>(null);
  const [hoveredStep, setHoveredStep] = useState<{ lineId: string; stepIndex: number } | null>(
    null,
  );

  const workerRef = useRef<Worker | null>(null);
  const latestRequestIdRef = useRef(0);
  const latestInputsRef = useRef({ state, cardDb, preset });

  useEffect(() => {
    let worker: Worker | null = null;
    try {
      worker = new Worker(new URL('../solver/worker.ts', import.meta.url), {
        type: 'module',
      });
      worker.onmessage = (event: MessageEvent<SolverWorkerResponse>) => {
        const res = event.data;
        if (res.id !== latestRequestIdRef.current) return;
        const inputs = latestInputsRef.current;
        setSolveOutput({
          stateRef: inputs.state,
          cardDbRef: inputs.cardDb,
          preset: inputs.preset,
          lines: res.lines,
          durationMs: res.durationMs,
          error: res.error ?? null,
        });
      };
      worker.onerror = (err) => {
        const inputs = latestInputsRef.current;
        setSolveOutput({
          stateRef: inputs.state,
          cardDbRef: inputs.cardDb,
          preset: inputs.preset,
          lines: [],
          durationMs: null,
          error: err.message || 'Solver worker encountered an error.',
        });
      };
      workerRef.current = worker;
    } catch {
      workerRef.current = null;
    }

    return () => {
      if (worker) {
        worker.terminate();
      }
      workerRef.current = null;
    };
  }, []);

  const canSolve = state.winner === null && !state.player.hasEndedRound;

  useEffect(() => {
    latestInputsRef.current = { state, cardDb, preset };
    const reqId = latestRequestIdRef.current + 1;
    latestRequestIdRef.current = reqId;

    if (!canSolve) {
      return;
    }

    const timer = window.setTimeout(() => {
      const solverState: GameState =
        state.activePlayer === 'player'
          ? state
          : { ...state, activePlayer: 'player' };

      const request: SolverWorkerRequest = {
        id: reqId,
        state: solverState,
        cardDb,
        options: {
          preset,
          maxResults: 5,
        },
      };

      if (workerRef.current) {
        workerRef.current.postMessage(request);
      } else {
        const res = handleSolverWorkerRequest(request);
        if (res.id === latestRequestIdRef.current) {
          setSolveOutput({
            stateRef: state,
            cardDbRef: cardDb,
            preset,
            lines: res.lines,
            durationMs: res.durationMs,
            error: res.error ?? null,
          });
        }
      }
    }, 80);

    return () => {
      window.clearTimeout(timer);
    };
  }, [state, cardDb, preset, canSolve]);

  const isSolving =
    canSolve &&
    (solveOutput === null ||
      solveOutput.stateRef !== state ||
      solveOutput.cardDbRef !== cardDb ||
      solveOutput.preset !== preset);
  const lines = canSolve && solveOutput ? solveOutput.lines : [];
  const durationMs = canSolve && solveOutput ? solveOutput.durationMs : null;
  const workerError = canSolve && solveOutput ? solveOutput.error : null;

  const activeMeta = TACTICAL_PRESET_META[preset];

  return (
    <section className="tavern-panel" aria-label="Optimal Line Solver">
      <div className="tavern-panel-head">
        <h2 className="tavern-title">
          <StatIcon kind="swords" size={14} />
          <span>Tactical Optimizer</span>
        </h2>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
          {isSolving ? (
            <span className="inline-row" style={{ gap: 5, color: 'var(--gold-bright)' }}>
              <span className="solving-dot" />
              <span>Solving…</span>
            </span>
          ) : durationMs !== null ? (
            <span>{durationMs.toFixed(1)} ms</span>
          ) : null}
        </div>
      </div>

      <div className="tavern-body">
        {/* Tactical Preset Tabs */}
        <div className="preset-tabs" role="radiogroup" aria-label="Tactical Scoring Preset">
          {TACTICAL_PRESETS.map((p) => {
            const meta = TACTICAL_PRESET_META[p];
            return (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={preset === p}
                className={`preset-tab ${preset === p ? 'active' : ''}`}
                onClick={() => onChangePreset(p)}
                title={meta.description}
              >
                {meta.label}
              </button>
            );
          })}
        </div>
        <div className="preset-subtitle">{activeMeta.description}</div>

        {workerError && (
          <div className="feedback-msg err" style={{ marginTop: 10 }}>
            {workerError}
          </div>
        )}

        {/* Ranked Solver Lines */}
        <div className="lines-list">
          {state.winner !== null ? (
            <div className="empty-state">
              Match concluded ({state.winner === 'player' ? 'Victory!' : 'Opponent Wins'}).
              Adjust HP or click <strong>Reset Match</strong> to continue.
            </div>
          ) : state.player.hasEndedRound ? (
            <div className="empty-state">
              You have declared <strong>End of Round</strong>. Click{' '}
              <strong>End Round</strong> in the top bar to resolve End Phase &amp; advance to
              Round {state.round + 1}.
            </div>
          ) : lines.length === 0 ? (
            <div className="empty-state">
              {isSolving
                ? 'Computing optimal action sequences…'
                : 'No legal lines found for the current board state.'}
            </div>
          ) : (
            lines.map((line, index) => {
              const rank = index + 1;
              const threatMeta = THREAT_META[line.threat.level];
              const reactions = summarizeReactions(line.reactions);
              const remainingDiceEntries = DICE_DISPLAY_ORDER.filter(
                (d) => line.remainingDice[d] > 0,
              );
              const remainingCount = countTotalDice(line.remainingDice);

              return (
                <article
                  key={line.id}
                  className={`line-card ${rank === 1 ? 'rank-1' : ''} ${line.isLethal ? 'is-lethal' : ''}`}
                >
                  {/* Summary Header: Rank Medallion, Score, DMG, Badges */}
                  <div className="line-summary-row">
                    <div className="line-score-block">
                      <span className={`rank-medallion ${rank === 1 ? 'top' : ''}`}>
                        #{rank}
                      </span>
                      <div className="score-readout">
                        <span className="score-label">Score</span>
                        <span className="score-val">{line.score.toFixed(1)}</span>
                      </div>
                      <div className="line-dmg-block" style={{ marginLeft: 6 }}>
                        <span className="dmg-val">{line.totalDamage} DMG</span>
                        <span style={{ fontSize: 10.5, color: 'var(--text-secondary)' }}>
                          {line.claimsFirstPlayer ? '1st Priority' : 'Passes 2nd'}
                          {line.expectedEndPhaseDamage > 0
                            ? ` • +${line.expectedEndPhaseDamage} End-Phase`
                            : ''}
                          {line.kos > 0 ? ` • ${line.kos} KO` : ''}
                        </span>
                      </div>
                    </div>

                    <div className="line-badges-right">
                      {line.isLethal && <span className="lethal-badge">LETHAL</span>}
                      {reactions.map(({ rx, count }) => (
                        <span
                          key={rx}
                          className="reaction-badge"
                          style={{ '--rx-color': REACTION_COLORS[rx] } as CSSProperties}
                        >
                          {getReactionDisplayName(rx)}
                          {count > 1 ? ` ×${count}` : ''}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Opponent Threat Bar */}
                  <div className={`threat-bar ${threatMeta.className}`}>
                    <StatIcon kind="threat" size={13} />
                    <div>
                      <strong>{threatMeta.label}:</strong> {line.threat.reason}
                    </div>
                  </div>

                  {/* Vertical Click-to-Apply Timeline */}
                  <div className="timeline-steps">
                    {line.steps.map((step, sIdx) => {
                      const inPrefix =
                        hoveredStep !== null &&
                        hoveredStep.lineId === line.id &&
                        sIdx <= hoveredStep.stepIndex;

                      return (
                        <button
                          key={`${line.id}-step-${sIdx}`}
                          type="button"
                          className={`timeline-step-btn ${inPrefix ? 'in-prefix' : ''}`}
                          onMouseEnter={() =>
                            setHoveredStep({ lineId: line.id, stepIndex: sIdx })
                          }
                          onMouseLeave={() => setHoveredStep(null)}
                          onClick={() => onApplyLinePrefix(line, sIdx)}
                          title={`Click to apply steps 1–${sIdx + 1}`}
                        >
                          <span className="step-left">
                            {step.isFastAction ? (
                              <StatIcon kind="fast" size={11} />
                            ) : (
                              <StatIcon kind="swords" size={11} />
                            )}
                            <span className="step-label">{step.label}</span>
                          </span>
                          <span className="step-right">
                            {step.damage > 0 && (
                              <span style={{ color: '#fca5a5', fontWeight: 700, fontSize: 11 }}>
                                {step.damage} DMG
                              </span>
                            )}
                            {step.kos > 0 && (
                              <span style={{ color: '#fde047', fontWeight: 800, fontSize: 10.5 }}>
                                KO
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Footer: Remaining Dice & Apply Full Line CTA */}
                  <div className="line-footer">
                    <div className="dice-chip-list" title="Remaining dice after this line">
                      <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
                        Left ({remainingCount}):
                      </span>
                      {remainingDiceEntries.length === 0 ? (
                        <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>0</span>
                      ) : (
                        remainingDiceEntries.map((die) => (
                          <span key={die} className="die-chip">
                            <ElementIcon element={die} size={11} />
                            <span>×{line.remainingDice[die]}</span>
                          </span>
                        ))
                      )}
                    </div>

                    <button
                      type="button"
                      className={`cmd-btn ${rank === 1 ? 'gold' : 'primary'}`}
                      style={{ padding: '5px 12px', fontSize: 11.5 }}
                      onClick={() => onApplyLinePrefix(line, line.steps.length - 1)}
                    >
                      Apply Full Line
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
