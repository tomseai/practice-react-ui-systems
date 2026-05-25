# Phase 0 - bootstrap

Date: 2026-05-25

## What changed

- Created the Next.js app in `tickets/`.
- Aligned the app with `pnpm@11.3.0`.
- Approved pnpm build scripts for `sharp` and `unrs-resolver`.
- Verified `pnpm run build` succeeds.

## Notes

`create-next-app` did not prompt for the expected interactive options and generated ESLint config by default. Keep or remove ESLint as an explicit follow-up decision rather than silently changing it.

