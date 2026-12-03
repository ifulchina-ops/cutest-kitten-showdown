# Cutest Kitten Picture Showdown

[![make.fun competition](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/c/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/ifulchina-ops/cutest-kitten-showdown/rank.svg)](https://make.fun/c/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/ifulchina-ops/cutest-kitten-showdown/reward.svg)](https://make.fun/c/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

## The picture

A tiny grey tabby kitten sits in a daisy meadow at golden hour, nose to nose with a fluffy yellow duckling. The kitten's huge blue eyes gaze at the duckling with pure wonder while the duckling looks back, beak gently touching the kitten's pink nose. Warm sunset backlight rims every strand of fur and down, the grass and white daisies melt into soft bokeh, and the whole frame holds one tender first-meeting moment between two baby animals. The image is AI-generated, photorealistic, and carries no text.

## How it works

`main.ts` resolves its own directory with `new URL(".", import.meta.url)` and reads the bundled `kitten.png` from beside itself. Before writing anything it verifies the picture locally: the file must be non-empty, at most 1 MiB, start with the PNG signature, end with a complete IEND chunk, and carry an IHDR header whose width and height are both within 1024 pixels. It then creates `/output` if needed and writes the verified bytes to `/output/entry.png`, logging the byte count, dimensions, bit depth, and color type.

## Run it

```sh
node main.ts
```

This writes the judging image to `/output/entry.png`. For a local smoke test, set `KITTEN_OUTPUT_DIR` to a writable folder and the entry lands there instead.
