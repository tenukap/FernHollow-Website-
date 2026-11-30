// Concept content. Replace with the real catalogue (and prices) for a real business.
import { photos } from './photos.js';

// colours of the drawn flowers, matching the 3D scene
export const palette = {
  cream: '#ffe6c7',
  pink: '#ff9ecc',
  lilac: '#bd9eff',
  sky: '#85e0ff',
  amber: '#ffc76b',
  coral: '#ffb3b3',
};

export const occasions = ['All', 'Everyday', 'Celebration', 'Sympathy', 'Weddings'];

export const arrangements = [
  { id: 'moonrise', name: 'Moonrise', occasion: 'Everyday', photo: photos.moonrise,
    note: 'Cream roses, plum berries and silvery leaves for a table that needs a calm centre.' },
  { id: 'first-light', name: 'First Light', occasion: 'Celebration', photo: photos.firstLight,
    note: 'Peach and coral roses with deep foliage for birthdays and good news.' },
  { id: 'still-water', name: 'Still Water', occasion: 'Sympathy', photo: photos.stillWater,
    note: 'White roses with a touch of pale blue, made to say we are thinking of you.' },
  { id: 'wild-hedge', name: 'Wild Hedge', occasion: 'Everyday', photo: photos.wildHedge,
    note: 'Pink, lilac and white blooms, loose and untamed, as if picked on a walk home.' },
  { id: 'lantern', name: 'Lantern', occasion: 'Celebration', photo: photos.lantern,
    note: 'Sunflowers, orange roses and pink hydrangea that hold their own in a busy room.' },
  { id: 'vow', name: 'Vow', occasion: 'Weddings', photo: photos.vow,
    note: 'A hand-tied bridal shape in blush and white with soft grey leaves.' },
];
