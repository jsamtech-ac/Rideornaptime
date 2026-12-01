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

const VENUE: Record<SeasonalEvent['park'], string> = {
  Disneyland: 'Disneyland Park',
  DCA: 'Disney California Adventure Park',
  Both: 'Disneyland Resort',
  'Downtown Disney': 'Downtown Disney District',
}

export default function EventsJsonLd({ events, path, openEndedEnd = '2027-12-31' }: Props) {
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
    location: { '@type': 'Place', name: VENUE[e.park], address: ADDRESS },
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
