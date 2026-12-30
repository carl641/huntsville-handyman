/*
 * Copy for the home page and the bits reused on About and Contact.
 * Text may use **bold** and [links](/root-relative/path/).
 *
 * The "standards" and "steps" are promises to customers. Edit them to match
 * how the business actually runs before the site goes live.
 */
import { cameras, electrical, fans, locks, plumbing, SKIP, tidy } from './when.js';

export default tidy({
  hero: {
    kicker: 'Handyman · Huntsville, Alabama',
    // The H1. The second line is set in the accent colour.
    title: ['Huntsville handyman.', 'One visit, the whole list.'],
    lead: 'Sticking doors, running toilets, drywall, blinds, the TV still in its box. We do the small and medium jobs in Huntsville, Madison and Madison County homes: too small for a contractor, too much for a Saturday.',
    hint: 'Scroll the list. The house shows where each job happens.',
  },

  // How a job goes, counted down like a launch.
  steps: [
    ['T–3', 'Send the list', 'Text a few photos and a line about each job, or call. Tell us your neighborhood or ZIP code.'],
    ['T–2', 'Get a number', 'You get a price for the visit before anything is scheduled. If part of the list needs another trade, you hear it now, not on the day.'],
    ['T–1', 'We show up', 'With the tools and materials for your list. If we open something up and find a surprise, we stop and show you before the price changes.'],
    ['T–0', 'Walk it together', 'Every item gets checked off with you. The mess leaves with us, and anything we couldn’t finish comes with a reason and a next step.'],
  ],

  // What North Alabama does to a house, and the jobs that follow from it.
  conditions: [
    {
      stat: '50+ in.',
      unit: 'of rain a year',
      h: 'It rains hard here',
      p: 'Much of it arrives in bursts. Water sheets across the clay, blows in under thresholds and finds the bottom of every door frame and every gap in the caulk.',
      links: ['door', 'caulk'],
    },
    {
      stat: 'Red clay',
      unit: 'shrinks and swells',
      h: 'The ground moves',
      p: 'Clay soil swells when it is wet and shrinks when it dries, and houses ride along. Doors stick in August and hairline cracks open over the windows.',
      links: ['door', 'drywall'],
    },
    {
      stat: '91°F',
      unit: 'normal July high',
      h: 'Summer is long and humid',
      p: 'Wood swells, mildew blooms on the shady side, caulk gives up, bathrooms never quite dry and a west-facing bedroom needs real shades.',
      links: ['fixtures', 'caulk', 'blinds', 'smart'],
    },
    {
      stat: 'Mar–Apr',
      unit: 'tree pollen peak',
      h: 'Everything turns yellow',
      p: 'Pine and oak pollen coats porches, screens and cars for weeks, and birds move into dryer vents about the same time. It is a good stretch for indoor jobs.',
      links: ['dryer', 'shelving'],
    },
    {
      stat: '2 seasons',
      unit: 'of severe weather',
      h: 'Storms come twice a year',
      p: 'Late February to early May, then again from late October into December. When the power fails and generators come out, working smoke and carbon monoxide alarms matter most.',
      links: ['alarms', 'honeydo'],
    },
    {
      stat: '200 yrs',
      unit: 'of house styles',
      h: 'No two walls are alike',
      p: 'Plaster and lath in Twickenham, mill-village cottages, brick ranches from the Space Race years and this year’s new construction each need a different approach.',
      links: ['hang', 'tv', 'bath'],
    },
  ],

  // How we work. Promises: keep only the ones you will keep.
  standards: [
    ['A number before we start', 'You know the price of the visit before it is scheduled. If the scope changes on site, we agree on the change first.'],
    ['Small jobs are the whole job', 'We are not squeezing your list in between remodels. One loose handrail gets the same care as a full day of repairs.'],
    ['We say what isn’t ours', 'Wiring, gas, water heaters and roofing belong to other trades in Alabama. We tell you which items those are and who to call.'],
    ['Photos of what you can’t see', 'The vent behind the dryer, the space under the sink, the wall inside the patch. You get pictures of what we found there, fixed or not.'],
    ['Clean when we leave', 'Dust vacuumed, old parts and packaging hauled off, furniture back where it was.'],
  ],

  // What a handyman should hand off, and to whom.
  referrals: [
    ['New circuits, panels and wiring repairs', 'An electrical contractor'],
    fans(SKIP, ['Ceiling fans and light fixtures', 'An electrical contractor']),
    electrical(SKIP, ['Switches, outlets and hard-wired alarms', 'An electrical contractor']),
    ['Water heaters, gas lines, shut-off valves and re-piping', 'A certified plumber or gas fitter'],
    plumbing(SKIP, ['Garbage disposals, and toilets that have to come off the floor', 'A certified plumber']),
    ['Roof repairs over $2,500 and re-roofing', 'A roofing contractor'],
    ['Remodels and additions over $10,000', 'A home builder with a state license'],
    ['Heating and air conditioning repair', 'An HVAC contractor'],
    [locks('Rekeying, lock repair and lockouts', 'Deadbolts, rekeying, lock repair and lockouts'), 'A locksmith'],
    cameras(SKIP, ['Security cameras and video doorbells', 'A security installer']),
    ['Moving your household goods by truck', 'A mover certified by the Alabama Public Service Commission'],
    ['Tree removal and climbing work', 'An insured tree service'],
  ],
});
