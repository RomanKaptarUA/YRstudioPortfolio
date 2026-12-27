import { readdir } from 'node:fs/promises';

// Збирає всіх людей і їхні проєкти з папки people/.
// Назва папки = адреса людини, назва файлу = адреса проєкту.
const peopleDir = new URL('../../people/', import.meta.url);

const load = async (url) => (await import(url.href)).default;

async function loadProjects(personDir) {
  const dir = new URL('projects/', personDir);
  const files = (await readdir(dir)).filter((f) => f.endsWith('.js')).sort();
  return Promise.all(
    files.map(async (file) => ({
      ...(await load(new URL(file, dir))),
      slug: file.slice(0, -'.js'.length),
    })),
  );
}

async function loadPerson(slug) {
  const dir = new URL(`${slug}/`, peopleDir);
  const [profile, projects] = await Promise.all([
    load(new URL('profile.js', dir)),
    loadProjects(dir),
  ]);
  return { ...profile, slug, projects };
}

const entries = await readdir(peopleDir, { withFileTypes: true });

export const people = await Promise.all(
  entries.filter((e) => e.isDirectory()).map((e) => e.name).sort().map(loadPerson),
);

export const findPerson = (slug) => people.find((p) => p.slug === slug);
