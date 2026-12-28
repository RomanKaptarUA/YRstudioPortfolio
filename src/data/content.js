import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defaultLanguage, translate } from './i18n.js';
import { categories, findCategory } from './site.js';

// Збирає проєкти, контакти й зображення з папок people/<ім'я>/ в один список.
// Імена папок потрібні лише для розробки: у шаблони вони не передаються.
const peopleDir = new URL('../../people/', import.meta.url);

const load = async (url) => (await import(url.href)).default;
const visible = (files) => files.filter((file) => !file.startsWith('.'));

// Адреси спільні для всіх, тому однакові назви файлів у різних папках неможливі
function assertUnique(items, kind) {
  const owners = new Map();
  for (const { name, owner } of items) {
    if (owners.has(name)) {
      throw new Error(
        `${kind} "${name}" є і в people/${owners.get(name)}, і в people/${owner}. Перейменуйте один із файлів.`,
      );
    }
    owners.set(name, owner);
  }
}

const imageUrl = (file) => (file ? `/images/${encodeURIComponent(path.posix.basename(file))}` : '');

function toProject(data, slug, owner) {
  if (data.category && !findCategory(data.category)) {
    const allowed = categories.map((c) => c.slug).join(', ');
    throw new Error(
      `people/${owner}/projects/${slug}.js: невідома category "${data.category}". Можна: ${allowed}.`,
    );
  }
  return {
    title: data.title,
    summary: data.summary ?? '',
    description: data.description ?? '',
    tags: data.tags ?? [],
    link: data.link ?? '',
    year: data.year ?? null,
    order: data.order ?? Infinity,
    category: data.category ?? '',
    image: imageUrl(data.image),
    cover: imageUrl(data.cover || data.image),
    alt: data.alt ?? '', // що на картинці картки
    imageAlt: data.cover ? '' : (data.alt ?? ''),
    slug,
  };
}

async function loadPerson(owner) {
  const dir = new URL(`${owner}/`, peopleDir);
  const projectsDir = new URL('projects/', dir);
  const imagesDir = new URL('images/', dir);
  const [profile, projectFiles, imageFiles] = await Promise.all([
    load(new URL('profile.js', dir)),
    readdir(projectsDir),
    readdir(imagesDir),
  ]);
  const slugs = projectFiles.filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -'.js'.length));
  return {
    owner,
    slugs,
    contacts: profile.contacts ?? [],
    imagesPath: fileURLToPath(imagesDir),
    imageFiles: visible(imageFiles),
    projects: await Promise.all(
      slugs.map(async (slug) => toProject(await load(new URL(`${slug}.js`, projectsDir)), slug, owner)),
    ),
  };
}

const entries = await readdir(peopleDir, { withFileTypes: true });
const people = await Promise.all(
  entries.filter((e) => e.isDirectory()).map((e) => loadPerson(e.name)),
);

assertUnique(people.flatMap((p) => p.slugs.map((name) => ({ name, owner: p.owner }))), 'Проєкт');
assertUnique(people.flatMap((p) => p.imageFiles.map((name) => ({ name, owner: p.owner }))), 'Зображення');

// Спершу нові, далі за order і назвою: порядок не залежить від автора
export const projects = people
  .flatMap((p) => p.projects)
  .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || (a.order < b.order ? -1 : a.order > b.order ? 1 : 0) || translate(a.title, defaultLanguage).localeCompare(translate(b.title, defaultLanguage), defaultLanguage));

export const contacts = people.flatMap((p) => p.contacts);
export const imageDirs = people.map((p) => p.imagesPath);
export const findProject = (slug) => projects.find((p) => p.slug === slug);
