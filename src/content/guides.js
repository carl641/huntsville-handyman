/*
 * Guides.
 *
 * Text may use **bold** and [links](/root-relative/path/ or https://…).
 * body is an ordered list of blocks:
 *   { h }  { p }  { ul: [] }  { ol: [] }  { table: { head, rows } }  { note: [title, text] }
 *   { calendar: true }  renders the twelve months from calendar.js
 *
 * These are general information for homeowners. Rules, thresholds and fees
 * change: re-check the offices listed under `sources` before editing a number.
 */
export default [
  /* ───────────────────────────────────────────── 1. Maintenance calendar */
  {
    slug: 'huntsville-home-maintenance-calendar',
    title: 'A Huntsville Home Maintenance Calendar',
    metaTitle: 'Huntsville Home Maintenance Calendar: A Month-by-Month Guide',
    metaDesc: 'A month-by-month home maintenance calendar timed to Huntsville, AL weather: spring pollen, two storm seasons, humid summers, late leaves and hard freezes.',
    kicker: 'Seasonal',
    blurb: 'What a North Alabama house needs each month, timed to pollen, storms, heat, leaf drop and freezes.',
    updated: '2026-12-29',
    readMins: 8,
    lead: 'Most home maintenance checklists are written for somewhere else. They tell you to clean the gutters in October, when Huntsville’s oaks have barely started dropping, and to wash the house on the first warm weekend, just before the pollen turns it yellow. This calendar is timed to North Alabama: what the weather does to a house here each month, and the few jobs that head it off.',
    body: [
      { h: 'Why a Huntsville calendar is different' },
      { p: 'Five things set the schedule here, and generic lists miss most of them.' },
      { ul: [
        '**Rain, and a lot of it.** Huntsville gets well over 50 inches a year, and a line of storms can drop an inch or two in an afternoon. Gutters, downspouts and the slope of the yard do real work.',
        '**Pollen.** Tree pollen peaks in March and April and tapers off by May. Anything washed before then gets washed twice.',
        '**Two severe-weather seasons.** The [National Weather Service in Huntsville](https://www.weather.gov/hun) tracks a spring season from late February to early May and a second one from late October into early December.',
        '**A long, humid summer.** Normal highs sit near 91°F in July and August. Wood swells, algae grows on the shady side of the house, and stain has to go down early in the day.',
        '**Late leaves and a short winter.** The big leaf drop runs from late October into early December. The first frost usually comes in early November and the last in late March, with hard freezes possible from December through February.',
      ] },
      { p: 'Under all of it is red clay. It swells when it is wet and shrinks as it dries, so doors, drywall and fence posts move a little with the seasons. A good part of this calendar is about keeping water away from that clay, and about reading the small signs when it moves anyway.' },

      { h: 'The year, month by month' },
      { p: 'Each month gets three or four jobs, not twenty. Some are ten-minute checks, some are worth handing off, and a few belong to a specialist such as an HVAC technician or a tree service.' },
      { calendar: true },

      { h: 'Spring: wait for the pollen, then wash' },
      { p: 'The instinct in March is to get outside and clean everything. Hold off for a few weeks. A house washed on the first warm Saturday will be yellow again by the next one. Use the wait for jobs that pollen cannot undo: push on the fence posts, look over the deck, change the HVAC filter, and watch where each downspout sends its water.' },
      { p: 'By late April or early May the worst is down, and the best outdoor window of the year opens. It is dry enough for stain to cure, cool enough for it to soak in, and still ahead of the summer algae. [Pressure washing](/services/pressure-washing/), [deck sealing](/services/deck-repair/) and exterior caulk all belong here. A washed deck needs two or three sunny days to dry before stain goes on, so plan around the forecast.' },
      { p: 'Spring is also storm season. After any line of severe storms, walk the yard. Look for lifted shingles from the ground, limbs hung up in the trees, and fence panels that have started to lean. Damage found the next morning is usually a small repair. Damage found in July has had three months of rain in it.' },

      { h: 'Summer: work early, or work inside' },
      { p: 'From June through August the plan changes. Heat and humidity make midday work on a deck or a ladder miserable, and stain or paint put on a hot surface does not soak in or cure the way it should. Exterior finishing happens early in the morning or waits for September.' },
      { p: 'What cannot wait is air and water. The air conditioner runs most of the day, so the filter loads up faster and the condensate drain can clog. Check both every month. Humidity swells wood, which is why a door that latched in March rubs in July; a [small adjustment](/services/door-repair/) and a sealed edge usually fix it. The green film on the north side of the house is algae, and it comes off more easily in its first summer than in its third.' },
      { p: 'Summer is the season for the indoor list too: the [TV that belongs on the wall](/services/tv-mounting/), the [ceiling fan that wobbles](/services/ceiling-fans-light-fixtures/), the nail pops, the dripping faucet.' },

      { h: 'Fall: the real gutter season' },
      { p: 'Generic checklists put gutter cleaning in October. In Huntsville that is too early. The maples start dropping in late October, but the oaks hold on until Thanksgiving or later, and gutters cleaned before they finish will be full again within weeks. The [cleaning that counts](/services/gutter-cleaning/) is in early December, once the trees are bare. Houses under heavy tree cover usually need a second one in late spring, after the oak tassels and seed pods come down.' },
      { p: 'September and early October are the second good window for exterior work. If the deck did not get sealed in May, do it now. Repair and paint soft trim before the winter rain gets into it. Replace weatherstripping and door sweeps while it is still pleasant to leave the door open.' },
      { p: 'Then the second severe-weather season arrives. Give the fence and the gates the same push test they got in February. Inside the city limits, bagged leaves go to the curb, and the city sets [limits on bag size and weight](https://www.huntsvilleal.gov/residents/trash-recycling/residential-trash-collection/residential-curbside-collection-schedule/).' },
      { p: 'The first frost usually comes in early November. Disconnect the garden hoses before it does. A hose left on the spigot traps water where it can freeze and split the pipe just inside the wall.' },

      { h: 'Winter: short, but it bites' },
      { p: 'Winter here is brief and mostly mild, and that is the problem. Houses are built for heat, with plumbing in crawlspaces, garages and outside walls, and one hard freeze finds every exposed pipe.' },
      { p: '[Huntsville Utilities](https://www.hsvutil.org) keeps its advice for those nights simple: let the faucets drip, open the cabinet doors under sinks so warm air reaches the pipes, insulate exposed pipes, and know where the main water shut-off is before you need it. Our [storm and freeze guide](/guides/storm-freeze-prep-north-alabama/) has the full checklist.' },
      { p: 'The rest of winter belongs to indoor work. Heating dries the house out, so hairline cracks in drywall and gaps in caulk show up now. It is a good time for [patching](/services/drywall-repair/), [painting](/services/interior-painting/) and re-caulking tubs and showers. Late winter is also when to prune, cut back and mulch, before spring growth starts.' },

      { h: 'If you only do five things' },
      { ol: [
        '**Clean the gutters in early December,** after the leaves are down, and make sure every downspout empties away from the foundation.',
        '**Wash after the pollen, not before.** Late April or May for the house, the driveway and the deck.',
        '**Keep exterior wood sealed.** A deck in full sun usually needs a new coat every two to three years. Repair and paint soft trim before the winter rain.',
        '**Walk the house before each storm season,** in February and again in October: fence posts, gates, dead limbs, anything the wind can pick up.',
        '**Get ready for one hard freeze.** Know where the main shut-off is, disconnect the hoses, and insulate any pipe you can see in the crawlspace or garage.',
      ] },
      { note: ['Adjust it to your lot', 'A house under mature oaks in [Blossomwood](/service-areas/blossomwood-monte-sano/) or [Five Points](/service-areas/five-points/) lives on a different schedule from a new build in [Madison](/service-areas/madison-al/) with saplings in the yard. More trees mean more gutter cleanings and more shade, and shade means algae. Fewer trees mean more sun on the deck and the fence. Move each job a few weeks either way to fit what you see.'] },
    ],
    sources: [
      ['National Weather Service, Huntsville', 'https://www.weather.gov/hun'],
      ['Huntsville Utilities', 'https://www.hsvutil.org'],
      ['City of Huntsville: curbside collection schedule', 'https://www.huntsvilleal.gov/residents/trash-recycling/residential-trash-collection/residential-curbside-collection-schedule/'],
    ],
    related: ['gutters', 'wash', 'deck', 'yard', 'door'],
  },

  /* ───────────────────────────────────────────── 2. Permits and licenses */
  {
    slug: 'alabama-handyman-permits-licenses',
    title: 'Who Can Do What: Handyman Work, Permits and Licenses in Huntsville',
    metaTitle: 'Handyman Licenses & Permits in Huntsville, AL: Who Can Do What',
    metaDesc: 'Alabama has no handyman license, but dollar limits, trade boards and local permits decide who can do each job. A plain-English guide for Huntsville homes.',
    kicker: 'Rules',
    blurb: 'Where handyman work ends and a licensed trade begins in Alabama, and when Huntsville wants a permit.',
    updated: '2026-12-29',
    readMins: 8,
    lead: 'Alabama does not issue a “handyman license.” What it has is a set of lines: a dollar threshold for home building, separate state boards for electricians, plumbers, gas fitters and locksmiths, a federal rule about lead paint, and local permits on top. Knowing where those lines sit tells you who to call for a job, and what to ask before anyone starts.',
    body: [
      { note: ['Read this first', 'This guide is general information, not legal advice. Thresholds, fees and exemptions change, and the offices linked here have the final word. Before you sign a contract or start a project, confirm the current rule with the board or inspection office that enforces it.'] },

      { h: 'The short version' },
      { ul: [
        'Alabama has no state license called “handyman.” What it regulates is the size of a job and certain kinds of work.',
        'Residential work costing more than $10,000, labor and materials together, needs a licensed home builder. Roofing over $2,500 needs a licensed roofer.',
        'Electrical contracting, plumbing, gas fitting and locksmithing each have their own state board and their own rules.',
        'In Huntsville, permits for plumbing, electrical, gas and mechanical work are pulled by the licensed contractor doing that work.',
        'In an older house, check two more things: the lead-paint rule for homes built before 1978, and whether the house sits in a historic district.',
        'Before any digging, contact 811 at least two full working days ahead.',
      ] },

      { h: 'There is no handyman license' },
      { p: 'Hanging doors, patching drywall, repairing fences and assembling furniture are not licensed trades in Alabama, which is why there is no state “handyman” card to ask for. Cities and counties issue business licenses, but those are a separate matter from trade licensing.' },
      { p: 'The limits come from two directions: how big the job is, and what kind of work it involves. A job has to clear both.' },

      { h: 'How big: the dollar thresholds' },
      { p: 'The [Alabama Home Builders Licensure Board](https://hblb.alabama.gov) licenses residential construction and remodeling. Its license is required when the cost of work on a residence, labor and materials together, is more than **$10,000**. Roofing has a lower line of its own: residential roofing work over **$2,500** needs a licensed roofer.' },
      { p: 'Count the whole job when you compare it to those numbers, not only the labor and not only the first invoice. If a project lands anywhere near a threshold, ask the board how it counts before work starts. Below the thresholds is where most handyman work lives: repairs, maintenance and small projects.' },

      { h: 'What kind: trades with their own boards' },
      { p: 'Some work is licensed by trade, and those rules are separate from the dollar thresholds. A job can be far below $10,000 and still belong to an electrician, a plumber, a gas fitter or a locksmith.' },
      { p: '**Electrical.** The [Alabama Electrical Contractors Board](https://aecb.alabama.gov) licenses electrical contracting. New circuits, panel and service work, and anything that adds or reroutes wiring belong to a licensed electrician. Replacing an existing light fixture or ceiling fan on existing wiring is a like-for-like swap at the small end of the scale, but the board’s rules decide exactly where the line falls. When in doubt, ask the board or hire the electrician.' },
      { p: '**Plumbing and gas.** The [Plumbers and Gas Fitters Examining Board](https://pgfb.alabama.gov) certifies both trades. Its published FAQ draws a useful line: installing or repairing lavatory fixtures does not require a license as long as the work does not involve removing or replacing a stop or shut-off valve. In practice that points to jobs such as changing a faucet or repairing a fixture, on the fixture side of the valve. Water heaters, re-piping, and work on the valve itself or the lines behind it belong to a certified plumber. All gas work must be done by a certified gas fitter.' },
      { p: '**Locks.** Locksmiths are licensed through the [Alabama Electronic Security Board of Licensure](https://aesbl.alabama.gov). Rekeying, lock repair and lockouts are locksmith work. Repairing the door and the frame that the lock sits in is carpentry.' },
      { p: '**Moving.** Transporting someone’s household goods for pay requires a certificate from the Alabama Public Service Commission. The regulated part is the hauling, not the lifting. That is why labor-only help, where you rent the truck and someone else loads and unloads it, is a different service from a moving company.' },

      { h: 'Lead paint in homes built before 1978' },
      { p: 'Federal rules add a layer for older houses. Under the EPA’s [Renovation, Repair and Painting rule](https://www.epa.gov/lead/renovation-repair-and-painting-program), paid work in a home built before 1978 that disturbs more than 6 square feet of painted surface per room indoors, or more than 20 square feet outdoors, has to be done by a lead-safe certified firm. Window replacement is covered whatever the area.' },
      { p: 'That takes in a lot of Huntsville: [Five Points](/service-areas/five-points/), [Twickenham and Old Town](/service-areas/downtown-twickenham-old-town/), the mill houses around Merrimack and Lowe Mill in [West Huntsville](/service-areas/west-huntsville/), and most of the ranch houses in [Blossomwood](/service-areas/blossomwood-monte-sano/). Hanging a picture or patching a small ding comes nowhere near the threshold. Sanding a room of old trim or scraping an exterior wall can. If your house predates 1978, say so before anyone quotes the job.' },

      { h: 'Permits in Huntsville' },
      { p: 'Licenses are about who may do the work. Permits are about whether the city or county reviews it. In the City of Huntsville, the [Inspection Division](https://www.huntsvilleal.gov/development/building-construction/building-license-permits/) issues them, and permits for plumbing, electrical, gas and mechanical work have to be pulled by the appropriately licensed contractor. For those trades the license and the permit travel together.' },
      { p: 'The city bases its building permit fee on the contract price. The published multiplier is 0.0055, which works out to $55 on a $10,000 contract. Ask the Inspection Division for the current schedule and any minimum or added charges.' },
      { p: 'Cosmetic work such as painting, wallpaper and flooring is generally exempt from building permits, and ordinary repairs usually are as well. “Generally” is doing real work in that sentence. The exemptions have limits, and structural changes, additions, new decks and anything that touches the licensed trades fall outside them. A five-minute call to the Inspection Division before a project is the cheapest step in it.' },
      { p: '**Outside the city limits,** [Madison County’s inspection department](https://www.madisoncountyal.gov/departments/inspection/residential) handles residential permits and enforces the 2018 International Residential Code. One county rule surprises people: roofing and re-roofing need a permit regardless of cost. The City of Madison has its own building department and its own rules for fences, decks and outbuildings, so check there if that is where you live.' },

      { h: 'Historic districts' },
      { p: 'Huntsville has four locally designated historic districts: Twickenham, Old Town, Five Points and Alabama A&M University. Inside them, exterior changes need a Certificate of Appropriateness from the [Historic Preservation Commission](https://www.huntsvilleal.gov/development/building-construction/historic-preservation/about/) before work begins. That includes things that are routine elsewhere in the city, such as a new fence. Replacement doors and windows are the kind of change to ask about first.' },
      { p: 'Two details help with planning. Repainting in the existing colors is exempt. And applications are due on the last Monday of each month, so a project that misses the date waits for the next cycle. If you are buying or renovating in one of these districts, talk to the preservation office before you order materials.' },

      { h: 'Before anyone digs' },
      { p: 'Fence posts, mailbox posts, deck footings and tree planting all count as digging. Alabama law requires a utility locate through [Alabama 811](https://al811.com) at least two full working days before you break ground. The service is free, a locate is only good for a limited time, so request it close to the day you dig, and the rule applies in your own yard.' },

      { h: 'Who should do what' },
      { p: 'The same rules, sorted by job. Treat it as a starting point and confirm anything close to a line.' },
      { table: {
        head: ['Job', 'Who should do it', 'Why'],
        rows: [
          ['Patch drywall, paint a room, hang shelves, mount a TV, assemble furniture', 'Handyman or homeowner', 'Repair and cosmetic work, generally exempt from permits'],
          ['Fix a door, jamb, threshold or trim', 'Handyman or carpenter', 'Carpentry repair'],
          ['Replace a faucet or repair a fixture without touching the shut-off valve', 'Handyman or plumber', 'Fixture work, per the plumbing board’s FAQ'],
          ['Replace a shut-off valve or water heater, or re-pipe', 'Certified plumber', 'Outside the fixture exception; the plumbing permit goes with the license'],
          ['Anything on a gas line', 'Certified gas fitter', 'Gas work must be certified'],
          ['Swap an existing light fixture or ceiling fan on existing wiring', 'Electrician, or a handyman where the board’s rules allow', 'Like-for-like replacement; confirm the limits with the electrical board'],
          ['Add a circuit, outlet or switch; panel or service work', 'Licensed electrician', 'Electrical contracting; the electrical permit goes with the license'],
          ['Rekey or repair a lock', 'Licensed locksmith', 'Locksmithing is licensed by the state'],
          ['Repair fence sections or deck boards', 'Handyman', 'Maintenance; contact 811 before post holes and check HOA or historic rules'],
          ['Build a new deck or an addition', 'Builder with a permit; a licensed home builder over $10,000', 'Structural work is reviewed by the city or county'],
          ['Roof work over $2,500', 'Licensed roofer', 'State roofing threshold; Madison County permits re-roofing at any cost'],
          ['Any residential job over $10,000', 'Licensed home builder', 'Home Builders Licensure Board threshold, labor and materials combined'],
          ['Load or unload your rental truck', 'Labor-only moving help', 'No transport of goods for pay'],
          ['Move your household in the mover’s truck', 'Mover with a Public Service Commission certificate', 'Transporting household goods for pay is regulated'],
          ['Sand or scrape large painted areas in a pre-1978 house', 'Lead-safe certified firm', 'EPA Renovation, Repair and Painting rule'],
        ],
      } },

      { h: 'Questions to ask before you hire anyone' },
      { ul: [
        'What will the whole job cost, labor and materials together? That number decides which rules apply.',
        'Does any part of it belong to a licensed trade? If so, who is doing that part, and what is their license number?',
        'Does it need a permit, and who is pulling it?',
        'Was the house built before 1978, and will the work disturb paint?',
        'Is the house in a historic district or under HOA covenants?',
        'Will anything be dug, and has 811 been contacted?',
      ] },
      { p: 'A good tradesperson answers those without flinching, and says “that part is not mine” when it is true. The boards linked above can confirm whether a license is current.' },
      { p: 'Our service pages follow the same lines. Each one lists what the job includes and where it stops, for example [plumbing repairs](/services/plumbing-repairs/) and [ceiling fans and light fixtures](/services/ceiling-fans-light-fixtures/).' },
    ],
    sources: [
      ['Alabama Home Builders Licensure Board', 'https://hblb.alabama.gov'],
      ['Alabama Electrical Contractors Board', 'https://aecb.alabama.gov'],
      ['Alabama Plumbers and Gas Fitters Examining Board', 'https://pgfb.alabama.gov'],
      ['Alabama Electronic Security Board of Licensure', 'https://aesbl.alabama.gov'],
      ['City of Huntsville: building licenses and permits', 'https://www.huntsvilleal.gov/development/building-construction/building-license-permits/'],
      ['City of Huntsville: historic preservation', 'https://www.huntsvilleal.gov/development/building-construction/historic-preservation/about/'],
      ['Madison County Inspection Department: residential', 'https://www.madisoncountyal.gov/departments/inspection/residential'],
      ['EPA: Renovation, Repair and Painting Program', 'https://www.epa.gov/lead/renovation-repair-and-painting-program'],
      ['Alabama 811', 'https://al811.com'],
    ],
    related: ['repairs', 'plumbing', 'fixtures', 'door', 'deck'],
  },

  /* ───────────────────────────────────────────── 3. Storm and freeze prep */
  {
    slug: 'storm-freeze-prep-north-alabama',
    title: 'Storm and Freeze Prep for North Alabama Homes',
    metaTitle: 'Storm & Freeze Prep for North Alabama Homes | Huntsville Guide',
    metaDesc: 'Checklists for Huntsville’s two severe-weather seasons and its hard freezes: what to secure before, what to do after, and who to call for each repair.',
    kicker: 'Weather',
    blurb: 'Before-and-after checklists for both storm seasons and for the nights the pipes are at risk.',
    updated: '2026-12-29',
    readMins: 6,
    lead: 'North Alabama has two kinds of weather that damage houses quickly: severe storms, which come in two separate seasons, and the hard freezes of a short winter. Neither one calls for a bunker. Both reward an hour of preparation on a calm weekend, and both are easier to recover from when you know who to call for which repair.',
    body: [
      { h: 'Two storm seasons, not one' },
      { p: 'The [National Weather Service office in Huntsville](https://www.weather.gov/hun) tracks a primary severe-weather season from late February to early May and a second one from late October into early December. Severe storms can turn up in any month, but those are the stretches to be ready for. The fall season is the one that catches newcomers, because it arrives with the holidays.' },

      { h: 'Before each storm season' },
      { p: 'Do this walk twice a year, in February and again in October. It takes an hour or so.' },
      { ul: [
        '**Push on every fence post.** A post that rocks at ground level can go over in the first strong gust, and it takes the panels on both sides with it. [Resetting one post](/services/fence-repair/) is a small job. Rebuilding a run is not.',
        '**Latch and brace the gates.** A gate that swings free in the wind can tear out its own hinges.',
        '**Look up.** Dead limbs, limbs over the roof and trees leaning toward the house are work for a tree service, and it is easier to schedule one before a storm than after.',
        '**Clear the gutters and downspouts.** Storm rain can come an inch or two at a time. [Clogged gutters](/services/gutter-cleaning/) send it down the wall and against the foundation.',
        '**Store or tie down what can fly.** Trampolines, patio umbrellas, grills, trash cans and loose lumber.',
        '**Check the roof from the ground.** Binoculars work. Lifted or missing shingles and loose flashing are worth a roofer’s visit before the wind gets under them.',
        '**Photograph the house.** Each side of the exterior, the roof and every room. If you ever file a claim, the “before” pictures do a lot of talking.',
        '**Decide where you shelter.** The lowest floor, an interior room, away from windows. Set up a way to get warnings that will wake you, such as a weather radio or phone alerts.',
      ] },

      { h: 'After wind damage' },
      { ol: [
        '**Stay away from downed lines.** Treat every line on the ground as live, and anything touching it as live too. Call 911 for emergencies and [Huntsville Utilities](https://www.hsvutil.org) for downed lines or outages.',
        '**Take photos before you move anything.** Wide shots and close-ups, from several angles. Your insurer will want to see the damage as the storm left it.',
        '**Stop the water.** A tarp over a roof opening or a broken window keeps a small loss from growing. Go on a roof only if it is dry, low and sound. Otherwise put a bucket under the leak and call a roofer.',
        '**Call your insurance company** before you authorize permanent repairs, and keep the receipts for temporary ones.',
        '**Then clean up.** Limbs on the ground, broken fence panels and scattered debris can be [cut up and hauled](/services/yard-cleanup/) once the photos are taken.',
      ] },
      { p: 'Who does what after a storm follows the same lines as any other repair. A handyman can cut up limbs that are on the ground, [rebuild fence sections](/services/fence-repair/), replace damaged trim, [patch drywall](/services/drywall-repair/) once the leak is fixed, and [haul the debris](/services/junk-removal/). A tree service handles anything hung up in a tree or resting on the house. Anything near power lines waits for Huntsville Utilities. Roof repairs over $2,500 need a licensed roofer in Alabama, and Madison County requires a permit for re-roofing at any cost. Our [permits and licenses guide](/guides/alabama-handyman-permits-licenses/) has the details.' },
      { note: ['Be careful who you hire after a storm', 'Big storms bring crews knocking on doors. Ask for a written estimate, do not pay in full up front, and for roofing over $2,500 or any job over $10,000 confirm the license with the [Home Builders Licensure Board](https://hblb.alabama.gov). A contractor who needs you to sign today is not in a hurry for your benefit.'] },

      { h: 'Before a hard freeze' },
      { p: 'Winters here are mild enough that houses are not built for deep cold. Water lines run through crawlspaces, garages and outside walls, and one night of hard freezing can split a pipe. The leak shows up when it thaws.' },
      { p: 'Do these once, before the first frost, which usually comes in early November:' },
      { ul: [
        'Find the main water shut-off and show everyone in the house where it is. Try the valve. One that has not moved in years may not move when you need it.',
        'Disconnect garden hoses and drain them. A hose left on the spigot traps water in the pipe behind it.',
        'Put insulated covers on the outdoor spigots.',
        'Wrap exposed pipes in the crawlspace, garage and attic in foam sleeves. It is a [small job](/services/plumbing-repairs/) with a large payoff.',
        'Seal the gaps where pipes and cables pass through the foundation or outside walls, so cold wind does not blow straight onto the plumbing.',
      ] },
      { p: 'When a hard freeze is in the forecast, [Huntsville Utilities](https://www.hsvutil.org) keeps its advice short: let faucets drip, open the cabinet doors under sinks so warm air can reach the pipes, insulate exposed pipes, and know where the main shut-off is. Two more habits help. Keep the heat on if you travel, and keep the garage door closed if water lines run through the garage.' },
      { p: '**If a faucet only trickles,** a pipe has probably frozen. Leave the faucet open and warm the pipe gently with a hair dryer or towels soaked in hot water. Never use an open flame. If you cannot find or reach the frozen section, shut off the main and call a certified plumber. If a pipe has already burst, shut off the main first, photograph the damage, and then make the call. Once the plumbing is fixed, the wet drywall and trim are ordinary [repair work](/services/home-repairs/).' },

      { h: 'Crawlspaces and hose bibs' },
      { p: 'Many Huntsville houses, especially older ones, sit over a crawlspace. It is where storm water and cold air both end up, so it earns a look a few times a year.' },
      { ul: [
        'After the first heavy rain of each season, look inside with a flashlight. Standing water or wet soil along one wall usually traces back to a downspout or a low spot in the yard on that side.',
        'Make sure the access door closes and latches. An open hatch lets January wind blow across the pipes.',
        'If the crawlspace has foundation vents, closing them for the coldest nights is the traditional advice. Open them again afterward unless the space has been sealed.',
        'Hose bibs are a common freeze failure. Even a “frost-free” one can split if a hose is left attached.',
        'In spring, turn each spigot on and check behind it, inside the house or the crawlspace. A split in the pipe leaks only while the water is running.',
      ] },

      { h: 'The whole thing on one page' },
      { table: {
        head: ['When', 'Do this'],
        rows: [
          ['February and October', 'Push-test fence posts, latch gates, clear gutters, look for dead limbs, photograph the house'],
          ['A watch is issued', 'Store or tie down loose items, charge phones, check that alerts are switched on'],
          ['After a storm', 'Stay clear of downed lines, photograph the damage, tarp openings, call the insurer, then clean up'],
          ['Before the first frost', 'Disconnect hoses, cover spigots, insulate exposed pipes, test the main shut-off'],
          ['Hard freeze in the forecast', 'Drip faucets, open sink cabinets, keep the heat on, close the crawlspace door'],
          ['After a freeze', 'Check spigots, the crawlspace and outside walls for leaks as everything thaws'],
        ],
      } },
    ],
    sources: [
      ['National Weather Service, Huntsville', 'https://www.weather.gov/hun'],
      ['Huntsville Utilities', 'https://www.hsvutil.org'],
      ['Alabama Home Builders Licensure Board', 'https://hblb.alabama.gov'],
      ['Madison County Inspection Department: residential', 'https://www.madisoncountyal.gov/departments/inspection/residential'],
    ],
    related: ['fence', 'yard', 'gutters', 'plumbing', 'junk'],
  },

  /* ───────────────────────────────────────────── 4. Move-in punch list */
  {
    slug: 'new-to-huntsville-move-in-checklist',
    title: 'New to Huntsville? A Move-In Punch List for Your House',
    metaTitle: 'New to Huntsville? A Move-In Punch List for Your House',
    metaDesc: 'Moving to Huntsville for Redstone Arsenal or Research Park? A first-week and first-month checklist for the house, plus the local quirks nobody mentions.',
    kicker: 'Moving in',
    blurb: 'What to check in your first week and first month, and the local quirks nobody mentions at closing.',
    updated: '2026-12-29',
    readMins: 6,
    lead: 'A lot of people in Huntsville are from somewhere else. They come for Redstone Arsenal, Cummings Research Park and the companies around them, often on short notice and often in summer. If that is you, welcome. This is the list worth working through in a house that is new to you, followed by a few things about North Alabama that the closing paperwork leaves out.',
    body: [
      { h: 'First week: learn the house' },
      { p: 'None of these takes long, and all of them are easier before the boxes are unpacked.' },
      { ol: [
        '**Find the main water shut-off.** It is usually where the water line enters the house, or at the meter near the street. Turn it off and on once so you know it works, and show every adult in the house where it is.',
        '**Find the electrical panel** and label any breakers that are not labeled. While you are at it, press the test button on each GFCI outlet in the kitchen, bathrooms, garage and outdoors. It should click off and reset.',
        '**Test the smoke and carbon monoxide alarms,** and check the date on the back. Smoke alarms are generally replaced after ten years.',
        '**Change the HVAC filter** and write down the size. You will buy a lot of them. The system runs most of the summer, and spring pollen loads a filter quickly.',
        '**Walk the outside during the first good rain.** Watch where each gutter overflows and where each downspout sends its water. It should run away from the foundation, not pool against it.',
        '**Look in the attic and the crawlspace the day after that rain.** A flashlight is enough. You are looking for dark stains on the underside of the roof, damp insulation, and standing water or wet soil under the house.',
      ] },
      { p: 'Anything that turns up here goes to the top of the list. A [gutter cleaning](/services/gutter-cleaning/) and a couple of downspout extensions are the first things to try when a crawlspace is damp.' },

      { h: 'First month: make it yours' },
      { p: 'These are the jobs that turn “the place the movers left our things” into home. They bundle well, so write the whole list down before you call anyone.' },
      { ul: [
        '**Mount the TVs.** Decide on the height while sitting where you will actually watch. Over a fireplace is almost always too high. More on [TV mounting](/services/tv-mounting/).',
        '**Hang the art, mirrors, shelves and curtain rods.** Heavy pieces need studs or proper anchors, and plaster walls in older houses take different hardware from new drywall. See [picture and shelf hanging](/services/picture-hanging/).',
        '**Assemble the furniture** that arrived flat, and anchor tall bookcases and dressers to the wall if there are children in the house. See [furniture assembly](/services/furniture-assembly/).',
        '**Fix the doors that stick or will not latch.** Some of it is the house and some of it is the season, as explained below. See [door repair](/services/door-repair/).',
        '**Re-caulk the tubs and showers** if the old bead is cracked, stained or pulling away. Water behind a tub surround does slow, quiet damage.',
        '**Deal with the small plumbing annoyances:** the running toilet, the dripping faucet, the slow drain. See [plumbing repairs](/services/plumbing-repairs/).',
        '**Swap the light fixtures and ceiling fans you cannot live with.** In an Alabama summer, a working [ceiling fan](/services/ceiling-fans-light-fixtures/) in each bedroom earns its keep.',
        '**Haul off the moving debris** and whatever the last owners left in the garage. See [junk removal](/services/junk-removal/).',
      ] },

      { h: 'What surprises people about houses here' },
      { p: '**Red clay.** The soil across most of Madison County is iron-rich red clay. It stains concrete, brick, siding and socks, and fresh stains come off far more easily than old ones. It also swells when wet and shrinks when dry, which moves a house a little with the seasons.' },
      { p: '**Sticking doors and hairline cracks.** Both are usually that seasonal movement plus humidity, not a failing foundation. A hairline crack at the corner of a door frame that opens and closes through the year is common here. Cracks that keep growing, doors that get steadily worse and floors that slope are worth a foundation specialist’s opinion.' },
      { p: '**Pollen.** Tree pollen peaks in March and April and coats cars, porches and patio furniture in yellow. Wait to [wash the house](/services/pressure-washing/) until it is over, usually by late April or May.' },
      { p: '**Humidity.** Summers are long and wet, with normal highs near 91°F in July and August. Bathroom fans matter, shaded siding grows green algae, and exterior wood needs sealing on a schedule.' },
      { p: '**Rain that arrives all at once.** Huntsville gets well over 50 inches of rain a year, and a single line of storms can drop an inch or two in an afternoon. Gutters and downspout extensions do more work here than in drier places.' },
      { p: '**Two storm seasons.** The [National Weather Service office in Huntsville](https://www.weather.gov/hun) tracks a spring severe-weather season from late February to early May and a second from late October into early December. Decide where the household shelters and set up alerts that will wake you. Our [storm and freeze guide](/guides/storm-freeze-prep-north-alabama/) covers the house side of it.' },
      { p: '**A short winter with real freezes.** If you came from the north, the cold will not impress you, but the plumbing here was not built for it. Disconnect the hoses before the first frost, usually in early November, and know where that shut-off is.' },

      { h: 'Trash, yard waste and what the truck won’t take' },
      { p: 'Inside the Huntsville city limits, household trash and bagged yard waste are collected at the curb. The city publishes size and weight limits for yard-waste bags, and its [collection schedule](https://www.huntsvilleal.gov/residents/trash-recycling/residential-trash-collection/residential-curbside-collection-schedule/) shows your days.' },
      { p: 'What the crews will not take matters after a move: construction and remodeling debris, paint and chemicals.' },
      { ul: [
        '**Household hazardous waste** such as paint, batteries, automotive fluids and electronics goes to the drive-through facility at 1055 A Cleaner Way. The city lists it as free to use and open weekdays. Check the [current hours](https://www.huntsvilleal.gov/residents/trash-recycling/residential-household-hazardous-waste/) before you load the car.',
        '**Bulky items, appliances and construction debris** go to the Huntsville landfill at 4100 Leeman Ferry Road.',
        '**Everything you would rather not deal with** can be [hauled away](/services/junk-removal/).',
      ] },
      { p: 'Madison and unincorporated Madison County have their own rules and schedules, so check with your own provider if you live outside the city.' },

      { h: 'Before you change anything outside' },
      { ul: [
        '**Contact 811 before digging.** Fence posts, mailbox posts and tree planting all count. Alabama requires a free utility locate at least two full working days ahead, and a locate is only good for a limited time. Start at [al811.com](https://al811.com).',
        '**Read the covenants.** Master-planned neighborhoods such as [Hampton Cove](/service-areas/hampton-cove-owens-cross-roads/) and the [Village of Providence](/service-areas/research-park-providence/), and many subdivisions in [Madison](/service-areas/madison-al/), often set rules for fence style and height, exterior colors and outbuildings. Get approval in writing first.',
        '**Check for a historic district.** Twickenham, Old Town, Five Points and Alabama A&M are locally designated, and exterior changes there need approval from the [Historic Preservation Commission](https://www.huntsvilleal.gov/development/building-construction/historic-preservation/about/) before work starts.',
        '**Know who can do what.** Alabama reserves some work for licensed trades. Our [permits and licenses guide](/guides/alabama-handyman-permits-licenses/) sorts it out.',
      ] },
      { note: ['Renting, or in temporary housing?', 'Most of the first-week list still applies: find the shut-off, test the alarms, change the filter, and photograph the condition of the place on day one. Ask the landlord before mounting anything heavy, and [patch the holes](/services/drywall-repair/) properly when you leave.'] },
    ],
    sources: [
      ['City of Huntsville: curbside collection schedule', 'https://www.huntsvilleal.gov/residents/trash-recycling/residential-trash-collection/residential-curbside-collection-schedule/'],
      ['City of Huntsville: household hazardous waste', 'https://www.huntsvilleal.gov/residents/trash-recycling/residential-household-hazardous-waste/'],
      ['City of Huntsville: historic preservation', 'https://www.huntsvilleal.gov/development/building-construction/historic-preservation/about/'],
      ['National Weather Service, Huntsville', 'https://www.weather.gov/hun'],
      ['Alabama 811', 'https://al811.com'],
    ],
    related: ['tv', 'hang', 'assembly', 'door', 'moving'],
  },
];
