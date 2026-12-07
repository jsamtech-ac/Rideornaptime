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

// Same 1-day, 1-park range as /saving-money. Keep in step when Disney changes ticket tiers.
const PARK_TICKET_LOW_PRICE = 104
const PARK_TICKET_HIGH_PRICE = 224
const TICKETS_URL = 'https://disneyland.disney.go.com/tickets/'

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
  // Hard-ticket parties: next year's prices aren't published yet, so no price
  // (last year's numbers would be wrong). Everything else comes with a park ticket.
  if (e.ticketed) {
    return {
      '@type': 'Offer',
      url: TICKETS_URL,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    }
  }
  return {
    '@type': 'AggregateOffer',
    url: TICKETS_URL,
    priceCurrency: 'USD',
    lowPrice: PARK_TICKET_LOW_PRICE,
    highPrice: PARK_TICKET_HIGH_PRICE,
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
    offers: offersFor(e),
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
