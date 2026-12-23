import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import FaqJsonLd from '@/components/FaqJsonLd'
import ArticleJsonLd from '@/components/ArticleJsonLd'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import ItemListJsonLd from '@/components/ItemListJsonLd'
import TicketsCTA from '@/components/TicketsCTA'
import UpdatedBadge from '@/components/UpdatedBadge'
import AffiliateLink from '@/components/AffiliateLink'
import { SITE_URL } from '@/lib/content'
import { getAwayTodayUrl } from '@/lib/affiliate'
import { getLastModified, getLastModifiedDate } from '@/lib/getLastModified'

const PAGE_FILE = 'src/app/disneyland-naps/page.tsx'

const META_TITLE = 'Disneyland Nap Guide 2027: Where & How Toddlers Nap at the Parks'
const META_DESCRIPTION =
  'Where toddlers can nap at Disneyland and DCA: hotel nap vs stroller nap, the quietest nap spots in both parks, Baby Care Centers, re-entry rules, and nap gear worth packing.'

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/disneyland-naps` },
  openGraph: {
    url: `${SITE_URL}/disneyland-naps`,
    title: META_TITLE,
    description: META_DESCRIPTION,
    type: 'article',
    locale: 'en_US',
    siteName: 'Ride or Naptime',
    publishedTime: '2026-12-04T00:00:00.000Z',
    modifiedTime: getLastModified(PAGE_FILE),
    authors: ['Ride or Naptime'],
  },
}

const AMAZON_TAG = 'rideornaptime-20'
const amazonSearch = (q: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=${AMAZON_TAG}`

// Question-shaped FAQs: rendered as accordions and fed to FAQPage JSON-LD.
const faqs = [
  {
    q: 'Is there a place for kids to nap inside Disneyland?',
    a: 'There is no nap room or crib inside either park. For a real nap, use a stroller in a quiet, shady spot or walk back to a nearby hotel. Each park’s air-conditioned Baby Care Center works for nursing a baby to sleep.',
  },
  {
    q: 'Can you leave Disneyland for a nap and come back the same day?',
    a: 'Yes. Every Disneyland ticket allows same-day re-entry: scan your ticket again at the gate and go back through security. Without a Park Hopper, you can only re-enter the park you reserved for that day.',
  },
  {
    q: 'Should we go back to the hotel for a nap at Disneyland?',
    a: 'Yes, if the hotel is a 10-minute walk or less and your kid naps poorly in a stroller. Leave around noon and come back around 3:30 for shorter lines and the evening. If you need a shuttle or the parking garage, the round trip eats 60 to 90 minutes and a stroller nap usually wins.',
  },
  {
    q: 'Where is the quietest place to nap at Disneyland with a stroller?',
    a: 'The Rivers of America side: the lower deck at Hungry Bear Restaurant and the shaded Frontierland and Bayou Country paths. At DCA, the Grizzly Peak benches and the San Fransokyo and Pacific Wharf seating. Skip Toontown, Fantasyland, and the parade route.',
  },
  {
    q: 'What time should toddlers nap at Disneyland?',
    a: 'Right after an early lunch, roughly 12:30 to 3 PM. That window lines up with the hottest, most crowded part of the day, so you lose the least ride time by sitting it out.',
  },
  {
    q: 'Where is the Baby Care Center at Disneyland and DCA?',
    a: 'At Disneyland Park it is at the end of Main Street, U.S.A., next to First Aid. At Disney California Adventure it is in San Fransokyo Square, next to Ghirardelli. Both are air-conditioned with nursing rooms, changing tables, and a feeding area.',
  },
  {
    q: 'Which Disneyland rides and shows are good for a lap nap?',
    a: 'Long, dark, or gently moving ones: a full loop of the Disneyland Railroad (about 20 minutes), the show in the Main Street Opera House, and the Finding Nemo Submarine Voyage. Strollers have to be parked, so these work for kids who will sleep on a lap or in a carrier.',
  },
]

type IconClass = 'sky' | 'sun' | 'castle' | 'mint' | 'coral'

type NapPlan = {
  icon: string
  iconClass: IconClass
  title: string
  bestFor: string
  points: ReactNode[]
}

const plans: NapPlan[] = [
  {
    icon: '🏨',
    iconClass: 'castle',
    title: 'Hotel nap',
    bestFor: 'Ages 1–3 who won’t sleep in a stroller',
    points: [
      <>
        <strong>Only if the walk is 10 minutes or less.</strong> Disney&apos;s hotels and the Harbor
        Blvd hotels across from the gate qualify. Shuttle or garage? Skip it.
      </>,
      <>
        <strong>Rope drop to 11:30, out by noon, back by 3:30.</strong> You trade the hottest, most
        crowded hours for a real nap and a strong evening.
      </>,
      <>Book your next Lightning Lane from the hotel bed.</>,
    ],
  },
  {
    icon: '🚼',
    iconClass: 'sky',
    title: 'Stroller nap',
    bestFor: 'Good stroller sleepers, and families staying farther out',
    points: [
      <>
        <strong>Wind down 20 minutes before:</strong> lunch, stop the rides, head somewhere calm.
      </>,
      <>
        <strong>Recline, canopy down, fan and white noise on,</strong> then keep rolling 10 to 15
        minutes before parking in the shade.
      </>,
      <>
        <strong>Tag-team:</strong> one parent stays, the other rides with the older sibling using
        Rider Switch.
      </>,
    ],
  },
  {
    icon: '🌙',
    iconClass: 'sun',
    title: 'No nap',
    bestFor: 'Ages 5+, or the day the nap just doesn’t happen',
    points: [
      <>Take a 45-minute reset after lunch: an air-conditioned show or a sit-down snack.</>,
      <>Don&apos;t try a 4 PM nap. It wrecks bedtime and tomorrow&apos;s rope drop.</>,
      <>Skip the fireworks if they&apos;re done. An early night beats a late meltdown.</>,
    ],
  },
]

const spots: { icon: string; iconClass: IconClass; park: string; list: [string, string][] }[] = [
  {
    icon: '🏰',
    iconClass: 'coral',
    park: 'Disneyland',
    list: [
      ['Hungry Bear lower deck', 'shaded tables on the river, away from foot traffic'],
      ['Frontierland and Bayou Country paths', 'the calmest stretch of the park after lunch'],
      ['Main Street Opera House', 'dark, quiet, air-conditioned; best for lap naps'],
      ['Disneyland Railroad loop', 'about 20 minutes per lap; stroller must fold, so lap naps'],
      ['Baby Care Center', 'end of Main Street; for nursing babies to sleep'],
    ],
  },
  {
    icon: '🌲',
    iconClass: 'mint',
    park: 'Disney California Adventure',
    list: [
      [
        'Grizzly Peak benches',
        'pine shade and cooler air (busier while Santa is in Redwood Creek)',
      ],
      ['San Fransokyo and Pacific Wharf seating', 'covered tables and a steady, low hum'],
      ['Animation Building', 'air-conditioned seating; siblings can draw while the baby sleeps'],
      ['Baby Care Center', 'San Fransokyo Square, next to Ghirardelli; usually quieter'],
    ],
  },
]

type Gear = {
  icon: string
  iconClass: IconClass
  name: string
  why: string
  link: string
}

const gear: Gear[] = [
  {
    icon: '🌀',
    iconClass: 'sky',
    name: 'Clip-on stroller fan',
    why: 'Keeps a sleeping kid cool under the canopy, and the hum doubles as white noise.',
    link: 'https://amzn.to/41xSIJd',
  },
  {
    icon: '🔊',
    iconClass: 'castle',
    name: 'Portable white noise machine',
    why: 'Masks the train whistles and parade music that wake kids 20 minutes in. Use it in the hotel too.',
    link: amazonSearch('portable white noise machine baby stroller clip'),
  },
  {
    icon: '🌑',
    iconClass: 'coral',
    name: 'Breathable stroller sleep shade',
    why: 'For kids who only sleep in the dark. Get one with mesh panels so air still moves.',
    link: amazonSearch('breathable stroller sleep shade blackout mesh'),
  },
  {
    icon: '🪟',
    iconClass: 'sun',
    name: 'Travel blackout shades',
    why: 'Hotel curtains leak light at the edges. Suction-cup panels go up in two minutes.',
    link: amazonSearch('portable travel blackout curtain suction cup'),
  },
]

export default function DisneylandNapsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Disneyland Nap Guide', path: '/disneyland-naps' },
        ]}
      />
      <ArticleJsonLd
        path="/disneyland-naps"
        headline="Disneyland Nap Guide: Where Toddlers Can Nap at Disneyland and DCA (2027)"
        description={META_DESCRIPTION}
        datePublished="2026-12-04"
        dateModified={getLastModifiedDate(PAGE_FILE)}
      />
      <FaqJsonLd items={faqs} />
      <ItemListJsonLd
        path="/disneyland-naps"
        name="Best places to nap at Disneyland Resort"
        items={spots.flatMap((s) =>
          s.list.map(([name, note]) => ({ name: `${name} (${s.park})`, description: note }))
        )}
      />

      <header className="hero hero--home">
        <Image src="/strollers.png" alt="" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-content">
          <div className="hero-badge">😴 Nap Strategy</div>
          <h1>Disneyland Nap Guide: Where Toddlers Can Nap at Disneyland and DCA (2027)</h1>
          <p className="hero-sub">
            Hotel nap or stroller nap, the quietest nap spots in both parks, and the gear that keeps
            them asleep. Pick your plan before you book: it decides where you stay.
          </p>
          <UpdatedBadge date={getLastModifiedDate(PAGE_FILE)} label="Nap spots checked" />
        </div>
      </header>

      <nav aria-label="On this page" className="jump-nav">
        <span className="jump-nav-label">Jump to</span>
        <a className="jump-nav-chip" href="#nap-plan">
          🧭 Nap plan
        </a>
        <a className="jump-nav-chip" href="#nap-spots">
          📍 Nap spots
        </a>
        <a className="jump-nav-chip" href="#nap-gear">
          🎒 Nap gear
        </a>
        <a className="jump-nav-chip" href="#faq">
          ❓ FAQ
        </a>
      </nav>

      <section className="section" id="nap-plan">
        <div className="section-header">
          <span className="section-icon">🧭</span>
          <h2>Hotel Nap vs Stroller Nap: Pick Your Plan</h2>
          <p className="section-intro">
            Three ways to handle the nap. Choose by how your kid sleeps, not by what you&apos;d
            rather do.
          </p>
        </div>

        {plans.map((p) => (
          <div className="tip-card" key={p.title}>
            <div className="tip-card-header">
              <div className={`tip-card-icon ${p.iconClass}`}>{p.icon}</div>
              <div>
                <h3>{p.title}</h3>
                <p style={{ margin: 0, opacity: 0.8 }}>Best for: {p.bestFor}</p>
              </div>
            </div>
            <ul>
              {p.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="callout pro">
          <div className="callout-label">Staying Walkable</div>
          <p>
            Get Away Today bundles hotels near the gate with discounted tickets, and code{' '}
            <strong>RIDETIME</strong> takes $10 off.{' '}
            <AffiliateLink
              href={getAwayTodayUrl('naps-hotels')}
              partner="getawaytoday"
              placement="naps_hotels"
            >
              See walkable hotel packages →
            </AffiliateLink>
          </p>
        </div>
      </section>

      <section className="section" id="nap-spots">
        <div className="section-header">
          <span className="section-icon">📍</span>
          <h2>Best Places to Nap at Disneyland and California Adventure</h2>
          <p className="section-intro">
            Shady, calm, and away from the parade route. Stay out of Toontown and Fantasyland.
          </p>
        </div>

        {spots.map((s) => (
          <div className="tip-card" key={s.park}>
            <div className="tip-card-header">
              <div className={`tip-card-icon ${s.iconClass}`}>{s.icon}</div>
              <div>
                <h3>Nap spots at {s.park}</h3>
              </div>
            </div>
            <ul>
              {s.list.map(([name, note]) => (
                <li key={name}>
                  <strong>{name}:</strong> {note}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="section" id="nap-gear">
        <div className="section-header">
          <span className="section-icon">🎒</span>
          <h2>Disneyland Nap Gear Worth Packing</h2>
          <p className="section-intro">
            Start with a stroller that reclines nearly flat (see our{' '}
            <Link href="/best-strollers">best strollers for Disneyland</Link>). Then add these.
          </p>
        </div>

        <p style={{ fontSize: '0.85rem', opacity: 0.75, marginBottom: '1rem' }}>
          This page contains affiliate links. If you buy through them, we earn a small commission at
          no extra cost to you.
        </p>

        {gear.map((g) => (
          <div className="tip-card" key={g.name}>
            <div className="tip-card-header">
              <div className={`tip-card-icon ${g.iconClass}`}>{g.icon}</div>
              <div>
                <h3>{g.name}</h3>
              </div>
            </div>
            <p>{g.why}</p>
            <AffiliateLink
              href={g.link}
              partner="amazon"
              placement={`naps_gear_${g.name}`}
              rel="sponsored nofollow noopener"
              className="tickets-cta-btn primary"
              style={{ marginTop: '0.75rem', display: 'inline-block' }}
            >
              Check Price on Amazon →
            </AffiliateLink>
          </div>
        ))}
      </section>

      <section className="section" id="faq">
        <div className="section-header">
          <span className="section-icon">❓</span>
          <h2>Disneyland Nap FAQ</h2>
          <p className="section-intro">Tap any question to expand.</p>
        </div>

        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q} className="faq-item">
              <summary className="faq-q">{f.q}</summary>
              <p className="faq-a">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="callout pro" style={{ marginTop: '1.5rem' }}>
          <div className="callout-label">Pair With</div>
          <p>
            Line up the nap window with the{' '}
            <Link href="/itineraries">hour-by-hour Disneyland itineraries</Link>, pack the rest from
            the <Link href="/packing-list">Disneyland packing list</Link>, and find more quiet
            corners in the{' '}
            <Link href="/hidden-gems">Disneyland hidden gems and parent survival tips</Link>. First
            trip? Start with the <Link href="/first-visit">Disneyland first-visit guide</Link>.
          </p>
        </div>
      </section>

      <TicketsCTA location="disneylandnaps" />
    </>
  )
}
