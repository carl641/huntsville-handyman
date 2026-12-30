/*
 * General questions, grouped. Used on /faq/ and (the ones marked home: true)
 * on the home page. Text may use **bold** and [links](/root-relative/path/).
 *
 * {hours} and {phone} are filled in from site.config.js at build time.
 * Answers about pricing and scheduling are business policy: edit to match.
 */
export default [
  {
    h: 'Quotes and booking',
    items: [
      { home: true, q: 'How do I get a quote?', a: 'Text or call {phone} with your list and a few photos. Tell us the neighborhood or ZIP code and anything unusual about access. You get a price for the visit before anything is scheduled. The [job-list builder](/contact/) will put the list together for you.' },
      { home: true, q: 'Is any job too small?', a: 'No. Hanging one mirror or fixing one door is a real job. It is better value when you bundle a few small things into the same visit, since the trip is the same either way.' },
      { q: 'Do you charge by the hour or by the job?', a: 'By the visit. You send the list, and we price the whole visit so you know the number before we come. If the scope changes once we are on site, we agree on the change before continuing.' },
      { q: 'What are your hours?', a: '{hours}. Texts sent after hours get an answer once we are back at work.' },
      { q: 'Can I text instead of calling?', a: 'Yes, and for most jobs it is the faster way to get a firm price. A photo of the problem, a wider shot of the room or wall, and a sentence about what you want done is usually enough.' },
      { q: 'Do I need to be home?', a: 'Someone should be there at the start to walk the list and at the end to check it off. Outdoor jobs such as gutter cleaning and pressure washing can be done while you are out, as long as the water is on and the gates are unlocked.' },
      { q: 'Who buys the materials?', a: 'Common hardware and supplies come with us and are part of the quote. Anything you want in a particular style, such as a light fixture, a faucet or cabinet pulls, is best chosen by you and on site before the visit.' },
    ],
  },
  {
    h: 'The work',
    items: [
      { home: true, q: 'What kinds of jobs do you take?', a: 'Repairs and odd jobs measured in hours, not weeks: [gutter cleaning](/services/gutter-cleaning/), [door](/services/door-repair/), [fence](/services/fence-repair/) and [deck repair](/services/deck-repair/), [pressure washing](/services/pressure-washing/), [junk hauling](/services/junk-removal/), [TV mounting](/services/tv-mounting/), [drywall](/services/drywall-repair/), [painting](/services/interior-painting/), [furniture assembly](/services/furniture-assembly/) and [general punch lists](/services/home-repairs/). The [services page](/services/) has all of them.' },
      { home: true, q: 'What don’t you do?', a: 'Work that Alabama reserves for licensed trades: electrical wiring, gas lines, water heaters, HVAC, roofing above the state’s $2,500 threshold, locksmithing, and building projects over $10,000. We also don’t transport household goods; moving help is labor only. Our [guide to who does what](/guides/alabama-handyman-permits-licenses/) explains each line.' },
      { q: 'Can you work from a home inspection report?', a: 'Yes. Send the summary pages and we sort the items into three piles: what a handyman can fix, what needs a licensed trade, and what is only a note. See [home repairs and punch lists](/services/home-repairs/).' },
      { q: 'Do you work for landlords and property managers?', a: 'Yes. Make-ready lists between tenants are a natural fit: patch and paint, re-caulk, fix doors and blinds, and haul off what was left behind.' },
      { q: 'What if you find something unexpected?', a: 'We stop and show you. Rot behind a door jamb, old wiring in a ceiling box or a soft spot under a toilet changes the job, and you decide what happens next before any more work is done.' },
    ],
  },
  {
    h: 'Huntsville specifics',
    items: [
      { home: true, q: 'What areas do you serve?', a: 'Huntsville, Madison and the rest of Madison County: downtown and the historic districts, Five Points, Blossomwood, Monte Sano, Jones Valley, South Huntsville, Hampton Cove, Owens Cross Roads, West Huntsville, Research Park, Providence, Madison, Harvest, Monrovia, Meridianville and Hazel Green. The [service-area pages](/service-areas/) cover each one. If you are a little outside that, ask.' },
      { home: true, q: 'Do I need a permit for small repairs in Huntsville?', a: 'Cosmetic work such as painting and patching generally doesn’t need one. Plumbing, electrical, gas and mechanical work is permitted through the licensed contractor doing it, structural work needs a building permit, and exterior changes in the historic districts are reviewed first. The city’s Inspection Division has the final word, and our [permits guide](/guides/alabama-handyman-permits-licenses/) covers the usual cases.' },
      { q: 'Do you work in the historic districts?', a: 'Yes. In Twickenham, Old Town, Five Points and the Alabama A&M district, exterior changes need a Certificate of Appropriateness from the Historic Preservation Commission before work starts. Repairs in kind and interior work are generally a different matter. We work from whatever the commission approves.' },
      { home: true, q: 'When is the best time for outdoor work?', a: 'Pressure washing is best after the spring pollen drop, usually late April. Gutters get cleaned in early December once the leaves are down, and again in late spring. Deck and fence stain wants a dry stretch between 50 and 90°F, which means spring and fall. The [home maintenance calendar](/guides/huntsville-home-maintenance-calendar/) goes month by month.' },
      { q: 'Do you work outside the Huntsville city limits?', a: 'Yes: the City of Madison and unincorporated Madison County, including Harvest, Monrovia, Meridianville, Hazel Green and Owens Cross Roads. Permit and trash rules differ between the city and the county, and we keep track of which applies.' },
    ],
  },
];
