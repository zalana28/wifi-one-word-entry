# Wi-Fi One Word Entry

[![make.fun entry](https://make.fun/badge/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c.svg)](https://make.fun/bounty/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c?utm_source=github&utm_medium=readme&utm_campaign=wifi-one-word-entry)
[![make.fun rank](https://make.fun/badge/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c/zalana28/wifi-one-word-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c?utm_source=github&utm_medium=readme&utm_campaign=wifi-one-word-entry)
[![make.fun reward](https://make.fun/badge/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c/zalana28/wifi-one-word-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c?utm_source=github&utm_medium=readme&utm_campaign=wifi-one-word-entry)

Entry for the make.fun bounty "One Word for Your Wi-Fi Speed Right Now": one unforgettable word for the Wi-Fi speed right now, then a punchy note of eight words or fewer and 100 characters or fewer, all inside 180 characters.

## The line

> Tectonic. Continents drift faster than this download.

53 characters, one line.

## How to run

Requires Node 22 or newer (TypeScript runs directly, no build step):

```sh
node main.ts
```

This writes the line to `/output/entry.txt` by default, creating the
directory if needed, and also leaves a best-effort copy beside the
script. Set `OUTPUT_PATH` to write somewhere else:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

`main.ts` validates the entry against the brief before writing.

## License

MIT — see [LICENSE](LICENSE).
