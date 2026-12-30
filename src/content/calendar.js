/*
 * Month-by-month upkeep for a Huntsville house.
 * Used on the home page and in the calendar guide.
 *
 * tasks: [instruction, service key | null]
 *   A service key links the task to that service page.
 *   null means it is a do-it-yourself check, or a job for a utility or specialist.
 */
export default [
  {
    name: 'January', short: 'Jan', theme: 'Freeze watch',
    note: 'The coldest nights of the year usually land here, and local houses are built for heat. Pipes in crawlspaces, garages and outside walls are the weak point.',
    tasks: [
      ['Find the main water shut-off and make sure the valve turns.', null],
      ['Re-caulk the tub and shower where the bead has cracked or pulled away.', 'caulk'],
      ['Patch the hairline cracks and nail pops that show up when the heat dries the house out.', 'drywall'],
      ['Put up the shelves you have been meaning to. Indoor work suits the month.', 'shelving'],
    ],
  },
  {
    name: 'February', short: 'Feb', theme: 'Before the storms',
    note: 'The spring severe-weather season opens late in the month. Fix now what the wind would find later.',
    tasks: [
      ['Push on every fence post and reset the ones that move.', null],
      ['Test every smoke and carbon monoxide alarm, and replace any past ten years.', 'alarms'],
      ['Have a tree service look at dead limbs over the roof.', null],
      ['Pick the household’s shelter spot and set up weather alerts that will wake you.', null],
    ],
  },
  {
    name: 'March', short: 'Mar', theme: 'Pollen and storms',
    note: 'Tree pollen starts coating everything, the last frost usually passes late in the month, and storm season is fully open.',
    tasks: [
      ['Wait to wash the house. The pollen is not finished.', null],
      ['Change the HVAC filter, and plan on another one in May.', null],
      ['Check weatherstripping and thresholds before the spring downpours.', 'door'],
      ['Check the dryer vent flap outside for nests. Birds like them.', 'dryer'],
    ],
  },
  {
    name: 'April', short: 'Apr', theme: 'The yellow month',
    note: 'Pollen peaks, the oaks drop their tassels into every gutter, and the rain comes in bursts.',
    tasks: [
      ['Flush the gutters after the oak tassels drop.', null],
      ['Program the thermostat for summer, or replace it with one that does it for you.', 'smart'],
      ['Clear the slow drains before houseguests and wet towels arrive.', 'drain'],
      ['Have the air conditioner serviced before the first hot week.', null],
    ],
  },
  {
    name: 'May', short: 'May', theme: 'Wash and seal',
    note: 'The pollen is mostly down and the real heat has not arrived. This is the best outdoor window of the year.',
    tasks: [
      ['Wash the pollen off the siding, driveway and porch.', null],
      ['Stain or seal the deck during a dry stretch.', null],
      ['Hang shades on the west-facing windows before the heat does.', 'blinds'],
      ['Re-caulk exterior windows and doors where the old bead has cracked.', 'caulk'],
    ],
  },
  {
    name: 'June', short: 'Jun', theme: 'Heat and humidity',
    note: 'Humidity climbs and stays. Wood swells, doors start to stick, and afternoon thunderstorms test every gutter.',
    tasks: [
      ['Tune the doors that have started to rub, and seal any bare edges.', 'door'],
      ['Replace the ceiling fan that wobbles or hums before you need it every night.', 'fixtures'],
      ['Clear the air conditioner’s condensate drain line.', null],
      ['Moving this summer? Start the move-in or move-out list early.', 'honeydo'],
    ],
  },
  {
    name: 'July', short: 'Jul', theme: 'Peak heat',
    note: 'Normal highs sit near 91°F and the air is wet. Outdoor work happens early in the morning or waits.',
    tasks: [
      ['Change the HVAC filter. The system is running most of the day.', null],
      ['Check the washing machine hoses for bulges, and swap rubber for braided stainless.', 'faucet'],
      ['Look under sinks and around toilets for slow leaks.', null],
      ['Work through the indoor list: mirrors, pictures, floating shelves.', 'hang'],
    ],
  },
  {
    name: 'August', short: 'Aug', theme: 'Indoor month',
    note: 'Still hot, still humid. A good month for the jobs that happen in the air conditioning.',
    tasks: [
      ['Fix the toilet that has been running since June.', 'toilet'],
      ['Assemble desks and shelves before school starts.', 'assembly'],
      ['Mount the TV before football season.', 'tv'],
      ['Note any new cracks above doors, and see whether they close when the fall rain returns.', null],
    ],
  },
  {
    name: 'September', short: 'Sep', theme: 'Second window',
    note: 'The heat breaks late in the month. It is the second good stretch for washing, staining and exterior paint.',
    tasks: [
      ['Wash and seal the deck if it missed the spring window.', null],
      ['Repair soft door frames and trim before the winter rain.', 'door'],
      ['Tighten the towel bars, and add a grab bar where someone needs one.', 'bath'],
      ['Sort the garage while it is cool enough to stand in it, and get things off the floor.', 'shelving'],
    ],
  },
  {
    name: 'October', short: 'Oct', theme: 'Storms, round two',
    note: 'The maples start to drop, and the second severe-weather season opens late in the month.',
    tasks: [
      ['Push-test the fence and gates again before the fall storms.', null],
      ['Replace worn weatherstripping and door sweeps before the first cold night.', 'door'],
      ['Clean the dryer vent before the heavy-laundry months.', 'dryer'],
      ['Test smoke and carbon monoxide alarms and change the batteries.', 'alarms'],
    ],
  },
  {
    name: 'November', short: 'Nov', theme: 'Leaf drop',
    note: 'The first frost usually arrives early in the month, and the oaks let go around Thanksgiving. Storm season is still open.',
    tasks: [
      ['Disconnect and drain garden hoses before the first frost.', null],
      ['Keep leaves out of the gutters and downspouts.', null],
      ['Have the furnace or heat pump serviced.', null],
      ['Fix the guest-room list before company comes: the door that won’t latch, the wobbly bed, the slow drain.', 'honeydo'],
    ],
  },
  {
    name: 'December', short: 'Dec', theme: 'Gutters, then freezes',
    note: 'The trees are finally bare, which makes early December the gutter cleaning that counts. Hard freezes become possible.',
    tasks: [
      ['Clean the gutters and flush the downspouts once the leaves are down.', null],
      ['Cover outdoor spigots and insulate any pipe you can see.', null],
      ['On a hard-freeze night, drip the faucets and open the cabinet doors under sinks.', null],
      ['Get the new TV on the wall and the box out of the hall.', 'tv'],
    ],
  },
];
