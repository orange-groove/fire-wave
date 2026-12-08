'use client'

import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Button,
  Icon,
  Link,
} from '@chakra-ui/react'
import { FaGoogle } from 'react-icons/fa'
import Reveal from './Reveal'

/**
 * Placeholder testimonials intentionally empty.
 * Do not invent client quotes. Add approved testimonials here before enabling
 * this section on service pages.
 */
const testimonials: {
  id: number
  quote: string
  name: string
  city: string
  rating: number
}[] = []

export default function TestimonialsSection() {
  return (
    <Box bg="#111111" py={20} id="reviews">
      <Container maxW="container.xl">
        <Reveal>
          <VStack spacing={8}>
            <VStack spacing={3} textAlign="center">
              <Heading as="h2" size="xl" color="white">
                What Artists Are Saying
              </Heading>
              <Text color="gray.400">
                {testimonials.length > 0
                  ? 'Feedback from artists who recorded or mixed with Fire Wave Sound'
                  : 'See recent Google reviews from artists and clients'}
              </Text>
            </VStack>

            <Link
              href="https://www.google.com/search?q=Fire+Wave+Sound+Richmond+Hill+GA+reviews"
              isExternal
              _hover={{ textDecoration: 'none' }}
            >
              <Button
                variant="outline"
                borderColor="gray.600"
                color="white"
                leftIcon={<Icon as={FaGoogle} />}
                _hover={{ borderColor: 'brand.400', color: 'brand.400' }}
              >
                Read Our Google Reviews
              </Button>
            </Link>
          </VStack>
        </Reveal>
      </Container>
    </Box>
  )
}
