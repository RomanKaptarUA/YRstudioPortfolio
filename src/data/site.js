export const site = { name: 'YRstudio' };

// Пункти меню. slug пишеться в полі category проєкту.
export const categories = [
  { slug: '2d', label: '2D' },
  { slug: '3d', label: '3D' },
  { slug: 'houses', label: { uk: 'Хати', ru: 'Дома', en: 'Houses' } },
  { slug: 'cars', label: { uk: 'Авто', ru: 'Авто', en: 'Cars' } },
];

export const findCategory = (slug) => categories.find((c) => c.slug === slug);
