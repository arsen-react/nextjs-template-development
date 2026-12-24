# Next.js template

This is a template for front-end developers. Use it as the starting point for a new Next.js project instead of setting up routing, styling, forms, languages, tests and CI from scratch.

Its folders follow the Next.js conventions, so they differ from the React + Vite template. Choose this one when a project needs server rendering, SEO, or a login token that browser scripts cannot read.

> **Status:** in development. See [PLAN.md](PLAN.md) for known problems and planned work.

## What's included

| Area | Tool |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript 6 (strict mode) |
| Styles | Tailwind CSS 4 |
| Components | shadcn/ui on Base UI, lucide icons |
| Forms | react-hook-form, zod |
| API requests | `fetch`, on the server only |
| Languages | next-intl: English and German |
| Themes | next-themes: light and dark |
| Code checks | ESLint 10, TypeScript, Prettier |
| Tests | Vitest 5, React Testing Library |
| Before each commit | husky, lint-staged |
| CI | GitHub Actions |

## Getting started

You need Node.js 24.15 or newer, but not version 25 (22.22.2 or newer also works if you are on version 22) and [pnpm](https://pnpm.io/installation).

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Start the dev server:

   ```bash
   pnpm dev
   ```

3. Open `http://localhost:3000`.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the dev server |
| `pnpm build` | Checks types and builds for production into `.next` |
| `pnpm start` | Serves the production build |
| `pnpm typecheck` | Checks types only |
| `pnpm lint` | Runs ESLint |
| `pnpm format` | Formats all files except Markdown, and sorts Tailwind classes |
| `pnpm format:check` | Checks formatting without changing files |
| `pnpm test` | Runs all tests once |
| `pnpm test:watch` | Runs tests again when files change |

## Checks before you merge

When you commit, a hook runs ESLint and Prettier on the files in the commit. It fixes what it can, and stops the commit if an ESLint problem is left.

GitHub Actions then checks formatting, types and lint, and runs the tests and build, on every pull request to `main` and after each merge. The steps are in `.github/workflows/ci.yml`.

To block merging until these checks pass, import the rule once per repository:

1. On GitHub, open **Settings > Rules > Rulesets**.
2. Choose **New ruleset > Import a ruleset** and select `.github/rulesets/main.json`.
3. Choose **Create**.

This also stops direct pushes to `main`, so every change needs a pull request. In private repositories, GitHub enforces rules only on paid plans.

## Project structure

```text
src/
  app/           Pages, layouts, loading and error screens
    <page>/
      _components/  Components of this page only
      _lib/         Its server actions and form rules
  components/    Shared components; ui/ holds shadcn/ui
  hooks/         Shared hooks
  i18n/          Translations
  lib/           Shared code: types, constants, route paths
    api/         Requests to your API. Server only
  proxy.ts       Runs before each page and refreshes the login token
```

[STRUCTURE.md](STRUCTURE.md) has the full rules, and the steps for adding a page or an API request.

## Styles and components

Style with Tailwind classes. Colours are CSS variables in `src/app/globals.css`, once for the light and once for the dark theme, so `bg-primary` or `text-muted-foreground` is right in both.

To add a component from [shadcn/ui](https://ui.shadcn.com/docs/components):

```bash
pnpm dlx shadcn@latest add tabs
```

It copies the source into `src/components/ui`, where you can change it. `sidebar.tsx` and `pagination.tsx` have been changed here, so do not overwrite those two.

## Example page

The Posts page (`/posts`) shows how to load, create and delete data. It uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/), a public test API that accepts changes but does not save them.

| To learn how to | Look at |
| --- | --- |
| Send requests | `src/lib/api/posts.ts` |
| Load and show data on the server | `src/app/(admin)/posts/_components/posts-table.tsx` |
| Show a placeholder while data loads | `src/app/(admin)/posts/page.tsx` |
| Change data with a server action | `src/app/(admin)/posts/_lib/actions.ts` |
| Build a form with validation | `src/app/(admin)/posts/_components/create-post-form.tsx` and `_lib/schema.ts` |

To remove it from your project:

1. Delete `src/app/(admin)/posts`, and `posts.ts` and `users.ts` in `src/lib/api`.
2. Remove `Post`, `NewPost` and `User` from `src/lib/types.ts`, and `POSTS_PAGE_SIZE` from `src/lib/constants.ts`.
3. Remove `posts` from `src/lib/paths.ts` and `src/app/(admin)/_lib/nav-items.ts`, and its texts from `src/i18n/locales`.
4. Run `pnpm typecheck`. It reports anything you missed.

## Environment variables

Copy `.env.example` to `.env.local` and set `API_URL` to your API address. Until you do, requests go to the JSONPlaceholder test API, so set it before you connect the login or handle real data.

Only the server reads `API_URL`. A variable whose name starts with `NEXT_PUBLIC_` is visible in the browser, so never put secrets in one.

## Languages and themes

The switches are in the header and on the login page. Until the user chooses, the app follows the language of the browser and the theme of the system. The language is kept in a cookie, so the server can use it; the theme is kept in `localStorage`.

- Texts are in `src/i18n/locales`, one file per language. German is an example; replace it with the languages you need. [STRUCTURE.md](STRUCTURE.md#texts-and-languages) has the steps.
- The language is not part of the address. If search engines must find each language, add [next-intl routing](https://next-intl.dev/docs/routing).

## Security headers

`next.config.ts` sends a few security headers with every page. They stop other sites from showing yours in a frame, and turn off the camera, microphone and location. Change them there if your project needs one of these.

## API and login token

The browser never calls your API. Pages and server actions do, through `apiClient` in `src/lib/api`, which sends the saved token. The token is in an `httpOnly` cookie, so scripts in the browser cannot read it.

When a token is older than `TOKEN_REFRESH_AFTER_SECONDS`, `src/proxy.ts` refreshes it before the page loads. Set this to less than the time your tokens stay valid. It is in `src/lib/constants.ts`, with the header name and refresh address. The response format is in `src/lib/types.ts`. Change them to match your backend.

The login page is at `/login`. Its login is fake: it accepts any valid email with any password, sends nothing and saves a fixed token. To connect your backend, replace `login` in `src/lib/api/auth.ts` with a real request.

Pages are not protected yet, so they open without a login. To log out, call `clearToken()` from `@/lib/api/token-cookie` in a server action.

## Starting a new project from this template

1. Copy the template into a new folder or repository. In a new folder, run `git init` before `pnpm install`, or the commit hook is not set up.
2. Change `name` in `package.json`, and the app name in both parts of `title` in `src/app/layout.tsx`.
3. Set your API address in `.env.local`, and the token settings in `src/lib/constants.ts`.
4. Set your brand colours in `src/app/globals.css`, for the light and the dark theme, and your font in `src/app/fonts.ts`. Check that text is readable in both themes.
5. Replace the logo, `public/logo.svg`, and the browser tab icon, `src/app/icon.svg`.
6. Connect the login to your backend (see [API and login token](#api-and-login-token)).
7. Choose your languages (see [Languages and themes](#languages-and-themes)).
8. Import the rule that blocks merging until the checks pass (see [Checks before you merge](#checks-before-you-merge)).
9. Rewrite this README for your project.
