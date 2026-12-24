import ashleyseoTheme from '@avatune/ashley-seo-theme/react-native'
import ashleyyTheme from '@avatune/ashleyy-theme/react-native'
import cyberpunkTheme from '@avatune/cyberpunk-theme/react-native'
import fatinverseTheme from '@avatune/fatin-verse-theme/react-native'
import kykenchikiTheme from '@avatune/kykenchiki-theme/react-native'
import kyuteTheme from '@avatune/kyute-theme/react-native'
import micahTheme from '@avatune/micah-theme/react-native'
import miniavsTheme from '@avatune/miniavs-theme/react-native'
import nevmstasTheme from '@avatune/nevmstas-theme/react-native'
import orksTheme from '@avatune/orks-theme/react-native'
import pacovqzzTheme from '@avatune/pacovqzz-theme/react-native'
import pawelolekmanTheme from '@avatune/pawel-olek-man-theme/react-native'
import pawelolekwomanTheme from '@avatune/pawel-olek-woman-theme/react-native'
import type { AvatarProps } from '@avatune/react-native'
import { Avatar } from '@avatune/react-native'
import retrocartoonTheme from '@avatune/retro-cartoon-theme/react-native'
import toonflatTheme from '@avatune/toon-flat-theme/react-native'
import type {
  ReactNativeAvatarItem,
  ReactNativeTheme,
  Theme,
} from '@avatune/types'
import vampireskinTheme from '@avatune/vampire-skin-theme/react-native'
import yanliuTheme from '@avatune/yanliu-theme/react-native'
import type { Meta, StoryObj } from '@storybook/react-native'

const meta = {
  title: 'Avatar',
  component: Avatar,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Avatar>

export default meta

type ExtractStoryArgs<T extends ReactNativeTheme> = Omit<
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

const getArgTypes = <T extends Theme<ReactNativeAvatarItem>>(theme: T) => {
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
  render: (args) => (
    <Avatar
      theme={ashleyseoTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Ashleyy: StoryObj<AshleyyArgs> = {
  argTypes: getArgTypes(ashleyyTheme),
  render: (args) => (
    <Avatar
      theme={ashleyyTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Cyberpunk: StoryObj<CyberpunkArgs> = {
  argTypes: getArgTypes(cyberpunkTheme),
  render: (args) => (
    <Avatar
      theme={cyberpunkTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const FatinVerse: StoryObj<FatinVerseArgs> = {
  argTypes: getArgTypes(fatinverseTheme),
  render: (args) => (
    <Avatar
      theme={fatinverseTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Kykenchiki: StoryObj<KykenchikiArgs> = {
  argTypes: getArgTypes(kykenchikiTheme),
  render: (args) => (
    <Avatar
      theme={kykenchikiTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Kyute: StoryObj<KyuteArgs> = {
  argTypes: getArgTypes(kyuteTheme),
  render: (args) => (
    <Avatar
      theme={kyuteTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Micah: StoryObj<MicahArgs> = {
  argTypes: getArgTypes(micahTheme),
  render: (args) => (
    <Avatar
      theme={micahTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Miniavs: StoryObj<MiniavsArgs> = {
  argTypes: getArgTypes(miniavsTheme),
  render: (args) => (
    <Avatar
      theme={miniavsTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Nevmstas: StoryObj<NevmstasArgs> = {
  argTypes: getArgTypes(nevmstasTheme),
  render: (args) => (
    <Avatar
      theme={nevmstasTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Orks: StoryObj<OrksArgs> = {
  argTypes: getArgTypes(orksTheme),
  render: (args) => (
    <Avatar
      theme={orksTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Pacovqzz: StoryObj<PacovqzzArgs> = {
  argTypes: getArgTypes(pacovqzzTheme),
  render: (args) => (
    <Avatar
      theme={pacovqzzTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const PawelOlekMan: StoryObj<PawelOlekManArgs> = {
  argTypes: getArgTypes(pawelolekmanTheme),
  render: (args) => (
    <Avatar
      theme={pawelolekmanTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const PawelOlekWoman: StoryObj<PawelOlekWomanArgs> = {
  argTypes: getArgTypes(pawelolekwomanTheme),
  render: (args) => (
    <Avatar
      theme={pawelolekwomanTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const RetroCartoon: StoryObj<RetroCartoonArgs> = {
  argTypes: getArgTypes(retrocartoonTheme),
  render: (args) => (
    <Avatar
      theme={retrocartoonTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const ToonFlat: StoryObj<ToonFlatArgs> = {
  argTypes: getArgTypes(toonflatTheme),
  render: (args) => (
    <Avatar
      theme={toonflatTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const VampireSkin: StoryObj<VampireSkinArgs> = {
  argTypes: getArgTypes(vampireskinTheme),
  render: (args) => (
    <Avatar
      theme={vampireskinTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
  args: {
    size: 300,
    borderRadius: 50,
  },
}

export const Yanliu: StoryObj<YanliuArgs> = {
  argTypes: getArgTypes(yanliuTheme),
  render: (args) => (
    <Avatar
      theme={yanliuTheme}
      {...args}
      borderRadius={toBorderRadius(args.borderRadius)}
    />
  ),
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

export const Seed: StoryObj<{
  theme: keyof typeof themes
  seed?: string | number
  size?: number
}> = {
  argTypes: {
    theme: {
      control: { type: 'select' },
      options: Object.keys(themes),
    },
    seed: { control: { type: 'text' } },
    size: { control: { type: 'range', min: 100, max: 800, step: 50 } },
  },
  render: ({ theme: themeName, seed, size = 300 }) => {
    const selectedTheme = themes[themeName]
    return <Avatar theme={selectedTheme} seed={seed} size={size} />
  },
  args: {
    theme: Object.keys(themes)[0] as keyof typeof themes,
    seed: 'Type any seed phrase here',
    size: 300,
  },
}
