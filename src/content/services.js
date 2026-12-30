/*
 * The service menu, in the order it appears on the site.
 *
 * The order is also the order of the 3D tour on the home page: around the
 * outside of the house first, then the roof lifts for the indoor jobs.
 * To add a service: write it in services-outside.js or services-inside.js,
 * then add its key here.
 */
import outside from './services-outside.js';
import inside from './services-inside.js';

const ORDER = [
  'gutters', 'door', 'wash', 'yard', 'fence', 'deck',     // outside
  'junk', 'moving',                                       // hauling & lifting
  'tv', 'hang', 'fixtures', 'plumbing', 'drywall', 'paint', 'assembly',   // inside
  'repairs',                                              // everything else
];

const all = [...outside, ...inside];

export const services = ORDER.map((key, i) => {
  const s = all.find((x) => x.key === key);
  if (!s) throw new Error(`services.js: no service with key "${key}"`);
  return { ...s, no: i + 1 };
});

export const byKey = Object.fromEntries(services.map((s) => [s.key, s]));

export const groups = [
  { id: 'outside', label: 'Outside', long: 'Outside the house' },
  { id: 'hauling', label: 'Hauling & lifting', long: 'Hauling and heavy lifting' },
  { id: 'inside', label: 'Inside', long: 'Inside the house' },
  { id: 'general', label: 'Everything else', long: 'Everything else' },
];

export default services;
