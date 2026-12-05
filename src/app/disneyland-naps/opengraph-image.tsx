import { ImageResponse } from 'next/og'
import { ogTemplate, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Disneyland nap guide: where toddlers can nap at Disneyland and DCA (2027)'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return new ImageResponse(
    ogTemplate({
      emoji: '😴',
      title: 'Disneyland Nap Guide 2027',
      subtitle: 'Hotel vs stroller naps and the quietest spots in both parks',
    }),
    size
  )
}
