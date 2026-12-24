# @avatune/kykenchiki-theme

[![npm version](https://img.shields.io/npm/v/@avatune/kykenchiki-theme)](https://www.npmjs.com/package/@avatune/kykenchiki-theme)
[![npm bundle size](https://img.shields.io/npm/unpacked-size/@avatune/kykenchiki-theme)](https://www.npmjs.com/package/@avatune/kykenchiki-theme)

Avatar theme for Avatune using kykenchiki design assets.

## Installation

```bash
npm install @avatune/kykenchiki-theme
```

## Usage

[Kykenchiki](https://snqb.github.io/kykenchiki/) draws portraits inspired by everyday life in Kyrgyzstan. Start with a seed or pick a few details. The seed determines all remaining choices in Avatune; the original standalone generator uses a different selection algorithm.

### React

Install `@avatune/react` alongside the theme. This example gives Mirbek an *ak kalpak* (a white felt hat) and a *komuz* (a three-stringed instrument).

```tsx
import { Avatar } from '@avatune/react'
import theme from '@avatune/kykenchiki-theme/react'

export function Mirbek() {
  return (
    <Avatar
      theme={theme}
      size={300}
      seed="Мирбек"
      hair="akKalpak"
      body="komuz"
      faceDetails="confident"
      headColor="#eeac74"
      glasses="none"
      accessories="none"
    />
  )
}
```

### Vanilla JavaScript

```ts
import { avatar } from '@avatune/vanilla'
import theme from '@avatune/kykenchiki-theme/vanilla'

const svg = avatar({ theme, seed: 'Ысык-Көл', size: 300 })
const image = document.createElement('img')
image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`
image.alt = 'Kykenchiki portrait'
document.body.append(image)
```

For Vue, Svelte, Angular, SolidJS or React Native, use the matching renderer and import this theme from `/vue`, `/svelte`, `/angular`, `/solidjs` or `/react-native` instead of `/react`.

### Swift

Use the `AvatuneKykenchiki` and `AvatuneRender` products from [avatune-swift](https://github.com/avatune/avatune-swift).

```swift
import AvatuneKykenchiki
import AvatuneRender
import SwiftUI

struct Portrait: View {
    var body: some View {
        AvatarView(KykenchikiAvatar(seed: .string("Ысык-Көл")))
            .frame(width: 300, height: 300)
    }
}
```

## Customization

- `hair` selects one of 16 hairstyles and fitted head coverings, including `braids`, `akKalpak`, `featherTebetey` and `bishkekCap`.
- `body` selects one of 18 outfits. Hands and props stay together, from the `komuz` to the `camera` and `laptop`.
- `faceDetails` selects a complete expression, such as `smile`, `wink` or `confident`. The eyes and mouth are drawn together.
- `headColor` also colors the neck and hands. Leave `bodyColor` unset to keep them in sync. Fabric colors belong to the illustration.
- `glasses` and `accessories` are optional. Use `none` to hide either layer.

### Individual assets

```ts
import { bodyKomuz, faceDetailsConfident, hairAkKalpak } from '@avatune/kykenchiki-assets/svg'
import { BodyKomuz, FaceDetailsConfident, HairAkKalpak } from '@avatune/kykenchiki-assets/react'
```

## Design Assets

This theme uses assets from the [`@avatune/kykenchiki-assets`](https://github.com/avatune/avatune/tree/main/packages/assets/kykenchiki-assets) package.

## License

This theme package is licensed under MIT (see [LICENSE.md](https://github.com/avatune/avatune/blob/main/LICENSE.md)).

The design assets used in this theme have their own license and attribution:

[Kykenchiki](https://snqb.github.io/kykenchiki/) is a portrait collection inspired by everyday life in Kyrgyzstan. Original artwork and code © 2026 [snqb](https://github.com/snqb/kykenchiki), [MIT](https://github.com/snqb/kykenchiki/blob/main/LICENSE). Some character parts come from [Open Peeps](https://www.openpeeps.com/) by Pablo Stanley ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)).

Adapted from [Kykenchiki 1.0.0](https://github.com/snqb/kykenchiki/tree/98f9b115ea669fe94746424fa38edcc0c82a5533) for Avatune. The layers share a neck anchor. Headwear includes fitted hair, and each outfit keeps its hands and any objects they hold.

For full details, see:
- [CREDITS.md](https://github.com/avatune/avatune/blob/main/packages/assets/kykenchiki-assets/CREDITS.md) - Asset attribution
- Asset package license in [`@avatune/kykenchiki-assets`](https://github.com/avatune/avatune/tree/main/packages/assets/kykenchiki-assets)

## Related Packages

- [`@avatune/kykenchiki-assets`](https://github.com/avatune/avatune/tree/main/packages/assets/kykenchiki-assets) - SVG assets used by this theme
- [`@avatune/react`](https://github.com/avatune/avatune/tree/main/packages/renderers/react) - React avatar renderer
- [`@avatune/vue`](https://github.com/avatune/avatune/tree/main/packages/renderers/vue) - Vue avatar renderer
- [`@avatune/svelte`](https://github.com/avatune/avatune/tree/main/packages/renderers/svelte) - Svelte avatar renderer
- [`@avatune/angular`](https://github.com/avatune/avatune/tree/main/packages/renderers/angular) - Angular avatar renderer
- [`@avatune/vanilla`](https://github.com/avatune/avatune/tree/main/packages/renderers/vanilla) - Vanilla JavaScript avatar renderer

## Development

```bash
# Build the theme
bun run build

# Build in watch mode
bun run dev

# Type checking
bun run check-types
```