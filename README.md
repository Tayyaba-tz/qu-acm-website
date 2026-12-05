# ACM Society Website (Qarshi University) (v1.0)

React + Vite front end, Vercel serverless API (`/api`), PostgreSQL database, admin dashboard at `/admin`.
Needs Node.js 20 or newer.

## Set up (free Neon database)
1. Create a project at neon.tech and copy the connection string.
2. Copy `.env.example` to `.env`. Fill in `DATABASE_URL`, a long random `RATE_SALT`, and a long random `SESSION_SECRET` (32+ characters).
3. `npm install`
4. `npm run migrate` (creates tables) and `npm run seed` (adds sample events)
5. Create the demo admin. Leave out the password to get a random one printed once:
       npm run seed:admin -- admin@example.com
   Optional editor account:
       npm run seed:admin -- editor@example.com "" editor
   (You can also pass your own password of 10+ characters as the second value.)

## Run locally (two terminals)
    npm run dev:api    # API on port 3001
    npm run dev        # site on port 5173, admin at /admin

## Deploy on Vercel
Push to GitHub and import the repo. Add these Environment Variables: `DATABASE_URL`, `RATE_SALT`, `SESSION_SECRET`, `MEMBER_EMAIL_DOMAIN`, `VITE_MEMBER_EMAIL_DOMAIN`.
Run `npm run migrate`, `npm run seed` and `npm run seed:admin` once from your computer against the same database.
Optional: `RESEND_API_KEY` and `MAIL_FROM` turn on confirmation emails.

## Roles
- Super Admin: everything, including payment checks, member decisions, CSV export, deleting, admin accounts and site settings.
- Editor: creates and edits events, reads registrations, members and messages, marks messages read.
To change who can do what, edit the `EDITOR` list in `api/_lib/auth.js`.

## Security notes
Passwords use scrypt. Sessions are signed, HttpOnly, SameSite=Strict cookies that end after 8 hours, and stop working if the account is deactivated or its password changes. Admin changes need a matching Origin header. All SQL is parameterised. Login and public forms are rate limited. CSV export neutralises spreadsheet formulas. `vercel.json` adds security headers including a Content-Security-Policy.
