import React from "react";
import {
  Box,
  Flex,
  Text,
  Link,
  Input,
  Button,
  VStack,
  HStack,
  Divider,
} from "@chakra-ui/react";

export default function Footer() {
  return (
    <Box bg="gray.50" color="gray.900" py={16} px={{ base: 6, md: 20 }}>
      {/* Top section */}
      <Flex
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        mb={12}
        gap={10}
      >
        {/* About */}
        <Box flex="1">
          <Text fontSize="2xl" color="primary.500" fontWeight="bold" mb={4}>
            KhedmatYar
          </Text>
          <Text>
            Connecting homeowners with trusted, verified service professionals
            for all your home improvement and maintenance needs.
          </Text>
        </Box>

        {/* Popular Services */}
        <Box flex="1">
          <Text fontSize="xl" color="gray.600" fontWeight="bold" mb={4}>
            Popular Services
          </Text>
          <VStack align="start" spacing={2}>
            <Link>House Cleaning</Link>
            <Link>Plumbing</Link>
            <Link>Electrical Work</Link>
            <Link>Handyman Services</Link>
            <Link>Landscaping</Link>
            <Link>Moving Services</Link>
          </VStack>
        </Box>

        {/* Company */}
        <Box flex="1">
          <Text fontSize="xl" color="gray.600" fontWeight="bold" mb={4}>
            Company
          </Text>
          <VStack align="start" spacing={2}>
            <Link>About Us</Link>
            <Link>How It Works</Link>
            <Link>Become a Provider</Link>
            <Link>Careers</Link>
            <Link>Press</Link>
            <Link>Blog</Link>
          </VStack>
        </Box>

        {/* Stay Updated */}
        <Box flex="1">
          <Text fontSize="xl" color="gray.600" fontWeight="bold" mb={4}>
            Stay Updated
          </Text>
          <Text mb={4}>
            Subscribe to get special offers, tips, and updates.
          </Text>
          <HStack>
            <Input
              placeholder="Enter your email"
              bg="white"
              w="100"
              color="black"
              borderRadius="md"
              _placeholder={{ color: "gray.500" }}
            />
            <Button
              bg="#FF6C37"
              w="25"
              color="white"
              _hover={{ bg: "#e65c2b" }}
            >
              Subscribe
            </Button>
          </HStack>
        </Box>
      </Flex>

      <Divider borderColor="gray.700" mb={6} />

      {/* Contact & bottom links */}
      <Flex
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        align={{ base: "start", md: "center" }}
        gap={4}
      >
        <VStack align="start" spacing={1}>
          <Text>(555) 123-4567</Text>
          <Text>info@khedmatyar.com</Text>
          <Text>Herat, Afghanistan</Text>
        </VStack>

        <Text textAlign={{ base: "left", md: "right" }}>
          © 2025 KhedmatYar. All rights reserved.
        </Text>
      </Flex>

      <Flex mt={4} gap={6} flexWrap="wrap">
        <Link>Privacy Policy</Link>
        <Link>Terms of Service</Link>
        <Link>Cookie Policy</Link>
      </Flex>
    </Box>
  );
}
