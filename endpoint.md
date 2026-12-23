# stormMe — API endpoints

This document lists the HTTP endpoints a backend needs to power the stormMe app.

**Current state:** the demo keeps workspace data in a browser-persisted Redux store
(`store/`, localStorage key `stormme:state`, version 3) and only exposes
`GET /api/session` (`app/api/session/route.ts`). Login/OTP/logout are Next.js
server actions in `features/auth/actions.ts` that set the signed session cookie.
The endpoints below are the contract to replace that client-side "database" so
multiple users share real data.

---

## Conventions

- **Base URL:** `/api` — JSON request/response bodies.
- **Auth:** signed session cookie `stormme_session` (`httpOnly`, `SameSite=Lax`,
  `Secure` in production, 7-day expiry). Payload: `{ email, role, expiresAt }`
  signed with HMAC-SHA256 (`features/auth/session.ts`).
- **Roles:**
  - Structural roles: `superadmin` (added only — never from signup) and `member`
    (everyone). Session `viewer = { email, role }`.
  - **Room admin** is a _functional title_, stored per room in
    `room.adminEmails[]` (creator starts as room admin; room admins can promote
    members). It is not a global account role.
- **Errors:** `{ "error": "Human readable message" }`.
  | Status | When |
  | --- | --- |
  | `400` | Malformed JSON / missing field |
  | `401` | No or invalid session cookie |
  | `403` | Signed in but not allowed (not room admin / not super admin / not a member) |
  | `404` | Room / channel / question / invite not found |
  | `409` | Conflict (channel name taken, email already a member / already admin) |
  | `422` | Zod validation failure (same messages as the client schemas) |
- **Zod schemas to reuse:** `features/auth/validation.ts`,
  `features/rooms/validation.ts` (`createRoomSchema`, `addMemberSchema`,
  `createChannelSchema`), `features/channels/validation.ts` (`questionSchema`,
  `answerSchema`), `features/admin/validation.ts` (`addSuperAdminSchema`,
  `assignRoleSchema`).

### Core types

```ts
type Viewer = { email: string; role: "superadmin" | "member" };

type Room = {
  id: string;
  name: string;
  description: string;
  icon: "rocket" | "users" | "sparkles";
  accent: string; // tailwind gradient classes (presentation, optional from API)
  memberCount: number;
  lastActive: string;
  joined: boolean; // relative to the signed-in viewer
  adminEmails: string[]; // functional room-admin title
  members: string[]; // member emails
  inviteCode: string; // only returned to room admins / super admins
  channels: Channel[];
};

type Channel = {
  id: string;
  name: string; // lowercase, dashes (e.g. "exam-prep")
  description: string;
  memberCount: number;
  favoriteCount: number;
  unread: number;
  icon: "hash" | "palette" | "code" | "send" | "sparkles";
  accent: string;
  messages: Message[]; // questions
};

type Message = {
  // a question posted by a room admin
  id: string;
  authorId: string; // email
  time: string; // "HH:MM"
  text: string;
  reactions?: { emoji: string; count: number }[];
  attachments?: {
    id: string;
    name: string;
    meta: string;
    label: string;
    previewTitle?: string;
  }[];
  replies?: ThreadReply[]; // answers
};

type ThreadReply = {
  // an answer in a question's thread
  id: string;
  authorId: string; // email
  time: string;
  text: string;
  attachments?: Message["attachments"];
};
```

---

## 1. Auth & session

| Method | Endpoint                    | Access        | Body                        | Response                                                                                                            |
| ------ | --------------------------- | ------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `GET`  | `/api/session`              | public        | —                           | `200 { viewer: Viewer \| null }` — **already implemented** (`app/api/session/route.ts`), used by `useSessionQuery`  |
| `POST` | `/api/auth/login`           | public        | `{ email, password }`       | Sets session cookie → `200 { viewer }`. Demo: any valid email + password; real: verify credentials                  |
| `POST` | `/api/auth/register`        | public        | `{ name, email, password }` | Creates a **member** account (no role field — super admin is never granted at signup) → `201 { otpRequired: true }` |
| `POST` | `/api/auth/otp/verify`      | public        | `{ email, code }`           | Verifies the 6-digit code, sets session cookie → `200 { viewer }`                                                   |
| `POST` | `/api/auth/otp/resend`      | public        | `{ email }`                 | `202 { ok: true }`                                                                                                  |
| `POST` | `/api/auth/forgot-password` | public        | `{ email }`                 | Sends reset code → `202 { ok: true }`                                                                               |
| `POST` | `/api/auth/reset-password`  | public        | `{ email, code, password }` | `200 { ok: true }`                                                                                                  |
| `POST` | `/api/auth/logout`          | authenticated | —                           | Clears the session cookie → `204`                                                                                   |

> Today these are server actions: `createSessionAction(email, role?)` and
> `signOutAction()` in `features/auth/actions.ts`. `role` is only ever
> `superadmin` for accounts added on `/admin/users` (persisted `accountRoles`) —
> everyone else resolves to `member`.

---

## 2. Workspace bootstrap & rooms

| Method   | Endpoint                            | Access                         | Body / Query                                           | Response                                                                                                                                                     |
| -------- | ----------------------------------- | ------------------------------ | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GET`    | `/api/workspace`                    | authenticated                  | —                                                      | Aggregate the current user needs: `{ viewer, rooms, discoverableRooms, stats: { rooms, channels, unread } }`. Maps to `fetchWorkspace` / `useWorkspaceQuery` |
| `GET`    | `/api/rooms`                        | authenticated                  | —                                                      | `200 Room[]` — rooms the viewer is a member of                                                                                                               |
| `GET`    | `/api/rooms/discoverable`           | authenticated                  | `?q=` search by room name, description or channel name | `200 Room[]` — rooms the viewer is **not** a member of (powers **Find a room**)                                                                              |
| `POST`   | `/api/rooms`                        | authenticated                  | `{ name, description }` (`createRoomSchema`)           | `201 { room }` — creator is added to `members` **and** `adminEmails`; a default `#questions` channel is created                                              |
| `GET`    | `/api/rooms/:roomId`                | room member **or** super admin | —                                                      | `200 { room }` — details: description, stats (members, channels, admins, questions), `members`, `adminEmails`, `inviteCode` (room admins / super admin only) |
| `DELETE` | `/api/rooms/:roomId`                | super admin                    | —                                                      | `204` — deletes the room and its channels/questions/answers                                                                                                  |
| `GET`    | `/api/rooms/:roomId/members`        | room member **or** super admin | —                                                      | `200 { members: { email, name, initials, isRoomAdmin }[] }`                                                                                                  |
| `POST`   | `/api/rooms/:roomId/members`        | room admin                     | `{ email }` (`addMemberSchema`)                        | `201 { member }` — adds an existing/new account to the room; `409` if already a member                                                                       |
| `DELETE` | `/api/rooms/:roomId/members/:email` | room admin                     | —                                                      | `204` — remove a member _(not implemented client-side yet)_                                                                                                  |
| `POST`   | `/api/rooms/:roomId/admins`         | room admin                     | `{ email }`                                            | `200 { adminEmails }` — promote a room member to **room admin** (`promoteRoomAdmin`); `409` if already admin                                                 |
| `DELETE` | `/api/rooms/:roomId/admins/:email`  | room admin                     | —                                                      | `204` — demote a room admin _(not implemented client-side yet; never allow removing the last room admin)_                                                    |
| `POST`   | `/api/rooms/join`                   | authenticated                  | `{ roomId }`                                           | `200 { room }` — join a discoverable room (`joinRoom`)                                                                                                       |
| `POST`   | `/api/rooms/join-invite`            | authenticated                  | `{ roomId, inviteCode }`                               | `200 { room }` — join via invite link (`joinRoomByInvite`); `403/404` on bad code                                                                            |
| `GET`    | `/api/invites/:inviteCode`          | authenticated                  | —                                                      | `200 { room, inviteCode }` — validate an invite link for `/join/[roomId]?invite=<code>` _(currently validated client-side against `room.inviteCode`)_        |

> `GET /api/rooms` / `GET /api/rooms/discoverable` / `GET /api/rooms/:roomId`
> can be combined into `GET /api/workspace` if you prefer one request for the
> whole app shell. The React Query key `["workspace"]` invalidates on every
> mutation, so either shape works.

---

## 3. Channels

| Method   | Endpoint                                      | Access                         | Body                                                                                                   | Response                                                                                             |
| -------- | --------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `GET`    | `/api/rooms/:roomId/channels`                 | room member **or** super admin | —                                                                                                      | `200 Channel[]`                                                                                      |
| `POST`   | `/api/rooms/:roomId/channels`                 | room admin                     | `{ name, description }` (`createChannelSchema`; name is lowercase a–z, 0–9, single dashes, 2–24 chars) | `201 { channel }` — appends to `room.channelIds` (`createChannel`); `409` if name exists in the room |
| `GET`    | `/api/rooms/:roomId/channels/:channelId`      | room member **or** super admin | —                                                                                                      | `200 { channel }` — with questions & answers                                                         |
| `PATCH`  | `/api/rooms/:roomId/channels/:channelId`      | room admin                     | `{ description? }`                                                                                     | `200 { channel }` _(not implemented yet)_                                                            |
| `DELETE` | `/api/rooms/:roomId/channels/:channelId`      | room admin                     | —                                                                                                      | `204` _(not implemented yet)_                                                                        |
| `POST`   | `/api/rooms/:roomId/channels/:channelId/read` | room member                    | —                                                                                                      | `204` — reset the viewer's unread count _(not implemented yet; unread is seeded data today)_         |

---

## 4. Questions & answers

In a channel, **questions** are `Message`s posted by room admins and
**answers** are `ThreadReply`s added in a question's thread by any room member.

| Method   | Endpoint                                                               | Access                         | Body                                       | Response                                                                                                                                 |
| -------- | ---------------------------------------------------------------------- | ------------------------------ | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `GET`    | `/api/rooms/:roomId/channels/:channelId/questions`                     | room member **or** super admin | —                                          | `200 Message[]` — questions with answer previews/counts                                                                                  |
| `GET`    | `/api/rooms/:roomId/channels/:channelId/questions/:questionId`         | room member **or** super admin | —                                          | `200 { question: Message, answers: ThreadReply[] }` — powers the thread page `/rooms/[roomId]/channels/[channelId]/messages/[messageId]` |
| `POST`   | `/api/rooms/:roomId/channels/:channelId/questions`                     | **room admin**                 | `{ text }` (`questionSchema`, 3–500 chars) | `201 { question: Message }` (`postQuestion`); `403` otherwise                                                                            |
| `POST`   | `/api/rooms/:roomId/channels/:channelId/questions/:questionId/answers` | room member                    | `{ text }` (`answerSchema`, 1–500 chars)   | `201 { answer: ThreadReply }` (`postAnswer`); `404` if question missing                                                                  |
| `PATCH`  | `/api/…/questions/:questionId`                                         | question author / room admin   | `{ text }`                                 | `200 { question }` _(not implemented yet)_                                                                                               |
| `PATCH`  | `/api/…/questions/:questionId/answers/:answerId`                       | answer author                  | `{ text }`                                 | `200 { answer }` _(not implemented yet)_                                                                                                 |
| `DELETE` | `/api/…/questions/:questionId` or `…/answers/:answerId`                | author / room admin            | —                                          | `204` _(not implemented yet)_                                                                                                            |

---

## 5. Super admin console (`/admin`)

All routes in this section require `viewer.role === "superadmin"` (`403`
otherwise; `/admin` pages are additionally guarded by `proxy.ts` and
`app/admin/layout.tsx`).

| Method   | Endpoint                          | Body / Query                                              | Response                                                                                                                                                             |
| -------- | --------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET`    | `/api/admin/overview`             | —                                                         | `200 { rooms, channels, questions, answers, accounts, superAdmins, roomAdmins, members }` — dashboard stats (`getAdminOverview`)                                     |
| `GET`    | `/api/admin/rooms`                | `?q=` (optional)                                          | `200 { rooms: { room, channelCount, questionCount, answerCount }[] }` — every room with stats + invite code (`getAdminRooms`)                                        |
| `DELETE` | `/api/admin/rooms/:roomId`        | —                                                         | `204` — delete any room (`deleteRoom`); same handler as `DELETE /api/rooms/:roomId`                                                                                  |
| `GET`    | `/api/admin/questions`            | `?limit=6`                                                | `200 { questions: { id, text, authorEmail, time, roomId, roomName, channelId, channelName, answerCount }[] }` — latest questions across rooms (`getRecentQuestions`) |
| `GET`    | `/api/admin/accounts`             | `?q=` (optional)                                          | `200 { accounts: { email, role, roomCount, roomAdminCount }[] }` — all known accounts (`getAdminAccounts`)                                                           |
| `POST`   | `/api/admin/super-admins`         | `{ email }` (`addSuperAdminSchema`)                       | `201 { account }` — **the only way to create a super admin**; sets that email's role override to `superadmin` (`assignUserRole` + `assignableRoles`)                 |
| `PATCH`  | `/api/admin/accounts/:email/role` | `{ role: "member" \| "superadmin" }` (`assignRoleSchema`) | `200 { account }` — change a structural role; `403/409` if a super admin tries to demote themselves (the UI blocks it too)                                           |
| `DELETE` | `/api/admin/accounts/:email`      | —                                                         | `204` — remove an account _(not implemented yet)_                                                                                                                    |

---

## 6. Profile & settings (demo pages)

The `/profiles` and `/settings` pages are currently static demo content. If they
become real they need:

| Method  | Endpoint              | Body                                         | Response                                                     |
| ------- | --------------------- | -------------------------------------------- | ------------------------------------------------------------ |
| `GET`   | `/api/me`             | —                                            | `200 { email, name, initials, role, roomAdminOf: string[] }` |
| `PATCH` | `/api/me`             | `{ name }`                                   | `200 { profile }`                                            |
| `PATCH` | `/api/me/preferences` | `{ accentColor?, sessionRecapAlerts?, ... }` | `200 { preferences }`                                        |
| `POST`  | `/api/me/password`    | `{ currentPassword, newPassword }`           | `200 { ok: true }`                                           |

`/chat` and `/chat/[id]` are demo screens with local-only messages — no
endpoints are required unless chat becomes a real feature.

---

## Permissions summary

| Operation                                                                                         | Who                                                   |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Sign in, browse own rooms, search/join discoverable rooms, open any joined room, answer questions | any authenticated member                              |
| Create a room (becomes its member + **room admin**)                                               | any authenticated member                              |
| Create channels, add members, copy invite link, promote members to room admin, post questions     | **room admin** of that room                           |
| Open any room without membership                                                                  | super admin (read-only unless also room admin/member) |
| Delete rooms, view all rooms/accounts/questions, change account roles, add super admins           | **super admin**                                       |
| Sign up as super admin                                                                            | never — only added via `/api/admin/super-admins`      |

---

## Mapping to the current client code

| Current function / action                                                                                     | Endpoint                                                                    |
| ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `features/rooms/repository.ts` → `fetchWorkspace`                                                             | `GET /api/workspace` (or the `GET /api/rooms*` endpoints)                   |
| `createRoom`                                                                                                  | `POST /api/rooms`                                                           |
| `addRoomMember`                                                                                               | `POST /api/rooms/:roomId/members`                                           |
| `promoteRoomAdmin`                                                                                            | `POST /api/rooms/:roomId/admins`                                            |
| `createChannel`                                                                                               | `POST /api/rooms/:roomId/channels`                                          |
| `joinRoom`                                                                                                    | `POST /api/rooms/join`                                                      |
| `joinRoomByInvite`                                                                                            | `POST /api/rooms/join-invite`                                               |
| `postQuestion`                                                                                                | `POST /api/rooms/:roomId/channels/:channelId/questions`                     |
| `postAnswer`                                                                                                  | `POST /api/rooms/:roomId/channels/:channelId/questions/:questionId/answers` |
| `assignUserRole`                                                                                              | `PATCH /api/admin/accounts/:email/role` and `POST /api/admin/super-admins`  |
| `deleteRoom`                                                                                                  | `DELETE /api/admin/rooms/:roomId` (or `DELETE /api/rooms/:roomId`)          |
| `features/auth/actions.ts` → `createSessionAction`                                                            | `POST /api/auth/login` · `/register` · `/otp/verify`                        |
| `features/auth/actions.ts` → `signOutAction`                                                                  | `POST /api/auth/logout`                                                     |
| `features/admin/selectors.ts` (`getAdminOverview`, `getAdminRooms`, `getAdminAccounts`, `getRecentQuestions`) | `GET /api/admin/overview`, `/rooms`, `/accounts`, `/questions`              |
| `features/rooms/room-access.ts` selectors                                                                     | derived server-side; return only rooms the viewer may see                   |

### Migration notes

- The React Query hooks (`features/rooms/hooks.ts`, `features/admin/hooks.ts`)
  already wrap every read/write — swap the `repository.ts` bodies for `fetch`
  calls and keep the hooks, loading states and `invalidateQueries(["workspace"])`.
- `store/workspace-slice.ts` (`rooms`, `channels`, `accountRoles`) and
  `store/persist.ts` (localStorage key `stormme:state`, version 3) can then be
  dropped; `auth.viewer` and `ui` prefs (`lastRoomId`, `lastChannelId`,
  `questionDrafts`) can stay client-side/persisted.
- Keep the `stormme_session` cookie + `proxy.ts` route rules (`/rooms`,
  `/channels`, `/chat`, `/profiles`, `/settings`, `/join`, `/admin`) as they are;
  the proxy only does an optimistic cookie check, so each endpoint must still
  re-verify the session, role and room membership server-side.
