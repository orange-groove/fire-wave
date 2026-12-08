/**
 * Centralized Fire Wave Sound pricing.
 * Import from here instead of hardcoding rates in components, FAQs, or metadata.
 */

export const servicePricing = {
  recording: {
    hourly: 60,
    single: 300,
    ep: 1000,
    epSongs: 4,
    album: 1800,
    albumSongs: 8,
    epSavings: 200,
    albumSavings: 600,
    revisionRounds: 3,
  },
  mixing: {
    mixStartingAt: 150,
    epAlbumPerSong: 125,
    epAlbumMinimumSongs: 5,
    revisionRounds: 3,
  },
  drumTracking: {
    hourly: 60,
    minimumHours: 2,
  },
  rehearsal: {
    hourly: 50,
    minimumHours: 2,
  },
  liveSound: {
    basicStartingAt: 300,
    fullBandStartingAt: 550,
    festivalStartingAt: 900,
    basicAdditionalHourly: 75,
    fullBandAdditionalHourly: 100,
  },
} as const

export const packageIncludes = [
  'Recording with an engineer',
  'Standard audio editing',
  'Vocal tuning where needed',
  'Mixing',
  'Mastering',
  'Up to three rounds of client revisions',
  'Release-ready audio files',
] as const

export const packageScopeNote =
  'Packages are based on standard production requirements. Projects needing extensive editing, additional arrangements, or unusually complex sessions may require a custom quote. Studio time and revisions are not unlimited.'

export const drumTrackingBullets = [
  'Two-hour minimum session',
  'Dedicated multitrack drum recording',
  'Microphone placement tailored to your kit and sound',
  'Individual drum tracks available for mixing',
  'Setup and soundcheck included in billable session time',
] as const

export const drumMicCopy =
  'Our dedicated tracking room is equipped with professional Audix, Shure, and RØDE microphones for capturing natural, detailed drum recordings.'

export const liveSoundScopeNote =
  'Final pricing is based on event duration, location, audience size, equipment requirements, and production complexity. Events with additional technical needs can request a custom quote.'

/** Format a dollar amount for display (e.g. 1800 → "$1,800") */
export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function startingAt(amount: number): string {
  return `Starting at ${formatUSD(amount)}`
}

export function perHour(amount: number): string {
  return `${formatUSD(amount)}/hr`
}
