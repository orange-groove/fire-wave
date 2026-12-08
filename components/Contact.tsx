'use client'

import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Button,
  Input,
  Textarea,
  FormControl,
  FormLabel,
  useToast,
  FormErrorMessage,
  Link,
} from '@chakra-ui/react'
import { useState } from 'react'
import { getContent } from '../lib/content'
import Reveal from './Reveal'

const STUDIO_EMAIL = 'info@firewavesound.com'

export default function Contact() {
  const toast = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [submitFailed, setSubmitFailed] = useState(false)

  const content = getContent()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Fire Wave project inquiry from ${formData.name || 'website visitor'}`
    )
    const body = encodeURIComponent(
      [
        formData.message || '',
        '',
        '---',
        `Name: ${formData.name || ''}`,
        `Email: ${formData.email || ''}`,
        formData.phone ? `Phone: ${formData.phone}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    )
    return `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`
  }

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitFailed(false)

    if (!validateForm()) {
      toast({
        title: 'Please fix the errors',
        description: 'Please fill in all required fields correctly.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (response.ok) {
        toast({
          title: 'Message sent successfully!',
          description: "We'll get back to you soon.",
          status: 'success',
          duration: 5000,
          isClosable: true,
        })
        setFormData({ name: '', email: '', phone: '', message: '' })
        setSubmitFailed(false)
      } else {
        setSubmitFailed(true)
        toast({
          title: 'Failed to send message',
          description:
            result.error ||
            `Please try again later or email ${STUDIO_EMAIL}.`,
          status: 'error',
          duration: 8000,
          isClosable: true,
        })
      }
    } catch {
      setSubmitFailed(true)
      toast({
        title: 'Network error',
        description: `Please check your connection or email ${STUDIO_EMAIL}.`,
        status: 'error',
        duration: 8000,
        isClosable: true,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Box bg="#0a0a0a" py={20} id="contact">
      <Container maxW="container.md">
        <Reveal>
          <VStack spacing={8}>
            <Heading as="h2" size="xl" textAlign="center" color="white">
              {content.contact.title}
            </Heading>
            <Box as="form" onSubmit={handleContactSubmit} w="full" maxW="lg">
              <VStack spacing={6}>
                <FormControl isRequired isInvalid={!!errors.name}>
                  <FormLabel color="gray.300">Name</FormLabel>
                  <Input
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    bg="#141414"
                    borderColor="gray.700"
                    color="white"
                    _placeholder={{ color: 'gray.500' }}
                    _hover={{ borderColor: 'gray.600' }}
                    _focus={{
                      borderColor: 'brand.500',
                      boxShadow: '0 0 0 1px var(--chakra-colors-brand-500)',
                    }}
                  />
                  <FormErrorMessage>{errors.name}</FormErrorMessage>
                </FormControl>

                <FormControl isRequired isInvalid={!!errors.email}>
                  <FormLabel color="gray.300">Email</FormLabel>
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    bg="#141414"
                    borderColor="gray.700"
                    color="white"
                    _placeholder={{ color: 'gray.500' }}
                    _hover={{ borderColor: 'gray.600' }}
                    _focus={{
                      borderColor: 'brand.500',
                      boxShadow: '0 0 0 1px var(--chakra-colors-brand-500)',
                    }}
                  />
                  <FormErrorMessage>{errors.email}</FormErrorMessage>
                </FormControl>

                <FormControl>
                  <FormLabel color="gray.300">Phone</FormLabel>
                  <Input
                    placeholder="Your phone number"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    bg="#141414"
                    borderColor="gray.700"
                    color="white"
                    _placeholder={{ color: 'gray.500' }}
                    _hover={{ borderColor: 'gray.600' }}
                    _focus={{
                      borderColor: 'brand.500',
                      boxShadow: '0 0 0 1px var(--chakra-colors-brand-500)',
                    }}
                  />
                </FormControl>

                <FormControl isRequired isInvalid={!!errors.message}>
                  <FormLabel color="gray.300">Message</FormLabel>
                  <Textarea
                    placeholder="Tell us about your project..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    bg="#141414"
                    borderColor="gray.700"
                    color="white"
                    _placeholder={{ color: 'gray.500' }}
                    _hover={{ borderColor: 'gray.600' }}
                    _focus={{
                      borderColor: 'brand.500',
                      boxShadow: '0 0 0 1px var(--chakra-colors-brand-500)',
                    }}
                  />
                  <FormErrorMessage>{errors.message}</FormErrorMessage>
                </FormControl>

                <Button
                  type="submit"
                  size="lg"
                  w="full"
                  isLoading={isSubmitting}
                  loadingText="Sending..."
                  variant="brand"
                >
                  Send Message
                </Button>

                {submitFailed && (
                  <Box
                    w="full"
                    p={4}
                    bg="#1a1a1a"
                    border="1px solid"
                    borderColor="gray.700"
                    rounded="md"
                  >
                    <Text color="gray.300" fontSize="sm" mb={3}>
                      The form couldn&apos;t send right now. You can email us directly and
                      we&apos;ll still get your message:
                    </Text>
                    <Button
                      as="a"
                      href={buildMailtoHref()}
                      size="md"
                      w="full"
                      variant="outline"
                      borderColor="gray.600"
                      color="white"
                      _hover={{ borderColor: 'brand.400', color: 'brand.400' }}
                    >
                      Email {STUDIO_EMAIL}
                    </Button>
                  </Box>
                )}

                <Text color="gray.500" fontSize="sm" textAlign="center">
                  Or email{' '}
                  <Link href={`mailto:${STUDIO_EMAIL}`} color="brand.400">
                    {STUDIO_EMAIL}
                  </Link>
                </Text>
              </VStack>
            </Box>
          </VStack>
        </Reveal>
      </Container>
    </Box>
  )
}
