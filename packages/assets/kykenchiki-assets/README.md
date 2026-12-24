# @avatune/kykenchiki-assets

SVG parts for [Kykenchiki](https://snqb.github.io/kykenchiki/), a portrait collection inspired by everyday life in Kyrgyzstan. For complete avatars with seeded selection and positioning, use [@avatune/kykenchiki-theme](../../themes/kykenchiki-theme).

```sh
npm install @avatune/kykenchiki-assets
```

## SVG strings

```ts
import { hairAkKalpak, bodyKomuz } from '@avatune/kykenchiki-assets'

const hat = hairAkKalpak({ color: '#19191c' })
const outfit = bodyKomuz({ color: '#f9c395' })
```

## Components

```tsx
import { HairAkKalpak, BodyKomuz } from '@avatune/kykenchiki-assets/react'

const hat = <HairAkKalpak color="#19191c" />
const outfit = <BodyKomuz color="#f9c395" />
```

Use `hair` for hairstyles and fitted headwear, `faceDetails` for expressions, and `body` for outfits. Each body includes its hands and props, so its color controls exposed skin, not fabric. Match it to the head color. The theme does this automatically. Glasses and accessories are optional.

## License

[MIT](LICENSE.md). Artwork by [snqb](https://github.com/snqb/kykenchiki) with [Open Peeps](https://www.openpeeps.com/) elements by Pablo Stanley (CC0). See [credits](CREDITS.md).
