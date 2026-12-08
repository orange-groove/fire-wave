'use client'

import { Box, Container, Heading, Text, VStack, SimpleGrid, Link as ChakraLink } from '@chakra-ui/react'
import Link from 'next/link'
import { FaDrum, FaMicrophone, FaClock, FaMusic, FaHeadphones, FaUsers } from 'react-icons/fa'
import ServiceHero from '../../components/ServiceHero'
import BenefitsRow from '../../components/BenefitsRow'
import HowItWorks from '../../components/HowItWorks'
import ImageSection from '../../components/ImageSection'
import FAQSection from '../../components/FAQSection'
import FinalCTA from '../../components/FinalCTA'
import Footer from '../../components/Footer'
import Reveal from '../../components/Reveal'
import { formatUSD, packageScopeNote, perHour, servicePricing } from '../../lib/pricing'

const { recording } = servicePricing

const benefits = [
  {
    icon: FaDrum,
    title: 'Band-Ready Live Room',
    description: 'Dedicated tracking space for full-band sessions and live drum recording.',
  },
  {
    icon: FaMicrophone,
    title: 'Professional Recording Gear',
    description: 'Reliable microphones, interfaces, and monitoring for clear, usable tracks.',
  },
  {
    icon: FaClock,
    title: 'Clear Package Pricing',
    description: 'Complete singles, EPs, and albums with transparent rates — or hourly when you need it.',
  },
]

const steps = [
  {
    number: 1,
    title: 'Book Your Session',
    description: 'Contact us with your project details. We\'ll discuss your vision, timeline, and recommend the right package for your needs.',
  },
  {
    number: 2,
    title: 'Pre-Production Planning',
    description: 'Before your session, we\'ll create input lists, discuss arrangements, and ensure everything is ready for an efficient recording day.',
  },
  {
    number: 3,
    title: 'Track Your Music',
    description: 'Come in and capture your best performances. Our engineer guides the session while you focus on playing.',
  },
  {
    number: 4,
    title: 'Review & Next Steps',
    description: 'Listen back to your tracks and decide on mixing, mastering, or additional sessions to complete your project.',
  },
]

const faqs = [
  {
    question: 'What makes Fire Wave Sound different from other Savannah recording studios?',
    answer: 'Fire Wave Sound is an independent studio built for bands and artists who want personalized attention. We offer dedicated tracking and mixing spaces, a collaborative workflow, and complete production packages with transparent pricing.',
  },
  {
    question: 'How much does it cost to record at your Savannah studio?',
    answer: `Hourly recording is ${perHour(recording.hourly)}. Most artists choose a production package: Single Release ${formatUSD(recording.single)}, 4-Song EP ${formatUSD(recording.ep)}, or 8-Song Album ${formatUSD(recording.album)}. Packages include recording, editing, vocal tuning where needed, mixing, mastering, and up to three revision rounds. ${packageScopeNote}`,
  },
  {
    question: 'Can I record live drums at your studio?',
    answer: 'Yes. We offer dedicated multitrack drum tracking with professional Audix, Shure, and RØDE microphones. Mic placement is tailored to your kit and the sound you want.',
  },
  {
    question: 'Do I need to bring my own equipment?',
    answer: 'Bring your instruments and any gear you\'re comfortable with. We provide microphones, a drum kit (if needed), and the recording setup. If you have specific gear preferences, let us know in advance.',
  },
  {
    question: 'How do I book a session at your Savannah recording studio?',
    answer: 'Use the contact form or email us with your project type, timeline, and preferred dates. We\'ll reply with a clear plan and quote.',
  },
]

const images = [
  { src: '/drums.jpg', alt: 'Live drum setup at Fire Wave Sound Savannah', caption: 'Band-ready tracking room' },
  { src: '/board.jpg', alt: 'Mixing console at Fire Wave recording studio', caption: 'Professional control room' },
]

export default function SavannahRecordingStudioContent() {
  return (
    <Box bg="#0a0a0a" pt={16}>
      <ServiceHero
        title="Savannah Recording Studio"
        highlight="for Bands & Artists"
        subtitle="Independent recording studio serving Savannah, Richmond Hill, and Coastal Georgia. Dedicated tracking space, collaborative sessions, and affordable production packages."
        ctaText="Get a Project Quote"
        ctaHref="#contact"
        bgImage="/hero-bg.jpg"
      />

      <BenefitsRow benefits={benefits} />

      {/* Intro Content Section */}
      <Box bg="#0a0a0a" py={16}>
        <Container maxW="container.lg">
          <Reveal>
            <VStack spacing={8} align="start">
              <Heading as="h2" size="xl" color="white">
                Professional Recording Near Savannah
              </Heading>
              <Text color="gray.400" fontSize="lg" lineHeight="tall">
                Fire Wave Sound is an independent recording studio near Savannah offering dedicated tracking and mixing spaces, professional recording equipment, and personalized attention on every project.
              </Text>
              <Text color="gray.400" fontSize="lg" lineHeight="tall">
                Located in Richmond Hill, just minutes from Savannah, the studio is built for real musicians. Whether you&apos;re tracking a full band, cutting live drums, recording vocals, or finishing a mix, you get a comfortable, focused environment without the big-studio markup.
              </Text>
              <Text color="gray.400" fontSize="lg" lineHeight="tall">
                Strong records start with strong performances. We take time with mic placement, dial in sounds carefully, and keep sessions collaborative so you can stay locked into the music.
              </Text>
              <Text color="gray.400" fontSize="lg" lineHeight="tall">
                We work with rock bands, country artists, singer-songwriters, and independent acts throughout Coastal Georgia. If you want release-ready recordings with transparent pricing, we&apos;re ready to help.
              </Text>
              <Box pt={4}>
                <Text color="gray.500" fontSize="md">
                  Need something specific? Explore our{' '}
                  <Link href="/drum-tracking-savannah" passHref legacyBehavior>
                    <ChakraLink color="brand.400" _hover={{ color: 'brand.300' }}>
                      drum tracking sessions
                    </ChakraLink>
                  </Link>{' '}
                  or{' '}
                  <Link href="/mixing-mastering-savannah" passHref legacyBehavior>
                    <ChakraLink color="brand.400" _hover={{ color: 'brand.300' }}>
                      mixing &amp; mastering services
                    </ChakraLink>
                  </Link>.
                </Text>
                <Text color="gray.500" fontSize="md" mt={2}>
                  Planning your first day? Read{' '}
                  <Link href="/blog/what-should-you-bring-to-a-studio-session" passHref legacyBehavior>
                    <ChakraLink color="brand.400" _hover={{ color: 'brand.300' }}>
                      what to bring to a studio session
                    </ChakraLink>
                  </Link>{' '}
                  and{' '}
                  <Link href="/blog/how-long-does-it-take-to-record-a-song" passHref legacyBehavior>
                    <ChakraLink color="brand.400" _hover={{ color: 'brand.300' }}>
                      how long it takes to record a song
                    </ChakraLink>
                  </Link>
                  .
                </Text>
              </Box>
            </VStack>
          </Reveal>
        </Container>
      </Box>

      <ImageSection images={images} title="Inside the Studio" subtitle="Purpose-built for capturing great performances" />

      <HowItWorks title="How Recording Works" steps={steps} />

      {/* Services Overview */}
      <Box bg="#111111" py={20}>
        <Container maxW="container.xl">
          <Reveal>
            <VStack spacing={12}>
              <VStack spacing={3} textAlign="center">
                <Heading as="h2" size="xl" color="white">
                  What We Offer
                </Heading>
                <Text color="gray.400" maxW="2xl">
                  Full-service recording for artists at every level
                </Text>
              </VStack>

              <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8} w="full">
                {[
                  { icon: FaDrum, title: 'Live Drum Tracking', desc: 'Multitrack drums in a dedicated tracking room with Audix, Shure, and RØDE microphones.' },
                  { icon: FaMicrophone, title: 'Vocal Recording', desc: 'Focused vocal sessions with careful mic placement and a relaxed room vibe.' },
                  { icon: FaMusic, title: 'Full Band Sessions', desc: 'Track together as a band for natural energy and tighter performances.' },
                  { icon: FaHeadphones, title: 'Overdubs & Layering', desc: 'Add guitars, keys, vocals, and any additional layers your song needs.' },
                  { icon: FaUsers, title: 'Collaborative Production', desc: 'Work with a musician-engineer to shape arrangements and finish songs.' },
                  { icon: FaClock, title: 'Package or Hourly', desc: `Complete packages from ${formatUSD(recording.single)}, or ${perHour(recording.hourly)} when you need session time.` },
                ].map((service, idx) => (
                  <VStack
                    key={idx}
                    p={6}
                    bg="#1a1a1a"
                    rounded="lg"
                    border="1px solid"
                    borderColor="gray.800"
                    spacing={4}
                    align="start"
                    transition="all 0.3s ease"
                    _hover={{ borderColor: 'brand.500', transform: 'translateY(-4px)' }}
                  >
                    <Box as={service.icon} boxSize={8} color="brand.500" />
                    <Text color="white" fontWeight="600">{service.title}</Text>
                    <Text color="gray.400" fontSize="sm">{service.desc}</Text>
                  </VStack>
                ))}
              </SimpleGrid>
            </VStack>
          </Reveal>
        </Container>
      </Box>

      <FAQSection faqs={faqs} />

      <FinalCTA
        title="Ready to Record?"
        subtitle="Tell us about your songs and timeline. We'll map a clear package or session plan. Serving Savannah, Richmond Hill, Pooler, and Coastal Georgia."
        primaryCta={{ text: 'Get a Project Quote', href: '/#contact' }}
        secondaryCta={{ text: 'View Recording Rates', href: '/#pricing' }}
      />

      <Footer />
    </Box>
  )
}
