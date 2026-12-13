import type { CardDatabase, GameState } from '../engine/types.ts';
import {
  solveRound,
  type SolverLine,
  type SolverOptions,
} from './search.ts';

export interface SolverWorkerRequest {
  id: number;
  state: GameState;
  cardDb: CardDatabase;
  options?: SolverOptions;
}

export interface SolverWorkerResponse {
  id: number;
  lines: SolverLine[];
  durationMs: number;
  error?: string;
}

/**
 * Pure request handler used by the Web Worker (and directly testable in Vitest).
 */
export function handleSolverWorkerRequest(
  request: SolverWorkerRequest,
): SolverWorkerResponse {
  const start =
    typeof performance !== 'undefined' && typeof performance.now === 'function'
      ? performance.now()
      : Date.now();
  try {
    const lines = solveRound(request.state, request.cardDb, request.options);
    const end =
      typeof performance !== 'undefined' && typeof performance.now === 'function'
        ? performance.now()
        : Date.now();
    return {
      id: request.id,
      lines,
      durationMs: Math.round((end - start) * 100) / 100,
    };
  } catch (err) {
    const end =
      typeof performance !== 'undefined' && typeof performance.now === 'function'
        ? performance.now()
        : Date.now();
    const message =
      err instanceof Error ? err.message : 'Unknown solver worker error.';
    return {
      id: request.id,
      lines: [],
      durationMs: Math.round((end - start) * 100) / 100,
      error: message,
    };
  }
}

interface WorkerGlobalScopeLike {
  onmessage: ((event: MessageEvent<SolverWorkerRequest>) => void) | null;
  postMessage: (message: SolverWorkerResponse) => void;
}

// Register Web Worker listener only in dedicated worker environments (safe to import in DOM/Node)
const isDedicatedWorker =
  typeof self !== 'undefined' &&
  typeof (globalThis as { window?: unknown }).window === 'undefined' &&
  typeof (self as unknown as { postMessage?: unknown }).postMessage === 'function';

if (isDedicatedWorker) {
  const workerSelf = self as unknown as WorkerGlobalScopeLike;
  workerSelf.onmessage = (event: MessageEvent<SolverWorkerRequest>): void => {
    const response = handleSolverWorkerRequest(event.data);
    workerSelf.postMessage(response);
  };
}
