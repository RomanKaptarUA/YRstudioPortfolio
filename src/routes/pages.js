import { Router } from 'express';
import { findPerson } from '../data/people/index.js';

const router = Router();

router.get('/', (req, res) => {
  res.render('pages/home', { title: 'Головна' });
});

router.get('/:person', (req, res, next) => {
  const person = findPerson(req.params.person);
  if (!person) return next();
  res.render('pages/person', { title: person.name, person });
});

router.get('/:person/:project', (req, res, next) => {
  const person = findPerson(req.params.person);
  const project = person?.projects.find((p) => p.slug === req.params.project);
  if (!project) return next();
  res.render('pages/project', { title: project.title, person, project });
});

export default router;
