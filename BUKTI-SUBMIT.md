# Bukti Submit — It Works on My Machine: One-Line Excuse

- Bounty: "It Works on My Machine: One-Line Excuse"
- Slug: u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
- URL: https://make.fun/competitions/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
- Gate: one line (assume max 199 chars)

## Final lock entry (84 chars, exact)

My Mac called Logo.svg and logo.svg twins; Linux CI couldn't find Logo.svg at 10:42.

## Evidence summary

- Won cross-duel score 24/25 (8-0)
- Re-duel 4-1
- Duplicate exact-phrase check: 0
- No previous Yono entry (R1 field 2848 judged without us)

## Test results

Test method: copied `main.ts` to `/tmp/it-works-test/main.ts` with `/output` replaced by `/tmp/it-works-test/out`, then ran it twice with Node (v24.22.1).

- Run 1 output: `/tmp/it-works-test/out/entry.txt`, 84 bytes
  - sha256: `ed3082063e2e7ed6a4d638664bb4ab36319c442a0f280147b2a5fca75df8422f`
- Run 2 output: `/tmp/it-works-test/out/entry.txt`, 84 bytes
  - sha256: `ed3082063e2e7ed6a4d638664bb4ab36319c442a0f280147b2a5fca75df8422f`
- Run 1 vs Run 2 (`cmp`): identical
- Output vs exact expected entry text (`cmp`): identical
- Character/byte count verified: 84
- Forbidden pattern grep on `main.ts` (`eval|fetch`): 0 matches
- Deno API grep on `main.ts`: 0 matches
- `main.ts` is Node-only (`import from "node:fs"`), self-checks that the entry is non-blank and 1-199 characters (throws otherwise), creates `/output`, and writes the entry to `/output/entry.txt` as UTF-8 with no trailing newline added beyond the text itself.
