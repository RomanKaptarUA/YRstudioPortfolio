import { Router } from 'express';
import { contacts, findProject, projects } from '../data/content.js';

const router = Router();

router.get('/', (req, res) => {
  res.render('pages/home', { title: '', projects, contacts });
});

router.get('/projects/:slug', (req, res, next) => {
  const project = findProject(req.params.slug);
  if (!project) return next();
  res.render('pages/project', { title: project.title, project });
});

export default router;
