# Handoff Prompt — Omni Tactician (Genius Invokation TCG Optimizer)

Copy and paste the prompt below into your new session opened in `C:\Users\ammar\Desktop\Docs\omni-tactician`:

---

```text
You are building **Omni Tactician**, a 100% client-side **Genius Invokation TCG** (Genshin Impact) Live Match Companion & Turn Optimizer using `pnpm + Vite + TypeScript + React` in this workspace.

### 1. Read First
Read `docs/DESIGN.md` and `package.json` to review the finalized architecture and project setup. All requirements below were finalized during design discovery:

1. **Primary Mode:** Live Match Companion — designed to sit alongside a Genshin Impact window for fast mid-match state entry and real-time optimal line recommendations.
2. **Solver Depth:** Full Current-Round Solver (Fast Actions, Elemental Tuning, Switches, Skills, Bursts, Summon End-Phase ticks, First-Player Priority) + Heuristic Opponent Threat Check (penalizes lines that leave your Active Character exposed to an obvious KO/reaction given the opponent's visible dice, energy, and auras), running in a **Web Worker**.
3. **Scoring & Strategy:** Balanced Heuristic (`Lethal > KO > Reaction/DMG > Survival > Energy/Priority`) with 1-click Tactical Presets: **Balanced**, **Aggressive**, **Defensive**, and **Tempo**.
4. **Card Database:** Curated Starter Roster (15–20 iconic Character Cards across all 7 elements + ~25 core Action Cards) plus a **Custom Card Builder** and **JSON Import/Export**.
5. **Live Match UX:** Hybrid **Click-to-Apply + Direct Edit** — clicking a recommended action or full line auto-advances the board state, paired with fast `+/-` steppers and 1-click Elemental Aura pills.
6. **Roll Phase & Persistence:** Include a **Roll Phase Reroll Advisor** (which dice to keep vs. reroll) and **Local Team/Deck Presets** saved in `localStorage`.

### 2. Implementation Plan
Execute in clean, verified phases:

- **Phase 1 — Core Engine (`src/engine/`):**
  - `types.ts`: Immutable `GameState`, `PlayerState`, `CharacterState`, `DicePool`, `Summon`, `Support`, `Card` schemas.
  - `reactions.ts`: Complete Elemental Reaction matrix (Vaporize, Melt, Overloaded + forced switch, Superconduct, Electro-Charged, Frozen, Swirl, Crystallize, Burning, Bloom + Dendro Core, Quicken + Catalyzing Field).
  - `costs.ts`: Matching / Unaligned / Omni dice payment, Elemental Tuning, and Fast Switch / cost-reduction handling.
  - `reducer.ts`: Pure state transitions for Fast Actions, Combat Actions, KO/auto-switch, and End Phase resolution.

- **Phase 2 — Solver & Roll Advisor (`src/solver/`):**
  - `evaluator.ts`: Position scoring function with Tactical Presets + Opponent Threat Check.
  - `search.ts`: Branch-and-Bound / Beam Search returning the top 3–5 ranked action sequences with exact DMG, KO flags, aura outcomes, and remaining dice.
  - `reroll.ts`: Roll Phase keep-vs-reroll advisor.
  - `worker.ts`: Web Worker integration so search never blocks the UI thread.

- **Phase 3 — Card Data & Persistence (`src/data/`):**
  - `characters.ts`: 15–20 meta/iconic Character Cards across all 7 elements with accurate Normal Attack, Elemental Skill, and Elemental Burst stats/effects.
  - `actions.ts`: ~25 core Action Cards (Weapons, Artifacts, Talents, Supports, Events like *Leave It to Me!*, *Changing Shifts*, *The Bestest Travel Companion!*, *Paimon*, *Timmie*, *Lotus Flower Crisp*, etc.).
  - `storage.ts`: `localStorage` persistence for Team/Deck presets and custom cards + JSON import/export.

- **Phase 4 — Live Match Companion UI (`src/ui/`):**
  - Clean, high-contrast tactical dark UI optimized for quick mid-match scanning.
  - Opponent & Player 3-character boards (HP, Energy, Active slot, Auras, Shields, Summons, Supports).
  - Dice Pool editor + Roll Phase Advisor + Hand & Elemental Tuning controls.
  - Solver Panel with Tactical Preset selector, ranked action lines, damage/reaction breakdown, and **Click-to-Apply** stepping + Undo.
  - Custom Card Builder modal/drawer.

- **Phase 5 — Testing & Verification:**
  - Add unit tests (Vitest) covering Elemental Reactions, Piercing DMG, Overloaded forced switch, Frozen lock, Dice/Tuning cost resolution, and Solver lethal detection.
  - Run `pnpm test` and `pnpm build` (and verify the running app in the browser) with zero TypeScript or runtime errors.

Start by reading `docs/DESIGN.md` and `package.json`, then implement Phase 1 through Phase 5.
```
