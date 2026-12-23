'use client'

import type { AnchorHTMLAttributes, ReactNode } from 'react'

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

type Partner = 'getawaytoday' | 'undercovertourist' | 'amazon'

interface Props extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string
  partner: Partner
  /** Where on the site the click came from (campaign, page section, etc.). */
  placement?: string
  children: ReactNode
}

/**
 * The single anchor every affiliate link/CTA renders through. It applies the
 * correct rel/target for affiliate links and pushes an `affiliate_click` event
 * to the GTM dataLayer so GA4 can attribute outbound clicks by partner, placement
 * and page. GTM loads lazily and respects the consent state set in layout.tsx /
 * ConsentManager, so no consent handling is needed here.
 */
export default function AffiliateLink({ href, partner, placement, children, rel, ...rest }: Props) {
  function handleClick() {
    if (typeof window === 'undefined') return
    window.dataLayer = window.dataLayer ?? []
    window.dataLayer.push({
      event: 'affiliate_click',
      affiliate_partner: partner,
      affiliate_placement: placement ?? '',
      affiliate_href: href,
      page_path: window.location.pathname,
    })
  }

  return (
    <a
      href={href}
      target="_blank"
      rel={rel ?? 'sponsored nofollow noopener'}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  )
}
