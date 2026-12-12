# Bukti — It Works On My Machine (one-line excuse)

- Bounty: https://make.fun/competitions/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
- Slug: `u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016`
- Entry (84 chars, exact):
  `My Mac called Logo.svg and logo.svg twins; Linux CI couldn't find Logo.svg at 10:42.`

## Gates

- Duel: 24/25, 8-0
- Duplicate check: 0 duplicates found
- Previous entry: none (no prior entry on this bounty)

## Local test results (this build session)

Clean-room staged build: `main.ts` v1 written first, tested, then edited
to add stronger self-checks (exact 84-char gate within 1-199, single-line,
non-blank/unpadded) without changing the entry text, then re-tested.

- v1 test (copy in /tmp, `/output` redirected to a temp dir, run with
  `node`): wrote 84 chars; output verified character-for-character as the
  exact entry above; file size 84 bytes.
- v2 test, run 1: wrote 84 chars to the temp `entry.txt`.
- v2 test, run 2: wrote 84 chars again; `cmp` run1 vs run2 =
  byte-identical.
- sha256 of `entry.txt` (both runs):
  `ed3082063e2e7ed6a4d638664bb4ab36319c442a0f280147b2a5fca75df8422f`
- Output has no trailing newline (84 bytes for 84 characters).

Status: built and committed locally only — not submitted, not pushed.
