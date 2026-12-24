# CLAUDE.md

@AGENTS.md

Template for front-end developers to start new Next.js projects from. Keep code generic and easy to copy; no project-specific business logic.

- `README.md`: setup and usage, written for developers
- `STRUCTURE.md`: folder, naming and comment rules, and the steps for adding a page or an API request. Follow it for every new file.
- `PLAN.md`: roadmap and open decisions. Check it before starting work, and tick items off when done.

Rely on this file instead of rescanning the whole project. Open only the files a task touches. Update this file when structure, conventions or the gotchas below change.

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript 6 (strict), Tailwind CSS 4, shadcn/ui (`base-nova` style, on Base UI, not Radix), lucide-react, react-hook-form with zod 4, next-intl, next-themes, sonner, ESLint 10 (flat config), Prettier with the Tailwind plugin, Vitest 5 with React Testing Library. Node `^22.22.2 || ^24.15.0 || >=26.0.0`. Package manager: pnpm, version set in `packageManager`. No state library or client-side request library; ask before adding one.

## Commands

- `pnpm dev`: dev server on `http://localhost:3000`
- `pnpm typecheck`: generates route types, then runs `tsc`
- `pnpm lint`: zero warnings allowed
- `pnpm format`: formats everything except Markdown; `pnpm format:check` only reports
- `pnpm test`: runs all tests once; `pnpm test:watch` reruns them on change
- `pnpm build`: production build, with a type check

A pre-commit hook (husky, lint-staged) runs ESLint and Prettier on the staged files. GitHub Actions (`.github/workflows/ci.yml`) runs all checks on pull requests to `main` and after each merge. `.github/rulesets/main.json` requires its `check` job; if you rename the job, change it there too.

## Where things are

- `src/app/layout.tsx`: providers (next-intl, next-themes, tooltips, toasts), page title. The font is in `fonts.ts`.
- `next.config.ts`: security headers for every address
- `src/app/globals.css`: Tailwind and the theme colours of both themes
- `src/app/global-error.tsx`: replaces the root layout when it fails, so it has its own providers and is always in English
- `src/app/(admin)/`: pages with the sidebar, with their own `error.tsx` so the sidebar stays. `layout.tsx` has the header; menu items are in `_lib/nav-items.ts`. `login` and the 404 page are outside it.
- `src/app/**/_components`, `_lib`: private to that page. `_lib` has its server actions (`actions.ts`) and zod schema (`schema.ts`). `(admin)/posts` is the example; copy its pattern.
- `src/proxy.ts`: runs before each page (called middleware before Next.js 16). Refreshes the login token when the `tokenFresh` cookie has expired.
- `src/components/`: `form-field`, `page-links`, `error-message`, `language-switch`, `theme-switch`; `ui/` is shadcn/ui
- `src/lib/api/`: server only. `api-client.ts` (`fetch` with the token; returns `{ data, headers }`, throws `ApiError`), `token-cookie.ts`, `refresh-token.ts`, `env.ts` (`API_URL`), and one file of requests per subject, such as `posts.ts`
- `src/lib/`: `types.ts` (API data), `constants.ts` (enums and fixed values), `paths.ts`, `actions.ts` (shared server actions)
- `src/i18n/`: `request.ts` (next-intl setup), `get-language.ts` (cookie, then browser language), `locales/<language>.json`, `types.ts` (typed keys)
- `public/logo.svg`: placeholder logo. `src/app/icon.svg` is the browser tab icon.

## Project skills

Installed in `.claude/skills/` and recorded in `skills-lock.json`. Commit both.

- `frontend-design`: use when designing new pages or restyling existing ones. Build with shadcn/ui components and the theme colours.
- `vercel-react-best-practices`: use when writing or reviewing React code. Its Next.js and server rules apply here.
- `web-design-guidelines`: use when asked to review UI or accessibility. Keep this project's sentence case for headings and buttons, not Title Case.

### Check the skills before and after every code change

**Before:** pick the skills that match the change, load them, and read the rules that apply.

| Change | Skills |
| --- | --- |
| New page, or a change to how something looks | `frontend-design`, `web-design-guidelines`, `vercel-react-best-practices` |
| Other React code: components, server actions, data loading | `vercel-react-best-practices` |
| Config, types, constants or docs only | None |

**After:**

1. Check the changed files against the same skills and fix what they find. Leave unrelated code alone; report problems there instead.
2. Run `pnpm format`, `pnpm typecheck`, `pnpm lint` and `pnpm test`. Also run `pnpm build` if packages, config or routes changed.
3. Tell the user which skills were checked and what was fixed or skipped.

If a skill disagrees with this file or `STRUCTURE.md`, the project files win.

## Conventions

- Server components by default. Put `"use client"` on the smallest part that needs it.
- Load data in server components, never in `useEffect`. Put slow parts in their own `async` component inside `<Suspense>`, and use `Promise.all` for independent requests.
- Change data in server actions named `<verb><Noun>Action`. Check the input with zod, then call `refresh()`. Client components call the action in `try`/`catch` and show a toast or message.
- Pass client components only the fields they use.
- Every page exports `generateMetadata` with a translated `title`. The template in `src/app/layout.tsx` adds the app name.
- File names are kebab-case. Import the file itself, such as `@/components/form-field`; do not add `index.ts` files. Use `@/` for shared code and relative imports inside a page's folder.
- Code used by one page stays in its `_components` and `_lib`. Move it to `src/components` or `src/lib` when a second page needs it. A page must not import from another page's private folders. ESLint enforces this.
- `lib` and `i18n` must not import from `app`, `components` or `hooks`.
- Start every file in `src/lib/api` with `import "server-only"`.
- Named exports only, except where Next.js needs a default export (`page`, `layout`, `loading`, `error`, `not-found`).
- Forms: react-hook-form with a zod schema and `FormField`. Schema messages are translation keys with `satisfies TranslationKey`.
- No visible text in components: add it to every file in `src/i18n/locales`. This includes `aria-label`s. Placeholders use single braces: `{name}`.
- Style with Tailwind classes and theme colours (`bg-primary`, `text-muted-foreground`), not fixed colours such as `bg-green-700`. Every colour must work in both themes, with at least 4.5:1 contrast for text.
- For a link that looks like a button, use `<Link className={buttonVariants()}>`. `<Button render={<Link />}>` is announced as a button.
- Use `import type` for types. Use real `enum`s, not `const enum`.
- Put a test next to the file it tests, and import `it`, `expect` and `vi` from `vitest`.
- Keep code comments short: one line, saying why, not what. No comment when the code is clear, and no commented-out code.

## Current gotchas

Remove each one when it is fixed.

- Keep TypeScript on 6.0: `typescript-eslint` does not support 6.1 or newer yet.
- Do not turn on `noUnusedLocals` in `tsconfig.json`: it also fails on types Next.js generates for files such as `icon.svg`. ESLint reports unused code instead.
- Never create `src/pages`: Next.js would treat it as the old Pages Router.
- Every page is rendered on request, because the language comes from a cookie. For static pages, the language must be in the address.
- Pages cannot change cookies; only server actions, route handlers and `src/proxy.ts` can.
- The sidebar saves its state in the `sidebar_state` cookie. The name is in `src/components/ui/sidebar.tsx` and in `SettingsCookie.Sidebar`; keep them the same.
- `src/components/ui/sidebar.tsx` and `pagination.tsx` differ from shadcn/ui: their fixed English texts are removed, and pagination uses real links. Do not overwrite them with `shadcn add`.
- In scripts, run `shadcn` with `--no-reinstall` or `-o`; otherwise it can wait for an answer forever.
- `API_URL` defaults to the JSONPlaceholder test API, which does not save changes.
- The token header, refresh address and response are placeholders until there is a real backend. The login is fake: `login` in `src/lib/api/auth.ts` accepts anything.
- Pages are not protected, and clearing the token does not redirect to `/login`.
- `next dev` writes the marked block in `AGENTS.md`. Commit it, and do not edit it by hand.
