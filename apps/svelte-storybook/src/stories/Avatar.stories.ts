import ashleyseoTheme from '@avatune/ashley-seo-theme/svelte'
import ashleyyTheme from '@avatune/ashleyy-theme/svelte'
import cyberpunkTheme from '@avatune/cyberpunk-theme/svelte'
import fatinverseTheme from '@avatune/fatin-verse-theme/svelte'
import kykenchikiTheme from '@avatune/kykenchiki-theme/svelte'
import kyuteTheme from '@avatune/kyute-theme/svelte'
import micahTheme from '@avatune/micah-theme/svelte'
import miniavsTheme from '@avatune/miniavs-theme/svelte'
import nevmstasTheme from '@avatune/nevmstas-theme/svelte'
import orksTheme from '@avatune/orks-theme/svelte'
import pacovqzzTheme from '@avatune/pacovqzz-theme/svelte'
import pawelolekmanTheme from '@avatune/pawel-olek-man-theme/svelte'
import pawelolekwomanTheme from '@avatune/pawel-olek-woman-theme/svelte'
import retrocartoonTheme from '@avatune/retro-cartoon-theme/svelte'
import type { AvatarProps } from '@avatune/svelte'
import { Avatar } from '@avatune/svelte'
import toonflatTheme from '@avatune/toon-flat-theme/svelte'
import type { SvelteAvatarItem, Theme } from '@avatune/types'
import vampireskinTheme from '@avatune/vampire-skin-theme/svelte'
import yanliuTheme from '@avatune/yanliu-theme/svelte'
import type { Meta, StoryObj } from '@storybook/svelte-vite'

const meta = {
  title: 'Avatar',
  component: Avatar,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Avatar>

export default meta

type ExtractStoryArgs<T extends Theme<SvelteAvatarItem>> = Omit<
  AvatarProps<T>,
  'theme'
>

type AshleySeoArgs = ExtractStoryArgs<typeof ashleyseoTheme>
type AshleyyArgs = ExtractStoryArgs<typeof ashleyyTheme>
type CyberpunkArgs = ExtractStoryArgs<typeof cyberpunkTheme>
type FatinVerseArgs = ExtractStoryArgs<typeof fatinverseTheme>
type KykenchikiArgs = ExtractStoryArgs<typeof kykenchikiTheme>
type KyuteArgs = ExtractStoryArgs<typeof kyuteTheme>
type MicahArgs = ExtractStoryArgs<typeof micahTheme>
type MiniavsArgs = ExtractStoryArgs<typeof miniavsTheme>
type NevmstasArgs = ExtractStoryArgs<typeof nevmstasTheme>
type OrksArgs = ExtractStoryArgs<typeof orksTheme>
type PacovqzzArgs = ExtractStoryArgs<typeof pacovqzzTheme>
type PawelOlekManArgs = ExtractStoryArgs<typeof pawelolekmanTheme>
type PawelOlekWomanArgs = ExtractStoryArgs<typeof pawelolekwomanTheme>
type RetroCartoonArgs = ExtractStoryArgs<typeof retrocartoonTheme>
type ToonFlatArgs = ExtractStoryArgs<typeof toonflatTheme>
type VampireSkinArgs = ExtractStoryArgs<typeof vampireskinTheme>
type YanliuArgs = ExtractStoryArgs<typeof yanliuTheme>

const toBorderRadius = (v: number | string | undefined) =>
  typeof v === 'number' ? `${v}%` : v

const getArgTypes = <T extends Theme<SvelteAvatarItem>>(theme: T) => {
  type Args = ExtractStoryArgs<T>
  const argTypes: Record<string, unknown> = {
    size: { control: { type: 'range', min: 100, max: 800, step: 50 } },
    borderRadius: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  }

  const colorPalettes = theme.colorPalettes
  for (const [category, items] of Object.entries(theme)) {
    const excludeCategories = [
      'style',
      'predictorMappings',
      'colorPalettes',
      'connectedColors',
    ]
    if (excludeCategories.includes(category)) continue

    const presetColors = colorPalettes[category as keyof typeof colorPalettes]
    argTypes[`${category}Color`] = { control: { type: 'color', presetColors } }
    argTypes[category] = {
      control: { type: 'select' },
      options: Object.keys(items),
    }
  }
  argTypes.backgroundColor = {
    control: { type: 'color', presetColors: colorPalettes.background },
  } as const

  return argTypes as StoryObj<Args>['argTypes']
}

export const AshleySeo: StoryObj<AshleySeoArgs> = {
  argTypes: getArgTypes(ashleyseoTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: ashleyseoTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Ashleyy: StoryObj<AshleyyArgs> = {
  argTypes: getArgTypes(ashleyyTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: ashleyyTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Cyberpunk: StoryObj<CyberpunkArgs> = {
  argTypes: getArgTypes(cyberpunkTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: cyberpunkTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const FatinVerse: StoryObj<FatinVerseArgs> = {
  argTypes: getArgTypes(fatinverseTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: fatinverseTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Kykenchiki: StoryObj<KykenchikiArgs> = {
  argTypes: getArgTypes(kykenchikiTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: kykenchikiTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Kyute: StoryObj<KyuteArgs> = {
  argTypes: getArgTypes(kyuteTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: kyuteTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Micah: StoryObj<MicahArgs> = {
  argTypes: getArgTypes(micahTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: micahTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Miniavs: StoryObj<MiniavsArgs> = {
  argTypes: getArgTypes(miniavsTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: miniavsTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Nevmstas: StoryObj<NevmstasArgs> = {
  argTypes: getArgTypes(nevmstasTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: nevmstasTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Orks: StoryObj<OrksArgs> = {
  argTypes: getArgTypes(orksTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: orksTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Pacovqzz: StoryObj<PacovqzzArgs> = {
  argTypes: getArgTypes(pacovqzzTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: pacovqzzTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const PawelOlekMan: StoryObj<PawelOlekManArgs> = {
  argTypes: getArgTypes(pawelolekmanTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: pawelolekmanTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const PawelOlekWoman: StoryObj<PawelOlekWomanArgs> = {
  argTypes: getArgTypes(pawelolekwomanTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: pawelolekwomanTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const RetroCartoon: StoryObj<RetroCartoonArgs> = {
  argTypes: getArgTypes(retrocartoonTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: retrocartoonTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const ToonFlat: StoryObj<ToonFlatArgs> = {
  argTypes: getArgTypes(toonflatTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: toonflatTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const VampireSkin: StoryObj<VampireSkinArgs> = {
  argTypes: getArgTypes(vampireskinTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: vampireskinTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Yanliu: StoryObj<YanliuArgs> = {
  argTypes: getArgTypes(yanliuTheme),
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: yanliuTheme,
      ...args,
      borderRadius: toBorderRadius(args.borderRadius),
    },
  }),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

const themes = {
  'Ashley Seo': ashleyseoTheme,
  Ashleyy: ashleyyTheme,
  Cyberpunk: cyberpunkTheme,
  'Fatin Verse': fatinverseTheme,
  Kykenchiki: kykenchikiTheme,
  Kyute: kyuteTheme,
  Micah: micahTheme,
  Miniavs: miniavsTheme,
  Nevmstas: nevmstasTheme,
  Orks: orksTheme,
  Pacovqzz: pacovqzzTheme,
  'Pawel Olek Man': pawelolekmanTheme,
  'Pawel Olek Woman': pawelolekwomanTheme,
  'Retro Cartoon': retrocartoonTheme,
  'Toon Flat': toonflatTheme,
  'Vampire Skin': vampireskinTheme,
  Yanliu: yanliuTheme,
} as const

export const Seed: StoryObj = {
  argTypes: {
    theme: {
      control: { type: 'select' },
      options: Object.keys(themes),
    },
    seed: { control: { type: 'text' } },
    size: { control: { type: 'range', min: 100, max: 800, step: 50 } },
  },
  render: (args) => ({
    Component: Avatar,
    props: {
      theme: themes[args.theme as keyof typeof themes],
      seed: args.seed,
      size: args.size,
    },
  }),
  args: {
    theme: Object.keys(themes)[0] as keyof typeof themes,
    seed: 'Type any seed phrase here',
    size: 300,
  },
}
