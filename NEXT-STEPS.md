# Next steps

The site in this branch is finished and builds clean (`node build.js`, 39 pages).
The work below was planned but not started, so none of it is in the code yet.
Delete this file once it is done.

## 1. Reshape the service menu

Today the site has 16 service pages, about half of them outdoor and hauling work.
The planned menu is 21 pages of mostly indoor fix-it work in seven groups:

| Group | Page | Key | URL |
|---|---|---|---|
| Plumbing & bath | Bathroom Accessories | `bath` | `/services/bathroom-accessory-installation/` |
| Plumbing & bath | Toilet Repair & Replacement | `toilet` | `/services/toilet-repair-replacement/` |
| Plumbing & bath | Drain Clearing | `drain` | `/services/drain-clearing/` |
| Plumbing & bath | Faucets & Shower Heads | `faucet` | `/services/faucet-replacement/` |
| Plumbing & bath | Garbage Disposals | `disposal` | `/services/garbage-disposal-replacement/` |
| Electrical & lighting | Ceiling Fans & Light Fixtures | `fixtures` | `/services/ceiling-fans-light-fixtures/` |
| Electrical & lighting | Light Switches & Outlets | `outlets` | `/services/light-switch-outlet-replacement/` |
| Doors & hardware | Doors, Knobs & Deadbolts | `door` | `/services/door-repair-installation/` |
| Home safety | Smoke & Carbon Monoxide Alarms | `alarms` | `/services/smoke-detector-installation/` |
| Smart home & mounts | Video Doorbells & Security Cameras | `doorbell` | `/services/doorbell-camera-installation/` |
| Smart home & mounts | TV Mounting & Sound Bars | `tv` | `/services/tv-mounting/` |
| Smart home & mounts | Smart Home Device Setup | `smart` | `/services/smart-home-installation/` |
| Around the house | Picture & Mirror Hanging | `hang` | `/services/picture-hanging/` |
| Around the house | Blinds & Curtains | `blinds` | `/services/blinds-curtain-installation/` |
| Around the house | Furniture Assembly | `assembly` | `/services/furniture-assembly/` |
| Around the house | Drywall Repair | `drywall` | `/services/drywall-repair/` |
| Around the house | Closet & Garage Shelving | `shelving` | `/services/closet-garage-shelving/` |
| Around the house | Caulking | `caulk` | `/services/caulking/` |
| Around the house | Dryer Vent Cleaning | `dryer` | `/services/dryer-vent-cleaning/` |
| Whole lists | Honey-Do Lists | `honeydo` | `/services/honey-do-list/` |
| Whole lists | Commercial Handyman | `commercial` | `/services/commercial-handyman/` |

Smaller jobs fold into those pages: cabinet knobs and pulls (doors), bulb changes on
high ceilings (fans and fixtures), sound bars (TV mounting), floating shelves (picture
hanging), curtain rods (blinds), smart locks and thermostats (smart home).

Pages to switch off, or keep as optional extras: gutter cleaning, pressure washing,
yard cleanup, fence repair, deck repair, junk removal, moving help and interior
painting. The general plumbing and general repairs pages are replaced by the specific
pages above.

Files this touches:

- `src/content/services.js` (the `ORDER` list and groups) and the `services-*.js` entries
- `src/content/home.js`, `faqs.js`, `areas.js`, `guides.js`, `calendar.js` (they name and link the current services)
- `assets/js/house/scene.js`: one `ANCHORS` entry per service key, plus new rooms and props (bathroom, laundry and dryer vent, closet shelving, smoke alarm, doorbell and camera)
- `build.js` (the "Not offered" line in `llms.txt`) and `README.md`

## 2. Wording to change

The home headline ("One visit, the whole list") and the "Odd jobs" in the tagline are
too close to the slogan and name of another Huntsville handyman company. Replace both
in `src/content/home.js` and `src/site.config.js`, then rebuild.

## 3. Alabama licensing

Researched in December 2026 from the boards' own sites and the Alabama Code.
Confirm with each board before launch.

- **Electrical** (Alabama Electrical Contractors Board). A 2020 board notice says
  hanging or replacing light fixtures and ceiling fans for pay is electrical contracting
  and needs a license. Switches and outlets are the same kind of work. Systems of 25
  volts or less are outside that law. The board adopted new rules in February 2026
  that were not reviewed here.
- **Locks, cameras and alarms** (Alabama Electronic Security Board of Licensure). A
  license is required to install or service locks, security cameras and alarm systems
  for pay. Exemptions are listed in Ala. Code 34-1A-6.
- **Plumbing** (Plumbers and Gas Fitters Examining Board). The board's FAQ says
  installing or repairing lavatory fixtures needs no license as long as no shut-off
  valve is removed or replaced. Whether toilets, disposals and drain clearing fall
  under that is not confirmed. Valves, pipes inside walls, water heaters, sewer lines
  and all gas work belong to a certified plumber or gas fitter.
- Alabama has no "handyman license". Residential jobs over $10,000 need a licensed
  home builder.

What follows from that:

- The business needs the matching license for the electrical, lock and camera pages,
  or those pages should come out of the menu.
- The permits guide in `src/content/guides.js` currently gives fixture and fan swaps to
  an electrician "or a handyman where the board's rules allow". Rewrite it to match
  the notes above.
- Do not print "licensed" anywhere until the license numbers are in `src/site.config.js`.
