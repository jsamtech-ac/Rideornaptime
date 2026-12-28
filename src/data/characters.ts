/** Bump whenever character locations, dining, or seasonal dates are re-checked. */
export const CHARACTERS_LAST_REVIEWED = '2026-12-28'

export type CharacterPark = 'DL' | 'DCA'

export type Reliability = 'scheduled' | 'roaming' | 'rare'

export type LineExpectation = 'short' | 'medium' | 'long' | 'very-long'

export type KidVerdict = 'must-meet' | 'great' | 'maybe' | 'skip'

export interface CharacterLocation {
  park: CharacterPark
  land: string
  spot: string
  typicalTimes?: string
  reliability: Reliability
}

export interface CharacterKidAppeal {
  age2: KidVerdict
  age4: KidVerdict
  age6: KidVerdict
  age8: KidVerdict
}

export interface Character {
  id: string
  name: string
  franchise: string
  locations: CharacterLocation[]
  kidAppeal: CharacterKidAppeal
  expectedLine: LineExpectation
  notes?: string
}

export const LINE_LABEL: Record<LineExpectation, string> = {
  short: 'Short (under 15 min)',
  medium: 'Medium (15–30 min)',
  long: 'Long (30–60 min)',
  'very-long': 'Very long (60+ min)',
}

export const RELIABILITY_LABEL: Record<Reliability, string> = {
  scheduled: 'Scheduled in the Disneyland app',
  roaming: "Roaming — you'll find them by walking the land",
  rare: 'Rare — sporadic, no posted schedule',
}

export const VERDICT_LABEL: Record<KidVerdict, string> = {
  'must-meet': 'Must meet',
  great: 'Great',
  maybe: 'Maybe',
  skip: 'Skip',
}

export const DL_LAND_ORDER = [
  'Main Street, U.S.A.',
  'Fantasyland',
  'Fantasyland (Fantasy Faire)',
  'Adventureland',
  'Frontierland',
  'New Orleans Square',
  'Bayou Country',
  "Star Wars: Galaxy's Edge",
  'Tomorrowland',
  "Mickey's Toontown",
]

export const DCA_LAND_ORDER = [
  'Buena Vista Street',
  'Hollywood Land',
  'San Fransokyo Square',
  'Avengers Campus',
  'Pixar Pier',
  'Paradise Gardens',
  'Grizzly Peak',
  'Cars Land',
]

export const DL_LAND_INTROS: Record<string, string> = {
  'Main Street, U.S.A.':
    'Town Square Theater is the headline Mickey meet — be in line by 9:05 AM or come back after 4 PM.',
  Fantasyland:
    'The roaming hotspot. Alice, Mad Hatter, Peter Pan, Captain Hook, Fairy Godmother — all walk-ups, no formal lines.',
  'Fantasyland (Fantasy Faire)':
    "Royal Hall's core lineup is usually Cinderella, Belle, Snow White, and Aurora, with Ariel, Rapunzel, Tiana, Jasmine, Mulan, and Elena rotating in. Ask the cast member at the door who's inside before joining.",
  Adventureland:
    'Jasmine and Aladdin roam near the Bazaar and Enchanted Tiki Room. Moana turns up occasionally but has no fixed spot — check the app.',
  Frontierland:
    'Big Thunder Trail is a quiet character corner — Woody, Jessie, Pocahontas all roam. El Zocalo Park hosts Miguel and Mirabel.',
  'New Orleans Square':
    "Tiana meets here near Tiana's Palace and the Riverboat landing — usually an easier walk-up than Royal Hall.",
  'Bayou Country':
    'Chip & Dale roam near Hungry Bear Restaurant, and Pooh and pals turn up near The Many Adventures of Winnie the Pooh. Usually walk-ups.',
  "Star Wars: Galaxy's Edge":
    "Moments and patrols, not photo lines. Walk the land and you'll cross paths with Rey, Chewbacca, Stormtroopers, Mando & Grogu, and — since April 29, 2026 — Luke, Leia, Han, and Darth Vader. Kylo Ren moved to Star Wars Launch Bay in Tomorrowland.",
  Tomorrowland:
    "Star Wars Launch Bay (across from Autopia) hosts the Kylo Ren meet on a posted schedule — a real photo op, unlike the Galaxy's Edge encounters.",
  "Mickey's Toontown":
    "The single densest character zone in the resort. Mickey & Minnie's Runaway Railway is here, and the playground has one exit so kids can run while you regroup.",
}

export const DCA_LAND_INTROS: Record<string, string> = {
  'Buena Vista Street':
    'Mickey and friends greet guests along Buena Vista Street on a rotating basis — a good DCA backup if Town Square Theater is slammed. Through Jan 6, Miguel joins Mariachi Alegría de Disneyland for holiday songs here on select days.',
  'Hollywood Land':
    'Anna & Elsa Royal Welcome is here — the most demanded meet at the resort. Mike & Sulley meet near the Monsters, Inc. attraction (slated to close, no date yet), and the Zootopia crew has been meeting on the Hollywood Backlot near the Studio Store since Nov 2025.',
  'San Fransokyo Square':
    'Baymax and Hiro greet outside the Hamada Bot Shop — one of the friendliest big-character meets for little kids. Check the app for times.',
  'Avengers Campus':
    "The Marvel lineup. Spider-Man's rooftop drop is the showstopper — set a reminder in the app and be in position 15 min early. New from Nov 20, 2026: the Fantastic Four make limited-time appearances near Avengers HQ, and Bucky Barnes and Yelena Belova joined the Heroic Encounters lineup on Nov 27. Since Dec 11, Doctor Doom stars in a limited-time evening showdown: he and three Haazareth witches take on the Fantastic Four and the Avengers, then hold the campus for the rest of the night. Disney hasn't published showtimes or an end date (an armored villain takeover after dark is a pass for most 2–4 year olds). Through Jan 6, the Guardians of the Galaxy Awesome Dance Off! Holiday Edition (Star-Lord and Deadpool) plays out front of Mission: Breakout.",
  'Pixar Pier':
    'The roam-heaviest area in the resort. Buzz, Joy & Sadness, Incredibles, and the Toy Story crew all rotate here.',
  'Paradise Gardens':
    "Seasonal meets. Right now (through Jan 6) Mirabel hosts Mirabel's Gifts of the Season during the Festival of Holidays on select days. Next is Mulan during Lunar New Year (Jan 22 – Feb 21, 2027), then Miguel & Dante at Plaza de la Familia (Aug 20 – Nov 2, 2027).",
  'Grizzly Peak':
    "Santa's Holiday Visit takes over Redwood Creek Challenge Trail from Nov 13 – Dec 24, 2026 — usually a shorter line than Santa at Disneyland.",
  'Cars Land':
    'Lightning McQueen and Mater make short, unscheduled appearances (in costume during Halloween Time). The land itself is the meet.',
}

export const characters: Character[] = [
  // ─── CLASSIC FAB FIVE & FRIENDS ────────────────────────────────────────────
  {
    id: 'mickey-mouse',
    name: 'Mickey Mouse',
    franchise: 'Classic',
    locations: [
      {
        park: 'DL',
        land: 'Main Street, U.S.A.',
        spot: 'Town Square Theater',
        typicalTimes: 'All day, park open until 1 hour before close',
        reliability: 'scheduled',
      },
      {
        park: 'DL',
        land: "Mickey's Toontown",
        spot: "Mickey & Minnie's Runaway Railway exit area",
        typicalTimes: 'Intermittent throughout the day',
        reliability: 'roaming',
      },
      {
        park: 'DCA',
        land: 'Buena Vista Street',
        spot: 'Rotating Fab Five greetings along Buena Vista Street',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'very-long',
    notes:
      'If Mickey is the must-do, get in line at Town Square Theater by 9:05 AM. By 10 AM it balloons to 60 minutes and never recovers.',
  },
  {
    id: 'minnie-mouse',
    name: 'Minnie Mouse',
    franchise: 'Classic',
    locations: [
      {
        park: 'DL',
        land: "Mickey's Toontown",
        spot: "Minnie's House (when open) or roaming Toontown",
        typicalTimes: 'Most of operating day',
        reliability: 'scheduled',
      },
      {
        park: 'DL',
        land: 'Main Street, U.S.A.',
        spot: 'Town Square — alternating with Mickey',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'great', age8: 'great' },
    expectedLine: 'long',
    notes:
      "Toontown is usually shorter than Town Square for Minnie. Hit her there before 10 AM and you're in and out in 20 minutes.",
  },
  {
    id: 'donald-duck',
    name: 'Donald Duck',
    franchise: 'Classic',
    locations: [
      {
        park: 'DL',
        land: "Mickey's Toontown",
        spot: "Near Donald's Duck Pond, roaming",
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'medium',
    notes:
      'Donald is one of the funniest characters to meet — he mimes a tantrum if you ask for autographs in a bad order. Worth bringing a fat Sharpie for.',
  },
  {
    id: 'daisy-duck',
    name: 'Daisy Duck',
    franchise: 'Classic',
    locations: [
      {
        park: 'DL',
        land: "Mickey's Toontown",
        spot: 'Roaming Toontown, often near CenTOONial Park',
        reliability: 'roaming',
      },
      {
        park: 'DL',
        land: 'Main Street, U.S.A.',
        spot: 'Town Square greetings with the Fab Five',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'short',
    notes:
      "Daisy is a reliable walk-up and great with shy kids — she loves showing off her outfit. She's also the host of Daisy's Holiday Pajama Party at Storytellers Café (Nov 16, 2026 – Jan 3, 2027): kids come in pajamas, Donald, Chip 'n Dale, and Pluto join in, and it's built for the 2–6 crowd. Book it early.",
  },
  {
    id: 'goofy',
    name: 'Goofy',
    franchise: 'Classic',
    locations: [
      {
        park: 'DL',
        land: "Mickey's Toontown",
        spot: "Goofy's How-To-Play Yard area, roaming",
        reliability: 'roaming',
      },
      {
        park: 'DL',
        land: 'Main Street, U.S.A.',
        spot: 'Occasional Main Street appearances',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'medium',
    notes:
      "Goofy hams it up for photos better than any other character. If your kid is shy, Goofy is the easiest first meet — he'll do the work.",
  },
  {
    id: 'pluto',
    name: 'Pluto',
    franchise: 'Classic',
    locations: [
      {
        park: 'DL',
        land: "Mickey's Toontown",
        spot: 'Roaming, usually near central plaza',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'short',
    notes:
      'Pluto is the friendliest big-costume character for nervous toddlers — he greets gently and lets kids pet him like a dog.',
  },
  {
    id: 'clarabelle-cow',
    name: 'Clarabelle Cow',
    franchise: 'Classic',
    locations: [
      {
        park: 'DL',
        land: 'Main Street, U.S.A.',
        spot: 'Town Square, occasional',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'great', age6: 'maybe', age8: 'skip' },
    expectedLine: 'short',
    notes:
      "A rare park sighting, so character dining is the reliable way to meet her. Right now she's at Mickey's Christmas Carol Feast at Storytellers Café (Nov 16, 2026 – Jan 3, 2027, with Mickey, Minnie, Goofy, and Scrooge). During Halloween Time she hosts Clarabelle's Enchanted Halloween Dinner there.",
  },
  {
    id: 'chip-and-dale',
    name: 'Chip & Dale',
    franchise: 'Classic',
    locations: [
      {
        park: 'DL',
        land: 'Bayou Country',
        spot: 'Near Hungry Bear Restaurant, roaming',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'short',
    notes:
      'Easy walk-ups. They also show up at Storytellers Café character dining at the Grand Californian (the theme changes seasonally) — if Chip & Dale are the bullseye, check that meal.',
  },
  {
    id: 'pooh-and-friends',
    name: 'Winnie the Pooh, Tigger & Eeyore',
    franchise: 'Classic',
    locations: [
      {
        park: 'DL',
        land: 'Bayou Country',
        spot: 'Near The Many Adventures of Winnie the Pooh',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'short',
    notes:
      'Soft, slow-moving, and toddler-proof — Pooh is the best first meet for a nervous 2-year-old. They also visit tables at the Plaza Inn character breakfast on Main Street.',
  },

  // ─── PRINCESSES (DL) ──────────────────────────────────────────────────────
  {
    id: 'cinderella',
    name: 'Cinderella',
    franchise: 'Princesses',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland (Fantasy Faire)',
        spot: 'Royal Hall',
        typicalTimes: 'Park open until ~6 PM',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'long',
    notes:
      'Royal Hall rotates three princesses per visit, randomized. Ask the cast member at the door which three are inside before you join the line — if your kid only wants Cinderella, you can wait for the right rotation.',
  },
  {
    id: 'aurora',
    name: 'Aurora (Sleeping Beauty)',
    franchise: 'Princesses',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland (Fantasy Faire)',
        spot: 'Royal Hall',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'long',
    notes:
      "Aurora is one of the most consistently-present Royal Hall princesses. If you're flexible on which princess, you'll almost always catch her.",
  },
  {
    id: 'snow-white',
    name: 'Snow White',
    franchise: 'Princesses',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland (Fantasy Faire)',
        spot: 'Royal Hall',
        reliability: 'scheduled',
      },
      {
        park: 'DL',
        land: 'Fantasyland',
        spot: "Near Snow White's Wishing Well",
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'long',
    notes:
      'Snow White also wanders near the Wishing Well periodically — a quieter meet than Royal Hall if you happen to catch her there.',
  },
  {
    id: 'rapunzel',
    name: 'Rapunzel',
    franchise: 'Princesses',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland (Fantasy Faire)',
        spot: 'Royal Hall (rotating)',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'long',
    notes:
      "Rapunzel rotates into Royal Hall rather than being there every day, so ask the cast member at the door before you join. Worth it when she's in — the Tangled fanbase spans 2 to 12.",
  },
  {
    id: 'mulan',
    name: 'Mulan',
    franchise: 'Princesses',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland (Fantasy Faire)',
        spot: 'Royal Hall (less frequent rotation)',
        reliability: 'rare',
      },
      {
        park: 'DCA',
        land: 'Paradise Gardens',
        spot: 'Lunar New Year Procession (seasonal)',
        typicalTimes: 'Lunar New Year only — Jan 22 – Feb 21, 2027',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'medium',
    notes:
      'Mulan is rare year-round but reliable during Lunar New Year at DCA. If your kid is Mulan-obsessed, plan around Lunar New Year at DCA, Jan 22 – Feb 21, 2027.',
  },
  {
    id: 'tiana',
    name: 'Tiana',
    franchise: 'Princesses',
    locations: [
      {
        park: 'DL',
        land: 'New Orleans Square',
        spot: "Near Tiana's Palace and the Riverboat landing",
        typicalTimes: 'Multiple slots throughout the day',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'medium',
    notes:
      "Tiana has a regular spot in New Orleans Square, a short walk from Tiana's Bayou Adventure next door in Bayou Country. Way easier walk-up than Royal Hall.",
  },
  {
    id: 'pocahontas',
    name: 'Pocahontas',
    franchise: 'Princesses',
    locations: [
      {
        park: 'DL',
        land: 'Frontierland',
        spot: 'Big Thunder Trail near the Rivers of America',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'maybe', age4: 'great', age6: 'great', age8: 'maybe' },
    expectedLine: 'short',
    notes:
      'Often a walk-up. Pair this with riding Big Thunder Mountain or hitting Woody & Jessie nearby — three meets and a coaster in one corner.',
  },
  {
    id: 'belle',
    name: 'Belle',
    franchise: 'Princesses',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland (Fantasy Faire)',
        spot: 'Royal Hall',
        reliability: 'scheduled',
      },
      {
        park: 'DL',
        land: 'Fantasyland',
        spot: 'Storytelling at the Royal Theatre (with Beast, occasional)',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'long',
    notes:
      "For a calmer, guaranteed princess meal, book Disney Princess Breakfast Adventures at the Grand Californian — Belle is part of the rotating princess lineup there. (She's not at Storytellers Café; that meal is Mickey and pals.)",
  },
  {
    id: 'moana',
    name: 'Moana',
    franchise: 'Princesses',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland',
        spot: 'No fixed spot — roams; check the app',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'medium',
    notes:
      "Moana doesn't have a fixed meet location — she rotates in and out and sightings are inconsistent. Check the Disneyland app on your visit day rather than counting on a set spot.",
  },
  {
    id: 'jasmine-and-aladdin',
    name: 'Jasmine & Aladdin',
    franchise: 'Princesses',
    locations: [
      {
        park: 'DL',
        land: 'Adventureland',
        spot: 'Near the Adventureland Bazaar / Enchanted Tiki Room',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'short',
    notes:
      'Usually a walk-up, and a nice princess meet without the Royal Hall line. Jasmine also rotates into Royal Hall on some days.',
  },

  // ─── FANTASYLAND CHARACTERS ───────────────────────────────────────────────
  {
    id: 'alice',
    name: 'Alice (in Wonderland)',
    franchise: 'Fantasyland',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland',
        spot: 'Near Mad Tea Party / Jolly Holiday Bakery',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'short',
    notes:
      "Alice is the easiest princess-adjacent meet — almost always a walk-up. Great consolation if Royal Hall's line is brutal.",
  },
  {
    id: 'mad-hatter',
    name: 'Mad Hatter',
    franchise: 'Fantasyland',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland',
        spot: 'Near Mad Tea Party',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'maybe', age4: 'great', age6: 'great', age8: 'great' },
    expectedLine: 'short',
    notes:
      "The Mad Hatter does some of the funniest improv at the resort. Worth a 10-minute walk-up — he's a character moment, not a photo line.",
  },
  {
    id: 'peter-pan',
    name: 'Peter Pan',
    franchise: 'Fantasyland',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland',
        spot: 'Castle Courtyard / Fantasyland Path',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'medium',
    notes:
      "Peter often appears with Wendy nearby. He's fantastic with kids — actually swordfights with them. Stake out the courtyard around 11 AM.",
  },
  {
    id: 'captain-hook',
    name: 'Captain Hook',
    franchise: 'Fantasyland',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland',
        spot: 'Castle Courtyard / Small World Promenade',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'maybe', age6: 'great', age8: 'great' },
    expectedLine: 'short',
    notes:
      'Hook leans into the villain bit — booming voice, threats. Kids 6+ love it, toddlers melt down. Read your kid.',
  },
  {
    id: 'fairy-godmother',
    name: 'Fairy Godmother',
    franchise: 'Fantasyland',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland',
        spot: 'Castle Courtyard near Bibbidi Bobbidi Boutique',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'short',
    notes:
      "The gentlest big-character meet at the resort. If your toddler is scared of Mickey's size, start here.",
  },
  {
    id: 'mary-poppins-and-bert',
    name: 'Mary Poppins & Bert',
    franchise: 'Classic',
    locations: [
      {
        park: 'DL',
        land: 'Main Street, U.S.A.',
        spot: 'Near Jolly Holiday Bakery Cafe and the castle hub',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'maybe', age4: 'great', age6: 'great', age8: 'maybe' },
    expectedLine: 'short',
    notes:
      'Practically perfect in every way — and sporadic. A bonus if you spot them on the way to breakfast at Jolly Holiday, not one to plan around.',
  },
  {
    id: 'bluey-and-bingo',
    name: 'Bluey & Bingo',
    franchise: 'Bluey',
    locations: [
      {
        park: 'DL',
        land: 'Fantasyland',
        spot: "Fantasyland Theatre — Bluey's Best Day Ever! show and play area",
        typicalTimes: 'Thursday–Monday (dark Tuesday & Wednesday)',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'medium',
    notes:
      "Not a classic photo line — it's a short live show plus a dance party and activity area with Bluey and Bingo. A top pick for 2–5 year olds. Check the app for showtimes, and remember it's dark Tuesdays and Wednesdays. Coming May 25, 2027: a separate Bluey and Bingo character experience at DCA, inside Stage 17 in Hollywood Land (format and times not announced yet).",
  },

  // ─── FROZEN (DCA) ─────────────────────────────────────────────────────────
  {
    id: 'anna-and-elsa',
    name: 'Anna & Elsa',
    franchise: 'Frozen',
    locations: [
      {
        park: 'DCA',
        land: 'Hollywood Land',
        spot: 'Disney Animation Building — Anna & Elsa Royal Welcome',
        typicalTimes: 'Park open until ~5 PM, varies',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'very-long',
    notes:
      'The most demanded character meet at the resort. Rope-drop DCA and go straight here — 20 min wait at 8:05 AM, 90 min by 10 AM. If you arrive mid-afternoon, abort and try after 4 PM when the line dips.',
  },

  // ─── ZOOTOPIA (DCA, new late 2025) ────────────────────────────────────────
  {
    id: 'judy-hopps',
    name: 'Judy Hopps',
    franchise: 'Zootopia',
    locations: [
      {
        park: 'DCA',
        land: 'Hollywood Land',
        spot: 'Hollywood Backlot, near the Studio Store kiosk',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'maybe', age4: 'great', age6: 'must-meet', age8: 'great' },
    expectedLine: 'medium',
    notes:
      'Debuted Nov 24, 2025 for Zootopia 2. Judy and Nick meet together at set times on the Hollywood Backlot — check the app, since movie-promo meets can wind down without much notice. A big hit with kids who know the movie.',
  },
  {
    id: 'nick-wilde',
    name: 'Nick Wilde',
    franchise: 'Zootopia',
    locations: [
      {
        park: 'DCA',
        land: 'Hollywood Land',
        spot: 'Hollywood Backlot, near the Studio Store kiosk',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'maybe', age4: 'great', age6: 'must-meet', age8: 'great' },
    expectedLine: 'medium',
    notes:
      'Meets alongside Judy Hopps on the Hollywood Backlot. Pair it with Anna & Elsa or Monsters, Inc. — they are all steps apart.',
  },
  {
    id: 'officer-clawhauser',
    name: 'Officer Clawhauser',
    franchise: 'Zootopia',
    locations: [
      {
        park: 'DCA',
        land: 'Hollywood Land',
        spot: 'Hollywood Backlot (sporadic)',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'maybe', age4: 'great', age6: 'great', age8: 'maybe' },
    expectedLine: 'short',
    notes:
      'The cheetah desk sergeant was billed as a limited-time meet when the Zootopia crew debuted — a fun bonus if you catch him, but not one to plan around.',
  },
  {
    id: 'baymax-and-hiro',
    name: 'Baymax & Hiro',
    franchise: 'Disney Animation',
    locations: [
      {
        park: 'DCA',
        land: 'San Fransokyo Square',
        spot: 'Outside the Hamada Bot Shop',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'short',
    notes:
      'Baymax gives the gentlest hugs at the resort — a great first big-character meet. Lines are usually short; check the app for times.',
  },

  // ─── PIXAR (mostly DCA) ───────────────────────────────────────────────────
  {
    id: 'woody',
    name: 'Woody',
    franchise: 'Pixar — Toy Story',
    locations: [
      {
        park: 'DL',
        land: 'Frontierland',
        spot: 'Big Thunder Trail',
        reliability: 'roaming',
      },
      {
        park: 'DCA',
        land: 'Pixar Pier',
        spot: 'Roaming the boardwalk',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'short',
    notes:
      'Woody appears in two parks — Big Thunder Trail (DL) is the shorter line if both parks have him out. Almost always a walk-up.',
  },
  {
    id: 'jessie',
    name: 'Jessie',
    franchise: 'Pixar — Toy Story',
    locations: [
      {
        park: 'DL',
        land: 'Frontierland',
        spot: 'Big Thunder Trail (with Woody)',
        reliability: 'roaming',
      },
      {
        park: 'DCA',
        land: 'Pixar Pier',
        spot: 'Roaming',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'short',
    notes: 'Usually paired with Woody. Easy double-meet — bring a Sharpie because both will sign.',
  },
  {
    id: 'buzz-lightyear',
    name: 'Buzz Lightyear',
    franchise: 'Pixar — Toy Story',
    locations: [
      {
        park: 'DCA',
        land: 'Pixar Pier',
        spot: 'Near Toy Story Midway Mania',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'medium',
    notes:
      'Buzz at Pixar Pier is way more reliable than the rare appearances at DL. The costume is enormous — toddlers either love it or freeze.',
  },
  {
    id: 'incredibles',
    name: 'The Incredibles (Mr. & Mrs. Incredible)',
    franchise: 'Pixar — Incredibles',
    locations: [
      {
        park: 'DCA',
        land: 'Pixar Pier',
        spot: 'Near Incredicoaster entrance',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'must-meet' },
    expectedLine: 'medium',
    notes:
      'Mr. & Mrs. Incredible meet together. Frozone shows up occasionally for the family photo. Older kids who watched Incredibles 2 are the target audience.',
  },
  {
    id: 'joy-and-sadness',
    name: 'Joy & Sadness',
    franchise: 'Pixar — Inside Out',
    locations: [
      {
        park: 'DCA',
        land: 'Pixar Pier',
        spot: 'Near Inside Out Emotional Whirlwind',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'medium',
    notes:
      'Joy and Sadness meet as a pair — short, sweet, perfect after riding Emotional Whirlwind. Inside Out 2 made this one of the highest-demand Pixar meets.',
  },
  {
    id: 'mike-and-sulley',
    name: 'Mike & Sulley',
    franchise: 'Pixar — Monsters Inc.',
    locations: [
      {
        park: 'DCA',
        land: 'Hollywood Land',
        spot: 'Near Monsters, Inc. attraction',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'maybe', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'medium',
    notes:
      "Sulley's costume is huge — some 2-year-olds love him as a giant teddy bear, others run. Pair with riding Monsters, Inc., which is slated to close (no date announced yet).",
  },
  {
    id: 'russell-and-dug',
    name: 'Russell & Dug (Up)',
    franchise: 'Pixar — Up',
    locations: [
      {
        park: 'DCA',
        land: 'Pixar Pier',
        spot: 'Roaming, occasional',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'great', age6: 'great', age8: 'maybe' },
    expectedLine: 'short',
    notes:
      "When they're out, Dug is the highlight — the costume is incredible and he 'talks' through cast member voicing. Pure walk-up when you spot them.",
  },
  {
    id: 'lightning-mcqueen-and-mater',
    name: 'Lightning McQueen & Mater',
    franchise: 'Pixar — Cars',
    locations: [
      {
        park: 'DCA',
        land: 'Cars Land',
        spot: 'Short appearances along Route 66 (sometimes with Cruz and Red)',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'great', age8: 'maybe' },
    expectedLine: 'short',
    notes:
      'Life-size talking cars — a huge moment for Cars-obsessed preschoolers. Appearances are brief and unscheduled, so treat a sighting as a bonus while you ride Mater and Luigi.',
  },
  {
    id: 'miguel',
    name: 'Miguel (Coco)',
    franchise: 'Pixar — Coco',
    locations: [
      {
        park: 'DL',
        land: 'Frontierland',
        spot: 'El Zocalo Park (across from Big Thunder Mountain)',
        typicalTimes: 'Scheduled afternoon slots',
        reliability: 'scheduled',
      },
      {
        park: 'DCA',
        land: 'Buena Vista Street',
        spot: 'A Musical Christmas with Mariachi Alegría de Disneyland & Miguel! (moves into the Disney Theater in Hollywood Land if it rains)',
        typicalTimes: 'Select days, Nov 13, 2026 – Jan 6, 2027 — check the app',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'short',
    notes:
      'Miguel at El Zocalo is a hidden gem — short line, beautiful little plaza, and the meet itself is unhurried. Through Jan 6 he also joins the mariachi band for holiday songs on Buena Vista Street at DCA. During Halloween Time, he and Dante meet at Plaza de la Familia (returns late Aug 2027).',
  },
  {
    id: 'mirabel',
    name: 'Mirabel (Encanto)',
    franchise: 'Disney Animation',
    locations: [
      {
        park: 'DL',
        land: 'Frontierland',
        spot: 'El Zocalo Park',
        reliability: 'scheduled',
      },
      {
        park: 'DCA',
        land: 'Paradise Gardens',
        spot: "Mirabel's Gifts of the Season (Festival of Holidays)",
        typicalTimes: 'Select days, Nov 13, 2026 – Jan 6, 2027 — check the app',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'must-meet', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'medium',
    notes:
      "Mirabel knows the words to Encanto songs — your kid will lose it if they sing 'We Don't Talk About Bruno' together. Worth the medium line.",
  },

  // ─── STAR WARS (Galaxy's Edge, DL) ────────────────────────────────────────
  {
    id: 'rey',
    name: 'Rey',
    franchise: 'Star Wars',
    locations: [
      {
        park: 'DL',
        land: "Star Wars: Galaxy's Edge",
        spot: 'Black Spire Outpost (Resistance side, near the X-Wing)',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'maybe', age6: 'great', age8: 'must-meet' },
    expectedLine: 'medium',
    notes:
      "Rey does staged 'recruiting' scenes — more theatrical than a static meet. Best for kids 6+ who know the sequel trilogy.",
  },
  {
    id: 'chewbacca',
    name: 'Chewbacca',
    franchise: 'Star Wars',
    locations: [
      {
        park: 'DL',
        land: "Star Wars: Galaxy's Edge",
        spot: 'Black Spire Outpost near the Millennium Falcon',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'maybe', age6: 'great', age8: 'must-meet' },
    expectedLine: 'medium',
    notes:
      "Chewie is enormous and growls — for a 4-year-old, this is either the coolest thing ever or instant tears. Galaxy's Edge encounters are roaming moments, not posted lines — catch him when you see him.",
  },
  {
    id: 'stormtroopers',
    name: 'First Order Stormtroopers',
    franchise: 'Star Wars',
    locations: [
      {
        park: 'DL',
        land: "Star Wars: Galaxy's Edge",
        spot: 'Patrol the First Order side of Black Spire',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'maybe', age6: 'great', age8: 'great' },
    expectedLine: 'short',
    notes:
      "Stormtroopers don't pose for friendly photos — they interrogate you. Older kids love it. Don't put a 3-year-old in front of them.",
  },
  {
    id: 'kylo-ren',
    name: 'Kylo Ren',
    franchise: 'Star Wars',
    locations: [
      {
        park: 'DL',
        land: 'Tomorrowland',
        spot: 'Star Wars Launch Bay (across from Autopia)',
        typicalTimes: 'Set times in the Disneyland app',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'maybe', age6: 'great', age8: 'must-meet' },
    expectedLine: 'medium',
    notes:
      "Kylo moved out of Galaxy's Edge to Star Wars Launch Bay on April 29, 2026, and it's now a proper scheduled photo meet. He stays in character (intimidating), so preview him with younger kids first. Disney Visa cardmembers get a separate meet window.",
  },
  {
    id: 'luke-leia-han-vader',
    name: 'Luke, Leia, Han & Darth Vader',
    franchise: 'Star Wars',
    locations: [
      {
        park: 'DL',
        land: "Star Wars: Galaxy's Edge",
        spot: 'Roaming Black Spire Outpost',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'maybe', age6: 'great', age8: 'must-meet' },
    expectedLine: 'short',
    notes:
      "New since April 29, 2026 — Galaxy's Edge expanded its story to the original trilogy. These are brief roaming encounters, not photo lines. Vader is genuinely scary for under-6s; Leia and Luke are the friendliest of the group.",
  },
  {
    id: 'mando-and-grogu',
    name: 'The Mandalorian & Grogu',
    franchise: 'Star Wars',
    locations: [
      {
        park: 'DL',
        land: "Star Wars: Galaxy's Edge",
        spot: 'Roaming Black Spire Outpost, often near Ronto Roasters',
        reliability: 'roaming',
      },
    ],
    kidAppeal: { age2: 'maybe', age4: 'great', age6: 'must-meet', age8: 'must-meet' },
    expectedLine: 'medium',
    notes:
      "Mando and Grogu also star in the Smugglers Run mission added May 22, 2026. This isn't a scheduled photo line — Din Djarin and Grogu roam Black Spire Outpost for brief, unscheduled encounters, so check the Disneyland app the morning of your visit and keep an eye out as you walk the land. Grogu is the star; Mando does the talking.",
  },

  // ─── MARVEL (Avengers Campus, DCA) ────────────────────────────────────────
  {
    id: 'spider-man',
    name: 'Spider-Man',
    franchise: 'Marvel',
    locations: [
      {
        park: 'DCA',
        land: 'Avengers Campus',
        spot: 'Drops from the WEB Suppliers rooftop, then meets',
        typicalTimes: 'Scheduled drop times in the app, multiple per day',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'great', age6: 'must-meet', age8: 'must-meet' },
    expectedLine: 'long',
    notes:
      'Spider-Man literally flips off a rooftop — set a reminder for the next drop time shown in the app. Get into position 15 min before. The meet that follows has a 30–60 min line; the drop itself is free to watch.',
  },
  {
    id: 'doctor-strange',
    name: 'Doctor Strange',
    franchise: 'Marvel',
    locations: [
      {
        park: 'DCA',
        land: 'Avengers Campus',
        spot: 'Ancient Sanctum (themed area with mystic arts demos)',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'maybe', age6: 'great', age8: 'must-meet' },
    expectedLine: 'medium',
    notes:
      'Strange does mystic arts demonstrations on a schedule — show + meet combo. Best for kids who actually know the character from the movies.',
  },
  {
    id: 'black-widow',
    name: 'Black Widow',
    franchise: 'Marvel',
    locations: [
      {
        park: 'DCA',
        land: 'Avengers Campus',
        spot: 'Character moments, scattered locations',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'maybe', age6: 'great', age8: 'great' },
    expectedLine: 'short',
    notes:
      "Black Widow does brief tactical 'recruiting' moments rather than long meet lines. Catch her if you see her — don't wait.",
  },
  {
    id: 'captain-america',
    name: 'Captain America',
    franchise: 'Marvel',
    locations: [
      {
        park: 'DCA',
        land: 'Avengers Campus',
        spot: 'Avengers HQ courtyard',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'maybe', age4: 'great', age6: 'must-meet', age8: 'must-meet' },
    expectedLine: 'medium',
    notes:
      "Cap is the most kid-friendly Avenger when he's out — patient, gentle, great at posing with the shield. Sam Wilson's Cap hasn't been reported on Avengers Campus since late January 2026, so treat any sighting as a bonus and check the app.",
  },
  {
    id: 'black-panther',
    name: 'Black Panther',
    franchise: 'Marvel',
    locations: [
      {
        park: 'DCA',
        land: 'Avengers Campus',
        spot: 'Wakanda-themed encounter area',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'great', age6: 'must-meet', age8: 'must-meet' },
    expectedLine: 'medium',
    notes:
      'Black Panther meets are quick and theatrical — Wakandan salute, brief exchange, photo. Lines move faster than Spider-Man.',
  },
  {
    id: 'iron-man',
    name: 'Iron Man',
    franchise: 'Marvel',
    locations: [
      {
        park: 'DCA',
        land: 'Avengers Campus',
        spot: 'Character moments, often near WEB Suppliers',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'maybe', age4: 'great', age6: 'must-meet', age8: 'must-meet' },
    expectedLine: 'short',
    notes:
      "Iron Man doesn't do traditional meet lines — he appears in moments. If you spot the suit, grab the photo and move on.",
  },
  {
    id: 'loki',
    name: 'Loki',
    franchise: 'Marvel',
    locations: [
      {
        park: 'DCA',
        land: 'Avengers Campus',
        spot: 'Sporadic appearances, character moments',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'maybe', age6: 'great', age8: 'must-meet' },
    expectedLine: 'short',
    notes:
      "Loki is theatrical and snarky — best moment when paired with Asgardian troublemaker bits. Kids who watched the Loki series light up; everyone else won't get it.",
  },
  {
    id: 'ant-man-and-wasp',
    name: 'Ant-Man & Wasp',
    franchise: 'Marvel',
    locations: [
      {
        park: 'DCA',
        land: 'Avengers Campus',
        spot: 'Pym Test Kitchen area',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'maybe', age4: 'great', age6: 'must-meet', age8: 'great' },
    expectedLine: 'medium',
    notes:
      'Pair the meet with eating at Pym Test Kitchen (the giant pretzel is genuinely good). The meet itself is short and easy.',
  },
  {
    id: 'fantastic-four',
    name: 'Fantastic Four',
    franchise: 'Marvel',
    locations: [
      {
        park: 'DCA',
        land: 'Avengers Campus',
        spot: 'Mobile lab near Avengers Headquarters',
        typicalTimes: 'Select times from Nov 20, 2026 (limited time) — check the app',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'maybe', age4: 'great', age6: 'must-meet', age8: 'must-meet' },
    expectedLine: 'medium',
    notes:
      "New for Nov 20, 2026, and their first time in Avengers Campus: The Thing, Mister Fantastic, Invisible Woman, Human Torch, and the robot H.E.R.B.I.E. It's a limited-time run with no end date announced, so check the app and catch it while it's here. The Thing is the big hit with little kids.",
  },

  // ─── VILLAINS (rare, event-driven) ────────────────────────────────────────
  {
    id: 'maleficent',
    name: 'Maleficent',
    franchise: 'Villains',
    locations: [
      {
        park: 'DCA',
        land: 'Oogie Boogie Bash',
        spot: "Villains trail + Madame Leota's Swinging Wake street party",
        typicalTimes: 'Select Bash nights, Aug 17 – Oct 31, 2027',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'skip', age6: 'great', age8: 'must-meet' },
    expectedLine: 'long',
    notes:
      'Maleficent is an Oogie Boogie Bash exclusive at DCA — you need the separate-ticket Halloween party to meet her. 2027 runs 33 nights from Aug 17; the on-sale date is not announced yet, and they sell out fast.',
  },
  {
    id: 'cruella',
    name: 'Cruella de Vil',
    franchise: 'Villains',
    locations: [
      {
        park: 'DCA',
        land: 'Oogie Boogie Bash',
        spot: 'Themed trick-or-treat trail',
        typicalTimes: 'Select Bash nights, Aug 17 – Oct 31, 2027',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'maybe', age6: 'great', age8: 'great' },
    expectedLine: 'medium',
    notes:
      'Cruella sometimes appears in Halloween Time cavalcades too, but Oogie Boogie Bash is the reliable bet. Bring kids who get the joke — too theatrical for toddlers.',
  },
  {
    id: 'evil-queen',
    name: 'Evil Queen (Snow White)',
    franchise: 'Villains',
    locations: [
      {
        park: 'DCA',
        land: 'Oogie Boogie Bash',
        spot: 'Villains trick-or-treat trail',
        typicalTimes: 'Select Bash nights, Aug 17 – Oct 31, 2027',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'skip', age6: 'great', age8: 'great' },
    expectedLine: 'medium',
    notes:
      'Genuinely menacing in character. 6+ only — younger kids will spend the rest of the trip nervous about her appearing.',
  },
  {
    id: 'jack-sparrow',
    name: 'Captain Jack Sparrow',
    franchise: 'Pirates',
    locations: [
      {
        park: 'DL',
        land: 'New Orleans Square',
        spot: 'Near Pirates of the Caribbean (event-driven)',
        reliability: 'rare',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'maybe', age6: 'great', age8: 'must-meet' },
    expectedLine: 'long',
    notes:
      'Jack Sparrow appearances are rare and unpredictable — usually only during special events, after-hours parties, or promos. Treat any sighting as a bonus.',
  },

  // ─── NIGHTMARE BEFORE CHRISTMAS (Halloween Time only) ──────────────────────
  {
    id: 'jack-and-sally',
    name: 'Jack Skellington & Sally',
    franchise: 'Nightmare Before Christmas',
    locations: [
      {
        park: 'DL',
        land: 'New Orleans Square',
        spot: 'Royal Courtyard, near Haunted Mansion Holiday',
        typicalTimes: 'Halloween Time only — Aug 20 – Oct 31, 2027',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'skip', age4: 'maybe', age6: 'must-meet', age8: 'must-meet' },
    expectedLine: 'very-long',
    notes:
      'Jack and Sally meet during Halloween Time only (Haunted Mansion Holiday itself keeps running through early January). The line is 60–90 min routinely — line up at park open or skip.',
  },

  // ─── HOLIDAYS (Nov 13 – Dec 24, 2026) ─────────────────────────────────────
  {
    id: 'santa-claus',
    name: 'Santa Claus',
    franchise: 'Holidays',
    locations: [
      {
        park: 'DL',
        land: "Mickey's Toontown",
        spot: 'Toontown Trolley Barn (new location for 2026)',
        typicalTimes: 'Nov 13 – Dec 24, 2026',
        reliability: 'scheduled',
      },
      {
        park: 'DCA',
        land: 'Grizzly Peak',
        spot: "Redwood Creek Challenge Trail — Santa's Holiday Visit",
        typicalTimes: 'Nov 13 – Dec 24, 2026',
        reliability: 'scheduled',
      },
    ],
    kidAppeal: { age2: 'great', age4: 'must-meet', age6: 'must-meet', age8: 'great' },
    expectedLine: 'long',
    notes:
      'Santa moved to the Toontown Trolley Barn this year — easy to pair with a Runaway Railway ride. The DCA Santa at Redwood Creek is usually the shorter line. Both wrapped for 2026 on Dec 24; next season starts Nov 12, 2027, so check the app then for dates and go right at park open for the best wait.',
  },
]
