import personY from './person-y.js';
import personR from './person-r.js';

export const people = [personY, personR];

export const findPerson = (slug) => people.find((p) => p.slug === slug);
