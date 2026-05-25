# practice-react-ui-systems

A learning project: a Jira-like tickets/issues application built to deliberately encounter UI interaction bugs and fix them with focused reproductions, Playwright flow tests, accessibility checks, and a growing bug catalog.

This is the interaction-correctness sister project to `practice-react-performance`. Same ticket domain, different failure mode: not "where did the frame go?", but "does the UI behave correctly under pressure?"

Built with Next.js 16, React 19, TypeScript, Tailwind v4, shadcn/ui, Radix primitives, Playwright, axe, and MSW. SQLite + Drizzle + Auth.js may be reused from the performance project in later phases.

Not a production application. A learning vehicle.

