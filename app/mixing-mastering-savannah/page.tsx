import { Metadata } from 'next'
import MixingMasteringContent from './MixingMasteringContent'
import { toAbsoluteCdnSrc } from '../../lib/cloudflareImages'
import { servicePricing, startingAt } from '../../lib/pricing'

const baseUrl = 'https://www.firewavesound.com'
const canonical = `${baseUrl}/mixing-mastering-savannah`
const ogImage = toAbsoluteCdnSrc('/og-board.jpg', baseUrl)
const { mixing } = servicePricing

const description = `Mixing and mastering in Savannah, GA. Mixing ${startingAt(mixing.mixStartingAt)} per song. Clear mixes for streaming and release — local or remote.`

export const metadata: Metadata = {
  title: 'Mixing & Mastering in Savannah, GA | Fire Wave Sound',
  description,
  keywords: ['mixing Savannah GA', 'mastering Savannah', 'mix engineer Savannah', 'mastering engineer Savannah', 'audio mixing services'],
  openGraph: {
    title: 'Mixing & Mastering in Savannah, GA | Fire Wave Sound',
    description,
    url: canonical,
    siteName: 'Fire Wave Sound',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'Fire Wave Sound - Mixing and Mastering Savannah',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mixing & Mastering in Savannah, GA | Fire Wave Sound',
    description,
    images: [ogImage],
  },
  alternates: {
    canonical,
  },
}

export default function MixingMasteringSavannahPage() {
  return <MixingMasteringContent />
}
