# Project structure

How files are organised in this template, and where to put new ones.

Next.js fixes only the names of special files and folders, such as `app`, `public`, `proxy.ts` and `page.tsx`. For the rest it describes a few strategies. This template uses the one called [Split project files by feature or route](https://nextjs.org/docs/app/getting-started/project-structure#split-project-files-by-feature-or-route): code for one page lives next to that page, and shared code lives in `src/components` and `src/lib`.

## The rules

1. **Each page is a folder in `src/app`.** The folder name is the address.
2. **Code for one page stays in that page's folder**, in `_components` and `_lib`. The underscore makes a folder private: Next.js never turns it into a page.
3. **Code that several pages use is shared.** Components go in `src/components`, everything else in `src/lib`. Start in the page's folder, and move code when a second page needs it.
4. **Import the file itself.** There are no `index.ts` files.
5. **`src/lib/api` works on the server only.** Start each file there with `import "server-only"`, so a client component that imports it stops the build. Importing only a type is fine.
6. **File and folder names are kebab-case**, such as `login-form.tsx`.

```ts
// Good
import { FormField } from "@/components/form-field";
import { getPosts } from "@/lib/api/posts";
import { createPostAction } from "../_lib/actions";

// Bad: ESLint reports an error, because it is private to another page
import { loginSchema } from "@/app/login/_lib/schema";
```

Use `@/` for shared code, and a relative import for files of the same page.

## Folders

```text
public/
  logo.svg
src/
  proxy.ts                      Refreshes the login token before a page loads
  setup-tests.ts                Runs before each test file
  test-utils.tsx                Renders a component with texts, for tests
  app/
    layout.tsx                  Providers and page title
    globals.css, fonts.ts       Theme colours and font
    icon.svg                    Browser tab icon
    error.tsx, not-found.tsx
    global-error.tsx            Shown when the root layout itself fails
    login/
      page.tsx
      _components/              Login form and its test
      _lib/                     actions.ts, schema.ts
    (admin)/                    Pages with the sidebar; not part of the address
      layout.tsx                Sidebar and header
      loading.tsx, error.tsx
      page.tsx                  Home page
      _components/              app-sidebar.tsx
      _lib/                     nav-items.ts
      dashboard/page.tsx
      posts/                    Example page that loads and changes data
        page.tsx
        _components/
        _lib/                   actions.ts, schema.ts
  components/                   Used by several pages
    ui/                         shadcn/ui
    error-message.tsx
    form-field.tsx              Label, control and error message
    page-links.tsx              Links to other pages of a list
    language-switch.tsx, theme-switch.tsx
  hooks/                        Used by several components
  i18n/
    request.ts                  Setup, used by next-intl
    get-language.ts
    types.ts                    Typed translation keys
    locales/                    One JSON file per language
  lib/
    api/                        Requests to your API. Server only
      api-client.ts, api-error.ts, env.ts
      token-cookie.ts, refresh-token.ts
      auth.ts, posts.ts, users.ts
    actions.ts                  Server actions that several pages use
    constants.ts                Enums and other fixed values
    paths.ts                    Route paths
    types.ts                    Types of the API data
    utils.ts                    Used by shadcn/ui
```

### Special files

Next.js gives these names a meaning. Use them only for this purpose.

| File in a page folder | What it does |
| --- | --- |
| `page.tsx` | The page. Without it, the folder has no address |
| `layout.tsx` | Wraps the pages in the folder and stays when moving between them |
| `loading.tsx` | Shows while the page loads |
| `error.tsx` | Shows when the page fails |
| `not-found.tsx` | Shows when a page calls `notFound()`; the one in `src/app` is also the 404 page |
| `route.ts` | Answers requests instead of showing a page, for example a webhook |

| Folder name | What it does |
| --- | --- |
| `(admin)` | Groups pages without changing the address |
| `[id]` | Any value: `posts/[id]/page.tsx` is `/posts/1`, `/posts/2` and so on |
| `_lib` | Private: never becomes a page |

## Where does it go?

| You are adding | Put it in |
| --- | --- |
| A page | `src/app/(admin)/<name>/page.tsx`, or outside `(admin)` without the sidebar |
| A component for one page | `_components/` in the page's folder |
| A component several pages share | `src/components/` |
| A server action | `_lib/actions.ts` in the page's folder, or `src/lib/actions.ts` when shared |
| Form rules | `_lib/schema.ts` in the page's folder |
| An API request, with its address | `src/lib/api/<name>.ts` |
| The type of API data | `src/lib/types.ts` |
| An enum or other fixed value | `src/lib/constants.ts` |
| A helper function | `_lib/` in the page's folder, or `src/lib/` when shared |
| A hook | `_lib/` in the page's folder, or `src/hooks/` when shared |
| A route path | `src/lib/paths.ts` |
| Text the user sees | Every file in `src/i18n/locales/` |
| A test | Next to the file it tests, as `<file>.test.ts` or `.test.tsx` |

The props type of a component can stay in the component's own file. When `types.ts` or `constants.ts` gets too long, split it into a folder with one file per subject, such as `src/lib/types/posts.ts`.

## Who can import what

```text
app  ->  components, hooks  ->  lib, i18n
```

Imports go from left to right only. A page can use its own private folders and those of the folders above it, but not those of another page. ESLint checks these rules, except between `components` and `hooks`.

## Server and client components

Components run on the server unless the file starts with `"use client"`. Server components can load data and send no JavaScript to the browser, so use them by default.

Add `"use client"` only to the part that needs state, an event such as `onClick`, or a browser feature. On the Posts page, the table is a server component and only the delete button in each row is a client component.

| You need to | Use |
| --- | --- |
| Load data | `await getPosts()` in a server component |
| Change data | A server action in `_lib/actions.ts` |
| Show the changed data | `refresh()` from `next/cache`, at the end of the action |
| Show texts | `useTranslations()`, or `await getTranslations()` in an `async` component |

Pass client components only the fields they show. Everything you pass is visible in the browser.

## Adding a page

Example: a profile page at `/profile`.

1. Create `src/app/(admin)/profile/page.tsx`. Next.js requires a default export here; everywhere else, use named exports.

   ```tsx
   import type { Metadata } from "next";
   import { useTranslations } from "next-intl";
   import { getTranslations } from "next-intl/server";

   // Title of the browser tab
   export async function generateMetadata(): Promise<Metadata> {
     const t = await getTranslations("nav");
     return { title: t("profile") };
   }

   export default function ProfilePage() {
     const t = useTranslations("nav");

     return <h1 className="text-2xl font-semibold">{t("profile")}</h1>;
   }
   ```

2. Add `profile: "/profile"` to `src/lib/paths.ts`.
3. Add its label, `profile`, to the `nav` group in every file in `src/i18n/locales`.
4. To show it in the sidebar, add it to `src/app/(admin)/_lib/nav-items.ts`.

## Loading and changing data

`posts` is a working example. The steps below add another one, `comments`.

1. Add the type to `src/lib/types.ts`:

   ```ts
   export interface Comment {
     id: number;
     postId: number;
     name: string;
     body: string;
   }
   ```

2. Add the requests, in `src/lib/api/comments.ts`:

   ```ts
   import "server-only";
   import type { Comment } from "@/lib/types";
   import { apiClient } from "./api-client";

   export async function getComments(postId: number) {
     const { data } = await apiClient.get<Comment[]>("/comments", { postId });
     return data;
   }

   export async function deleteComment(id: number) {
     await apiClient.delete(`/comments/${id}`);
   }
   ```

3. Load the data in its own `async` component inside `<Suspense>`, so the rest of the page shows at once. Copy `src/app/(admin)/posts/page.tsx`. Start requests that do not depend on each other together, with `Promise.all`.

4. If users can change the data, add a server action to `_lib/actions.ts` in the page's folder:

   ```ts
   "use server";

   import { refresh } from "next/cache";
   import { z } from "zod";
   import { deleteComment } from "@/lib/api/comments";

   export async function deleteCommentAction(id: number) {
     await deleteComment(z.int().positive().parse(id));
     refresh();
   }
   ```

   Anyone can call a server action with any value, not only your form. Always check its input with zod.

## Forms

Copy `src/app/login/_components/login-form.tsx`:

- The rules are in a zod schema. The browser uses it to show errors, and the server action uses it to check the input again.
- Messages in the schema are translation keys, checked with `satisfies TranslationKey`. `FormField` translates them.
- `FormField` connects the label and the error message to the control.

## Texts and languages

Do not write visible text in a component. Add it to every file in `src/i18n/locales`, then use its key:

```tsx
const t = useTranslations("posts");

return <h1>{t("title")}</h1>;
```

TypeScript reports a key that does not exist, or that is missing in one of the languages.

To add a language, for example French:

1. Copy `src/i18n/locales/en.json` to `fr.json` and translate it.
2. Add `French = "fr"` to `Language` in `src/lib/constants.ts`.
3. Run `pnpm typecheck`. It shows the two places to add it: `src/i18n/request.ts` and `LANGUAGE_NAMES`.

`global-error.tsx` is always in English, because it replaces the layout that knows the language.

## Tests

Copy `src/app/login/_components/login-form.test.tsx`. Test what the user sees and does, not how the component works inside:

- Render with `renderWithTexts` from `@/test-utils`.
- Find elements by label, role or text, such as `getByLabelText("Email")`.
- Replace server actions with `vi.mock`, so a test never calls a real API.
- `async` server components cannot be tested this way. Keep them small, and put logic worth testing in a function, such as `getPageItems`.

## Comments

Keep comments short: one line, in plain words.

- Say **why**, not what. If the code is already clear, write no comment.
- Do not leave commented-out code. Git keeps the old version.

## Before and after a change

1. **Before:** read the rules here. With Claude Code, the matching project skills are checked too (see `CLAUDE.md`).
2. **After:** run `pnpm format`, `pnpm typecheck`, `pnpm lint` and `pnpm test`, and check the change against the same rules and skills.

## Names

| Kind | Style | Example |
| --- | --- | --- |
| File and folder | kebab-case | `form-field.tsx`, `user-settings/` |
| Private folder | `_components` or `_lib` | `posts/_lib/` |
| Component | PascalCase | `FormField` |
| Function and variable | camelCase | `getPosts` |
| Server action | camelCase, ends in `Action` | `createPostAction` |
| Type, enum and enum member | PascalCase | `UserRole.Admin` |
| Constant | UPPER_CASE | `POSTS_PAGE_SIZE` |
