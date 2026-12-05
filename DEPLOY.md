# Deployment checklist

## Before you start
- [ ] Node.js 20 or newer on your computer (`node -v`)
- [ ] A GitHub account, a Neon account (free) and a Vercel account (free)

## 1. Database (Neon)
- [ ] Create a Neon project and copy the connection string (it ends with `sslmode=require`)

## 2. First run on your computer
- [ ] Copy `.env.example` to `.env` and fill in `DATABASE_URL`, `RATE_SALT` (long random text) and `SESSION_SECRET` (long random text, 32+ characters)
- [ ] `npm install`
- [ ] `npm run migrate`, then `npm run seed`
- [ ] `npm run seed:admin -- you@example.com` and keep the printed password
- [ ] `npm run dev:api` in one terminal and `npm run dev` in another. Open http://localhost:5173
- [ ] Try: register for a free event, register for the paid event, join ACM, send a contact message, sign in at /admin and verify the payment

## 3. Put it on GitHub and Vercel
- [ ] Push the project to a GitHub repository (`.env` is ignored, never upload it)
- [ ] In Vercel choose "Add New Project", import the repo. The Vite settings are detected automatically
- [ ] Add Environment Variables in Vercel (Production and Preview):

| Name | Value |
|---|---|
| DATABASE_URL | Neon connection string |
| RATE_SALT | long random text |
| SESSION_SECRET | long random text, 32+ characters |
| MEMBER_EMAIL_DOMAIN | `qu.edu.pk` or the real student email domain |
| VITE_MEMBER_EMAIL_DOMAIN | same value as above |
| RESEND_API_KEY, MAIL_FROM | optional, turns on confirmation emails |

- [ ] Deploy. Run the same migrate, seed and seed:admin commands once (your `.env` already points to the same Neon database)

## 4. Check the live site
- [ ] Open the Vercel link, and open the browser console (F12). There should be no red errors
- [ ] Repeat the five checks from step 2 on the live link, on a phone too
- [ ] Refresh a sub-page such as /events/2 and /admin. They should load, not show a 404
- [ ] Sign in as the demo admin, then change the demo password (Admins page, Reset)

## 5. Before handing over to the society
- [ ] Fill in Admin > Settings: society email, phone, address, payment instructions, about text
- [ ] Replace the sample events (delete them or set them to Draft) and add real ones
- [ ] Replace the Logo placeholder in `src/components/Layout.jsx` with the real logo file (put it in `public/`)
- [ ] Remove the demo admin and create real accounts
- [ ] When the university gives you a subdomain, add it in Vercel under Domains. No code change is needed
- [ ] Confirm the exact student email domain and update both domain variables in Vercel, then redeploy

## Known limits (honest list)
- Payments are checked by hand. There is no payment gateway.
- The Qarshi email is checked for format and domain only, not verified with a link.
- Admins cannot change their own password. A Super Admin resets it.
- No activity log of admin actions.
- No event images yet.
- The rate limit is per internet address, so many students on one campus connection share a limit (30 event registrations and 15 applications per 10 minutes).
- Automated tests are not included. The checks I ran were manual and scripted, and they are described in the hand-over notes.
- Neon's free database can pause when idle, so the first visit after a quiet period may be slow.
