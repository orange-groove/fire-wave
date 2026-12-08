'use client'

import {
  Box,
  Button,
  Container,
  Divider,
  Heading,
  HStack,
  Icon,
  List,
  ListIcon,
  ListItem,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react'
import { FaCheckCircle, FaDrum, FaUsers } from 'react-icons/fa'
import Link from 'next/link'
import Reveal from './Reveal'
import {
  drumMicCopy,
  drumTrackingBullets,
  formatUSD,
  packageIncludes,
  packageScopeNote,
  perHour,
  servicePricing,
  startingAt,
} from '../lib/pricing'

const { recording, mixing, drumTracking, rehearsal } = servicePricing

const productionPackages = [
  {
    name: 'Single Release',
    songs: '1 song',
    price: recording.single,
    savings: null as number | null,
    description: 'Complete production for one song — track through master.',
  },
  {
    name: '4-Song EP',
    songs: `${recording.epSongs} songs`,
    price: recording.ep,
    savings: recording.epSavings,
    description: 'Full EP production with flexible multi-session scheduling.',
  },
  {
    name: '8-Song Album',
    songs: `${recording.albumSongs} songs`,
    price: recording.album,
    savings: recording.albumSavings,
    description: 'Album-length production for a complete release.',
  },
]

export default function Pricing() {
  return (
    <Box bg="#0a0a0a" py={20} id="pricing">
      <Container maxW="container.xl">
        <Reveal>
          <VStack spacing={16} align="stretch">
            <VStack spacing={4} textAlign="center">
              <Heading as="h2" size="xl" color="white">
                Recording Packages & Rates
              </Heading>
              <Text color="gray.400" maxW="2xl">
                Affordable production packages for musicians in Richmond Hill, Savannah, and Coastal
                Georgia. Transparent pricing. Personalized sessions. Release-ready results.
              </Text>
            </VStack>

            {/* Primary: Production packages */}
            <VStack spacing={8} align="stretch">
              <VStack spacing={2} textAlign="center">
                <Heading as="h3" size="lg" color="white">
                  Production Packages
                </Heading>
                <Text color="gray.400" maxW="2xl" fontSize="sm">
                  Most artists choose a complete package. Every package includes recording through
                  mastering.
                </Text>
              </VStack>

              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} w="full">
                {productionPackages.map((pkg) => (
                  <Box
                    key={pkg.name}
                    p={{ base: 6, md: 8 }}
                    bg="#141414"
                    rounded="lg"
                    border="1px solid"
                    borderColor="gray.700"
                    display="flex"
                    flexDirection="column"
                    transition="border-color 0.2s ease, transform 0.2s ease"
                    _hover={{
                      borderColor: 'brand.500',
                      transform: 'translateY(-2px)',
                    }}
                  >
                    <VStack spacing={4} align="stretch" flex={1}>
                      <Box>
                        <Heading as="h4" size="md" color="white">
                          {pkg.name}
                        </Heading>
                        <Text color="gray.500" fontSize="sm" mt={1}>
                          {pkg.songs}
                        </Text>
                      </Box>

                      <Text color="brand.400" fontWeight="bold" fontSize="3xl" lineHeight="1">
                        {formatUSD(pkg.price)}
                      </Text>

                      {pkg.savings != null && (
                        <Text color="gray.300" fontSize="sm">
                          Save {formatUSD(pkg.savings)} vs. individual song pricing
                        </Text>
                      )}

                      <Text color="gray.400" fontSize="sm">
                        {pkg.description}
                      </Text>

                      <Box flex={1} />

                      <Button
                        as={Link}
                        href="/#contact"
                        variant="brand"
                        size="md"
                        w="full"
                        mt={2}
                      >
                        Inquire About This Package
                      </Button>
                    </VStack>
                  </Box>
                ))}
              </SimpleGrid>

              {/* Shared includes */}
              <Box
                p={{ base: 6, md: 8 }}
                bg="#111111"
                rounded="lg"
                border="1px solid"
                borderColor="gray.800"
              >
                <Heading as="h4" size="sm" color="white" mb={4}>
                  Included with every production package
                </Heading>
                <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={3}>
                  {packageIncludes.map((item) => (
                    <HStack key={item} align="flex-start" spacing={2}>
                      <Icon as={FaCheckCircle} color="brand.500" mt={1} flexShrink={0} />
                      <Text color="gray.300" fontSize="sm">
                        {item}
                      </Text>
                    </HStack>
                  ))}
                </SimpleGrid>
                <Text color="gray.500" fontSize="sm" mt={5}>
                  {packageScopeNote}
                </Text>
              </Box>
            </VStack>

            {/* Secondary rates */}
            <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6} w="full">
              {/* Hourly + mixing */}
              <Box
                p={6}
                bg="#141414"
                rounded="lg"
                border="1px solid"
                borderColor="gray.800"
              >
                <VStack spacing={5} align="stretch">
                  <Heading as="h3" size="md" color="white">
                    Hourly Recording
                  </Heading>
                  <HStack justify="space-between" align="baseline">
                    <Text color="gray.300">Studio time with an engineer</Text>
                    <Text color="brand.400" fontWeight="bold" fontSize="xl" whiteSpace="nowrap">
                      {perHour(recording.hourly)}
                    </Text>
                  </HStack>
                  <Text color="gray.500" fontSize="sm">
                    Best for overdubs, focused vocal sessions, or artists who prefer session blocks
                    instead of a full package.
                  </Text>

                  <Divider borderColor="gray.700" />

                  <Heading as="h3" size="md" color="white">
                    Mixing & Mastering
                  </Heading>
                  <List spacing={2}>
                    <ListItem color="gray.300" fontSize="sm">
                      <HStack align="flex-start" spacing={2}>
                        <ListIcon as={FaCheckCircle} color="brand.500" mt={1} />
                        <Text>
                          Mixing {startingAt(mixing.mixStartingAt)} per song
                        </Text>
                      </HStack>
                    </ListItem>
                    <ListItem color="gray.300" fontSize="sm">
                      <HStack align="flex-start" spacing={2}>
                        <ListIcon as={FaCheckCircle} color="brand.500" mt={1} />
                        <Text>
                          EP / Album ({mixing.epAlbumMinimumSongs}+ songs) —{' '}
                          {formatUSD(mixing.epAlbumPerSong)}/song
                        </Text>
                      </HStack>
                    </ListItem>
                  </List>
                  <Text color="gray.500" fontSize="sm">
                    Up to {mixing.revisionRounds} reasonable revision rounds. Extensive editing or
                    restoration quoted by scope.
                  </Text>
                </VStack>
              </Box>

              {/* Drum tracking */}
              <Box
                p={6}
                bg="#141414"
                rounded="lg"
                border="1px solid"
                borderColor="gray.800"
                id="drum-tracking-rates"
              >
                <VStack spacing={5} align="stretch">
                  <HStack spacing={3}>
                    <Icon as={FaDrum} color="brand.500" boxSize={5} />
                    <Heading as="h3" size="md" color="white">
                      Drum Tracking
                    </Heading>
                  </HStack>
                  <HStack justify="space-between" align="baseline">
                    <Text color="gray.300">Multitrack drum sessions</Text>
                    <Text color="brand.400" fontWeight="bold" fontSize="xl" whiteSpace="nowrap">
                      {perHour(drumTracking.hourly)}
                    </Text>
                  </HStack>
                  <List spacing={2}>
                    {drumTrackingBullets.map((bullet) => (
                      <ListItem key={bullet} color="gray.300" fontSize="sm">
                        <HStack align="flex-start" spacing={2}>
                          <ListIcon as={FaCheckCircle} color="brand.500" mt={1} />
                          <Text>{bullet}</Text>
                        </HStack>
                      </ListItem>
                    ))}
                  </List>
                  <Text color="gray.500" fontSize="sm">
                    {drumMicCopy}
                  </Text>
                </VStack>
              </Box>

              {/* Rehearsal */}
              <Box
                p={6}
                bg="#141414"
                rounded="lg"
                border="1px solid"
                borderColor="gray.800"
                id="rehearsal-space"
              >
                <VStack spacing={4} align="stretch">
                  <HStack spacing={3}>
                    <Icon as={FaUsers} color="brand.500" boxSize={5} />
                    <Heading as="h3" size="md" color="white">
                      Rehearsal Space
                    </Heading>
                  </HStack>
                  <HStack justify="space-between" align="baseline">
                    <Text color="gray.300">Private rehearsal room</Text>
                    <Text color="brand.400" fontWeight="bold" fontSize="xl" whiteSpace="nowrap">
                      {perHour(rehearsal.hourly)}
                    </Text>
                  </HStack>
                  <Text color="gray.500" fontSize="sm">
                    {rehearsal.minimumHours}-hour minimum. Block rates available. Ask about recurring
                    rehearsal time.
                  </Text>
                  <Button
                    as={Link}
                    href="/rehearsal-space-savannah"
                    variant="outline"
                    borderColor="gray.600"
                    color="white"
                    size="sm"
                    alignSelf="flex-start"
                    _hover={{ borderColor: 'brand.400', color: 'brand.400' }}
                  >
                    Rehearsal details
                  </Button>
                </VStack>
              </Box>

              {/* CTA card */}
              <Box
                p={6}
                bg="#111111"
                rounded="lg"
                border="1px solid"
                borderColor="gray.800"
                display="flex"
                alignItems="center"
              >
                <VStack spacing={4} align="stretch" w="full">
                  <Heading as="h3" size="md" color="white">
                    Not sure which option fits?
                  </Heading>
                  <Text color="gray.400" fontSize="sm">
                    Tell us about your songs, timeline, and goals. We&apos;ll recommend a clear plan
                    without the hard sell.
                  </Text>
                  <Button as={Link} href="/#contact" variant="brand" size="md" w="full">
                    Get a Project Quote
                  </Button>
                </VStack>
              </Box>
            </SimpleGrid>
          </VStack>
        </Reveal>
      </Container>
    </Box>
  )
}
