# Gildarah production build based on Umami

> This is Gildarah's production build based on Umami v3.5.1. Gildarah is not Umami, not the Umami project, and not affiliated with or endorsed by Umami Software, Inc. Umami is the upstream open-source project by Umami Software, Inc. and its contributors, used under the MIT license. The changes listed here are Gildarah production changes.

We publish this build so anyone, including the Umami maintainers, can pull the approach and judge it on the real code and the real numbers, not on a description. This repository keeps the upstream license and copyright notices intact, and our changes are marked in the diff against upstream v3.5.1.

## Why we changed it

Our install is PostgreSQL only. A PostgreSQL-only install does not
need ClickHouse, Kafka, Redis, Playwright, or SVGR in its production
dependency tree. We removed them from the production install, moved
build-only tooling out of the runtime path, and used small local
stubs for the ClickHouse, Kafka, and Redis code paths we do not run.

That was the proven cause of the heavy install: a PostgreSQL-only
production install was carrying ClickHouse, Kafka, Redis,
Playwright, and SVGR in its production dependency tree even though
those paths are not run. Removing or stubbing them and moving build
tooling out of the runtime produced the measured disk reduction
below.

We also serve the dashboard website icon from our own origin, a
932-byte WebP emblem, instead of loading every tracked hostname
through a third-party icon service.

## Measured production results, Dec 14, 2026

- Packed bundle: 55,075,934 bytes.
- Installed on disk: 164,229,120 bytes.
- Previous installed copy: 1,298,668,102 bytes.
- About 87 percent less disk for the installed application.
- Steady memory after the switch: 254,140,416 bytes.
- Heartbeat, login, tracker script, a test visit, and a real website
  visit verified after the switch.
- The real visit recorded the expected country, US.

## Production settings we used

- `DATABASE_TYPE=postgresql`
- `DISABLE_UPDATES=1`
- `COLLECT_API_ENDPOINT=/api/collect`
- `TRACKER_SCRIPT_NAME=script.js`
- `DISABLE_TELEMETRY=1`

## Honest caveat

During a later sign-in check on Dec 14, 2026, the page showed a
loading spinner for several minutes before a reload loaded the
websites list normally. We investigated that spinner the same day.
The auth login succeeded, Umami did not restart, no error-log write
occurred that day, the access log showed no 5xx responses, and
local heartbeat, login, and tracker requests answered in
milliseconds. Those facts do not support a server or light-build
stall. The exact cause of the several-minute spinner remains
unproven. The evidence fits session expiry or browser behaviour,
and the slow road into the server, better than an Umami process
stall, but that is a fit, not proof, and we do not attribute the
delay to this build or to Umami itself on this evidence.

## For the Umami maintainers

We do not present these stubs as an upstream-ready change. They are
specific to our deployment. We are sharing the working source
because the size issue is easier to judge with the code in hand.

To see exactly what changed, compare this tree against the upstream
Umami v3.5.1 tag/release. The changed areas are:

- `package.json`
- `pnpm-lock.yaml`
- `src/lib/clickhouse.ts`
- `src/lib/kafka.ts`
- `src/lib/redis.ts`
- `src/lib/constants.ts`
- `public/favicon.webp`
- `README.md`

In those areas: ClickHouse, Kafka, and Redis are local stubs for
unused code paths in our PostgreSQL-only deployment; Playwright and
SVGR are removed from the production dependency tree and build
tooling is moved out of the runtime; and the dashboard website icon
is served same-origin as `/favicon.webp` instead of through a
third-party icon service.

Build and run, from the scripts in `package.json` (package manager
is pnpm):

```sh
pnpm build
pnpm start
```

For development, `package.json` also provides `pnpm dev`. The
production settings we used are listed above.

The MIT licence and upstream copyright remain intact in `LICENSE`.
Downloads and forks of this repository are under the MIT licence.

Related issue: umami-software/umami#4890
