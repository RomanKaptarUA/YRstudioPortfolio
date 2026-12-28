export const site = { name: 'YRstudio' };

// Пункти меню. slug пишеться в полі category проєкту.
export const categories = [
  { slug: '2d', label: '2D' },
  { slug: '3d', label: '3D' },
  { slug: 'telegram-bots', label: 'Telegram Bots' },
];

export const findCategory = (slug) => categories.find((c) => c.slug === slug);

// Контакти в кутку сайту: [тип, значення]. Типи: phone, whatsapp, email, telegram, instagram, tiktok (імена без @)
const contacts = [
  ['phone', '+60 19 788 6077'],
  ['whatsapp', '+60 19 788 6077'],
  ['email', 'romankaptar82@gmail.com'],
  ['email', 'romankaptar10@icloud.com'],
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
    .map(([, value]) => ({
      text: ['phone', 'whatsapp', 'email'].includes(type) ? value : `@${value}`,
      url: contactUrls[type](value),
    })),
}));
