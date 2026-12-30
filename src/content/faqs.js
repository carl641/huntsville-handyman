/*
 * General questions, grouped. Used on /faq/ and (the ones marked home: true)
 * on the home page. Text may use **bold** and [links](/root-relative/path/).
 *
 * {hours} and {phone} are filled in from site.config.js at build time.
 * Answers about pricing and scheduling are business policy: edit to match.
 */
import { cameras, electrical, fans, locks, plumbing } from './when.js';

// What the switches in site.config.js leave to other trades, as one phrase.
const handedOff = [
  fans('', 'ceiling fans and light fixtures'), electrical('', 'switches and outlets'),
  plumbing('', 'garbage disposals and toilet replacement'), locks('', 'deadbolts and other locks'),
  cameras('', 'video doorbells and cameras'),
].filter(Boolean);

export default [
  {
    h: 'Quotes and booking',
    items: [
      { home: true, q: 'How do I get a quote?', a: 'Text or call {phone} with your list and a few photos. Tell us the neighborhood or ZIP code and anything unusual about access. You get a price for the visit before anything is scheduled. The [job-list builder](/contact/) will put the list together for you.' },
      { home: true, q: 'Is any job too small?', a: 'No. Hanging one mirror or fixing one door is a real job. It is better value when you bundle a few small things into the same visit, since the trip is the same either way.' },
      { q: 'Do you charge by the hour or by the job?', a: 'By the visit. You send the list, and we price the whole visit so you know the number before we come. If the scope changes once we are on site, we agree on the change before continuing.' },
      { q: 'What are your hours?', a: '{hours}. Texts sent after hours get an answer once we are back at work.' },
      { q: 'Can I text instead of calling?', a: 'Yes, and for most jobs it is the faster way to get a firm price. A photo of the problem, a wider shot of the room or wall, and a sentence about what you want done is usually enough.' },
      { q: 'Do I need to be home?', a: 'Someone should be there at the start to walk the list and at the end to check it off. In between you are free to get on with your day.' },
      { q: 'Who buys the materials?', a: 'Common hardware and supplies come with us and are part of the quote. Anything you want in a particular style, such as a faucet, blinds or cabinet pulls, is best chosen by you and on site before the visit.' },
    ],
  },
  {
    h: 'The work',
    items: [
      { home: true, q: 'What kinds of jobs do you take?', a: 'Indoor repairs and installs measured in hours, not weeks: [running toilets](/services/toilet-repair-replacement/), [faucets](/services/faucet-replacement/), [slow drains](/services/drain-clearing/), [doors](/services/door-repair-installation/), [drywall](/services/drywall-repair/), [caulking](/services/caulking/), [TV mounting](/services/tv-mounting/), [blinds](/services/blinds-curtain-installation/), [shelving](/services/closet-garage-shelving/), [furniture assembly](/services/furniture-assembly/), [dryer vents](/services/dryer-vent-cleaning/) and whole [honey-do lists](/services/honey-do-list/). The [services page](/services/) has all of them.' },
      { home: true, q: 'What don’t you do?', a: `Work that takes a state license or certificate we don’t claim: electrical wiring, gas lines, water heaters, HVAC, rekeying, roofing above the state’s $2,500 threshold and building projects over $10,000.${handedOff.length ? ` That also covers ${handedOff.join(', ')}.` : ''} Outdoor jobs such as gutters, fences and yard work aren’t on the menu either. Our [guide to who does what](/guides/alabama-handyman-permits-licenses/) explains the lines.` },
      { q: 'Can you work from a home inspection report?', a: 'Yes. Send the summary pages and we sort the items into three piles: what a handyman can fix, what needs another trade, and what is only a note. See [honey-do lists](/services/honey-do-list/).' },
      { q: 'Do you work for landlords and property managers?', a: 'Yes. Lists between tenants are a natural fit: patch the walls, re-caulk, fix doors and blinds and replace worn hardware. See [commercial handyman work](/services/commercial-handyman/).' },
      { q: 'What if you find something unexpected?', a: 'We stop and show you. Rot behind a door jamb, a shut-off valve that won’t close or a soft spot beside a tub changes the job, and you decide what happens next before any more work is done.' },
    ],
  },
  {
    h: 'Huntsville specifics',
    items: [
      { home: true, q: 'What areas do you serve?', a: 'Huntsville, Madison and the rest of Madison County: downtown and the historic districts, Five Points, Blossomwood, Monte Sano, Jones Valley, South Huntsville, Hampton Cove, Owens Cross Roads, West Huntsville, Research Park, Providence, Madison, Harvest, Monrovia, Meridianville and Hazel Green. The [service-area pages](/service-areas/) cover each one. If you are a little outside that, ask.' },
      { home: true, q: 'Do I need a permit for small repairs in Huntsville?', a: 'Cosmetic work such as painting and patching generally doesn’t need one. Plumbing, electrical, gas and mechanical work is permitted through the contractor who holds that license, structural work needs a building permit, and exterior changes in the historic districts are reviewed first. The city’s Inspection Division has the final word, and our [permits guide](/guides/alabama-handyman-permits-licenses/) covers the usual cases.' },
      { q: 'Do you work in the historic districts?', a: 'Yes. In Twickenham, Old Town, Five Points and the Alabama A&M district, exterior changes need a Certificate of Appropriateness from the Historic Preservation Commission before work starts. Repairs in kind and interior work are generally a different matter. We work from whatever the commission approves.' },
      { home: true, q: 'Is there a best time of year for small repairs?', a: 'Indoor work suits any month. Doors are best adjusted in summer, when they stick, and exterior caulk wants a dry day above 40 to 50°F. Alarms and dryer vents are worth doing in fall, before the heat comes on. The [home maintenance calendar](/guides/huntsville-home-maintenance-calendar/) goes month by month.' },
      { q: 'Do you work outside the Huntsville city limits?', a: 'Yes: the City of Madison and unincorporated Madison County, including Harvest, Monrovia, Meridianville, Hazel Green and Owens Cross Roads. Permit and trash rules differ between the city and the county, and we keep track of which applies.' },
    ],
  },
];
