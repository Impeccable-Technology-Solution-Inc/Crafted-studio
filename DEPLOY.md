# Deploying to Vercel

Next.js 16 on Vercel needs no adapter and no `vercel.json` — the framework is
detected automatically. There is no database, no admin panel and no API to
configure: the site is a set of static pages built from files in the repo, and
booking happens in Phorest, off-site. Setup is correspondingly short.

---

## 1. Push to GitHub

The repo lives at `github.com/Impeccable-Technology-Solution-Inc/Crafted-studio`.

```bash
git push origin main
```

## 2. Import into Vercel

1. Go to **vercel.com/new**
2. Pick `Impeccable-Technology-Solution-Inc/Crafted-studio`. If the org's repos
   are not listed, the Vercel GitHub app has not been granted access to the
   org — do that first, in GitHub under **Settings → Applications**.
3. Leave every build setting on the default. Vercel detects Next.js and gets it
   right; do **not** override the build command or the output directory.
4. Deploy. No environment variable is required for the build or for the site to
   serve correctly — see below for the one that is worth setting.

**If the project already exists but has stopped deploying,** check which repo it
is connected to. This project was transferred from a personal account to the
organisation, and a Vercel project still pointing at the old personal repo keeps
building the last commit it ever saw. **Project → Settings → Git** shows the
connected repository; reconnect it to the org repo.

## 3. Environment variables

Exactly one, and the site builds and runs without it:

| Variable               | Effect while unset                                                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | `metadataBase` falls back to `http://localhost:3000`, so canonical URLs and Open Graph image links point at localhost — link previews and `rel=canonical` break. Set it to the real origin in Production, no trailing slash. |

Set it in **Project → Settings → Environment Variables**. Nothing secret lives
in this project, but `.env*` is gitignored regardless (except `.env.example`).

## 4. Custom domain

**Project → Settings → Domains** → add the domain, then point DNS at Vercel:

- Apex (`shop.ca`): `A` record → `76.76.21.21`
- Subdomain (`www.shop.ca`): `CNAME` → `cname.vercel-dns.com`

Vercel issues the TLS certificate once DNS resolves. Check the current DNS
targets in Vercel's own instructions when you add the domain — they change
occasionally.

---

## Notes for this project specifically

**Node version.** Pinned to 22.x via `.nvmrc`. Vercel reads it.

**Everything prerenders.** All 22 routes are static, including the four blog
posts. Nothing is server-rendered per request, so there is no cold start and
nothing to keep warm. That split is visible in the build output.

**Content changes are code changes.** The service menu, prices, opening hours,
address and phone number live in `src/lib/content.ts`; everything else a visitor
reads is in `src/lib/site.ts`. Editing a price means a commit and a push — there
is no admin panel to log into. That was a deliberate trade when the database
came out: for a menu that changes a few times a year, a file is less machinery
than a database for the same result.

**Booking is off-site.** Every "Book" button is an external link to
`site.bookingUrl` (Phorest). Nothing on this site takes a booking, so there is
no form endpoint, no email provider and no payment keys to configure.

**Preview deployments.** Every branch push gets its own URL — useful for showing
the client a change before it goes live.

**If the live site looks out of date,** it is almost always the deploy rather
than the code. Compare the commit shown in Vercel's deployment list against
`git rev-parse HEAD` locally.
