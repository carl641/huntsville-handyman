/*
 * The service menu, in the order it appears on the site.
 *
 * To add a service: write it in one of the services-*.js files, add its key
 * to ORDER and, if it happens somewhere you can point at, give it a marker in
 * ANCHORS in assets/js/house/scene.js.
 *
 * Pages are switched on and off in src/site.config.js, not here. Links, cards
 * and calendar entries for a page that is off disappear by themselves.
 */
import config from '../site.config.js';
import { isOn, tidy } from './when.js';
import plumbing from './services-plumbing.js';
import doorsSmart from './services-doors-smart.js';
import inside from './services-inside.js';
import around from './services-around.js';
import extras from './services-extras.js';

const ORDER = [
  'bath', 'toilet', 'drain', 'faucet', 'disposal',        // plumbing & bath
  'fixtures', 'outlets',                                  // electrical & lighting
  'door',                                                 // doors & hardware
  'alarms',                                               // home safety
  'doorbell', 'tv', 'smart',                              // smart home & mounts
  'hang', 'blinds', 'assembly', 'drywall', 'shelving', 'caulk', 'dryer',   // around the house
  'honeydo', 'commercial',                                // whole lists
];

const all = tidy([...plumbing, ...doorsSmart, ...inside, ...around, ...extras]);
const find = (key) => {
  const s = all.find((x) => x.key === key);
  if (!s) throw new Error(`services.js: no service with key "${key}"`);
  return s;
};
config.pagesOff.forEach(find);                            // catches a misspelled key

const live = [...ORDER, ...config.extras].map(find)
  .filter((s) => !config.pagesOff.includes(s.key) && (s.needs || []).every(isOn));
const liveKeys = new Set(live.map((s) => s.key));

export const services = live.map((s, i) => ({ ...s, no: i + 1, related: s.related.filter((k) => liveKeys.has(k)) }));

export const byKey = Object.fromEntries(services.map((s) => [s.key, s]));

/** Every key and slug that exists, on or off: lets the build tell "switched off" from "misspelled". */
export const known = { keys: new Set(all.map((s) => s.key)), slugs: new Set(all.map((s) => s.slug)) };

export const groups = [
  { id: 'plumbing', label: 'Plumbing & bath', long: 'Plumbing & bath' },
  { id: 'electrical', label: 'Electrical & lighting', long: 'Electrical & lighting' },
  { id: 'doors', label: 'Doors & hardware', long: 'Doors & hardware' },
  { id: 'safety', label: 'Home safety', long: 'Home safety' },
  { id: 'smart', label: 'Smart home & mounts', long: 'Smart home & mounts' },
  { id: 'around', label: 'Around the house', long: 'Around the house' },
  { id: 'lists', label: 'Whole lists', long: 'Whole lists' },
  { id: 'extras', label: 'Outdoors & more', long: 'Outdoors & more' },
].filter((g) => services.some((s) => s.group === g.id));

export default services;
