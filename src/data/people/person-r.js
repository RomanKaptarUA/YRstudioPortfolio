// TODO: замініть приклади на справжні дані
export default {
  slug: 'person-r', // адреса сторінки: /person-r
  name: 'Ім’я R',
  role: 'Спеціалізація',
  bio: 'Коротка розповідь про себе.',
  photo: '', // напр. '/images/person-r/photo.jpg'
  skills: ['Навичка 1', 'Навичка 2', 'Навичка 3'],
  contacts: [
    // { label: 'GitHub', url: 'https://github.com/...' },
    // { label: 'Email', url: 'mailto:...' },
  ],
  projects: [
    {
      slug: 'project-1', // адреса: /person-r/project-1
      title: 'Проєкт 1',
      summary: 'Одне речення про проєкт.',
      description: 'Детальний опис: завдання, рішення, результат.',
      image: '', // напр. '/images/person-r/project-1.jpg'
      tags: ['Тег'],
      link: '', // посилання на готовий проєкт
    },
  ],
};
