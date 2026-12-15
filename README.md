# Job Tracker — v2

Job tracking management app for managing job status.

> **Status:** v2 is still in early development. For a stable version, use the [v1 branch](https://github.com/21Chillie/job-tracker-app/tree/v1).

## What changed from v1

- **v1** was a React Router app. **v2** is a full rewrite in [Next.js](https://nextjs.org) using the App Router and modern stacks.

## Features

- Track jobs and their lifecycle status: `APPLIED`, `INTERVIEWING`, `ASSESSMENT`, `OFFER`, `ACCEPTED`, `REJECTED`.
- Job listing, notes, resume and tasks views.
- Authentication & email verification via [Better Auth](https://bettern-auth.com) (credential + Google/GitHub OAuth).
- Postgres database via [Prisma ORM](https://www.prisma.io).

## Sneak Peek

UI revamp in progress (v2). Screenshots:

| Mode  | Screenshot                                                      |
| ----- | --------------------------------------------------------------- |
| Dark  | ![Dashboard dark](docs/images/job-tracker-dashboard-dark.png)   |
| Light | ![Dashboard light](docs/images/job-tracker-dashboard-light.png) |

## Getting started

```bash
bun install
bun run dev
```

Open http://localhost:3000.

## Environment

Set the required variables in `.env` (copy from the template values if needed):

- `DATABASE_URL` — Postgres connection string
- `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`
- `RESEND_API_KEY` (optional, for verification emails)

See `.env` for the full list of required variables.
