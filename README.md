# Dutch Legion 3

Next.js App Router lives in `apps/web`. Reusable UI components, formatting helpers,
and Tailwind styles live in `packages/ui`. The existing Effect backend remains in
`apps/server`, with its typed API client and contracts in `packages/api`.

## Development

Run `pnpm install`, then `pnpm dev` to start the website and backend. The website
runs at `http://localhost:3000` and calls the Effect API at `http://localhost:8000`.
The `/` page is server-rendered and retains the existing member ID `123`.

Run `pnpm --filter web build` and `pnpm --filter web start` for production.
`pnpm typecheck` checks the workspace, and `pnpm lint` runs Oxlint, including the
existing Effect preset and the web app's React and Next.js plugins.

## Adding components

To add components to your app, run the following command at the root of your `web` app:

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

This will place the ui components in the `packages/ui/src/components` directory.

## Using components

To use the components in your app, import them from the `ui` package.

```tsx
import { Button } from "@workspace/ui/components/button";
```
