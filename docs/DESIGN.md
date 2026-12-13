# Omni Tactician — Genius Invokation TCG Optimizer

> **Status:** Ready for Implementation  
> **Stack:** `pnpm` + `Vite` + `TypeScript` + `React` (100% Client-Side, Local-First)

---

## 1. Vision & Primary Workflow
**Omni Tactician** is a **Live Match Companion** for *Genshin Impact: Genius Invokation TCG*. Designed to sit alongside your game window, it lets you rapidly input or step through the current board state and immediately computes the highest-value action sequences for your round.

### Core Capabilities
1. **Turn & Action Optimizer (Web Worker):**
   * Runs a deterministic **Branch-and-Bound / Beam Search** in a background Web Worker so the UI stays responsive.
   * Evaluates **Elemental Tuning**, **Fast Actions vs. Combat Actions**, **Character Switching** (including Fast Switch discounts), **Skill / Burst timing**, **Summon ticks**, and **Lethal detection**.
   * Accounts for **End Phase** resolution and **First-Player Priority** (ending the round first).
   * Includes a **Heuristic Opponent Threat Check**: penalizes lines that leave your Active Character exposed to an obvious KO or high-value reaction based on the opponent's visible dice, energy, and auras.
2. **Tactical Scoring Presets:**
   * **Balanced (Default):** `Lethal > KO > Reaction/DMG > Survival > Energy/Priority`
   * **Aggressive:** Prioritizes Burst setup, KO pressure, and maximum damage.
   * **Defensive:** Prioritizes Shields, Healing, and safe switching out of lethal/reaction range.
   * **Tempo:** Prioritizes Summon setup, dice efficiency, and securing First-Player Priority.
3. **Roll Phase Reroll Advisor:**
   * Recommends which Elemental Dice to **keep vs. reroll** based on your planned combo, active character element, and hand cards.
4. **Hybrid Click-to-Apply + Direct Edit UX:**
   * Click any recommended action (or full line) to automatically advance the board state (HP, Energy, Auras, Dice, Summons).
   * Fast `+/-` steppers and 1-click Elemental Aura pills for manual corrections mid-match.
5. **Local Persistence:**
   * Save and load custom **3-Character Teams & Deck Presets** in `localStorage`, plus JSON import/export.

---

## 2. Card Database & Extensibility
* **Curated Starter Roster:** 15–20 iconic/meta Character Cards across all 7 elements + ~25 core Action Cards (Weapons, Artifacts, Talents, Supports, and key Events like *Leave It to Me!*, *The Bestest Travel Companion!*, *Changing Shifts*, *Timmie*, *Paimon*, *Lotus Flower Crisp*, etc.).
* **Custom Card Builder:** Built-in UI + JSON import/export to add any missing Character or Action Card without code changes.

---

## 3. Proposed Project Structure
```text
src/
├── engine/
│   ├── types.ts          # Immutable GameState, PlayerState, CharacterState, DicePool, Card schemas
│   ├── reactions.ts      # Full Elemental Reaction matrix + Dendro Core / Catalyzing Field
│   ├── costs.ts          # Matching / Unaligned / Omni / Tuning & discount cost resolver
│   └── reducer.ts        # Pure state transitions (Fast Actions, Combat Actions, End Phase)
├── solver/
│   ├── evaluator.ts      # Position scoring + Tactical Presets + Opponent Threat Check
│   ├── search.ts         # Branch-and-bound / Beam search for optimal round lines
│   ├── reroll.ts         # Roll Phase keep-vs-reroll advisor
│   └── worker.ts         # Web Worker wrapper for non-blocking search
├── data/
│   ├── characters.ts     # Curated starter Character Cards
│   ├── actions.ts        # Curated starter Action Cards
│   └── storage.ts        # localStorage team/deck presets & custom card registry
└── ui/
    ├── BoardView.tsx     # Opponent & Player 3-character boards, auras, summons, supports
    ├── DiceHandPanel.tsx # Dice pool editor, Roll Phase advisor, Hand & Tuning controls
    ├── SolverPanel.tsx   # Ranked optimal lines, click-to-apply, Tactical Preset selector
    └── CardBuilder.tsx   # Custom card creator & JSON import/export
```
