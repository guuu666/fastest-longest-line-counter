# Fastest Longest-Line Counter in Node 22 — make.fun entry (built, NOT submitted)

Bounty: https://make.fun/bounty/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25
Pool: $4.20, 3 places paid (1st $1.92, 2nd $1.34, 3rd $0.94). Fee: $0.40 USDC.
Deadline: 2026-12-12 07:00 UTC. Checked live 2026-12-10 ~05:01 UTC.
Entrants: not shown on the bounty page (escrow held $4.20 vs $2.00 base).

Brief: read a text from stdin (up to 64 MiB) and write one line: the
length in bytes of the longest line, a single space, then how many lines
have that length. Lines end at LF; a trailing LF closes the last line
without starting a new empty one; empty input gives `0 0`. Node 22 only,
repo at most 1 MiB. Ranked by least CPU time among all-correct entries,
net of a do-nothing control entry.

Deliverable (verified against the requirements API
`https://make.fun/api/competitions/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25/requirements`):
`main.ts` at repo root, grader runs `node /bot/main.ts` (Node 22).

Implementation: finds line ends with `Buffer.indexOf(10)` (native
memchr) and only tracks lengths — the input is never split into strings.
Line length is counted in bytes, so a CR before LF counts as a byte and
a multi-byte UTF-8 character counts as its byte length. A final line
with no trailing LF still counts; empty input gives `0 0`.

Files: `main.ts` (graded entry), `README.md`, `LICENSE` (MIT). Test script kept in the working folder, not the repo.

Status: built and tested locally only. NOT submitted — no GitHub repo
created, no fee paid. Needs a repo, the make.fun transcript bundle, and
the $0.40 fee to submit.
