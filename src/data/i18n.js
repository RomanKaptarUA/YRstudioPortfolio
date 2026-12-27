// Мови сайту. code — код мови, label — напис на перемикачі.
export const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ru', label: 'RUS', name: 'Русский' },
  { code: 'uk', label: 'UA', name: 'Українська' },
];
export const defaultLanguage = 'uk';

// Тексти інтерфейсу
const texts = {
  tagline: { uk: 'Портфоліо студії', ru: 'Портфолио студии', en: 'Studio portfolio' },
  description: { uk: 'Роботи студії YRstudio.', ru: 'Работы студии YRstudio.', en: 'Works by YRstudio.' },
  skip: { uk: 'Перейти до вмісту', ru: 'Перейти к содержимому', en: 'Skip to content' },
  language: { uk: 'Мова', ru: 'Язык', en: 'Language' },
  menu: { uk: 'Типи робіт', ru: 'Типы работ', en: 'Types of work' },
  allWorks: { uk: 'Усі роботи', ru: 'Все работы', en: 'All works' },
  showAll: { uk: 'Показати всі', ru: 'Показать все', en: 'Show all' },
  empty: { uk: 'Тут поки немає робіт.', ru: 'Здесь пока нет работ.', en: 'No works here yet.' },
  contacts: { uk: 'Контакти', ru: 'Контакты', en: 'Contacts' },
  back: { uk: 'Назад', ru: 'Назад', en: 'Back' },
  openSite: { uk: 'Відкрити сайт', ru: 'Открыть сайт', en: 'Open website' },
  home: { uk: 'На головну', ru: 'На главную', en: 'Go to homepage' },
  notFoundTitle: { uk: 'Сторінку не знайдено', ru: 'Страница не найдена', en: 'Page not found' },
  notFoundText: { uk: 'Такої сторінки немає.', ru: 'Такой страницы нет.', en: 'This page does not exist.' },
  errorTitle: { uk: 'Помилка', ru: 'Ошибка', en: 'Error' },
  errorText: {
    uk: 'Щось пішло не так. Спробуйте пізніше.',
    ru: 'Что-то пошло не так. Попробуйте позже.',
    en: 'Something went wrong. Please try again later.',
  },
};

// Значення може бути рядком (однаковий для всіх мов) або { uk, ru, en }.
// Якщо перекладу немає, показується українська, а без неї — будь-яка наявна.
export function translate(value, language) {
  if (value === null || typeof value !== 'object') return value ?? '';
  return value[language] || value[defaultLanguage] || Object.values(value).find(Boolean) || '';
}

const codes = languages.map((l) => l.code);

// Спершу збережений вибір, потім мова браузера
function detect(req) {
  const saved = /(?:^|;\s*)lang=([a-z]+)/.exec(req.headers.cookie ?? '')?.[1];
  if (codes.includes(saved)) return saved;
  return req.acceptsLanguages(defaultLanguage, ...codes) || defaultLanguage;
}

// Додає в шаблони lang, t('ключ') для інтерфейсу і tr(значення) для даних
export function i18n(req, res, next) {
  const lang = detect(req);
  res.locals.lang = lang;
  res.locals.languages = languages;
  res.locals.t = (key) => translate(texts[key], lang);
  res.locals.tr = (value) => translate(value, lang);
  next();
}
