# YRstudioPortfolio

Спільне портфоліо Роми та Юри на Node.js (Express + EJS).

## Запуск

Потрібен Node.js 20 або новіший.

```bash
npm install
npm run dev
```

Сайт відкриється на http://localhost:3000. Для продакшену: `npm start`. Порт змінюється змінною `PORT`.

## Хто що редагує

| Папка | Хто редагує |
| --- | --- |
| `people/roma/` | Тільки Рома |
| `people/yura/` | Тільки Юра |
| `src/`, `views/`, `public/`, `package.json` | Спільне: спершу домовтеся, хто змінює |

У кожного в папці:

```
profile.js     ім'я, опис, навички, контакти
projects/      один файл = один проєкт
images/        фото
```

**Новий проєкт:** скопіюйте `project-1.js` у своїй папці `projects/`, назвіть файл латиницею (`my-shop.js` відкриється як `/roma/my-shop`) і заповніть. Він сам з'явиться на головній та на вашій сторінці.

**Фото:** `people/roma/images/photo.jpg` вказуйте як `/images/roma/photo.jpg`.

## Як працювати з Git без конфліктів

Не працюйте прямо в `main`. Для кожної зміни створюйте гілку зі своїм ім'ям:

```bash
git switch main
git pull
git switch -c roma/new-project     # Юра: yura/new-project

# ...зміни...

git add people/roma                # Юра: people/yura
git commit -m "Add new project"
git push -u origin HEAD
```

Потім створіть pull request на GitHub і змерджіть його в `main`. Для наступної зміни почніть знову з `git switch main` і `git pull`.

## Спільний код

```
src/
  server.js          запуск сервера
  app.js             налаштування Express
  routes/pages.js    маршрути
  data/site.js       назва та опис сайту
  data/people.js     автоматично збирає дані з people/
views/               шаблони сторінок
public/              стилі та скрипти
```
