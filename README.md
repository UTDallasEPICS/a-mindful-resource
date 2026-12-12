# A Mindful Resource — Mental Health Resource Hub

UTDesign EPICS | Fall 2026 | The University of Texas at Dallas

A Mindful Resource (AMR) is a nonprofit focused on mental health, wellness, and community engagement. This application was developed to make its resources, programs, events, and participation opportunities easier to discover and maintain through one responsive website.

The project is a full-stack Nuxt application with a public-facing experience and administrative workflows. This README is the starting point for developers, the sponsor, and future EPICS teams. The [living requirements](requirements.md), topic guides, and repository history provide additional implementation detail.

## Feature areas and contributors

| Feature area         | Semester contributor | Scope                                                                                                                                                         |
| -------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Events and Bro Chill | Haya Aman            | Event discovery and responsive event cards; native event CRUD; RSVP and attendee-management development; confirmation email generation; homepage refinements. |
| The Village          | Mateo Irizarry       | Village community and provider feature area, data schema, and administrative functionality.                                                                   |
| Programs             | Brian                | Program information, reusable program cards, signup and care-request interfaces.                                                                              |
| About and Donations  | Neelesh Polireddy    | Organization information and donation/support interface.                                                                                                      |
| Resource Directory   | Trisha Chalikandi    | Resource discovery and directory interface, resource data retrieval, and related resources.                                                                   |
| Shared application   | Entire team          | Navigation, reusable components, database/API integration, styling, authentication, code review, and testing.                                                 |

Feature ownership identifies semester contributions, not exclusive ownership of the files. Review the current branch, test results, and [requirements record](requirements.md) before treating a proposed or partially implemented workflow as production-ready.

## Technology stack

| Technology                    | Role                                                                                      |
| ----------------------------- | ----------------------------------------------------------------------------------------- |
| Nuxt 4 / Vue 3                | Full-stack application framework and reactive frontend                                    |
| TypeScript                    | Typed application, API, and database logic                                                |
| Nuxt UI / Tailwind CSS        | Responsive, reusable interface components and styling                                     |
| Nuxt server routes (Nitro/H3) | HTTP endpoints and server-side application logic                                          |
| Better Auth                   | Email OTP authentication and session management                                           |
| Drizzle ORM                   | Typed database queries and schema/migration management                                    |
| SQLite / better-sqlite3       | Relational data storage                                                                   |
| Nodemailer                    | Email transport for authentication and event communications                               |
| Vitest / Nuxt Test Utils      | Automated tests                                                                           |
| pnpm                          | Dependency management and project scripts                                                 |
| GitHub Actions / Docker       | Existing CI and deployment configuration; verify the target environment before deployment |

### Architecture

```mermaid
flowchart TD
    A[Public website / Admin UI] --> B[Nuxt server API]
    B --> C[Drizzle ORM]
    C --> D[(SQLite)]
    E[Better Auth] --> B
    B --> F[Nodemailer]
    F --> G[Development log or configured email transport]
```

Public-facing pages consume server data, while administrative mutations must be authenticated and authorized by the server. Database credentials, email credentials, and other secrets must never be exposed to the browser or committed to Git.

## Getting started

### Prerequisites

- Git
- Node.js compatible with the repository's dependency versions (use the version specified by the repository if one is pinned; the team has used Node.js 22)
- pnpm, using the version specified by the repository if one is pinned
- Access to the UTDesign EPICS GitHub repository

### 1. Clone the project

```bash
git clone https://github.com/UTDallasEPICS/a-mindful-resource.git
cd a-mindful-resource
git switch dev
git pull --ff-only origin dev
```

Use the approved handoff branch or release commit if it differs from `dev`. Existing contributors should check `git status` before switching branches or pulling changes.

### 2. Install dependencies

```bash
pnpm install --frozen-lockfile
```

Use pnpm so dependency versions remain consistent with the committed `pnpm-lock.yaml`. Do not regenerate the lockfile, upgrade packages, or mix package managers merely to run the application.

If a dependency requires a native build, see the troubleshooting section below.

### 3. Configure the environment

Create a local environment file only if one does not already exist:

```bash
test -f .env || cp .env.example .env
```

Use [.env.example](.env.example) as the authoritative list of configuration variables on the checked-out branch. The original setup includes:

| Variable             | Purpose                                                                              |
| -------------------- | ------------------------------------------------------------------------------------ |
| `DATABASE_URL`       | SQLite connection URL; the starter default is `file:./dev.db`.                       |
| `BETTER_AUTH_SECRET` | Secret used for authentication and sessions. Generate a distinct local value.        |
| `BETTER_AUTH_URL`    | Base URL of the application, normally `http://localhost:3000` for local development. |
| `EMAIL_USER`         | Authorized email account used for real email delivery where configured.              |
| `EMAIL_PASS`         | Authorized email transport credential, such as a Gmail app password when applicable. |

Generate a local authentication secret with:

```bash
openssl rand -hex 32
```

Review any additional variables in the current `.env.example`, particularly event email configuration. Never commit `.env`, database files containing personal information, real credentials, API keys, or exported attendee lists.

### 4. Initialize or update the database

For a new local database, apply the project's existing migrations:

```bash
pnpm db:migrate
```

For developers using an existing database, back it up before applying migrations. Confirm that `DATABASE_URL` points to the intended local database, not staging or sponsor data.

Only generate a new migration when intentionally changing the schema:

```bash
pnpm db:generate
```

Drizzle Studio can be used to inspect local database tables:

```bash
pnpm db:studio
```

Use the documented seed script only with a disposable local database or after reviewing its behavior. Do not reseed a sponsor database.

### 5. Run the development server

```bash
pnpm dev
```

Open the URL printed in the terminal, normally [http://localhost:3000](http://localhost:3000).

### 6. Authentication and administrative access

The starter authentication flow uses email OTP. The existing README documents an `/auth` route and a seeded example account, `email@example.com`; confirm the account and role in the current seed script before using it.

For a fresh local development database, consult [Better Auth setup](docs/better_auth.md) and inspect `server/db/seed.ts` before seeding. The existing documented seed command is:

```bash
pnpm db:seed
```

If OTP email is configured, use the authorized inbox. The original local workflow also allows a developer to inspect the verification table through Drizzle Studio for their own development account. Do not expose OTPs, create unauthorized administrator accounts, or bypass server authentication in a shared or production environment.

## Events and RSVP architecture

The Events workstream initially planned to use Eventbrite for event registration. Late in the semester the team pivoted to a native event-management approach at the partner's request to reduce dependency on the external platform and improve sponsor control over event and registration data.

The resulting development work includes:

- Event creation, retrieval, update, and deletion (CRUD).
- Published-event discovery on the public Events page.
- Bro Chill participation and native RSVP interfaces.
- Attendee-management and email confirmation generation.
- Server-side admin access checks and same-origin protection for relevant administrative mutations.

The native event CRUD pull request was reported merged into `dev`. Verify the final integration of RSVP and UI polish on the intended handoff commit.

### Email behavior

In development, RSVP confirmation emails are currently generated and displayed in the terminal because the partner's authorized Gmail credentials have not been configured. This demonstrates message generation without sending a real email. Live delivery is a separate configuration and acceptance step.

After the sponsor authorizes an email account and provides the appropriate transport configuration through a secure channel, configure the deployment environment and send a real confirmation to an authorized test address. Do not ask the sponsor to share an ordinary email password in the repository, documentation, or chat.

### API and implementation references

Nuxt server routes under `server/api/` define the actual endpoints. Inspect these files rather than assuming that all planned routes exist.

Known examples include public event retrieval (`GET /api/events`), resource retrieval code in `server/api/resource/index.read.ts`, and the administrative RSVP update route at `server/api/admin/events/[id]/rsvps/[rsvpId].patch.ts`. Verify request/response fields, method, validation, and authorization in the current implementation.

For a current route inventory:

```bash
find server/api -type f | sort
```

Relevant frontend paths include:

- `app/pages/events/index.vue`
- `app/pages/events/bro-chill.vue`
- `app/components/events/EventRsvpAction.vue`
- `app/pages/about.vue`
- `app/pages/donate.vue`
- `app/pages/resource.vue`
- `app/data/programs.ts`
- `app/pages/index.vue`

The precise paths and presence of files may change as the team merges work; check the handoff commit.

## Project structure

| Path                              | Purpose                                                                         |
| --------------------------------- | ------------------------------------------------------------------------------- |
| `app/`                            | Vue pages, components, assets, composables, navigation, and frontend middleware |
| `server/api/`                     | HTTP route handlers                                                             |
| `server/utils/`                   | Server-side helpers, authentication, and email logic                            |
| `server/db/`                      | Database schema and seed/setup code                                             |
| `drizzle/`                        | Generated database migrations                                                   |
| `public/`                         | Static images and other public assets                                           |
| `tests/`                          | Automated tests                                                                 |
| `docs/`                           | Technical guides and ADR template                                               |
| `requirements.md`                 | Living project requirements                                                     |
| `wpr/`                            | Weekly progress reporting                                                       |
| `.github/workflows/`              | CI/deployment workflow definitions                                              |
| `.env.example`                    | Non-secret configuration example                                                |
| `package.json` / `pnpm-lock.yaml` | Scripts and pinned dependencies                                                 |
| `Dockerfile`                      | Container build configuration                                                   |

## Automated testing

```bash
pnpm test
```

For development:

```bash
pnpm test:watch
```

The latest reported semester development run passed 18 of 18 tests across six suites:

| Suite                    | Reported passing tests |
| ------------------------ | ---------------------: |
| `events.test.ts`         |                      6 |
| `rsvp-service.test.ts`   |                      5 |
| `village-schema.test.ts` |                      3 |
| `admin-village.test.ts`  |                      2 |
| `home-page.test.ts`      |                      1 |
| `app-shell.test.ts`      |                      1 |
| Total                    |                     18 |

This is a reported development result, not a claim that the current `dev`, staging, or production release has been independently verified. Rerun the suite on the final branch and record the date, commit SHA, and output.

Use [the Vitest testing guide](docs/testing.md) for additional guidance. Automated tests do not replace manual validation of workflows, responsive layouts, accessibility, database integrity, administrative permissions, or live email delivery.

The original project template documents CI testing on pull requests and pushes to selected branches. Check the current `.github/workflows/test.yml` to confirm the actual triggers and commands.

## Existing technical documentation

- [Living requirements](requirements.md)
- [Testing guide](docs/testing.md)
- [Better Auth setup and usage](docs/better_auth.md)
- [File upload and serving guide](docs/file_upload_and_serve.md)
- [Maps feature documentation](docs/maps_feature.md)
- [Styling guide](docs/styling.md)
- [ADR template](docs/adr/001_template.md)
- [MCP tooling guide](docs/mcp.md)
- [Weekly progress reporting](wpr/)

Keep these documents current. Record new engineering decisions, including the Eventbrite-to-native-events pivot, in an ADR rather than creating duplicated sources of truth.

## Development workflow

Create a feature branch from the approved development branch before making changes:

```bash
git switch dev
git pull --ff-only origin dev
git switch -c feature/descriptive-name
```

Make focused commits, run relevant tests, and submit a pull request for review. Do not merge unreviewed changes into `main` or another release branch.

Do not commit `.env`, real database files, backups, build output, or credentials. Check `.gitignore` and `git status --short` before each commit.

## Troubleshooting

### SQLite native bindings missing

If the application reports that it cannot locate `better_sqlite3.node`, the JavaScript dependency may have been installed without its native binary. Stop the dev server, then run:

```bash
pnpm approve-builds
pnpm rebuild better-sqlite3
```

Approve only the expected, trusted build dependency if prompted. Review any changes to the workspace's build-approval configuration before committing them.

Test the native module using a temporary in-memory database:

```bash
node -e 'const DB = require("better-sqlite3"); const db = new DB(":memory:"); console.log("SQLite working!"); db.close()'
```

If the build fails, check the Node.js and pnpm versions and examine the native build error. Do not delete a persistent database or arbitrarily upgrade dependencies.

### H3 type mismatch

An error comparing `H3Event` types from two different H3 versions indicates a type/dependency mismatch. Check the dependency tree:

```bash
pnpm why h3
```

Use the repository lockfile and inspect the affected imports and server utility signatures. If it persists after a clean dependency install, fix the compatibility issue on a reviewed feature branch. Do not remove authorization or same-origin checks to silence type errors.

## Deployment and handoff

The repository includes a Dockerfile and GitHub Actions configuration. The original template describes AWS ECR deployment and an IAM role using GitHub Actions OIDC. Review the actual deployment workflow before configuring any environment.

Where the existing AWS workflow applies, the original configuration uses `ACTIONS_ROLE_ARN` as a repository secret and `REPOSITORY` as a repository variable. The authorized deployment owner must confirm the AWS region, ECR repository, IAM permissions, runtime environment variables, and persistent SQLite storage. Do not put actual cloud account credentials in documentation.

A public or staging deployment, its URL, deployed SHA, and acceptance results must be recorded separately; they have not been verified by this README. Before handing over the application:

- [ ] Record the approved branch and commit SHA.
- [ ] Verify a clean local setup using `.env.example` and migrations.
- [ ] Rerun all automated tests on the final commit and attach evidence.
- [ ] Test directory search/filtering, map location behavior, provider submission/review, and administrator listing management against the living requirements.
- [ ] Demonstrate Events/Bro Chill, The Village, Programs, About/Donations, and Directory using test data.
- [ ] Verify admin authorization and same-origin protection on protected endpoints.
- [ ] Confirm production email configuration and test actual RSVP confirmation delivery.
- [ ] Confirm donation/external link behavior without making an unauthorized transaction.
- [ ] Record staging URL, deployment SHA, persistent database location, backup/restore procedure, and environment owner.
- [ ] Track remaining defects and deferred features in GitHub Issues.
- [ ] Review the final outcome and handoff with the mentor and sponsor.

## License

MIT, as stated in the original repository README. Confirm any applicable sponsor content, imagery, and asset permissions separately.
