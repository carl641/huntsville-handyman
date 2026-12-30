/*
 * when.js — wording that depends on which Alabama licenses the business holds.
 *
 * The switches are in src/site.config.js under `licensedWork`. In a content file:
 *
 *   plumbing('text when the switch is on', 'text when it is off')
 *   locks(['a whole list entry'])            left out entirely when the switch is off
 *
 * tidy() then drops whatever was left out. To check both versions of the site
 * without touching the config:  node build.js --check --all-on   (or --all-off)
 */
import config from '../site.config.js';

const force = process.argv.includes('--all-on') ? true : process.argv.includes('--all-off') ? false : null;
export const SKIP = Symbol('left out');
/** Is this kind of work switched on? Names are the keys of `licensedWork`. */
export const isOn = (name) => (force === null ? config.licensedWork[name] === true : force);
const gate = (name) => (yes, no = SKIP) => (isOn(name) ? yes : no);

export const fans = gate('fansAndLights');               // ceiling fans and light fixtures
export const electrical = gate('switchesAndOutlets');     // switches, outlets, smart switches, hard-wired alarms
export const cameras = gate('doorbellsAndCameras');       // video doorbells and security cameras
export const locks = gate('locks');                       // deadbolts, keyed knobs, smart locks
export const plumbing = gate('plumbing');                 // pulling a toilet, opening a trap, replacing a disposal

/** A copy of `v` without anything a switch left out. */
export function tidy(v) {
  if (Array.isArray(v)) return v.filter((x) => x !== SKIP).map(tidy);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).filter(([, x]) => x !== SKIP).map(([k, x]) => [k, tidy(x)]));
  return v;
}
