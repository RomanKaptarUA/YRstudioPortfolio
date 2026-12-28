import { Router } from 'express';
import { contacts, findProject, projects } from '../data/content.js';
import { categories, featured, findCategory } from '../data/site.js';

const router = Router();

// Проєкти всіх вкладок є на кожній сторінці, щоб показувати їх під час наведення
const panels = categories.map(({ slug, label }) => ({
  slug,
  label,
  projects: projects.filter((p) => p.category === slug),
}));

const featuredPanel = {
  ...featured,
  projects: featured.projects.map((slug) => {
    const project = findProject(slug);
    if (!project) throw new Error(`src/data/site.js: у featured немає проєкту "${slug}".`);
    return project;
  }),
  others: projects.filter((p) => !featured.projects.includes(p.slug)),
};

router.get('/', (req, res) => {
  res.render('pages/home', { title: '', current: '', panels: [featuredPanel, ...panels], contacts });
});

router.get('/works/:category', (req, res, next) => {
  const category = findCategory(req.params.category);
  if (!category) return next();
  res.render('pages/home', { title: res.locals.tr(category.label), current: category.slug, panels, contacts });
});

router.get('/projects/:slug', (req, res, next) => {
  const project = findProject(req.params.slug);
  if (!project) return next();
  const { tr } = res.locals;
  res.render('pages/project', { title: tr(project.title), description: tr(project.summary), project });
});

export default router;
