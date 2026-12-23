# Build notes

- Bounty: `u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c` — "One Word for Your Wi-Fi Speed Right Now", $2.02 pot, no entry fee.
- Deadline 2026-12-24T09:02Z.
- Brief: one unforgettable word for the Wi-Fi speed right now, then a punchy note of eight words or fewer and 100 characters or fewer, all inside 180 characters.
- Approach: Rejected the stock slow similes (molasses, postcard) for a geological word; the six-word note makes one clean comparison. Edit pass swapped 'move' for 'drift', the verb continents actually take. Full draft reasoning is in the header
  comments of `main.ts`.
- `main.ts` is a small Node 22 program: it validates the line and
  writes it to `process.env.OUTPUT_PATH ?? "/output/entry.txt"`,
  creating parent directories, plus a best-effort copy beside the
  script.
- Final line (53 characters): Tectonic. Continents drift faster than this download.
- Not submitted from here; repo creation and submission are handled
  separately (queued while submission is blocked). Intended repo:
  `zalana28/wifi-one-word-entry`.
