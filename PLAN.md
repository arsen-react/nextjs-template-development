# Template plan

What is left to do before front-end developers can start new projects from this template. Tick items off as they are finished.

## Done

- [x] Next.js 16 with the App Router. Code is split by route, as described in the Next.js docs.
- [x] Tailwind CSS 4 and shadcn/ui, with light and dark theme colours.
- [x] Server-side API client, `httpOnly` login cookie and token refresh.
- [x] Example feature with a list, paging, create and delete.
- [x] Login page with a fake login.
- [x] English and German texts.
- [x] Tests, commit hook and CI.
- [x] A translated title for each page.
- [x] Basic security headers, in `next.config.ts`.

## Authentication

- [ ] Protect pages: send users without a token to `/login`. Do it in `src/proxy.ts`, where the token is already read.
- [ ] Check access in each server action too. `src/proxy.ts` is not enough on its own, because anyone can call an action directly.
- [ ] Add a link to the login page and a log out button. Neither exists yet.
- [ ] Redirect to login when the API rejects the token. Today the page shows an error, or loads without a token.

## Security

- [ ] Add a [Content Security Policy](https://nextjs.org/docs/app/guides/content-security-policy), which limits the scripts a page can run. It needs a new code (nonce) for each request, set in `src/proxy.ts`.
- [ ] Add the `Strict-Transport-Security` header in each project once its site runs on HTTPS only. Some hosts add it for you.

## Team workflow

- [ ] Import `.github/rulesets/main.json` in the GitHub settings, so a pull request cannot be merged until CI passes. The steps are in `README.md`.

## Dependencies

- [ ] Upgrade TypeScript from 6 to 7 once `typescript-eslint` supports it. Version 8.77.0 supports only TypeScript below 6.1.

## Open decisions

- Do projects need the language in the address, such as `/de/posts`? Public sites that need SEO in several languages do.
- Do projects need browser tests, for example with Playwright? `async` server components cannot be tested with Vitest.
