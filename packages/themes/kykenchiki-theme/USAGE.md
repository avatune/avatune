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
