/*
 * Copy for the home page and the bits reused on About and Contact.
 * Text may use **bold** and [links](/root-relative/path/).
 *
 * The "standards" and "steps" are promises to customers. Edit them to match
 * how the business actually runs before the site goes live.
 */
export default {
  hero: {
    kicker: 'Handyman · Huntsville, Alabama',
    // The H1. The second line is set in the accent colour.
    title: ['Huntsville handyman.', 'One visit, the whole list.'],
    lead: 'Gutters, doors, drywall, the TV on the wall, the fence the storm flattened. We do the small and medium jobs around Huntsville, Madison and Madison County houses: too small for a contractor, too much for a Saturday.',
    hint: 'Scroll the list. The house shows where each job happens.',
  },

  // How a job goes, counted down like a launch.
  steps: [
    ['T–3', 'Send the list', 'Text a few photos and a line about each job, or call. Tell us your neighborhood or ZIP code.'],
    ['T–2', 'Get a number', 'You get a price for the visit before anything is scheduled. If part of the list needs a licensed trade, you hear it now, not on the day.'],
    ['T–1', 'We show up', 'With the tools and materials for your list. If we open something up and find a surprise, we stop and show you before the price changes.'],
    ['T–0', 'Walk it together', 'Every item gets checked off with you. The mess leaves with us, and anything we couldn’t finish comes with a reason and a next step.'],
  ],

  // What North Alabama does to a house, and the jobs that follow from it.
  conditions: [
    {
      stat: '50+ in.',
      unit: 'of rain a year',
      h: 'It rains hard here',
      p: 'Much of it arrives in bursts. Full gutters overflow, runoff sheets across the clay, and water finds the bottom of every door frame.',
      links: ['gutters', 'door'],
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
      p: 'Wood swells, mildew blooms on the shady side, caulk gives up and a good ceiling fan becomes the best appliance in the house.',
      links: ['fixtures', 'wash', 'paint'],
    },
    {
      stat: 'Mar–Apr',
      unit: 'tree pollen peak',
      h: 'Everything turns yellow',
      p: 'Pine and oak pollen coats siding, porches and cars for weeks. Wash after the drop, not before, and clear the oak tassels out of the gutters.',
      links: ['wash', 'gutters'],
    },
    {
      stat: '2 seasons',
      unit: 'of severe weather',
      h: 'Storms come twice a year',
      p: 'Late February to early May, then again from late October into December. That is when fence panels go flat and limbs land in the yard.',
      links: ['fence', 'yard', 'junk'],
    },
    {
      stat: '200 yrs',
      unit: 'of house styles',
      h: 'No two walls are alike',
      p: 'Plaster and lath in Twickenham, mill-village cottages, brick ranches from the Space Race years and this year’s new construction each need a different approach.',
      links: ['hang', 'tv', 'repairs'],
    },
  ],

  // How we work. Promises: keep only the ones you will keep.
  standards: [
    ['A number before we start', 'You know the price of the visit before it is scheduled. If the scope changes on site, we agree on the change first.'],
    ['Small jobs are the whole job', 'We are not squeezing your list in between remodels. One loose handrail gets the same care as a full day of repairs.'],
    ['We say what isn’t ours', 'Wiring, gas, water heaters, roofing and locks belong to licensed trades in Alabama. We tell you which items those are and who to call.'],
    ['Photos of what you can’t see', 'Gutters, roofs and crawlspaces are out of sight. You get pictures of what we found there, fixed or not.'],
    ['Clean when we leave', 'Dust vacuumed, old parts and packaging hauled off, furniture back where it was.'],
  ],

  // What a handyman should hand off, and to whom.
  referrals: [
    ['New circuits, outlets, panels and wiring repairs', 'A licensed electrical contractor'],
    ['Water heaters, gas lines, shut-off valves and re-piping', 'A certified plumber or gas fitter'],
    ['Roof repairs over $2,500 and re-roofing', 'A licensed roofer'],
    ['Remodels and additions over $10,000', 'A licensed home builder'],
    ['Heating and air conditioning repair', 'A licensed HVAC contractor'],
    ['Rekeying, lock repair and lockouts', 'A licensed locksmith'],
    ['Moving your household goods by truck', 'A mover certified by the Alabama Public Service Commission'],
    ['Tree removal and climbing work', 'An insured tree service'],
  ],
};
