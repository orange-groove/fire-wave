import { Metadata } from 'next'
import DrumTrackingContent from './DrumTrackingContent'
import { toAbsoluteCdnSrc } from '../../lib/cloudflareImages'
import { perHour, servicePricing } from '../../lib/pricing'

const baseUrl = 'https://www.firewavesound.com'
const canonical = `${baseUrl}/drum-tracking-savannah`
const ogImage = toAbsoluteCdnSrc('/og-board.jpg', baseUrl)
const { drumTracking } = servicePricing

const description = `Live drum tracking in Richmond Hill near Savannah, GA. Multitrack sessions from ${perHour(drumTracking.hourly)} with a ${drumTracking.minimumHours}-hour minimum. Audix, Shure, and RØDE microphones.`

export const metadata: Metadata = {
  title: 'Drum Tracking Studio in Savannah, GA | Fire Wave Sound',
  description,
  keywords: ['drum tracking Savannah', 'record live drums Savannah', 'drum recording studio Savannah GA', 'live drum recording', 'drum room'],
  openGraph: {
    title: 'Drum Tracking Studio in Savannah, GA | Fire Wave Sound',
    description,
    url: canonical,
    siteName: 'Fire Wave Sound',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'Fire Wave Sound - Drum Tracking Savannah',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Drum Tracking Studio in Savannah, GA | Fire Wave Sound',
    description,
    images: [ogImage],
  },
  alternates: {
    canonical,
  },
}

export default function DrumTrackingSavannahPage() {
  return <DrumTrackingContent />
}
