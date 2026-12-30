/*
 * Services — plumbing & bath.
 *
 * Text may use **bold** and [links](/root-relative/path/).
 * tasks: [label, minutes low, minutes high]
 *
 * The line these pages keep to is the state plumbing board's own list of work
 * that needs no certification: lavatory fixtures without touching a shut-off
 * valve; a toilet's fill valve, flapper or handle; and drain cleaning that does
 * not break the seal of a trap. The board says removing a toilet does break it.
 * plumbing(…) marks the jobs past that line; see when.js.
 */
import { plumbing } from './when.js';

export default [
  {
    key: 'bath',
    slug: 'bathroom-accessory-installation',
    name: 'Bathroom Accessories',
    short: 'Bathroom accessories',
    group: 'plumbing',
    h1: 'Bathroom Accessory Installation in Huntsville, AL',
    metaTitle: 'Bathroom Accessory Installation Huntsville AL | Bars & Mirrors',
    metaDesc: 'Towel bars, grab bars, mirrors, medicine cabinets and shower rods mounted so they stay put, on tile or drywall, in Huntsville and Madison County homes.',
    blurb: 'Towel bars, grab bars, mirrors and cabinets, fastened to hold more than a dry hand towel.',
    lead: 'The towel bar came with the house, and so did the two plastic anchors that let go of it last week. Bathroom hardware gets pulled on, leaned on and steamed every day. We mount it to framing where there is framing, use anchors rated for the job where there isn’t, and seal the holes that sit near water.',
    time: '30 min–2 hrs',
    spec: [
      ['Typical time on site', '15–30 min per towel bar or hook · 30–60 min per grab bar · 1–2 hrs for a whole bathroom'],
      ['Tell us', 'Tile, drywall or plaster, and what is already on the wall'],
      ['Permit', 'None needed'],
      ['We bring', 'Diamond bits for tile, rated anchors, a level, silicone and a stud finder'],
    ],
    includes: [
      'Towel bars, towel rings, robe hooks and paper holders',
      'Grab bars fastened to studs or blocking, or with anchors rated for them',
      'Mirrors, framed and frameless',
      'Surface-mount medicine cabinets and over-toilet shelves',
      'Shower rods, including curved ones, and shower caddies',
      'Toilet seats, soft-close and raised',
      'Old hardware removed and its holes patched',
    ],
    local: {
      h: 'Builder anchors and pink tile',
      p: [
        'In newer subdivisions around [Madison](/service-areas/madison-al/) and [Harvest](/service-areas/harvest-monrovia/), the usual complaint is a towel bar wagging on thin drywall. The bar is fine. The anchor was never meant for a family. Moving it two inches to catch a stud, or changing the anchor, ends the problem.',
        'Mid-century bathrooms in [Blossomwood](/service-areas/blossomwood-monte-sano/) and [Jones Valley](/service-areas/jones-valley/) often have their original tile set in a thick mortar bed. It is hard, it is brittle, and nobody makes it any more, so drilling is slow and wet and starts in the center of a tile, away from the edges. If you have spare tiles in the attic, keep them.',
      ],
    },
    steps: [
      ['Agree on heights', 'You hold the bar where your hand goes and we mark it. Standard heights are a starting point, not a rule.'],
      ['Look behind the wall', 'Studs are located, and so are the supply lines, which often run straight up from the faucet.'],
      ['Drill and fasten', 'Tile gets a diamond bit and water. Grab bars go to solid backing, not to hope.'],
      ['Seal and pull', 'Holes in wet areas are sealed with silicone, then everything gets a firm tug before we call it done.'],
    ],
    know: [
      ['A towel bar is not a grab bar', 'People reach for whatever is closest when they slip. If someone in the house needs support, install a bar rated for it, near the tub and near the toilet.'],
      ['33 to 36 inches', 'That is the height range accessibility standards use for horizontal grab bars. At home, the right height is the one that suits the person using it.'],
      ['Steam undoes adhesive', 'Stick-on hooks do well on glass and glazed tile. On painted drywall in a humid bathroom they tend to leave, and take the paint along.'],
    ],
    limits: [
      'Recessed cabinets where a pipe, wire or load-bearing stud is in the way.',
      'Lighted mirrors and heated towel bars that need new wiring, which is work for an electrician.',
      'Re-tiling, waterproofing and shower rebuilds.',
    ],
    faqs: [
      ['Can you put a grab bar on a tile wall?', 'Yes. The bar needs solid backing behind the tile, usually studs or blocking. Where the studs don’t line up with the place you need it, there are anchors made and rated for grab bars, and we use those by the maker’s instructions. Acrylic and fiberglass surrounds are trickier, because there can be a gap behind them.'],
      ['Why does my towel bar keep coming loose?', 'It is almost always the anchor. Small plastic plugs in half-inch drywall can’t resist being pulled sideways every day. A stud, or a toggle that spreads the load behind the wall, fixes it for good.'],
      ['Will drilling crack my tile?', 'The risk is low with a diamond bit, water, light pressure and no hammer setting. Old brittle tile and holes close to an edge carry more risk, and we point those out before drilling.'],
    ],
    related: ['caulk', 'faucet', 'hang'],
    tasks: [
      ['Mount a towel bar, ring or paper holder', 15, 30],
      ['Install a grab bar', 30, 60],
      ['Hang a bathroom mirror', 30, 60],
      ['Install a medicine cabinet (surface mount)', 45, 75],
      ['Replace a toilet seat', 15, 20],
      ['Install a shower rod', 15, 30],
    ],
  },

  {
    key: 'toilet',
    slug: 'toilet-repair-replacement',
    name: plumbing('Toilet Repair & Replacement', 'Toilet Repair'),
    short: plumbing('Toilet repair & replacement', 'Toilet repair'),
    group: 'plumbing',
    h1: plumbing('Toilet Repair & Replacement in Huntsville, AL', 'Toilet Repair in Huntsville, AL'),
    metaTitle: plumbing('Toilet Repair & Replacement Huntsville AL | Leaks & Swaps', 'Toilet Repair Huntsville AL | Running & Weak-Flush Fixes'),
    metaDesc: plumbing(
      'Running toilets quieted, rocking ones reset and worn-out ones replaced in Huntsville, Madison and Madison County homes. Old toilet hauled away.',
      'Running, hissing and weak-flushing toilets fixed in Huntsville, Madison and Madison County homes: flappers, fill valves, handles and seats, in one visit.',
    ),
    blurb: plumbing('Running, rocking, leaking or simply worn out: fixed, or swapped for a new one.', 'Running, hissing or flushing twice to do one job: the parts in the tank, put right.'),
    lead: 'You hear it at two in the morning: a hiss, a refill, silence, and then again an hour later. That is water you pay for going straight down the drain. The parts that cause it are small and wear out on a schedule, and most toilets can be put right in under an hour.',
    time: plumbing('30 min–2 hrs', '30–60 min'),
    spec: [
      ['Typical time on site', plumbing('30–60 min to stop a running toilet · 1½–2 hrs to replace one', '30–60 min to stop a running toilet · 15–30 min for a handle or seat')],
      ['Tell us', 'What it does and how often, with a photo inside the tank'],
      ['Scope', plumbing('The toilet, its seal and its supply hose', 'The parts in and on the tank. Lifting the toilet off the floor is a plumber’s job in Alabama')],
      ['We bring', 'Flappers, fill valves, handles, bolts and seat hardware in the common sizes'],
    ],
    includes: [
      'Flappers and flush-valve seals that let water slip past',
      'Fill valves that hiss, refill slowly or never quite stop',
      'Loose or broken handles, chains and lift arms',
      'Weak or partial flushes caused by the tank settings or clogged rim jets',
      'Seats replaced, tightened or changed to soft-close',
      'Clogs cleared with a plunger or closet auger',
      plumbing('Rocking or leaking toilets lifted, given a new seal and set level'),
      plumbing('New toilets installed and the old one hauled away'),
    ],
    local: {
      h: 'Old floors, old valves',
      p: [
        'A lot of [Five Points](/service-areas/five-points/) and [West Huntsville](/service-areas/west-huntsville/) bathrooms sit on wood floors over a crawlspace. A toilet that rocks there deserves attention soon, because the seal under it is flexing with every use and the water goes into the subfloor, where nobody sees it. If you can get into the crawlspace, look up at the boards around the drain. Dark, soft wood is the answer to your question.',
        'The shut-off valve by the wall is the other old-house surprise. One that hasn’t been turned since the 1970s may not close, or may drip once it has moved. Replacing that valve is a plumber’s job, so we test it gently before anything comes apart. Knowing where the main shut-off is helps too, and our [freeze guide](/guides/storm-freeze-prep-north-alabama/) explains why.',
      ],
    },
    steps: [
      ['Watch a flush', 'Lid off, one flush, eyes on the tank. Most faults show themselves in the first minute.'],
      ['Shut it off', 'Water off at the wall and the tank drained. If the valve won’t close, we stop there and tell you.'],
      ['Replace what is worn', 'Parts matched to the toilet’s make, with the chain, float and water line set properly.'],
      ['Dye test', 'Color in the tank, a wait, and a clean bowl. Then a few flushes to see that it stops when it should.'],
    ],
    know: [
      ['Find a silent leak with food coloring', 'A few drops in the tank and no flushing for fifteen minutes. If the bowl changes color, the flapper is leaking.'],
      ['The number is behind the seat', 'Most toilets have a model number stamped inside the tank or under the lid. A photo of it gets the right parts on the truck.'],
      ['Skip the in-tank tablets', 'The bleach kind sits against the rubber all day and shortens the life of flappers and seals.'],
    ],
    limits: [
      plumbing('Moving a toilet or repairing a broken drain flange below the floor.', 'Lifting, resetting or replacing a toilet. The state plumbing board counts that as opening a trap, which takes a certified plumber.'),
      'Shut-off valves and pipes in the wall or floor, which belong to a plumber.',
      'Backups in more than one fixture at once, which point to the main line.',
    ],
    faqs: [
      ['Why does my toilet run every few minutes?', 'Water is leaking from the tank into the bowl, usually past a worn flapper, and the tank keeps topping itself up. If it runs without ever stopping, look at the fill valve or a float set too high. Both are inexpensive parts.'],
      plumbing(
        ['When is it time to replace a toilet instead of repairing it?', 'When the porcelain is cracked, when it clogs constantly with nothing in the way, or when it is old enough to use 3.5 gallons a flush or more. New ones use 1.6 or less, and WaterSense models use 1.28. A toilet that only runs is worth repairing.'],
        ['Can you replace a toilet?', 'No. Alabama’s plumbing board says removing a toilet breaks the seal of a trap, and that is work for a certified plumber. We handle the parts that don’t need the toilet to move: flapper, fill valve, handle and seat. If yours is cracked, rocking or leaking at the floor, call a plumber.'],
      ),
      ['My toilet rocks. Is that urgent?', 'It is worth dealing with this month and not next year. Movement wears out the seal at the floor, and the leak that follows is hidden. Until it is fixed, keep weight centered and check the floor and the ceiling below for damp.'],
    ],
    related: ['faucet', 'drain', 'bath'],
    tasks: [
      ['Fix a running toilet', 30, 60],
      ['Replace a flush handle or toilet seat', 15, 30],
      ['Clear a clogged toilet', 20, 45],
      plumbing(['Reset a rocking or leaking toilet', 60, 90]),
      plumbing(['Replace a toilet', 90, 120]),
    ],
  },

  {
    key: 'drain',
    slug: 'drain-clearing',
    name: 'Drain Clearing',
    short: 'Drain clearing',
    group: 'plumbing',
    h1: 'Drain Clearing in Huntsville, AL',
    metaTitle: 'Drain Clearing Huntsville AL | Slow Sinks, Tubs & Showers',
    metaDesc: 'Slow bathroom sinks, tubs and showers cleared by hand in Huntsville and Madison homes. Hair and soap pulled out, no harsh chemicals, a plain answer if it’s deeper.',
    blurb: 'Slow sinks, tubs and showers opened up by hand, without the bottle of acid.',
    lead: 'If you are standing in two inches of gray water by the end of a shower, there is a plug of hair a hand’s length down the drain. It isn’t pretty and it isn’t complicated. We pull it out, clean the stopper it was hiding under, and run enough water to be sure that was the whole story.',
    time: '30–60 min',
    spec: [
      ['Typical time on site', '30–60 min for one drain · less for each one after that on the same visit'],
      ['Scope', plumbing('One slow fixture, from the drain opening through the trap', 'One slow fixture, cleared from the top without opening the trap')],
      ['Tell us', 'Which drains are slow, and whether more than one backs up at once'],
      ['Please mention', 'Any drain cleaner already poured in. It can burn hands and eyes'],
    ],
    includes: [
      'Hair and soap pulled from shower and tub drains',
      'Bathroom sink stoppers removed, cleaned and set to seal again',
      'Hand snaking through the drain opening or overflow',
      'Kitchen sinks plunged and flushed',
      'Tub stoppers that stick, drop or don’t hold water',
      'Hair catchers and strainers fitted so it doesn’t happen again',
      plumbing('Sink traps taken apart, cleaned and put back without a drip'),
    ],
    local: {
      h: 'One slow drain or a slow house?',
      p: [
        'One slow sink is a local problem, and usually a quick one. When the tub gurgles as the washing machine empties, or the lowest shower in the house backs up, the trouble is farther down in the main line, and that takes a plumber with a powered machine and often a camera. In older parts of town such as [Five Points](/service-areas/five-points/) and [Blossomwood](/service-areas/blossomwood-monte-sano/), big trees and old sewer lines are a familiar combination.',
        'Out toward [Harvest](/service-areas/harvest-monrovia/) and [Hazel Green](/service-areas/meridianville-hazel-green/), some homes are on septic. Several slow drains at once there can mean a tank that is due for pumping, so start with the septic company.',
      ],
    },
    steps: [
      ['Test every drain nearby', 'Two minutes of running water tells us whether this is one clog or a bigger one.'],
      ['Pull, don’t push', 'Stopper out and debris brought up and thrown away, not shoved along to cause trouble later.'],
      ['Flush it hard', 'A full basin let go at once shows whether the pipe is really open.'],
      ['Set the stopper', 'Cleaned, back in place and adjusted to open wide and close tight.'],
    ],
    know: [
      ['Why not drain cleaner?', 'Caustic cleaners can sit on top of a full clog, damage finishes and older pipe, and turn the next person’s work into a hazard. A plastic hair strip from the hardware store does more for a few dollars.'],
      ['Grease goes in the trash', 'It leaves the pan as a liquid and sets in the pipe like candle wax. Wipe pans with a paper towel before washing.'],
      ['A smell can be a dry trap', 'A guest shower that hasn’t run in months loses the water that blocks sewer gas. Run every drain once a month.'],
    ],
    limits: [
      'Main sewer lines, roots, camera inspections and septic systems.',
      plumbing('Broken or corroded drain pipe inside walls and floors.', 'Clogs in or past the trap that can’t be reached from the top. Taking a trap apart is plumber’s work under Alabama’s rules.'),
      'Drains that already hold a chemical cleaner, until it has been flushed out.',
    ],
    faqs: [
      ['What can I try before calling someone?', 'For a tub or bathroom sink, take the stopper out and use a plastic hair strip. For a kitchen sink, block the second drain with a wet cloth and use a cup plunger. If neither moves it, or more than one drain is slow, it is time for help.'],
      ['Do you clear main sewer lines?', 'No. If several fixtures back up together, the clog is in the main, and a plumber with a drain machine is the right call. We will tell you if that is what we find.'],
      ['Why does my shower drain keep clogging?', 'Hair and soap bind together on the crossbar just under the grate. A catcher over the drain and a two-minute clean every month or so breaks the cycle.'],
    ],
    related: ['disposal', 'faucet', 'toilet'],
    tasks: [
      ['Clear a slow bathroom sink', 30, 45],
      ['Clear a slow tub or shower drain', 30, 60],
      ['Clear a slow kitchen sink', 30, 60],
      ['Repair or adjust a sink or tub stopper', 20, 40],
    ],
  },

  {
    key: 'faucet',
    slug: 'faucet-replacement',
    name: 'Faucets & Shower Heads',
    short: 'Faucets & shower heads',
    group: 'plumbing',
    h1: 'Faucet & Shower Head Replacement in Huntsville, AL',
    metaTitle: 'Faucet Replacement Huntsville AL | Drips & Shower Heads',
    metaDesc: 'Dripping faucets repaired, old ones replaced and new shower heads fitted in Huntsville, Madison and Madison County. You pick the faucet and we put it in.',
    blurb: 'Drips stopped, tired faucets swapped and shower heads changed for ones you like.',
    lead: 'Changing a faucet is half an hour of work and an hour of lying on your back in a dark cabinet with a flashlight in your teeth. The nuts are corroded, the hoses are an inch short, and the old one won’t let go. We have the basin wrench and the patience, and you get the new faucet.',
    time: '15–90 min',
    spec: [
      ['Typical time on site', '45–90 min for a faucet · 15–30 min for a shower head'],
      ['Tell us', 'How many holes the sink has, with a photo of the faucet and one of the pipes under it'],
      ['Scope', 'From the shut-off valve to the spout. The valve itself belongs to a plumber'],
      ['You choose', 'The faucet or shower head. Have it on site before the visit'],
    ],
    includes: [
      'Bathroom faucets replaced',
      'Kitchen faucets replaced, including pull-down sprayers',
      'Drips repaired with new cartridges, washers and O-rings',
      'Supply hoses replaced with braided stainless',
      'Shower heads, hand showers and slide bars',
      'Clogged aerators and spray heads cleaned or replaced',
      'New hoses for the washing machine',
    ],
    local: {
      h: 'What we find under Huntsville sinks',
      p: [
        'In a house from the 1960s or ’70s in [South Huntsville](/service-areas/south-huntsville/), expect a faucet that has been in place long enough to become part of the sink. Mounting nuts rust, and rigid supply tubes don’t meet the new connections. We bring hoses in several lengths, and we plan for the shut-off valves to be stiff.',
        'In newer places around [Madison](/service-areas/madison-al/) the plumbing cooperates, and the job is an upgrade: builder chrome out, something with a proper sprayer in. Check two things before you buy. The number of holes in the sink or counter has to match, and a tall spout has to clear the cabinet or window above it.',
      ],
    },
    steps: [
      ['Check the valves first', 'Hot and cold are closed and tested before the old faucet is touched. If one won’t hold, you hear about it before the job goes further.'],
      ['Out with the old', 'Lines off, nuts off, and the sink scrubbed where the old base sat.'],
      ['Set the new one', 'Centered, sealed and tightened from below, with new hoses that aren’t kinked or stretched.'],
      ['Flush and dry-check', 'Aerator off for the first run to clear grit, then a dry paper towel on every joint.'],
    ],
    know: [
      ['Weak flow is often the aerator', 'Unscrew the tip of the spout and look at the screen. Grit and scale collect there. Rinse it before you replace a faucet.'],
      ['Read the flow rate', 'Shower heads carry a number in gallons per minute. WaterSense models use 2.0 or less, and the better ones still feel like a shower.'],
      ['Rubber hoses have a lifespan', 'Bulging or cracked washing-machine hoses are a flood waiting for a long weekend. Braided stainless is a cheap swap.'],
    ],
    limits: [
      'Shut-off valves, which a plumber replaces.',
      'Tub and shower valves inside the wall.',
      'New supply lines, new sinks and moving plumbing.',
    ],
    faqs: [
      ['Should I repair or replace a dripping faucet?', 'If the finish is good and the maker still sells the cartridge, repair it. If the body is corroded, parts are hard to find or you never liked it, replacing takes about the same time.'],
      ['Do I need a plumber to change a faucet in Alabama?', 'The state plumbing board lists installing or repairing lavatory fixtures among the work that doesn’t need its certification, as long as no stop or shut-off valve is removed or replaced. We stay on that side of the line. If the valve is bad, that part goes to a plumber.'],
      ['Can you install a faucet I bought online?', 'Yes. Open the box when it arrives and check that the hoses, mounting plate and hardware are there, and that it matches the holes in your sink.'],
      ['Will a new shower head fix low pressure?', 'If the old one is clogged with scale, yes. If every fixture in the house is weak, the cause is elsewhere, and a new head won’t change it.'],
    ],
    related: ['toilet', 'drain', 'caulk'],
    tasks: [
      ['Replace a bathroom faucet', 45, 90],
      ['Replace a kitchen faucet', 60, 90],
      ['Repair a dripping faucet', 30, 60],
      ['Replace a shower head', 15, 30],
      ['Replace washing machine hoses', 20, 40],
    ],
  },

  {
    key: 'disposal',
    slug: 'garbage-disposal-replacement',
    needs: ['plumbing'],
    name: 'Garbage Disposals',
    short: 'Garbage disposals',
    group: 'plumbing',
    h1: 'Garbage Disposal Replacement in Huntsville, AL',
    metaTitle: 'Garbage Disposal Replacement Huntsville AL | Jams & Leaks',
    metaDesc: 'Jammed, humming and leaking garbage disposals freed or replaced in Huntsville and Madison kitchens. New unit fitted, leak-tested and the old one hauled off.',
    blurb: 'Jammed, leaking or dead: freed if it can be, replaced if it can’t.',
    lead: 'It hums, or it does nothing, or there is a puddle in the cabinet and everything stored in there is wet. A jam is usually a ten-minute fix. A leak from the body of the disposal means the shell has rusted through, and no sealant will save it. We tell you which one you have before you buy anything.',
    time: '30 min–2 hrs',
    spec: [
      ['Typical time on site', '20–40 min to free a jam · 1–2 hrs to replace a unit'],
      ['Scope', 'Like for like, on a plug-in connection already under the sink'],
      ['Tell us', 'The brand and horsepower on the label, and whether it plugs in or is wired directly'],
      ['You choose', 'The new unit. Matching the old mount makes it quicker'],
    ],
    includes: [
      'Jams cleared and the overload reset',
      'Disposal replaced, with a new sink flange and seal',
      'Dishwasher drain hose reconnected, and the knockout plug removed when it needs to be',
      'Drain connections lined up and leak-tested',
      'Splash guards and stoppers replaced',
      'The old unit hauled away',
    ],
    local: {
      h: 'Newer kitchens, older kitchens',
      p: [
        'In [Madison](/service-areas/madison-al/) and [Hampton Cove](/service-areas/hampton-cove-owens-cross-roads/) subdivisions, the disposal is often the basic one the builder installed, and up and down the street they give out around the same time. The replacement normally drops onto the same plumbing with a switched outlet already in the cabinet.',
        'In older houses the sink came first and the disposal was added later, sometimes creatively. We look for an outlet that was never meant to be there, a drain that runs uphill and a cabinet floor that has been wet for years. If you are on septic, as some homes near [Harvest](/service-areas/harvest-monrovia/) are, ask your septic company how it feels about a disposal at all.',
      ],
    },
    steps: [
      ['Power off, then diagnose', 'Unplugged first, always. Then the jam, the reset button and the source of any leak.'],
      ['Take it down', 'The drain and dishwasher hose come off, the unit twists free and the old flange is scraped clean.'],
      ['Mount the new one', 'Fresh seal, tight mount, and the drain lined up so nothing is under strain.'],
      ['Fill and release', 'A full sink dropped through it with the motor running, and a dry towel under every joint.'],
    ],
    know: [
      ['There is a reset button', 'It is on the bottom, usually red. If the unit is silent, press it before you call anyone. If it hums, switch it off first, because a jammed motor overheats.'],
      ['Most have a hex socket underneath', 'A quarter-inch hex key turned back and forth in the center of the base frees many jams from below, so hands stay out of the top.'],
      ['Strings, starch and grease', 'Celery and onion skins wrap, rice and potato peels turn to paste, and grease sets. Those go in the trash. Run cold water before, during and after.'],
    ],
    limits: [
      'New outlets, switches or direct wiring under the sink, which are an electrician’s work.',
      'Adding a disposal where there has never been one.',
      'Corroded drain pipe in the wall.',
    ],
    faqs: [
      ['Why does my disposal hum but not spin?', 'Something is wedged between the plate and the ring: a bottle cap, a bone, a bit of glass. Switch it off right away. With the power disconnected, turning the motor from below usually releases it.'],
      ['Can a leaking disposal be repaired?', 'It depends where the water comes from. At the sink flange or a hose connection, yes. From the bottom or the seam of the unit, no: that is internal corrosion, and it needs replacing.'],
      ['What size disposal do I need?', 'Half a horsepower handles one or two people and light use. A family that cooks is happier with three-quarters, which also tends to be quieter. Check the height of the unit against your cabinet and drain.'],
    ],
    related: ['drain', 'faucet', 'caulk'],
    tasks: [
      ['Free a jammed disposal', 20, 40],
      ['Replace a garbage disposal', 60, 120],
      ['Replace a splash guard or stopper', 10, 20],
    ],
  },
];
