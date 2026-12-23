# stormMe

A brainstorming chat app that makes it easy to **organise brainstorming sessions**
and **catch up on the ones you missed**. Work is organised as **Rooms → Channels →
Questions → Answers**: a room holds channels, each channel holds questions posted
by an admin, and everyone answers those questions in a thread.

> Demo project: there is no external auth provider or database. The workspace
> data lives in a **Redux store persisted to `localStorage`** (so it survives
> page reloads and server restarts), fetched and mutated through **React Query**
> hooks. Clear your browser's `stormme:state` localStorage key to reset the demo.

---

## Tech stack & tools

| Tool | Version | Used for |
| --- | --- | --- |
| [Next.js](https://nextjs.org/docs) | 16.5.1 (App Router) | Routing, server components, server actions, `proxy.ts` route protection, `cacheComponents`, `partialPrefetching`, Turbopack |
| [React](https://react.dev) | 19.3.1 | UI (server + client components) |
| [TypeScript](https://www.typescriptlang.org) | 5 (strict) | Types, path aliases `@/*` → `./*` and `cn` → `./lib/utils.ts` |
| [Tailwind CSS](https://tailwindcss.com) | 4.3.3 (`@tailwindcss/turbopack`) | Styling, theme tokens in `app/globals.css` via `@theme inline` |
| [Base UI](https://base-ui.com) | 1.10 | Headless primitives behind the shadcn-style UI kit in `components/ui/` |
| [lucide-react](https://lucide.dev) | 1.91 | Icons |
| [@reduxjs/toolkit](https://redux-toolkit.js.org) + [react-redux](https://react-redux.js.org) | 2.16 / 9.3 | Client state: persisted workspace “database”, auth viewer and UI preferences |
| [@tanstack/react-query](https://tanstack.com/query) | 5.108 | Data fetching, caching, invalidation and mutations (`useQuery` / `useMutation`) |
| [react-hook-form](https://react-hook-form.com) | 7.94 | Form state |
| [Zod](https://zod.dev) | 4.6 | Schema validation (forms + repository mutations) |
| [@hookform/resolvers](https://github.com/react-hook-form/resolvers) | 7.0 | `zodResolver` bridge |
| [input-otp](https://input-otp.rodz.dev) | 1.5 | 6-digit OTP input |
| `class-variance-authority`, `clsx`, `tailwind-merge` | — | Variant styling and the `cn()` class merge helper (`lib/utils.ts`) |
| ESLint 10 + `eslint-config-next` | — | Linting (`pnpm lint`) |
| pnpm | 12.25 | Package manager |

Next.js configuration (`next.config.ts`): `cacheComponents: true`,
`partialPrefetching: true`, and a Turbopack rule that loads `*.css` through
`@tailwindcss/turbopack`.

---

## Getting started

```bash
pnpm install
pnpm dev      # start the dev server at http://localhost:3000
pnpm build    # production build
pnpm start    # serve the production build
pnpm lint     # run ESLint
pnpm exec tsc --noEmit   # typecheck
```

Optional environment variable:

| Variable | Purpose | Default |
| --- | --- | --- |
| `AUTH_SECRET` | Signing secret for the session cookie (set it in `.env.local`) | dev fallback secret |

---

## Demo accounts & roles

Roles are **functional, not structural**: every account is a **Member**, and
**Room admin** is a title that belongs to a specific room, not to the person.

- **Member** (everyone) — can create rooms, join rooms and answer questions.
  Nothing is pre-assigned: a new account starts with no rooms.
- **Room admin** (functional title, stored per room in `room.adminEmails[]`) —
  you become one **when you create a room**, and another room admin can promote
  you from the room's details page (**Make admin**). Room admins can add people,
  share the invite link, create extra channels and post questions in that room.
- **Super admin** (structural, added only) — manages the whole app from `/admin`.
  Super admins cannot sign up; they are only added (seeded demo account or
  **Add a super admin** on `/admin/users`).

**Signing up** (`/register`): there is no role picker — every new account is a
member. You can create a room right away and become its room admin.

**Signing in** (`/login`): the demo super admin **`superadmin@stormme.app`**
signs in as Super admin; accounts added as super admin on `/admin/users` keep
that role; every other email (e.g. **`admin@stormme.app`**,
**`member@stormme.app`**) signs in as a member.

The seeded rooms were created by `admin@stormme.app`, so that account is their
room admin (and still a member account). Any other account starts with no rooms
— create your own, or find and join existing rooms.

| Capability | Room admin (in that room) | Member |
| --- | --- | --- |
| Sign in, browse own rooms, search/join discoverable rooms | ✅ | ✅ |
| **Create a room** (becomes its room admin automatically) | ✅ | ✅ |
| Open a room and its channels | ✅ | ✅ |
| Open a question and read answers | ✅ | ✅ |
| **Answer** a question in its thread | ✅ | ✅ |
| **Post a new question** in a channel | ✅ | ❌ |
| **Create more channels** in a room | ✅ | ❌ |
| **See/copy the invite link** of a room | ✅ | ❌ |
| **Add a person to a room by email** | ✅ | ❌ |
| **Make another member a room admin** | ✅ | ❌ |

> **Room admins:** creating a room makes you its member *and* its room admin
> (`adminEmails[]`). Any room admin can promote another member of that room from
> the **Room details → Members** list. "Room admin" is shown as a chip on room
> pages — the account itself stays a member everywhere else.

> **Super admins** (`/admin`): open the console after signing in as a super
> admin. `/admin` shows app-wide stats (rooms, channels, questions, answers,
> accounts, super admins, room admins, members) plus recent rooms and latest
> questions; `/admin/rooms` lists every room with its admins, members, channels,
> questions, answers and invite code, and can open or delete any room;
> `/admin/users` lists every account, lets you set its role (Member / Super
> admin) and has the **Add a super admin** form (the only way to create a super
> admin). Super admins can also open any room without being a member.

Permissions are enforced in the repository layer
(`features/rooms/repository.ts`: room-admin/membership checks + Zod validation)
as well as hidden in the UI. Any signed-in user can create a room; only room
admins can create channels, add people, promote members and post questions;
room members can answer questions.

### Try the flow

1. Sign in with any email (e.g. `member@stormme.app`) → `/rooms` shows no rooms
   yet plus the **Create a room** form.
2. Create a room from **Create a room** — you are now its **room admin** and a
   `#questions` channel is created with it.
3. Open the room → **Room details** → **Invite people** → copy the invite link
   (`/join/<roomId>?invite=<code>`) or add a person by email.
4. Sign in as another email (e.g. `admin@stormme.app`) → open the invite link
   (or find the room in **Find a room**) → join as a member.
5. As the room admin, add a channel from **Add a channel** and promote the other
   member with **Make admin** in the Members list (they can now create channels
   and post questions in that room too).
6. As a room admin, open `#questions` and post a question.
7. As any room member, open the question → answer in the thread page.
8. Sign in as `superadmin@stormme.app` → open `/admin`: see app-wide stats, manage
   rooms on `/admin/rooms` (open or delete), and on `/admin/users` change any
   account role or **Add a super admin** by email (super admins can never be
   created from `/register`).

---

## Pages & routes

| Route | Access | What it does |
| --- | --- | --- |
| `/` | Public | Marketing landing page (hero, features, sessions/huddles, business, stats, privacy, footer) |
| `/login` | Public (signed-in users are sent to `/rooms`) | Email + password sign-in form; sets the session cookie, honours `?next=` |
| `/register` | Public | Create-account form (name, email, password) → sends you to `/otp`; every account is a member |
| `/otp` | Public | 6-digit OTP verification (`input-otp`); completes sign-up and starts a session |
| `/forgot-password` | Public | Request a reset code → `/otp` |
| `/reset-password` | Public | Set a new password, then back to `/login` |
| `/rooms` | Protected | Post-login home. Shows the signed-in email + role badge, **Create a room** (everyone — the creator becomes that room's admin), **Your rooms**, and **Find a room** search (discoverable rooms with Join) |
| `/rooms/[roomId]` | Protected (room members) | Room overview: channel cards, **Add a channel** form (room admins), access to the room details page |
| `/rooms/[roomId]/details` | Protected (room members) | Room details: about + stats (members, channels, room admins, questions, last active, unread), **Invite people** panel (room admins: invite link + add member by email), **Room admins** list, **Members** list with Admin/Member chips and **Make admin** buttons, channels summary with question counts |
| `/rooms/[roomId]/channels/[channelId]` | Protected (room members) | Channel brainstorming chat: questions list. Admins get a question composer; members see a hint to answer in threads |
| `/rooms/[roomId]/channels/[channelId]/messages/[messageId]` | Protected (room members) | The selected question as its own page: feed + thread panel where answers are posted |
| `/join/[roomId]?invite=<code>` | Protected (any signed-in user) | Invite landing page → **Join <room>** → adds you to the room and opens it |
| `/chat`, `/chat/[id]` | Protected | Demo chat pages (secondary feature preview) |
| `/profiles` | Protected | Demo profiles page |
| `/settings` | Protected | Demo settings page |
| `/channels` | Protected | Legacy redirect → `/rooms` |
| `/channels/[id]` | Protected | Legacy redirect → `/rooms/[roomId]/channels/[id]` (or 404) |
| `/admin` | Super admin only | Admin console overview: stats (rooms, channels, questions, answers, accounts, super admins, room admins, members), rooms snapshot and latest questions |
| `/admin/rooms` | Super admin only | All rooms with admins, members, channels, question/answer counts and invite code; **Open room** and a two-step **Delete** action |
| `/admin/users` | Super admin only | All accounts with their role and room counts; segmented role buttons (Member / Super admin) and the **Add a super admin** form |
| anything else | — | `app/not-found.tsx` |

### Route protection (`proxy.ts`)

Next.js 16 renamed middleware to **Proxy**; this project uses `proxy.ts` in the
project root, which runs on every request except `_next/static`, `_next/image`,
`favicon.ico` and image files.

- **Protected prefixes** (`features/auth/route-rules.ts`): `/rooms`, `/channels`,
  `/chat`, `/profiles`, `/settings`, `/join`, `/admin`.
  - No valid session → redirect to `/login?next=<original path+query>`
    (`next` is omitted when it is just `/rooms`). An invalid/expired cookie is
    cleared.
- **Super admin routes** (`/admin`): signed-in users whose session role is not
  `superadmin` are redirected to `/rooms`; the `/admin` server layout repeats
  the check (`requireViewer()` + role guard) and `AdminShell` shows a
  “Super admins only” fallback.
- **Auth routes** (`/login`, `/register`, `/forgot-password`, `/reset-password`,
  `/otp`):
  - With a valid session → redirect to `?next=` (sanitised) or `/rooms`, so
    signed-in users never see the auth screens.
- `sanitizeNextPath` only allows same-site relative paths and never auth routes
  (prevents open redirects and redirect loops). The login form reuses it.

### Session

- Cookie: `stormme_session` — `httpOnly`, `sameSite: lax`, `secure` in
  production, `path: /`, 7-day max age.
- Value: base64 payload `{ email, role, expiresAt }` signed with HMAC-SHA256
  (`features/auth/session.ts`), verified with `timingSafeEqual`; invalid roles or
  expired tokens are rejected.
- Server helpers: `getViewer()` / `requireViewer()` in
  `features/auth/session-server.ts` (read via `cookies()`).
- Sign-in (`createSessionAction`) validates the email, lowercases it, derives the
  role (`resolveRole`) and sets the cookie. Sign-out (`signOutAction`) deletes it
  and redirects to `/login`; the button lives in the sidebar.

---

## Domain model & data

```
Room  ──▶  Channel  ──▶  Question (Message)  ──▶  Answers (ThreadReply[])
 │
 └─ adminEmails[], members[], inviteCode, icon, accent, memberCount, lastActive
```

- **Room** — `features/rooms/roomType.tsx`. Members are tracked by email;
  `adminEmails[]` holds the room admins (the creator starts as the only one and
  can promote other members).
- **Channel** — `features/channels/channelType.tsx`. Created rooms start with a
  `questions` channel; room admins can add more channels (`createChannel`).
- **Question** — a `Message` in a channel, posted by a room admin.
- **Answer** — a `ThreadReply` on that message, in the thread page.

### Data flow: Redux (persistence) + React Query (fetching)

**Redux Toolkit** (`store/`) is the client-side database, persisted to
`localStorage` under the key `stormme:state` (versioned, debounced writes,
excluded: the `hydrated` flag):

| Slice | Persisted state | What it holds |
| --- | --- | --- |
| `workspace` | rooms, channels, accountRoles | The demo database: stored rooms (members, `adminEmails` room-admin title, invite code, channel ids), channels with questions/answers, and super-admin role overrides per email (accounts added from `/admin/users`) |
| `auth` | viewer | Signed-in `{ email, role }` mirror of the session cookie |
| `ui` | lastRoomId, lastChannelId, questionDrafts | UI preferences: “Continue in …” target and unsent question drafts per channel |

- `store/index.ts` — `makeStore(persisted?)`; on the client the persisted state
  is passed as preloaded state (the `hydrated` flag always starts `false` so SSR
  and the first client render match).
- `store/store-hydration.tsx` — mounted by `app/providers.tsx`; flips
  `workspace.hydrated` and starts the debounced `localStorage` subscription.
- `store/workspace-slice.ts` — seeded from `features/rooms/data.tsx`
  (`seedRooms`) and `features/channels/data.tsx` (`channels`); reducers for
  `roomCreated`, `roomMemberAdded`, `roomAdminAdded`, `channelCreated`,
  `roomDeleted`, `questionPosted`, `answerPosted`, `accountRoleAssigned` (ids,
  invite codes and timestamps are generated outside reducers so reducers stay
  pure).
- `store/auth-slice.ts` (`viewerSet`), `store/ui-slice.ts` (`lastVisitedSet`,
  `questionDraftSet`, `questionDraftCleared`), `store/persist.ts`
  (`loadPersistedState`, `savePersistedState`, `subscribeToPersistence`),
  `store/hooks.ts` (typed `useAppDispatch` / `useAppSelector` / `useAppStore`).

**React Query** (`features/rooms/hooks.ts` + `features/rooms/repository.ts`) is
the only read/write path used by components:

- `useSessionQuery(initialViewer)` — reads the viewer; data comes from
  `/api/session` (route handler in `app/api/session/route.ts` that returns
  `{ viewer }` from the signed cookie), seeded with the server-provided viewer as
  `initialData` (no request on first paint) and synced into `auth.viewer`.
  The full HTTP API needed to replace the client-side store is listed in
  [`endpoint.md`](./endpoint.md).
- `useWorkspaceQuery()` — returns the persisted workspace snapshot from Redux
  (`enabled` only once hydration finished).
- Mutations: `useCreateRoomMutation`, `useAddRoomMemberMutation`,
  `useJoinRoomMutation`, `useJoinRoomByInviteMutation`,
  `usePostQuestionMutation`, `usePostAnswerMutation`,
  `useCreateChannelMutation`, `usePromoteRoomMemberMutation`, and the super admin
  hooks in `features/admin/hooks.ts` (`useAssignUserRoleMutation`,
  `useDeleteRoomMutation` → `assignUserRole`, `deleteRoom` in the repository). Each mutation calls the
  repository (which checks the viewer's role/room membership, validates with Zod
  via `features/rooms/validation.ts` / `features/channels/validation.ts`,
  dispatches the Redux action and returns `{ error }` / `{ success }`), then
  `await`s `queryClient.invalidateQueries({ queryKey: ["workspace"] })` so the
  snapshot refetches before navigation.
- Selectors in `features/rooms/room-access.ts` turn the raw snapshot into
  viewer-specific rooms (`getUserRooms`, `getDiscoverableRooms`, `getRoomFor`,
  `findStoredRoomByChannelId`).
- `features/channels/data.tsx` holds demo users and `getUserById` (synthesises
  initials/accent for email ids so dynamic admins/members render avatars/names).

> Because everything persists in the browser, created rooms, memberships,
> questions, answers, drafts and the viewer survive reloads and server restarts.
> Clear `stormme:state` in localStorage (or use a private window) for a fresh
> seed.

---

## Project structure

```
app/
  layout.tsx                 Root layout (fonts, <Providers>, <Suspense> around children)
  providers.tsx              Client providers: Redux <Provider> + QueryClientProvider + StoreHydration
  api/session/route.ts       GET → { viewer } from the signed session cookie
  page.tsx                   Landing page
  not-found.tsx
  globals.css                Tailwind v4 + theme tokens (indigo primary, sky accents)
  (auth)/                    Auth layout + login, register, otp, forgot/reset password pages
  (demo)/                    App shell layout (requires viewer, renders DemoShell) + protected pages
    rooms/                   Thin server shells → RoomsScreen / RoomShell / RoomScreen / RoomDetailsScreen / ChannelScreen
    join/[roomId]/           → JoinScreen (invite confirmation)
    chat/, profiles/, settings/, channels/   Demo pages + legacy redirects
  admin/                     Super admin console (layout guards role, renders AdminShell)
    page.tsx                 → AdminDashboardScreen (overview stats, rooms, latest questions)
    rooms/page.tsx           → AdminRoomsScreen (all rooms, open / delete)
    users/page.tsx           → AdminUsersScreen (accounts, role buttons, add super admin)
proxy.ts                     Route protection / auth redirects (Next 16 Proxy); /admin is super-admin only
store/                       Redux Toolkit store
  index.ts                   makeStore(persisted?) + AppStore/RootState/AppDispatch types
  workspace-slice.ts         Persisted workspace database (rooms, channels, accountRoles)
  auth-slice.ts              Persisted viewer ({ email, role })
  ui-slice.ts                Persisted UI prefs (last visited room/channel, question drafts)
  persist.ts                 localStorage load/save (key stormme:state, debounced subscription)
  store-hydration.tsx        Marks the store hydrated + starts persistence, mounted in Providers
  hooks.ts                   Typed useAppDispatch / useAppSelector / useAppStore
components/ui/               shadcn-style Base UI primitives:
                             button, field, input, input-otp, label, separator
lib/utils.ts                 cn() = twMerge(clsx(...))  (imported via "cn")
features/
  auth/                      role, session (token sign/verify), session-server,
                             route-rules, actions (cookie sign-in/out), storage, validation,
                             components/ (auth-shell, auth-heading, text-field,
                             password-field, submit-button, form-message, forms)
  home/components/           Landing page sections
  layout/                    DemoShell (client shell), ChannelLayout, NavLinks, sign-out-button
  rooms/                     data (seeds), roomType, room-access (selectors), validation,
                             repository (Redux reads/writes), hooks (React Query),
                             icons, components/ (rooms-screen, room-shell, room-screen,
                             screen-loading, room-missing, room-card, room-overview,
                             room-channels-panel, room-channel-card, room-search,
                             discover-room-card, create-room-form, room-invite-link,
                             add-member-form, join-room-panel, join-screen,
                             create-channel-form, promote-member-button, room-details,
                             room-details-screen)
  admin/                     selectors (accounts / rooms / overview / recent questions),
                             validation, hooks (useAssignUserRoleMutation,
                             useDeleteRoomMutation), components/ (admin-shell,
                             admin-nav, admin-dashboard-screen, admin-rooms-screen,
                             admin-users-screen, admin-user-row, add-super-admin-form,
                             delete-room-button)
  channels/                  data, validation, channelType, icons,
                             components/ (channel-screen, legacy-channel-redirect,
                             channel-chat, channel-feed, question-composer,
                             thread-panel, attachment-card, user-avatar)
  chat/                      Demo chat data + chat-list-sidebar
```

---

## UI & code conventions

- **Theme**: indigo (blue-violet) primary with sky accents, light + dark tokens
  in `app/globals.css` (`brand-primary #6366f1`, `brand-surface #eef4ff`, etc.).
  Emerald stays for online/ok, rose for errors/destructive.
- **Components**: pages stay thin server shells that render one client screen
  (e.g. `<RoomsScreen />`, `<ChannelScreen />`); one component per file; UI
  primitives come from `@/components/ui` (`Field`/`FieldLabel`/`FieldGroup`/
  `FieldError`, `Input`, `InputOTP`, `Button`), with `cn` from the `cn` alias.
- **Forms**: `react-hook-form` + `zodResolver` + Zod schemas; submits call React
  Query mutations (`mutateAsync`) that re-validate in the repository and return
  `{ error }` / `{ success }` states shown with `FormMessage`.
- **State**: components never mutate the workspace directly — they use the React
  Query hooks in `features/rooms/hooks.ts`; Redux is written by
  `features/rooms/repository.ts` and read through `useWorkspaceQuery` (plus
  `useAppSelector` for persisted UI prefs like question drafts).
- **Tailwind v4**: canonical utilities (`bg-linear-to-br`, `h-112`, `w-md`,
  `gap-0.75`, `aspect-4/3`) rather than arbitrary bracket values; CSS loaded via
  `@tailwindcss/turbopack`.
- **Next 16 specifics**: `params` / `searchParams` are Promises; `proxy.ts`
  replaces `middleware.ts`; with `cacheComponents: true` reading `cookies()` must
  happen inside a `<Suspense>` boundary — `app/layout.tsx` wraps `{children}` so
  pages can `await requireViewer()`; check icons against
  `node_modules/lucide-react/dist/lucide-react.d.ts` before use.

# stormMe
