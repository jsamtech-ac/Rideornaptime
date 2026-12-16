import { SITE_URL, type SeasonalEvent } from '@/lib/content'

interface Props {
  events: SeasonalEvent[]
  path: string
  /** Placeholder end dates (used for open-ended runs) that should not be emitted as endDate. */
  openEndedEnd?: string
}

const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: '1313 Disneyland Dr',
  addressLocality: 'Anaheim',
  addressRegion: 'CA',
  postalCode: '92802',
  addressCountry: 'US',
}

// Same 1-day, 1-park pricing as /saving-money (tiers in effect since Oct 6, 2026).
// Keep in step when Disney changes ticket tiers.
const PARK_TICKET_FROM_PRICE = 104
const PARK_TICKET_PRICES_FROM = '2026-10-06'
const TICKETS_URL = 'https://disneyland.disney.go.com/tickets/'

// Hard-ticket parties only get an offer once Disney publishes that year's price and
// on-sale date. Until then they get no offer at all, rather than last year's numbers.
const TICKETED_OFFERS: Partial<
  Record<SeasonalEvent['slug'], { price: number; validFrom: string; url: string }>
> = {
  // Sweethearts' Nite 2027: from $159, public sale Dec 10, 2026. Later After Dark
  // nights (Disneylandia, Star Wars, Pride) have no sale dates yet.
  'after-dark': {
    price: 159,
    validFrom: '2026-12-10',
    url: 'https://disneyland.disney.go.com/events-tours/after-dark-sweethearts-nite/',
  },
}

// Event-specific photos where we have one; everything else gets the page's share image.
const EVENT_IMAGE: Partial<Record<SeasonalEvent['slug'], string>> = {
  bluey: '/bluey-at-disneyland.jpg',
}

const VENUE: Record<SeasonalEvent['park'], string> = {
  Disneyland: 'Disneyland Park',
  DCA: 'Disney California Adventure Park',
  Both: 'Disneyland Resort',
  'Downtown Disney': 'Downtown Disney District',
}

function offersFor(e: SeasonalEvent) {
  if (e.ticketed) {
    const t = TICKETED_OFFERS[e.slug]
    if (!t) return undefined
    return {
      '@type': 'Offer',
      url: t.url,
      price: t.price,
      priceCurrency: 'USD',
      validFrom: t.validFrom,
      availability: 'https://schema.org/InStock',
    }
  }
  // Included with park admission: "from" the cheapest 1-day ticket.
  return {
    '@type': 'Offer',
    url: TICKETS_URL,
    price: PARK_TICKET_FROM_PRICE,
    priceCurrency: 'USD',
    validFrom: PARK_TICKET_PRICES_FROM,
    availability: 'https://schema.org/InStock',
  }
}

export default function EventsJsonLd({ events, path, openEndedEnd = '2027-12-31' }: Props) {
  const pageImage = `${SITE_URL}${path}/opengraph-image`
  const data = events.map((e) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: e.name,
    description: `${e.dateLabel}. ${e.whatItIs}`,
    startDate: e.start,
    ...(e.end && e.end !== openEndedEnd ? { endDate: e.end } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    isAccessibleForFree: false,
    image: EVENT_IMAGE[e.slug] ? [`${SITE_URL}${EVENT_IMAGE[e.slug]}`, pageImage] : [pageImage],
    location: { '@type': 'Place', name: VENUE[e.park], address: ADDRESS },
    ...(offersFor(e) ? { offers: offersFor(e) } : {}),
    performer: { '@type': 'PerformingGroup', name: 'Disneyland Resort Entertainment' },
    organizer: {
      '@type': 'Organization',
      name: 'Disneyland Resort',
      url: 'https://disneyland.disney.go.com',
    },
    url: `${SITE_URL}${path}#event-${e.slug}`,
  }))
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  )
}
