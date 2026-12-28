export const site = { name: 'YRstudio' };

// Пункти меню. slug пишеться в полі category проєкту.
export const categories = [
  { slug: '2d', label: '2D' },
  { slug: '3d', label: '3D' },
  { slug: 'houses', label: { uk: 'Дім', ru: 'Дома', en: 'Houses' } },
];

export const findCategory = (slug) => categories.find((c) => c.slug === slug);
