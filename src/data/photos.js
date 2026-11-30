// Sample photos from Unsplash, used under the free Unsplash License
// (https://unsplash.com/license). They are loaded from Unsplash's image server.
// For a real florist, replace them with photos of the shop's own work.
const photo = (id, by, page, alt) => ({ id: `photo-${id}`, by, page: `https://unsplash.com/photos/${page}`, alt });

export const photos = {
  moonrise: photo('1487530811176-3780de880c2d', 'Annie Spratt', 'bouquet-of-of-roses-01Wa3tPoQQ8',
    'Bouquet of cream roses, plum berries and silvery leaves'),
  firstLight: photo('1572454591674-2739f30d8c40', 'Angelina Jollivet',
    'pink-beige-and-red-flower-bouquet-in-clear-glass-vase-mNEpmNiFdXs',
    'Peach and coral roses with dark foliage in a glass vase'),
  stillWater: photo('1523694576729-dc99e9c0f9b4', 'jessie daniella',
    'person-holding-beige-and-white-flower-bouquet-aiNU4cA4UzQ',
    'Hand holding white roses and pale blue blooms wrapped in brown paper'),
  wildHedge: photo('1782647862359-9feecdd97933', 'Natalie Kinnear',
    'a-vibrant-bouquet-of-colorful-flowers-against-a-white-background-wxXLoKVkgWY',
    'Loose bunch of pink, lilac and white garden flowers'),
  lantern: photo('1778101410311-6cca527142d6', 'RP C O N C I E R G E',
    'a-vibrant-bouquet-of-sunflowers-roses-and-hydrangeas-H4HlMihSxs4',
    'Tall arrangement of sunflowers, orange roses and pink hydrangea'),
  vow: photo('1525258946800-98cfd641d0de', 'Tom The Photographer',
    'woman-holding-white-and-pink-rose-flower-bouquet-8yPA6ZYq0-s',
    'Bride holding a bouquet of blush and white roses'),
  weddings: photo('1595467959554-9ffcbf37f10f', 'nikki gibson', 'white-and-green-flower-bouquet-UQl_-yabQiA',
    'Bride holding a white and green bouquet with eucalyptus'),
  about: photo('1485754857203-23ffa89c37d2', 'Annie Spratt', 'assorted-color-petaled-flowers-ch_qHuYubI8',
    'White, red and orange flowers against a dark background'),
  care: photo('1561181286-d3fee7d55364', 'Uljana Borodina',
    'pink-petaled-flower-centerpiece-in-clear-glass-vase-NFj6pEUdmpY',
    'Pink tulips in a clear glass vase of water'),
  occasion: photo('1533616688419-b7a585564566', 'Christie Kim', 'red-flower-arrangement-on-white-table-0IsBu45B3T8',
    'Orange roses, tulips and snapdragons in a vase'),
  seasonal: photo('1531120364508-a6b656c3e78d', 'Niklas Ohlrogge', 'assorted-color-flowers-on-brown-wood-74QmIJDTD-c',
    'Mixed bunch with a sunflower, daisies and blue blooms'),
};
