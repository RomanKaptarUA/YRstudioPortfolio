// url потрібна для повних адрес у прев'ю посилань
export const site = { name: 'YRstudio', url: 'https://yrstudioportfolio.pages.dev' };

// Пункти меню. slug пишеться в полі category проєкту.
export const categories = [
  { slug: '2d', label: { uk: 'Сайти', ru: 'Сайты', en: 'Websites', ms: 'Laman web' } },
  { slug: '3d', label: { uk: '3D-сайти', ru: '3D-сайты', en: '3D websites', ms: 'Laman web 3D' } },
  {
    slug: 'telegram-bots',
    label: { uk: 'Telegram-боти', ru: 'Telegram-боты', en: 'Telegram bots', ms: 'Bot Telegram' },
  },
];

// Роботи на головній: назви файлів проєктів
export const featured = {
  slug: 'featured',
  label: { uk: 'Вибрані роботи', ru: 'Избранные работы', en: 'Selected works', ms: 'Karya pilihan' },
  projects: ['apartment-concept', 'car-service', 'nmt-mentor-bot'],
};

export const findCategory = (slug) => categories.find((c) => c.slug === slug);

// Контакти в кутку сайту: [тип, значення]. Типи: phone, whatsapp, email, telegram, instagram, tiktok (імена без @)
// Третє значення: чий контакт (необов'язково)
const roma = { uk: 'Рома', ru: 'Рома', en: 'Roma', ms: 'Roma' };
const yura = { uk: 'Юра', ru: 'Юра', en: 'Yura', ms: 'Yura' };
const contacts = [
  ['telegram', 'Roman_Kptr', roma],
  ['whatsapp', '+60 19 788 6077', yura],
  ['phone', '+60 19 788 6077', yura],
  ['email', 'yuriy.hlukhaniuk@gmail.com'],
  ['email', 'romankaptar82@gmail.com'],
];

const contactUrls = {
  phone: (value) => `tel:${value.replace(/[^+\d]/g, '')}`,
  whatsapp: (value) => `https://wa.me/${value.replace(/\D/g, '')}`,
  email: (value) => `mailto:${value}`,
  telegram: (value) => `https://t.me/${value}`,
  instagram: (value) => `https://www.instagram.com/${value}`,
  tiktok: (value) => `https://www.tiktok.com/@${value}`,
};

// Контакти одного типу стоять в одному блоці
const contactTypes = [...new Set(contacts.map(([type]) => type))];
export const studioContacts = contactTypes.map((type) => ({
  type,
  links: contacts
    .filter((contact) => contact[0] === type)
    .map(([, value, who = '']) => ({
      who,
      text: ['phone', 'whatsapp', 'email'].includes(type) ? value : `@${value}`,
      url: contactUrls[type](value),
    })),
}));
