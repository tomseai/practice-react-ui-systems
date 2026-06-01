# Learning mode

Date: 2026-06-01

## Decision

New bug katas default to **Drill Mode**.

Codex should scaffold the broken exercise, failing test, mocks, and symptom description, then stop before implementing the fix. The user leads diagnosis by explaining the likely root cause, where to fix it, and what the test should prove.

## Why

If Codex writes the kata, fix, test, and catalog entry end to end, the repo improves but the user gets weak retention. The project is meant to build interaction-correctness intuition, so the useful loop is prediction, diagnosis, attempted fix, review, and verification.

## Rules

- Codex may generate boring scaffolding, mocks, and test harness code.
- Codex should not solve a new bug kata before the user diagnosis step.
- The user writes the `Prevention` line for `notes/ui-bug-catalog.md` in their own words.
- Codex reviews, verifies, fills missing edge cases, and cleans up after the user-led step.
- Explicit user requests can override this mode for mechanical work.
