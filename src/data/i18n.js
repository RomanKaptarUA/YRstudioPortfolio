// Мови сайту. code — код мови, label — напис на перемикачі.
export const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ru', label: 'RUS', name: 'Русский' },
  { code: 'uk', label: 'UA', name: 'Українська' },
  { code: 'ms', label: 'MY', name: 'Bahasa Melayu' },
];
export const defaultLanguage = 'en';

// Тексти інтерфейсу
const texts = {
  tagline: {
    uk: 'Робимо сайти, 3D-презентації та Telegram-ботів для бізнесу',
    ru: 'Делаем сайты, 3D-презентации и Telegram-ботов для бизнеса',
    en: 'We build websites, 3D presentations and Telegram bots for business',
    ms: 'Kami membina laman web, persembahan 3D dan bot Telegram untuk perniagaan',
  },
  description: {
    uk: 'YRstudio робить сайти для бізнесу, інтерактивні 3D-презентації та Telegram-ботів. Перегляньте роботи й обговоріть свій проєкт у Telegram.',
    ru: 'YRstudio делает сайты для бизнеса, интерактивные 3D-презентации и Telegram-ботов. Посмотрите работы и обсудите свой проект в Telegram.',
    en: 'YRstudio builds business websites, interactive 3D presentations and Telegram bots. See our work and discuss your project in Telegram.',
    ms: 'YRstudio membina laman web perniagaan, persembahan 3D interaktif dan bot Telegram. Lihat karya kami dan bincangkan projek anda di Telegram.',
  },
  discuss: { uk: 'Обговорити проєкт', ru: 'Обсудить проект', en: 'Discuss a project', ms: 'Bincangkan projek' },
  hello: {
    uk: 'Добрий день! Хочу обговорити проєкт.',
    ru: 'Здравствуйте! Хочу обсудить проект.',
    en: 'Hello! I would like to discuss a project.',
    ms: 'Helo! Saya ingin membincangkan projek.',
  },
  close: { uk: 'Закрити', ru: 'Закрыть', en: 'Close', ms: 'Tutup' },
  screenshot: { uk: 'Скриншот проєкту', ru: 'Скриншот проекта', en: 'Project screenshot', ms: 'Tangkapan skrin projek' },
  skip: { uk: 'Перейти до вмісту', ru: 'Перейти к содержимому', en: 'Skip to content', ms: 'Langkau ke kandungan' },
  language: { uk: 'Мова', ru: 'Язык', en: 'Language', ms: 'Bahasa' },
  menu: { uk: 'Типи робіт', ru: 'Типы работ', en: 'Types of work', ms: 'Jenis karya' },
  ourProjects: { uk: 'Наші проєкти', ru: 'Наши проекты', en: 'Our projects', ms: 'Projek kami' },
  otherWorks: { uk: 'Інші роботи', ru: 'Другие работы', en: 'More works', ms: 'Karya lain' },
  seeMore: { uk: 'Показати ще', ru: 'Показать ещё', en: 'See more', ms: 'Lihat lagi' },
  empty: { uk: 'Тут поки немає робіт.', ru: 'Здесь пока нет работ.', en: 'No works here yet.', ms: 'Belum ada karya di sini.' },
  contacts: { uk: 'Контакти', ru: 'Контакты', en: 'Contacts', ms: 'Hubungi kami' },
  phone: { uk: 'Телефон', ru: 'Телефон', en: 'Phone', ms: 'Telefon' },
  email: { uk: 'Пошта', ru: 'Почта', en: 'Email', ms: 'E-mel' },
  whatsapp: 'WhatsApp',
  telegram: 'Telegram',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  back: { uk: 'Назад', ru: 'Назад', en: 'Back', ms: 'Kembali' },
  openSite: { uk: 'Відкрити сайт', ru: 'Открыть сайт', en: 'Open website', ms: 'Buka laman web' },
  openBot: { uk: 'Відкрити в Telegram', ru: 'Открыть в Telegram', en: 'Open in Telegram', ms: 'Buka di Telegram' },
  home: { uk: 'На головну', ru: 'На главную', en: 'Go to homepage', ms: 'Ke laman utama' },
  notFoundTitle: { uk: 'Сторінку не знайдено', ru: 'Страница не найдена', en: 'Page not found', ms: 'Halaman tidak ditemui' },
  notFoundText: { uk: 'Такої сторінки немає.', ru: 'Такой страницы нет.', en: 'This page does not exist.', ms: 'Halaman ini tidak wujud.' },
  errorTitle: { uk: 'Помилка', ru: 'Ошибка', en: 'Error', ms: 'Ralat' },
  errorText: {
    uk: 'Щось пішло не так. Спробуйте пізніше.',
    ru: 'Что-то пошло не так. Попробуйте позже.',
    en: 'Something went wrong. Please try again later.',
    ms: 'Ada masalah berlaku. Sila cuba lagi nanti.',
  },
};

// Значення може бути рядком (однаковий для всіх мов) або { uk, ru, en, ms }.
// Якщо перекладу немає, показується англійська, а без неї — будь-яка наявна.
export function translate(value, language) {
  if (value === null || typeof value !== 'object') return value ?? '';
  return value[language] || value[defaultLanguage] || Object.values(value).find(Boolean) || '';
}

const codes = languages.map((l) => l.code);

// Мова сторінки: 1) вибір перемикачем (public/js/lang.js), 2) країна UA, 3) українська мова браузера,
// 4) англійська. Визначену мову ніде не зберігаємо, щоб не сплутати її з вибором людини.
// На Cloudflare цю саму функцію викликає functions/_middleware.js.
export function detectLanguage({ cookie, country, acceptLanguage }) {
  const saved = /(?:^|;\s*)language=([a-z]+)/.exec(cookie ?? '')?.[1];
  if (codes.includes(saved)) return saved;
  if (country === 'UA' || /^\s*uk\b/i.test(acceptLanguage ?? '')) return 'uk';
  return defaultLanguage;
}

// Додає в шаблони lang, t('ключ') для інтерфейсу і tr(значення) для даних
export function i18n(req, res, next) {
  const lang = detectLanguage({
    cookie: req.headers.cookie,
    country: req.headers['cf-ipcountry'], // локально країни немає
    acceptLanguage: req.headers['accept-language'],
  });
  res.locals.lang = lang;
  res.locals.languages = languages;
  res.locals.t = (key) => translate(texts[key], lang);
  res.locals.tr = (value) => translate(value, lang);
  next();
}
