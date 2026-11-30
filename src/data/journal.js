import { photos } from './photos.js';

export const articles = [
  {
    slug: 'keep-cut-flowers-fresh',
    title: 'How to keep cut flowers fresh',
    kind: 'Care',
    intro: 'A few small habits help a bouquet last longer.',
    photo: photos.care,
    sections: [
      ['Start clean', 'Wash the vase before you use it. Bacteria in the water can block stems and shorten the life of the flowers.'],
      ['Trim the stems', 'Cut a little off each stem at an angle with a sharp blade, then put the flowers straight into water.'],
      ['Clear the waterline', 'Remove any leaves that would sit under water, because they rot quickly.'],
      ['Refresh often', 'Change the water every couple of days and trim the stems again when you do.'],
      ['Choose a cool spot', 'Keep the vase away from direct sun, heat and ripening fruit.'],
    ],
  },
  {
    slug: 'choosing-for-an-occasion',
    title: 'Choosing flowers for an occasion',
    kind: 'Guide',
    intro: 'Begin with the feeling you want to send, then pick colours and shape.',
    photo: photos.occasion,
    sections: [
      ['Name the feeling', 'Celebration, comfort and thanks each call for a different mood. Decide that first.'],
      ['Let colour speak', 'Warm tones tend to feel lively. Creams and cool tones tend to feel calm. Meanings differ between cultures and families, so ask if you are unsure.'],
      ['Think about the room', 'Tall arrangements suit entrances. Low ones let people see each other across a table.'],
      ['Check for sensitivities', 'Ask about allergies and strong scents. Some flowers, including true lilies, are dangerous to cats.'],
    ],
  },
  {
    slug: 'why-seasonal',
    title: 'Why we design around the season',
    kind: 'Studio notes',
    intro: 'Letting the season lead changes how a bouquet is planned.',
    photo: photos.seasonal,
    sections: [
      ['Start with what is good now', 'Instead of fixing every stem in advance, we choose a mood and palette, then pick the flowers that look their best that week.'],
      ['Expect variation', 'Two bouquets with the same name will not be identical. The colours and shape stay true while the stems change.'],
      ['Plan ahead for must-haves', 'If one flower matters to you, tell us early so we can check whether it will be available.'],
    ],
  },
];
