# Umami, Gildarah production build

This is Umami v3.5.1 as Gildarah runs it in production, with our
changes already in place. We publish it so anyone, including the
Umami maintainers, can pull the approach and judge it on the real
code and the real numbers, not on a description.

Umami is the work of the Umami project and its contributors. This
repository keeps the upstream license and copyright notices intact.
Our changes are listed below and marked in the diff against upstream
v3.5.1.

## Why we changed it

Our install is PostgreSQL only. A PostgreSQL-only install does not
need ClickHouse, Kafka, Redis, Playwright, or SVGR in its production
dependency tree. We removed them from the production install, moved
build-only tooling out of the runtime path, and used small local
stubs for the ClickHouse, Kafka, and Redis code paths we do not run.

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

## Production settings we run

Daily salt rotation, telemetry disabled, MCP off, session replay off,
heat maps off, error tracking off, no distinct IDs, no public
shares, bot checking on. Settings values and secrets are not in this
repository.

## Honest caveat

During a later sign-in check on Dec 14, 2026, the page showed a
loading spinner for several minutes before a reload loaded the
websites list normally. We have not proven the cause and do not
attribute that delay to this build or to Umami itself. We are
investigating separately and will report only what we can prove.

## For the Umami maintainers

We are not offering to author a pull request for software that is
not ours. If you want this outcome upstream, please pull the
approach into Umami in the shape that fits the project. The measured
details and the local changes are here so you can judge what is
worth taking. Related issue:
https://github.com/umami-software/umami/issues/4890
