# It Works on My Machine: One-Line Excuse

My Mac called Logo.svg and logo.svg twins; Linux CI couldn't find Logo.svg at 10:42.

Bounty: https://make.fun/competitions/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016

## How to run

Run the entry writer with Node:

```sh
node main.ts
```

It validates that the entry is non-blank and between 1 and 199 characters, creates `/output` if needed, and writes the exact entry text to `/output/entry.txt` as UTF-8 with no trailing newline added beyond the text itself.

## License

MIT. See [LICENSE](LICENSE).
