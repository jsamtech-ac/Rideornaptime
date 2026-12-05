import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FaqJsonLd from '@/components/FaqJsonLd'
import TicketsCTA from '@/components/TicketsCTA'
import { SITE_URL } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Disneyland with Kids 2027: Family Guide for Ages 2–8 | Ride or Naptime',
  description:
    'The no-fluff Disneyland guide for families with kids ages 2–8, updated with the 2027 calendar: event dates, ride ratings by age, itineraries, Lightning Lane, food, and saving money.',
  alternates: { canonical: SITE_URL },
  openGraph: {
    url: SITE_URL,
    title: 'Disneyland with Kids 2027: Family Guide for Ages 2–8 | Ride or Naptime',
    description:
      'The no-fluff Disneyland guide for families with kids ages 2–8, now with every confirmed 2027 event date.',
    type: 'website',
    siteName: 'Ride or Naptime',
  },
}

const faqs = [
  {
    q: 'Is Disneyland worth it with a 2-year-old?',
    a: "Yes — if you plan around naps. Toddlers love Dumbo, It's a Small World, Runaway Railway, the Toontown play areas, and Monsters, Inc. (ride it before it closes in 2027). The key is a non-negotiable midday break and a realistic 5-hour day, not a 12-hour sprint.",
  },
  {
    q: 'How many days at Disneyland with kids is best?',
    a: 'Two days hits the sweet spot — one at Disneyland, one at DCA, with a long midday break on each day. Three days is ideal if you can swing it because you get a flex day to re-ride favorites and catch what you missed.',
  },
  {
    q: 'What is on the Disneyland 2027 calendar?',
    a: 'Disney released the 2027 Disneyland Resort calendar on Dec 1, 2026. Highlights: Remember… Dreams Come True, the classic World of Color, and a new Muppets show at DCA start Feb 19; Hyperspace Mountain runs Apr 1 – May 23; Magic Happens returns and Bluey and Bingo debut at DCA on May 25; Halloween Time runs Aug 20 – Oct 31; Holidays start Nov 12. Every date, with family verdicts, is on our 2027 calendar page.',
  },
  {
    q: 'What is the best month to go to Disneyland with young kids?',
    a: 'September, early May, and late January. Low crowds, decent weather, lowest prices. October is a must-go for Halloween decorations if you can handle medium crowds.',
  },
]

const sections = [
  {
    href: '/holidays',
    icon: '🎄',
    title: 'Holidays at Disneyland 2026',
    summary:
      "Nov 13 – Jan 6: Santa's new Toontown spot, small world Holiday, snow on Main Street, a week-by-week crowd calendar, and a toddler game plan.",
    cta: 'Plan a holiday trip →',
  },
  {
    href: '/first-visit',
    icon: '🏰',
    title: 'Your First Visit to Disneyland',
    summary:
      'Never been? Start here. Which park is which, how many days, what to book, the rope-drop play, and the rookie mistakes that ruin day one — in one read.',
    cta: 'Read the guide →',
  },
  {
    href: '/seasonal',
    icon: '📅',
    title: '2027 Calendar & Best Time to Visit',
    summary:
      'Every confirmed 2027 event date with a family verdict, plus the month-by-month crowd and weather read and the low-crowd windows most families miss.',
    cta: 'See the 2027 calendar →',
  },
  {
    href: '/lightning-lane',
    icon: '⚡',
    title: 'Lightning Lane & Rope Drop',
    summary:
      'What to rope drop, when Multi Pass is worth it, the Rider Switch hack, and the 2026 rule changes that actually matter — tuned for families with kids 2–8.',
    cta: 'Book smart →',
  },
  {
    href: '/packing-list',
    icon: '🎒',
    title: 'Packing List for Kids',
    summary:
      'Everything under $15 that saves money, time, or tears — from the right phone charger to stroller fans to why you cannot wear new shoes. Tap to check off.',
    cta: 'Start packing →',
  },
  {
    href: '/itineraries',
    icon: '🗓',
    title: 'Hour-by-Hour Itineraries',
    summary:
      'Seven plans — Disneyland, California Adventure, and Park Hopper, from a 1-day blitz to a 3-day complete trip — built around nap schedules, meal timing, and the midday break that saves your trip.',
    cta: 'Plan your day →',
  },
  {
    href: '/characters',
    icon: '🐭',
    title: 'Characters & Meet-and-Greets',
    summary:
      'Where to find Mickey, the princesses, Anna & Elsa, and the Pixar gang — and how to meet them without burning 45 minutes on a single line.',
    cta: 'Meet the characters →',
  },
  {
    href: '/hidden-gems',
    icon: '✨',
    title: 'Hidden Gems & Survival Tips',
    summary:
      'The fireworks spot locals use. The AC-cooled afternoon reset. Rider Switch. The toddler playground with only one exit. Stuff the big blogs skip.',
    cta: 'See the secrets →',
  },
  {
    href: '/fireworks',
    icon: '🎆',
    title: 'Best Fireworks Spots',
    summary:
      "My two favorite spots to watch fireworks with kids — Star Wars: Galaxy's Edge and It's a Small World — with maps. Way better than fighting the Main Street crush.",
    cta: 'See the spots →',
  },
  {
    href: '/rides',
    icon: '🎢',
    title: 'Age-Based Ride Guide',
    summary:
      'Is your 4-year-old ready for Pirates? Should your 2-year-old try Dumbo? A verdict on every major ride for ages 2, 4, 6, and 8 — from a real parent.',
    cta: "Filter by your kid's age →",
  },
  {
    href: '/food',
    icon: '🍽',
    title: 'Where to Eat',
    summary:
      'Plaza Inn fried chicken. Dole Whip. Birria tacos at San Fransokyo. Ronto Wraps. The dad-tested list of food worth your time plus the mobile-order trick.',
    cta: 'See the food list →',
  },
  {
    href: '/saving-money',
    icon: '💰',
    title: 'Save Real Money',
    summary:
      'Cheaper tickets from authorized resellers, parking for free at Downtown Disney, off-site hotels with walkable access, and free celebration buttons.',
    cta: 'Cut costs →',
  },
  {
    href: '/best-strollers',
    icon: '👶',
    title: 'Top 6 Disneyland Strollers',
    summary:
      'Three singles and three doubles that fit Disneyland\'s 31" x 52" rule, fold fast for rides and security, and survive a full park day.',
    cta: 'See the picks →',
  },
  {
    href: '/disneyland-naps',
    icon: '😴',
    title: 'Disneyland Nap Guide',
    summary:
      'Hotel nap or stroller nap, the quietest nap spots in both parks, and the gear that keeps a toddler asleep through parade music.',
    cta: 'Plan the nap →',
  },
]

export default function Home() {
  return (
    <>
      <FaqJsonLd items={faqs} />
      <header className="hero hero--home">
        <Image src="/hero.jpg" alt="" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-content">
          <div className="hero-badge">🏰 Updated for the 2027 Season</div>
          <h1>Disneyland with Kids: The Family Guide for Ages 2–8</h1>
          <p className="hero-tagline">
            The Disneyland guide for families who don't have time for{' '}
            <span className="highlight">50 blog posts</span>.
          </p>
          <p className="hero-sub">
            Every tip you need — ride-by-ride ratings for ages 2–8, hour-by-hour itineraries built
            around nap schedules, and food strategy from a dad who's done this a few times before.
          </p>
          <div className="hero-author">✍️ Written by a real parent, not a Disney influencer</div>
        </div>
      </header>

      <Link href="/seasonal" className="home-feature home-feature--calendar">
        <div className="home-feature-inner">
          <span className="home-feature-emoji" aria-hidden="true">
            🎉
          </span>
          <div>
            <div className="home-feature-kicker">Just announced · Dec 1, 2026</div>
            <div className="home-feature-title">The Disneyland 2027 Calendar Is Out</div>
            <p className="home-feature-text">
              Disney dropped every 2027 date, and it&apos;s a big year for little kids. We&apos;ve
              updated the whole site. The highlights:
            </p>
            <ul className="home-feature-highlights">
              <li>
                <strong>Feb 19</strong> World of Color, Remember… and a new Muppets show
              </li>
              <li>
                <strong>Apr 1</strong> Hyperspace Mountain returns (through May 23)
              </li>
              <li>
                <strong>May 25</strong> Magic Happens is back, and Bluey and Bingo come to DCA
              </li>
              <li>
                <strong>Aug 20</strong> Halloween Time · <strong>Nov 12</strong> Holidays
              </li>
            </ul>
            <span className="home-feature-cta">See every 2027 date →</span>
          </div>
        </div>
      </Link>

      <section className="section">
        <div className="section-header">
          <span className="section-icon">📖</span>
          <h2>Start Here — The Guide Hub</h2>
          <p className="section-intro">
            Pick a topic. Every page is standalone, scannable, and built for the phone in your hand
            while you plan (or while you're already in line).
          </p>
        </div>

        <div className="hub-grid">
          {sections.map((s) => (
            <Link key={s.href} href={s.href} className="hub-card">
              <div className="hub-card-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.summary}</p>
              <div className="hub-card-cta">{s.cta}</div>
            </Link>
          ))}
        </div>
      </section>

      <TicketsCTA location="home" />
    </>
  )
}
