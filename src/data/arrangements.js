// Concept content. Replace with the real catalogue (and prices) for a real business.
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
  { id: 'moonrise', name: 'Moonrise', occasion: 'Everyday', seed: 11, colors: [palette.cream, palette.lilac],
    note: 'Soft creams and lilac for a table that needs a calm centre.' },
  { id: 'first-light', name: 'First Light', occasion: 'Celebration', seed: 23, colors: [palette.amber, palette.coral, palette.cream],
    note: 'Warm amber and coral for birthdays and good news.' },
  { id: 'still-water', name: 'Still Water', occasion: 'Sympathy', seed: 37, colors: [palette.cream, palette.sky],
    note: 'A quiet mix of cream and pale blue, made to say we are thinking of you.' },
  { id: 'wild-hedge', name: 'Wild Hedge', occasion: 'Everyday', seed: 41, colors: [palette.pink, palette.lilac, palette.sky],
    note: 'Loose and untamed, as if picked on a walk home.' },
  { id: 'lantern', name: 'Lantern', occasion: 'Celebration', seed: 53, colors: [palette.pink, palette.amber],
    note: 'Bright pink and gold that holds its own in a busy room.' },
  { id: 'vow', name: 'Vow', occasion: 'Weddings', seed: 67, colors: [palette.cream, palette.coral],
    note: 'A hand-tied bridal shape in cream and blush.' },
];
