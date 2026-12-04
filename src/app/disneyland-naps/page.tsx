import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FaqJsonLd from '@/components/FaqJsonLd'
import ArticleJsonLd from '@/components/ArticleJsonLd'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import TicketsCTA from '@/components/TicketsCTA'
import { SITE_URL } from '@/lib/content'
import { getAwayTodayUrl } from '@/lib/affiliate'
import { getLastModified, getLastModifiedDate } from '@/lib/getLastModified'

const PAGE_FILE = 'src/app/disneyland-naps/page.tsx'

export const metadata: Metadata = {
  title: 'Napping at Disneyland With Kids: Where & How Toddlers Actually Sleep (2026)',
  description:
    'Hotel nap or stroller nap? The best quiet nap spots in Disneyland and DCA, a 30-minute wind-down routine that works, nap gear worth packing, and the one stroller mistake to never make.',
  alternates: { canonical: `${SITE_URL}/disneyland-naps` },
  openGraph: {
    url: `${SITE_URL}/disneyland-naps`,
    title: 'Napping at Disneyland With Kids: Where & How Toddlers Actually Sleep',
    type: 'article',
    siteName: 'Ride or Naptime',
    publishedTime: '2026-12-04T00:00:00.000Z',
    modifiedTime: getLastModified(PAGE_FILE),
    authors: ['Ride or Naptime'],
  },
}

const AMAZON_TAG = 'rideornaptime-20'
const amazonSearch = (q: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=${AMAZON_TAG}`

const faqs = [
  {
    q: 'Is there a place for kids to nap inside Disneyland?',
    a: 'There is no nap room and no cribs inside either park. The closest thing is the Baby Care Center in each park (end of Main Street next to First Aid at Disneyland; San Fransokyo Square next to Ghirardelli at DCA). It is air-conditioned and calmer, with nursing rooms and chairs, so it works well for nursing a baby to sleep or a stroller nap out of the sun. For a real nap, a stroller in a shady, quiet corner or a walk back to a nearby hotel is the actual answer.',
  },
  {
    q: 'Should we go back to the hotel for a nap at Disneyland?',
    a: 'If your hotel is a 10-minute walk or less and your kid naps poorly in a stroller, yes. Leave around noon, nap from roughly 12:30 to 3, and come back for the cooler, shorter-line evening. If your hotel needs a shuttle or a drive, the round trip usually eats 60 to 90 minutes and the stroller nap wins.',
  },
  {
    q: 'Where is the quietest place to nap at Disneyland with a stroller?',
    a: 'The Rivers of America side of the park: the lower seating at Hungry Bear Restaurant in Bayou Country, and the shaded Frontierland and Bayou Country paths. At DCA, the benches around Grizzly Peak and the Pacific Wharf and San Fransokyo seating areas are calmer than Pixar Pier or Avengers Campus. Avoid Toontown, Fantasyland, and the parade route.',
  },
  {
    q: 'Is it safe to cover a stroller with a blanket for a nap?',
    a: 'No. Draping even a thin muslin blanket over a stroller traps heat and cuts airflow. A Swedish newspaper test found the inside of a covered stroller climbed from about 72°F to 93°F in 30 minutes. Use the built-in canopy, a breathable shade designed for strollers, and a clip-on fan, and check on your kid often.',
  },
]

type Gear = {
  icon: string
  iconClass: 'sky' | 'sun' | 'castle' | 'mint' | 'coral'
  name: string
  why: string
  link: string
  linkText: string
}

const gear: Gear[] = [
  {
    icon: '🌀',
    iconClass: 'sky',
    name: 'Clip-on stroller fan',
    why: 'The single best nap tool for Anaheim. Airflow keeps a sleeping kid from overheating under the canopy and the hum doubles as white noise. Get one with a flexible tripod so it wraps the stroller frame.',
    link: 'https://amzn.to/41xSIJd',
    linkText: 'Our pick: AMACOOL battery stroller fan →',
  },
  {
    icon: '🔊',
    iconClass: 'castle',
    name: 'Portable white noise machine',
    why: 'Parks are loud: parade music, the train whistle, someone else’s kid. A small clip-on white noise machine on the stroller handle masks the spikes that wake a kid 20 minutes in. Use it in the hotel room too.',
    link: amazonSearch('portable white noise machine baby stroller clip'),
    linkText: 'Shop portable white noise machines →',
  },
  {
    icon: '🌑',
    iconClass: 'coral',
    name: 'Breathable stroller sleep shade',
    why: 'If your kid only sleeps in the dark, use a shade built for strollers with mesh ventilation panels. Never a blanket. Even with a purpose-built shade, run the fan and peek in every 10 to 15 minutes on warm days.',
    link: amazonSearch('breathable stroller sleep shade blackout mesh'),
    linkText: 'Shop breathable stroller shades →',
  },
  {
    icon: '❄️',
    iconClass: 'mint',
    name: 'Cooling stroller seat liner',
    why: 'Stroller seats get hot in the sun, and a sweaty back wakes kids up. A gel or ice-pack seat liner keeps the seat cool for a couple of hours. Worth it from May through October.',
    link: amazonSearch('cooling stroller seat liner gel'),
    linkText: 'Shop cooling seat liners →',
  },
  {
    icon: '🎧',
    iconClass: 'sun',
    name: 'Kids noise-reducing earmuffs',
    why: 'For the kid who crashes during fireworks or on the parade route. Also useful for lap naps on the Disneyland Railroad, where the whistle goes off at every station.',
    link: amazonSearch('kids noise cancelling earmuffs toddler'),
    linkText: 'Shop kids earmuffs →',
  },
  {
    icon: '🪟',
    iconClass: 'sky',
    name: 'Travel blackout shades for the hotel room',
    why: 'Most hotel curtains leak light at the edges, and a 1 PM nap in a bright room is a fight. Suction-cup or static-cling travel blackout panels go up in two minutes and pack flat.',
    link: amazonSearch('portable travel blackout curtain suction cup'),
    linkText: 'Shop travel blackout shades →',
  },
  {
    icon: '🔋',
    iconClass: 'castle',
    name: 'Power bank',
    why: 'The fan, the white noise machine, and the phone you are booking Lightning Lane on all die by 2 PM. One 10,000 mAh bank covers all three.',
    link: 'https://amzn.to/4mzwCPZ',
    linkText: 'Our pick: Anker 10,000mAh power bank →',
  },
]

const disneylandSpots = [
  {
    name: 'Hungry Bear Restaurant, lower deck (Bayou Country)',
    note: 'Shaded tables right on the Rivers of America, away from the main foot traffic. Grab a snack, roll the stroller in next to you, and let them sleep while you eat.',
  },
  {
    name: 'Frontierland and Bayou Country paths',
    note: 'The calmest stretch of the park in the early afternoon. Lots of trees, slower crowds, and benches along the river. Keep rolling here for 10 minutes until they’re out, then park in the shade.',
  },
  {
    name: 'Baby Care Center (end of Main Street, next to First Aid)',
    note: 'Air-conditioned, staffed, nursing rooms with chairs. Best for babies who nurse or take a bottle to sleep. It isn’t a nap room and there are no cribs, but it’s the coolest, calmest room in the park.',
  },
  {
    name: 'Main Street Opera House (lap nap)',
    note: 'Air-conditioned, dark, and quiet. Great Moments with Mr. Lincoln runs from park open to 1:30 PM and the Walt Disney animatronic show takes over from 2 PM. A kid on your lap often drops off within 10 minutes.',
  },
  {
    name: 'Disneyland Railroad full loop (lap nap)',
    note: 'A roughly 20-minute grand circle with four stations. You have to fold the stroller, so this works for lap or carrier sleepers. Ride two loops if they’re out.',
  },
]

const dcaSpots = [
  {
    name: 'Grizzly Peak benches near Redwood Creek',
    note: 'Pine shade and cooler air. Note: Santa takes over Redwood Creek through Dec 24, so it’s busier this month. The paths toward Grizzly River Run are still calm.',
  },
  {
    name: 'San Fransokyo Square and Pacific Wharf seating',
    note: 'Lots of covered tables and a steady, low hum rather than spikes of noise. Easy to grab lunch while the stroller sits next to you.',
  },
  {
    name: 'Baby Care Center (San Fransokyo Square, next to Ghirardelli)',
    note: 'Same setup as the Disneyland one: air-conditioned, nursing rooms, feeding area with highchairs. The DCA one is usually quieter.',
  },
  {
    name: 'Animation Building in Hollywood Land (lap nap)',
    note: 'Air-conditioned with plenty of seating. Older siblings can draw at Animation Academy while the little one sleeps in a lap or carrier.',
  },
]

function SpotList({ spots }: { spots: { name: string; note: string }[] }) {
  return (
    <ul>
      {spots.map((s) => (
        <li key={s.name}>
          <strong>{s.name}.</strong> {s.note}
        </li>
      ))}
    </ul>
  )
}

export default function DisneylandNapsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Napping at Disneyland', path: '/disneyland-naps' },
        ]}
      />
      <ArticleJsonLd
        path="/disneyland-naps"
        headline={'Napping at Disneyland With Kids: Where & How (2026)'}
        description={
          'Where and how babies, toddlers, and preschoolers actually nap at Disneyland and DCA: hotel naps, stroller naps, quiet spots, gear, and safety.'
        }
        datePublished="2026-12-04"
        dateModified={getLastModifiedDate(PAGE_FILE)}
      />
      <FaqJsonLd items={faqs} />

      <header className="hero hero--home">
        <Image src="/strollers.png" alt="" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-content">
          <div className="hero-badge">😴 It&apos;s in the name</div>
          <h1>Napping at Disneyland With Kids</h1>
          <p className="hero-sub">
            Where toddlers actually sleep in the parks, when to go back to the hotel, and the gear
            that turns a stroller into a nap pod. The nap is the plan. Everything else fits around
            it.
          </p>
        </div>
      </header>

      <section className="section">
        <p>
          A skipped nap doesn&apos;t cost you an hour. It costs you the whole evening: the 4 PM
          meltdown, the fireworks you leave early, the next morning&apos;s rope drop. Decide how
          your kid is napping <em>before</em> you buy tickets, because it decides where you stay and
          how you plan the day.
        </p>

        <div className="section-header">
          <span className="section-icon">🧭</span>
          <h2>The Quick Verdict by Age</h2>
        </div>
        <ul>
          <li>
            <strong>Under 1:</strong> They&apos;ll sleep anywhere, often. Bring a stroller that
            reclines fully flat (or a bassinet attachment) and a carrier. Babies should sleep flat
            on their backs, so move them to a flat surface for long naps.
          </li>
          <li>
            <strong>1 to 3 (one solid nap):</strong> The age where the nap makes or breaks the day.
            If they&apos;re a good stroller sleeper, nap in the park. If not, stay walkable and go
            back to the hotel.
          </li>
          <li>
            <strong>3 to 5 (the fading nap):</strong> They&apos;ll swear they aren&apos;t tired,
            then fall apart at 3. Plan a 60 to 90 minute quiet stretch after lunch anyway. Half the
            time they&apos;ll crash in the stroller.
          </li>
          <li>
            <strong>5 to 8:</strong> No nap, but they still need a reset. A pool break at the hotel
            or an air-conditioned show beats pushing through.
          </li>
        </ul>

        <div className="section-header" style={{ marginTop: '2.5rem' }}>
          <span className="section-icon">🏨</span>
          <h2>Option 1: The Hotel Nap (Best Sleep, Costs You Time)</h2>
          <p className="section-intro">
            The most reliable nap is a real bed in a dark room. It only works if the walk is short.
          </p>
        </div>
        <p>
          <strong>The rule: 10 minutes door to gate, or don&apos;t bother.</strong> Disney&apos;s
          three hotels and the Harbor Boulevard hotels across from the main entrance make this easy.
          The closest Harbor Blvd properties (Best Western Plus Park Place Inn, Tropicana Inn,
          Camelot Inn) are roughly a 3 to 8 minute walk to the security entrance. If you need a
          shuttle or the parking garage, the round trip eats 60 to 90 minutes and the stroller nap
          usually wins.
        </p>
        <p>
          <strong>The timing that works:</strong> rope drop, ride hard until about 11:30, eat lunch,
          walk out by noon. Nap from 12:30 to about 3. Come back at 3:30 for shorter afternoon
          lines, cooler air, and the fireworks. Book your next Lightning Lane from the hotel bed.
          Our <Link href="/itineraries">hour-by-hour Disneyland itineraries</Link> have the nap
          break built in, with return-time bookings already lined up.
        </p>
        <div className="callout pro">
          <div className="callout-label">Hotel Room Setup</div>
          <p>
            Ask for a crib or pack-and-play when you book (most hotels near the parks have them at
            no charge, but they run out on busy weekends). Put up travel blackout shades, run white
            noise, and if siblings share the room, a parent takes the older kid to the pool while
            the little one sleeps.
          </p>
        </div>
        <p>
          Comparing walkable hotels? Get Away Today bundles hotels near the parks with discounted
          tickets (code <strong>RIDETIME</strong> takes $10 off).{' '}
          <a
            href={getAwayTodayUrl('naps-hotels')}
            target="_blank"
            rel="sponsored nofollow noopener"
          >
            See walkable hotel packages →
          </a>
        </p>

        <div className="section-header" style={{ marginTop: '2.5rem' }}>
          <span className="section-icon">🚼</span>
          <h2>Option 2: The Stroller Nap (Keeps You in the Park)</h2>
          <p className="section-intro">
            Plenty of toddlers sleep great in a stroller, especially after a big morning. The trick
            is the wind-down, not the spot.
          </p>
        </div>
        <p>
          <strong>The 30-minute wind-down:</strong>
        </p>
        <ol>
          <li>
            <strong>30 minutes before nap time:</strong> lunch, water, and a fresh diaper. A hungry
            or wet kid won&apos;t stay asleep.
          </li>
          <li>
            <strong>20 minutes before:</strong> stop the rides. Head toward a calm part of the park
            (see the spots below). No Toontown, no parade route.
          </li>
          <li>
            <strong>10 minutes before:</strong> recline the seat, pull the canopy down, turn on the
            fan and white noise, hand over the lovey. Same order every time so it reads as a nap.
          </li>
          <li>
            <strong>Keep rolling</strong> for 10 to 15 minutes until they&apos;re fully out. Then
            park in full shade and leave the white noise running.
          </li>
          <li>
            <strong>Tag-team:</strong> one parent stays with the stroller, the other takes the older
            sibling on a ride using Rider Switch or a Lightning Lane return.
          </li>
        </ol>
        <p>
          The stroller matters more than anything you clip onto it. You want a near-flat recline and
          a full-coverage canopy. Our{' '}
          <Link href="/best-strollers">best strollers for Disneyland</Link> picks are ranked with
          nap-ability in mind: the City Mini GT2 is the best napper of the six.
        </p>

        <div className="callout warning">
          <div className="callout-label">Never Drape a Blanket Over the Stroller</div>
          <p>
            It&apos;s the most common nap mistake in the parks. Even a thin muslin blanket traps
            heat and cuts airflow. In a widely cited Swedish newspaper test, a covered stroller in
            the sun went from about 72°F to 93°F inside in 30 minutes, and close to 100°F after an
            hour. Use the canopy, a ventilated shade made for strollers, and a fan. Check on them
            every 10 to 15 minutes.
          </p>
        </div>

        <h3 style={{ marginTop: '2rem' }}>Best nap spots at Disneyland</h3>
        <SpotList spots={disneylandSpots} />

        <h3 style={{ marginTop: '1.5rem' }}>Best nap spots at Disney California Adventure</h3>
        <SpotList spots={dcaSpots} />
        <p>
          More quiet corners (and where to hide when everyone is melting down) are in our{' '}
          <Link href="/hidden-gems">Disneyland hidden gems and parent survival tips</Link>.
        </p>

        <div className="section-header" style={{ marginTop: '2.5rem' }}>
          <span className="section-icon">🎒</span>
          <h2>Nap Gear Worth Packing</h2>
          <p className="section-intro">
            Seven things that make the difference between a 20-minute catnap and a real nap. The
            rest of the list is in the <Link href="/packing-list">Disneyland packing list</Link>.
          </p>
        </div>

        {gear.map((g) => (
          <div className="tip-card" key={g.name}>
            <div className="tip-card-header">
              <div className={`tip-card-icon ${g.iconClass}`}>{g.icon}</div>
              <div>
                <h3>{g.name}</h3>
              </div>
            </div>
            <p>{g.why}</p>
            <a
              href={g.link}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="tickets-cta-btn primary"
              style={{ marginTop: '0.5rem', display: 'inline-block' }}
            >
              {g.linkText}
            </a>
          </div>
        ))}

        <div className="section-header" style={{ marginTop: '2.5rem' }}>
          <span className="section-icon">🌙</span>
          <h2>When the Nap Doesn&apos;t Happen</h2>
        </div>
        <p>
          It will happen at least once. Don&apos;t try to force a second attempt at 4 PM; a late nap
          wrecks bedtime and the next morning. Instead, do something low-key and air-conditioned
          (it&apos;s a small world, the Opera House, a sit-down snack), skip the fireworks, and put
          them to bed early. A good night and an early rope drop beat a fireworks show with a kid
          who&apos;s done.
        </p>

        <div className="callout pro" style={{ marginTop: '1.5rem' }}>
          <div className="callout-label">Pair With</div>
          <p>
            Pick a stroller that actually reclines in the{' '}
            <Link href="/best-strollers">best Disneyland strollers guide</Link>, lock in the nap
            window with the <Link href="/itineraries">nap-friendly itineraries</Link>, and check
            which rides are worth it at each age in the{' '}
            <Link href="/rides">age-by-age Disneyland ride guide</Link>. First trip? Start with the{' '}
            <Link href="/first-visit">Disneyland first-visit playbook</Link>.
          </p>
        </div>

        <div className="section-header" style={{ marginTop: '2.5rem' }}>
          <span className="section-icon">❓</span>
          <h2>Disneyland Nap FAQ</h2>
        </div>
        {faqs.map((f) => (
          <div key={f.q} style={{ marginBottom: '1.25rem' }}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>

      <TicketsCTA location="disneylandnaps" />
    </>
  )
}
