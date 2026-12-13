import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  buildCardDatabase,
  createMatchStateFromPreset,
  deleteCustomAction,
  deleteCustomCharacter,
  loadCustomActions,
  loadCustomCharacters,
  loadTeamPresets,
  STARTER_PRESETS,
  upsertCustomAction,
  upsertCustomCharacter,
  upsertTeamPreset,
  type CustomCardBundle,
  type TeamPreset,
} from './data/storage.ts';
import { resolveEndPhase } from './engine/reducer.ts';
import {
  cloneGameState,
  type ActionCard,
  type CharacterCard,
  type CharacterIndex,
  type Element,
  type GameState,
} from './engine/types.ts';
import type { TacticalPreset } from './solver/evaluator.ts';
import type { SolverLine } from './solver/search.ts';
import { BoardView } from './ui/BoardView.tsx';
import { CardBuilder } from './ui/CardBuilder.tsx';
import { DiceHandPanel } from './ui/DiceHandPanel.tsx';
import { ElementIcon, StatIcon } from './ui/ElementIcon.tsx';
import {
  applyPlayerAction,
  applySolverLinePrefix,
  slugifyId,
} from './ui/helpers.ts';
import { SolverPanel } from './ui/SolverPanel.tsx';

const MAX_HISTORY = 60;

interface HistoryState {
  past: GameState[];
  present: GameState;
  future: GameState[];
}

interface StatusMessage {
  kind: 'info' | 'error';
  text: string;
}

function createInitialBundleState() {
  const customCharacters = loadCustomCharacters();
  const customActions = loadCustomActions();
  const presets = loadTeamPresets();
  const cardDb = buildCardDatabase(customCharacters, customActions);
  const initialPreset = presets[0] ?? STARTER_PRESETS[0];
  const initialGame = createMatchStateFromPreset(initialPreset, cardDb);
  return {
    customCharacters,
    customActions,
    presets,
    initialPresetId: initialPreset.id,
    initialGame,
  };
}

export default function App() {
  const [boot] = useState(createInitialBundleState);

  const [customCharacters, setCustomCharacters] = useState<CharacterCard[]>(
    boot.customCharacters,
  );
  const [customActions, setCustomActions] = useState<ActionCard[]>(
    boot.customActions,
  );
  const [presets, setPresets] = useState<TeamPreset[]>(boot.presets);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    boot.initialPresetId,
  );

  const [history, setHistory] = useState<HistoryState>({
    past: [],
    present: boot.initialGame,
    future: [],
  });

  const [tacticalPreset, setTacticalPreset] =
    useState<TacticalPreset>('balanced');
  const [statusMsg, setStatusMsg] = useState<StatusMessage | null>(null);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [showSavePreset, setShowSavePreset] = useState(false);
  const [presetNameDraft, setPresetNameDraft] = useState('');

  const cardDb = useMemo(
    () => buildCardDatabase(customCharacters, customActions),
    [customCharacters, customActions],
  );

  const state = history.present;
  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;
  const customCount = customCharacters.length + customActions.length;

  const commitState = useCallback(
    (nextState: GameState, description?: string) => {
      setHistory((prev) => ({
        past: [...prev.past.slice(-(MAX_HISTORY - 1)), prev.present],
        present: nextState,
        future: [],
      }));
      if (description) {
        setStatusMsg({ kind: 'info', text: description });
      }
    },
    [],
  );

  const handleUndo = useCallback(() => {
    setHistory((prev) => {
      if (prev.past.length === 0) return prev;
      const previous = prev.past[prev.past.length - 1];
      return {
        past: prev.past.slice(0, -1),
        present: previous,
        future: [prev.present, ...prev.future],
      };
    });
    setStatusMsg({ kind: 'info', text: 'Undid last change.' });
  }, []);

  const handleRedo = useCallback(() => {
    setHistory((prev) => {
      if (prev.future.length === 0) return prev;
      const next = prev.future[0];
      return {
        past: [...prev.past, prev.present],
        present: next,
        future: prev.future.slice(1),
      };
    });
    setStatusMsg({ kind: 'info', text: 'Redid change.' });
  }, []);

  // Global keyboard shortcuts for Undo/Redo
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  const effectivePriority =
    state.firstPlayerNextRound ?? state.activePlayer;

  const handleToggleActiveTurn = () => {
    const next = cloneGameState(state);
    next.activePlayer = next.activePlayer === 'player' ? 'opponent' : 'player';
    commitState(
      next,
      `Active turn set to ${next.activePlayer === 'player' ? 'You' : 'Opponent'}.`,
    );
  };

  const handleTogglePriority = () => {
    const next = cloneGameState(state);
    const nextPriority = effectivePriority === 'player' ? 'opponent' : 'player';
    next.firstPlayerNextRound = nextPriority;
    commitState(
      next,
      `First-Player Priority set to ${nextPriority === 'player' ? 'You' : 'Opponent'}.`,
    );
  };

  const handleEndRound = () => {
    const res = resolveEndPhase(state, cardDb);
    const summaryParts: string[] = [`Advanced to Round ${res.state.round}.`];
    if (res.totalDamage > 0) {
      summaryParts.push(`End-Phase DMG: ${res.totalDamage}.`);
    }
    if (res.kos > 0) {
      summaryParts.push(`KOs: ${res.kos}.`);
    }
    commitState(res.state, summaryParts.join(' '));
  };

  const handleSelectPreset = (presetId: string) => {
    const preset = presets.find((p) => p.id === presetId);
    if (!preset) return;
    setSelectedPresetId(preset.id);
    try {
      const nextState = createMatchStateFromPreset(preset, cardDb);
      commitState(nextState, `Loaded preset "${preset.name}".`);
    } catch (err) {
      setStatusMsg({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Failed to load preset.',
      });
    }
  };

  const handleResetMatch = () => {
    const preset =
      presets.find((p) => p.id === selectedPresetId) ??
      presets[0] ??
      STARTER_PRESETS[0];
    try {
      const fresh = createMatchStateFromPreset(preset, cardDb);
      commitState(fresh, `Reset match using "${preset.name}".`);
    } catch (err) {
      setStatusMsg({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Failed to reset match.',
      });
    }
  };

  const handleSaveCurrentPreset = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = presetNameDraft.trim();
    if (!trimmed) return;
    const newPreset: TeamPreset = {
      id: slugifyId(trimmed, 'preset'),
      name: trimmed,
      description: 'Saved live match preset.',
      playerCharacters: [
        state.player.characters[0].cardId,
        state.player.characters[1].cardId,
        state.player.characters[2].cardId,
      ],
      opponentCharacters: [
        state.opponent.characters[0].cardId,
        state.opponent.characters[1].cardId,
        state.opponent.characters[2].cardId,
      ],
      playerHand: [...state.player.hand],
      isBuiltIn: false,
    };
    const updated = upsertTeamPreset(newPreset);
    setPresets(updated);
    setSelectedPresetId(newPreset.id);
    setPresetNameDraft('');
    setShowSavePreset(false);
    setStatusMsg({ kind: 'info', text: `Saved team preset "${newPreset.name}".` });
  };

  const handleUsePlayerSkill = (skillIndex: 0 | 1 | 2) => {
    const res = applyPlayerAction(state, { type: 'USE_SKILL', skillIndex }, cardDb);
    if (!res.legal) {
      setStatusMsg({ kind: 'error', text: res.error ?? 'Skill is not legal.' });
      return;
    }
    const lastMsg = res.events[0]?.message ?? 'Used skill.';
    commitState(
      res.state,
      res.totalDamage > 0 ? `${lastMsg} (${res.totalDamage} total DMG)` : lastMsg,
    );
  };

  const handlePlayCard = (
    handIndex: number,
    cardId: string,
    targetCharacterIndex?: CharacterIndex,
  ) => {
    const res = applyPlayerAction(
      state,
      {
        type: 'PLAY_CARD',
        cardId,
        handIndex,
        ...(targetCharacterIndex !== undefined ? { targetCharacterIndex } : {}),
      },
      cardDb,
    );
    if (!res.legal) {
      setStatusMsg({
        kind: 'error',
        text: res.error ?? 'Cannot play this card right now.',
      });
      return;
    }
    const cardName = cardDb.actions[cardId]?.name ?? cardId;
    commitState(res.state, `Played ${cardName}.`);
  };

  const handleTuneCard = (
    handIndex: number,
    cardId: string,
    dieToDiscard: Element,
  ) => {
    const res = applyPlayerAction(
      state,
      {
        type: 'ELEMENTAL_TUNING',
        handIndex,
        cardId,
        dieToDiscard,
      },
      cardDb,
    );
    if (!res.legal) {
      setStatusMsg({
        kind: 'error',
        text: res.error ?? 'Elemental Tuning failed.',
      });
      return;
    }
    commitState(
      res.state,
      res.events[0]?.message ?? 'Performed Elemental Tuning.',
    );
  };

  const handleApplyLinePrefix = (line: SolverLine, upToStepIndex: number) => {
    const res = applySolverLinePrefix(state, line, upToStepIndex, cardDb, 'player');
    if (!res.ok) {
      setStatusMsg({
        kind: 'error',
        text: res.error ?? 'Failed to apply solver step.',
      });
      return;
    }
    commitState(res.state, res.summary);
  };

  // CardBuilder CRUD handlers
  const handleSaveCustomCharacter = (card: CharacterCard) => {
    const updated = upsertCustomCharacter(card);
    setCustomCharacters(updated);
  };

  const handleDeleteCustomCharacter = (id: string) => {
    const updated = deleteCustomCharacter(id);
    setCustomCharacters(updated);
  };

  const handleSaveCustomAction = (card: ActionCard) => {
    const updated = upsertCustomAction(card);
    setCustomActions(updated);
  };

  const handleDeleteCustomAction = (id: string) => {
    const updated = deleteCustomAction(id);
    setCustomActions(updated);
  };

  const handleImportBundle = (bundle: CustomCardBundle) => {
    let nextChars = customCharacters;
    for (const c of bundle.characters) {
      nextChars = upsertCustomCharacter(c);
    }
    setCustomCharacters(nextChars);

    let nextActions = customActions;
    for (const a of bundle.actions) {
      nextActions = upsertCustomAction(a);
    }
    setCustomActions(nextActions);

    if (bundle.presets && bundle.presets.length > 0) {
      let nextPresets = presets;
      for (const p of bundle.presets) {
        nextPresets = upsertTeamPreset(p);
      }
      setPresets(nextPresets);
    }
  };

  const customPresetsOnly = useMemo(
    () => presets.filter((p) => !p.isBuiltIn),
    [presets],
  );

  return (
    <div className="app-shell">
      {/* Top Command Bar */}
      <header className="command-bar">
        <div className="cmd-group">
          <div className="brand-mark">
            <div className="brand-emblem">
              <ElementIcon element="omni" size={18} />
            </div>
            <div className="brand-text-col">
              <span className="brand-title">Omni Tactician</span>
              <span className="brand-sub">Genius Invokation TCG</span>
            </div>
          </div>

          <span className="round-medallion" title="Current Round">
            Round {state.round}
          </span>

          <button
            type="button"
            className={`turn-pill ${state.activePlayer === 'player' ? 'is-player' : 'is-opponent'}`}
            onClick={handleToggleActiveTurn}
            title="Click to toggle active turn between You and Opponent"
          >
            <span>
              {state.activePlayer === 'player' ? 'Your Turn' : 'Opp Turn'}
            </span>
          </button>

          <button
            type="button"
            className={`priority-pill ${effectivePriority === 'player' ? 'is-player' : 'is-opponent'}`}
            onClick={handleTogglePriority}
            title="Click to toggle First-Player Priority (determines End-Phase summon order & next round starter)"
          >
            <StatIcon kind="crown" size={12} />
            <span>
              {effectivePriority === 'player' ? '1st Priority' : '2nd Priority'}
            </span>
          </button>

          <button
            type="button"
            className="cmd-btn"
            onClick={handleEndRound}
            disabled={state.winner !== null}
            title="Resolve End Phase (summon ticks, supports, clear frozen) and start next Round"
          >
            End Round
          </button>
        </div>

        <div className="cmd-group">
          <button
            type="button"
            className="cmd-btn"
            style={{ padding: '5px 8px' }}
            onClick={handleUndo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            aria-label="Undo"
          >
            ↶
          </button>
          <button
            type="button"
            className="cmd-btn"
            style={{ padding: '5px 8px' }}
            onClick={handleRedo}
            disabled={!canRedo}
            title="Redo (Ctrl+Y)"
            aria-label="Redo"
          >
            ↷
          </button>

          <select
            className="cmd-select"
            value={selectedPresetId}
            onChange={(e) => handleSelectPreset(e.target.value)}
            aria-label="Team and deck preset"
          >
            <optgroup label="Starter Presets">
              {presets
                .filter((p) => p.isBuiltIn)
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
            </optgroup>
            {customPresetsOnly.length > 0 && (
              <optgroup label="Saved Presets">
                {customPresetsOnly.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
            )}
          </select>

          {showSavePreset ? (
            <form className="save-preset-inline" onSubmit={handleSaveCurrentPreset}>
              <input
                type="text"
                placeholder="Preset name..."
                value={presetNameDraft}
                onChange={(e) => setPresetNameDraft(e.target.value)}
                autoFocus
                aria-label="New preset name"
              />
              <button
                type="submit"
                className="cmd-btn primary"
                disabled={presetNameDraft.trim().length === 0}
              >
                Save
              </button>
              <button
                type="button"
                className="cmd-btn"
                onClick={() => {
                  setShowSavePreset(false);
                  setPresetNameDraft('');
                }}
              >
                Cancel
              </button>
            </form>
          ) : (
            <button
              type="button"
              className="cmd-btn"
              onClick={() => setShowSavePreset(true)}
              title="Save current teams & hand as a reusable preset"
            >
              Save
            </button>
          )}

          <button
            type="button"
            className="cmd-btn danger"
            onClick={handleResetMatch}
            title="Reset board to selected preset defaults"
          >
            Reset
          </button>

          <button
            type="button"
            className="cmd-btn gold"
            onClick={() => setIsBuilderOpen(true)}
          >
            <span>Card Builder</span>
            {customCount > 0 && <span className="count-chip">{customCount}</span>}
          </button>
        </div>
      </header>

      {/* Winner or Action Feedback Banner */}
      {state.winner !== null ? (
        <div className="status-banner is-win" role="status">
          <span>
            {state.winner === 'player'
              ? 'VICTORY — All opponent characters have been defeated!'
              : 'DEFEAT — All your characters have been defeated.'}
          </span>
          <button
            type="button"
            className="cmd-btn"
            style={{ padding: '2px 8px', fontSize: 11 }}
            onClick={handleResetMatch}
          >
            New Match
          </button>
        </div>
      ) : statusMsg ? (
        <div
          className={`status-banner ${statusMsg.kind === 'error' ? 'is-error' : ''}`}
          role="status"
        >
          <span>{statusMsg.text}</span>
          <button
            type="button"
            className="icon-x-btn"
            onClick={() => setStatusMsg(null)}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      ) : null}

      {/* Main Live Companion Tabletop */}
      <main className="workspace-grid">
        <div className="col-arena">
          <BoardView
            state={state}
            cardDb={cardDb}
            onUpdateState={commitState}
            onUsePlayerSkill={handleUsePlayerSkill}
          />
        </div>

        <div className="col-sidebar">
          <DiceHandPanel
            state={state}
            cardDb={cardDb}
            onUpdateState={commitState}
            onPlayCard={handlePlayCard}
            onTuneCard={handleTuneCard}
          />
          <SolverPanel
            state={state}
            cardDb={cardDb}
            preset={tacticalPreset}
            onChangePreset={setTacticalPreset}
            onApplyLinePrefix={handleApplyLinePrefix}
          />
        </div>
      </main>

      {/* Custom Card Builder Modal */}
      <CardBuilder
        isOpen={isBuilderOpen}
        onClose={() => setIsBuilderOpen(false)}
        customCharacters={customCharacters}
        customActions={customActions}
        customPresets={customPresetsOnly}
        onSaveCharacter={handleSaveCustomCharacter}
        onDeleteCharacter={handleDeleteCustomCharacter}
        onSaveAction={handleSaveCustomAction}
        onDeleteAction={handleDeleteCustomAction}
        onImportBundle={handleImportBundle}
      />
    </div>
  );
}
