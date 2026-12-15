# Admin Setup — Kallazhagar Technologies

## Provisioning (invite-only)
- No public administrator registration.
- An owner creates an admin account via `POST /api/auth/invite` (authenticated as owner/administrator), supplying email + role.
- The server creates the Supabase Auth user (email confirmed) and inserts an `admin_profiles` row with the role.
- The new user signs in at `/auth/login`.

## Roles
- `owner` — full access, can invite
- `administrator` — full access, can invite
- `editor` — manage content (services, portfolio, blog)
- `sales` — manage enquiries

## Access control
- `/admin/*` routes protected by `AuthProvider` (`isAdmin()` check) + server-side `requireRole` middleware
- Direct endpoint calls are also authorized server-side (not just route guards)
- Admin nav shows "Invite Admin" only to owner/administrator via `isAdmin()`

## Password recovery
- Via Supabase Auth password reset flow (server-side)
