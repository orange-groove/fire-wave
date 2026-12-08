import { Metadata } from 'next'
import SavannahRecordingStudioContent from './SavannahRecordingStudioContent'
import { toAbsoluteCdnSrc } from '../../lib/cloudflareImages'
import { formatUSD, perHour, servicePricing } from '../../lib/pricing'

const baseUrl = 'https://www.firewavesound.com'
const canonical = `${baseUrl}/savannah-recording-studio`
const ogImage = toAbsoluteCdnSrc('/og-board.jpg', baseUrl)
const { recording } = servicePricing

const description = `Independent recording studio near Savannah, GA. Production packages from ${formatUSD(recording.single)}. Hourly recording ${perHour(recording.hourly)}. Live drum tracking, mixing, and mastering in Richmond Hill.`

export const metadata: Metadata = {
  title: 'Savannah Recording Studio | Fire Wave Sound (Bands & Artists)',
  description,
  keywords: ['Savannah recording studio', 'recording studio Savannah GA', 'studio time Savannah', 'band recording Savannah', 'live drum recording'],
  openGraph: {
    title: 'Savannah Recording Studio | Fire Wave Sound',
    description,
    url: canonical,
    siteName: 'Fire Wave Sound',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'Fire Wave Sound - Savannah Recording Studio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Savannah Recording Studio | Fire Wave Sound',
    description,
    images: [ogImage],
  },
  alternates: {
    canonical,
  },
}

export default function SavannahRecordingStudioPage() {
  return <SavannahRecordingStudioContent />
}
