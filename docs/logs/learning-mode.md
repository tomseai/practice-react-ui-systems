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

## Reinforcement - 2026-06-04

A later agent session accidentally combined the Sheet mobile scroll prepare and fix work into one commit, used a non-conforming commit message, and spent too long chasing browser/dev-server tooling after Playwright had already proven the intended state.

Root `AGENTS.md` now explicitly records:
- prepare and fix commits must stay separate
- Phase C commit names must use `phase c: prepare <drill name> drill` / `phase c: fix <drill name> drill`
- do not claim user diagnosis unless it happened in chat
- Playwright/build/lint are the primary verification path
- Browser/DevTools checks are short optional smoke checks, not a rabbit hole
- do not leave dev servers, temporary logs, or screenshots behind
