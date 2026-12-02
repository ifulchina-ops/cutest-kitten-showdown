# Cutest Kitten Picture Showdown

[![make.fun competition](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/c/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/ifulchina-ops/cutest-kitten-showdown/rank.svg)](https://make.fun/c/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/ifulchina-ops/cutest-kitten-showdown/reward.svg)](https://make.fun/c/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

## The picture

A tiny grey tabby kitten sits in sunlit grass among small white daisies, nose to nose with an orange butterfly that has landed right on its pink nose. The kitten stares at its visitor with huge blue eyes, whiskers fanned, caught in a tender moment of wonder. Warm golden light rims its fur, and the soft green meadow keeps the scene calm so the kitten and butterfly read instantly. The image is AI-generated, photorealistic, and carries no text.

## How it works

`main.ts` resolves its own directory with `new URL(".", import.meta.url)`, reads the bundled `kitten.png` from beside itself, and self-checks the file before writing anything: it throws if the file is empty, larger than 1 MiB, or missing the PNG signature. It then creates `/output` if needed and writes the verified bytes to `/output/entry.png`.
