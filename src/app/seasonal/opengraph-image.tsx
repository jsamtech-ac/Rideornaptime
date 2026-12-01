import { ImageResponse } from 'next/og'
import { ogTemplate, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Disneyland 2027 Calendar of Events for Families'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return new ImageResponse(
    ogTemplate({
      emoji: '📅',
      title: '2027 Calendar & Best Months',
      subtitle: 'Every confirmed 2027 date, with family verdicts',
    }),
    size
  )
}
