import {
  createTheme,
  fromHead,
  type ThemeBuilder,
} from '@avatune/theme-builder'
import type { AvatarPartCategory, BaseAvatarItem } from '@avatune/types'
import { percentage } from '@avatune/utils'
import { AccentColors, BackgroundColors, HairColors, SkinTones } from './colors'

const getHeadPosition = (size: number) => ({
  x: size * percentage('33.59%'),
  y: size * percentage('25.00%'),
})

const fromHeadOffset = fromHead(getHeadPosition)

const wardrobe = createTheme<BaseAvatarItem>()
  .withStyle({
    size: 512,
    borderRadius: '50%',
  })
  .connectColors('head', ['body'])
  // Predictions
  .mapPrediction('hair', 'short', ['crop', 'sidePart', 'fringe'])
  .mapPrediction('hair', 'medium', ['bun', 'curls'])
  .mapPrediction('hair', 'long', ['braids', 'ponytail'])
  .mapPrediction('hairColor', 'black', [HairColors.Ink])
  .mapPrediction('hairColor', 'brown', [HairColors.Chestnut])
  .mapPrediction('hairColor', 'gray', ['#777477'])
  .mapPrediction('hairColor', 'blond', ['#b2895d'])
  .mapPrediction('skinTone', 'light', [SkinTones.Peach, SkinTones.Apricot])
  .mapPrediction('skinTone', 'medium', [SkinTones.Honey, SkinTones.Clay])
  .mapPrediction('skinTone', 'dark', [SkinTones.Umber, SkinTones.Walnut])
  // Colors
  .addColors('background', [
    BackgroundColors.Saffron,
    BackgroundColors.Sky,
    BackgroundColors.Rose,
    BackgroundColors.Mint,
    BackgroundColors.Lilac,
    BackgroundColors.Melon,
  ])
  .addColors('accessories', [AccentColors.Ink])
  .addColors('head', [
    SkinTones.Apricot,
    SkinTones.Honey,
    SkinTones.Clay,
    SkinTones.Peach,
    SkinTones.Umber,
    SkinTones.Walnut,
  ])
  .addColors('body', [
    SkinTones.Apricot,
    SkinTones.Honey,
    SkinTones.Clay,
    SkinTones.Peach,
    SkinTones.Umber,
    SkinTones.Walnut,
  ])
  .addColors('faceDetails', [AccentColors.Ink])
  .addColors('glasses', [AccentColors.Ink])
  .addColors('hair', [
    HairColors.Ink,
    HairColors.Chestnut,
    HairColors.Espresso,
    HairColors.Graphite,
  ])
  // Accessories
  .addItem('accessories', 'hoop', {
    position: fromHeadOffset(percentage('1.17%'), percentage('24.22%')),
    layer: 45,
  })
  .addItem('accessories', 'jewel', {
    position: fromHeadOffset(-percentage('1.17%'), percentage('23.05%')),
    layer: 45,
  })
  .addItem('accessories', 'dot', {
    position: fromHeadOffset(percentage('1.95%'), percentage('26.56%')),
    layer: 45,
  })
  .addItem('accessories', 'earbud', {
    position: fromHeadOffset(percentage('0.78%'), percentage('20.70%')),
    layer: 45,
  })
  .setOptional('accessories')
  // Body
  .addItem('body', 'hoodie', {
    position: fromHeadOffset(-percentage('30.47%'), percentage('23.83%')),
    layer: 5,
  })
  .addItem('body', 'chapan', {
    position: fromHeadOffset(-percentage('30.86%'), percentage('26.56%')),
    layer: 5,
  })
  .addItem('body', 'chyptama', {
    position: fromHeadOffset(-percentage('30.08%'), percentage('26.95%')),
    layer: 5,
  })
  .addItem('body', 'book', {
    position: fromHeadOffset(-percentage('29.69%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'scarf', {
    position: fromHeadOffset(-percentage('29.69%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'camera', {
    position: fromHeadOffset(-percentage('29.69%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'alaToo', {
    position: fromHeadOffset(-percentage('28.52%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'skiJacket', {
    position: fromHeadOffset(-percentage('29.69%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'tumar', {
    position: fromHeadOffset(-percentage('28.91%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'shyrdak', {
    position: fromHeadOffset(-percentage('28.52%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'kokBoru', {
    position: fromHeadOffset(-percentage('29.69%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'embroideredVest', {
    position: fromHeadOffset(-percentage('28.91%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'laptop', {
    position: fromHeadOffset(-percentage('28.52%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'ranger', {
    position: fromHeadOffset(-percentage('29.69%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'komuz', {
    position: fromHeadOffset(-percentage('29.69%'), percentage('4.30%')),
    layer: 5,
  })
  .addItem('body', 'doctor', {
    position: fromHeadOffset(-percentage('28.52%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'apples', {
    position: fromHeadOffset(-percentage('28.91%'), percentage('25.00%')),
    layer: 5,
  })
  .addItem('body', 'sheepskin', {
    position: fromHeadOffset(-percentage('29.69%'), percentage('24.61%')),
    layer: 5,
  })

// Resolve the wardrobe IDs before adding the remaining layers so TypeScript
// can infer all 58 part names without exceeding its type instantiation limit.
type Wardrobe = ReturnType<typeof wardrobe.build>
const base: ThemeBuilder<
  BaseAvatarItem,
  {
    [K in AvatarPartCategory]: keyof Wardrobe[K] & string
  }
> = wardrobe

export default base
  // FaceDetails
  .addItem('faceDetails', 'calm', {
    position: fromHeadOffset(percentage('14.06%'), percentage('14.45%')),
    layer: 20,
  })
  .addItem('faceDetails', 'smile', {
    position: fromHeadOffset(percentage('13.67%'), percentage('14.45%')),
    layer: 20,
  })
  .addItem('faceDetails', 'laugh', {
    position: fromHeadOffset(percentage('13.67%'), percentage('15.63%')),
    layer: 20,
  })
  .addItem('faceDetails', 'smirk', {
    position: fromHeadOffset(percentage('11.72%'), percentage('13.67%')),
    layer: 20,
  })
  .addItem('faceDetails', 'kind', {
    position: fromHeadOffset(percentage('10.16%'), percentage('10.55%')),
    layer: 20,
  })
  .addItem('faceDetails', 'wise', {
    position: fromHeadOffset(percentage('9.38%'), percentage('11.33%')),
    layer: 20,
  })
  .addItem('faceDetails', 'grin', {
    position: fromHeadOffset(percentage('14.06%'), percentage('14.84%')),
    layer: 20,
  })
  .addItem('faceDetails', 'wink', {
    position: fromHeadOffset(percentage('13.67%'), percentage('14.84%')),
    layer: 20,
  })
  .addItem('faceDetails', 'serene', {
    position: fromHeadOffset(percentage('9.38%'), percentage('13.28%')),
    layer: 20,
  })
  .addItem('faceDetails', 'joy', {
    position: fromHeadOffset(percentage('10.16%'), percentage('13.28%')),
    layer: 20,
  })
  .addItem('faceDetails', 'gentle', {
    position: fromHeadOffset(percentage('10.94%'), percentage('13.67%')),
    layer: 20,
  })
  .addItem('faceDetails', 'bright', {
    position: fromHeadOffset(percentage('9.77%'), percentage('12.89%')),
    layer: 20,
  })
  .addItem('faceDetails', 'confident', {
    position: fromHeadOffset(percentage('10.55%'), percentage('13.67%')),
    layer: 20,
  })
  .addItem('faceDetails', 'open', {
    position: fromHeadOffset(percentage('9.77%'), percentage('12.89%')),
    layer: 20,
  })
  .addItem('faceDetails', 'glance', {
    position: fromHeadOffset(percentage('10.55%'), percentage('13.67%')),
    layer: 20,
  })
  // Glasses
  .addItem('glasses', 'round', {
    position: fromHeadOffset(percentage('1.17%'), percentage('15.23%')),
    layer: 40,
  })
  .addItem('glasses', 'square', {
    position: fromHeadOffset(percentage('0.00%'), percentage('15.63%')),
    layer: 40,
  })
  .addItem('glasses', 'shades', {
    position: fromHeadOffset(-percentage('0.78%'), percentage('15.23%')),
    layer: 40,
  })
  .addItem('glasses', 'frames', {
    position: fromHeadOffset(-percentage('0.78%'), percentage('15.23%')),
    layer: 40,
  })
  .setOptional('glasses')
  // Hair
  .addItem('hair', 'crop', {
    position: fromHeadOffset(-percentage('0.78%'), -percentage('1.95%')),
    layer: 30,
  })
  .addItem('hair', 'sidePart', {
    position: fromHeadOffset(-percentage('2.73%'), -percentage('5.47%')),
    layer: 30,
  })
  .addItem('hair', 'bun', {
    position: fromHeadOffset(-percentage('12.89%'), -percentage('16.80%')),
    layer: 30,
  })
  .addItem('hair', 'curls', {
    position: fromHeadOffset(-percentage('8.20%'), -percentage('10.94%')),
    layer: 30,
  })
  .addItem('hair', 'braids', {
    position: fromHeadOffset(-percentage('6.25%'), -percentage('5.08%')),
    layer: 30,
  })
  .addItem('hair', 'ponytail', {
    position: fromHeadOffset(-percentage('17.97%'), -percentage('5.08%')),
    layer: 30,
  })
  .addItem('hair', 'bob', {
    position: fromHeadOffset(-percentage('7.81%'), -percentage('3.91%')),
    layer: 30,
  })
  .addItem('hair', 'fringe', {
    position: fromHeadOffset(-percentage('4.30%'), -percentage('5.86%')),
    layer: 30,
  })
  .addItem('hair', 'akKalpak', {
    position: fromHeadOffset(-percentage('7.81%'), -percentage('21.88%')),
    layer: 30,
  })
  .addItem('hair', 'feltKalpak', {
    position: fromHeadOffset(-percentage('8.98%'), -percentage('20.70%')),
    layer: 30,
  })
  .addItem('hair', 'featherTebetey', {
    position: fromHeadOffset(-percentage('7.03%'), -percentage('20.70%')),
    layer: 30,
  })
  .addItem('hair', 'tebetey', {
    position: fromHeadOffset(-percentage('8.20%'), -percentage('16.41%')),
    layer: 30,
  })
  .addItem('hair', 'bishkekCap', {
    position: fromHeadOffset(-percentage('2.73%'), -percentage('8.20%')),
    layer: 30,
  })
  .addItem('hair', 'kerchief', {
    position: fromHeadOffset(-percentage('17.97%'), -percentage('8.98%')),
    layer: 30,
  })
  .addItem('hair', 'beanie', {
    position: fromHeadOffset(-percentage('5.08%'), -percentage('8.98%')),
    layer: 30,
  })
  .addItem('hair', 'bucketHat', {
    position: fromHeadOffset(-percentage('9.38%'), -percentage('7.81%')),
    layer: 30,
  })
  // Head
  .addItem('head', 'standard', {
    position: fromHeadOffset(percentage('0%'), percentage('0%')),
    layer: 10,
  })
