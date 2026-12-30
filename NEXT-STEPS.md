# Next steps

The new service menu (section 1 of these notes) is built. What is left is below.
Delete this file once it is done.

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

- The business holds none of these licenses today, so the matching pages and wording
  are off. The switches are under `licensedWork` in `src/site.config.js`.
- The plumbing board's FAQ also says removing a toilet breaks a trap seal, so toilet
  replacement and garbage disposals are off as well.
- The permits guide in `src/content/guides.js` currently gives fixture and fan swaps to
  an electrician "or a handyman where the board's rules allow". Rewrite it to match
  the notes above.
- Do not print "licensed" anywhere until the license numbers are in `src/site.config.js`.
