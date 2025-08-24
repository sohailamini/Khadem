// src/app/register/page.tsx

"use client";

import React from "react";
import {
  Box,
  Flex,
  Text,
  Heading,
  Image,
  VStack,
  HStack,
  Divider,
} from "@chakra-ui/react";
import RegisterForm from "../components/RegisterForm";

export default function RegisterPage() {
  return (
    <Flex minH="100vh" bg="gray.50">
      {/* Left Side - Image and Text */}
      <Box
        flex="1"
        bg="linear-gradient(135deg, #FF6C37 0%, #FF8E53 100%)"
        display={{ base: "none", lg: "flex" }}
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        position="relative"
        overflow="hidden"
      >
        {/* Background Pattern */}
        <Box
          position="absolute"
          top="0"
          left="0"
          right="0"
          bottom="0"
          opacity="0.1"
          backgroundImage="url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
        />

        {/* Content */}
        <VStack spacing="8" textAlign="center" color="white" zIndex="1" px="12">
          <Image
            src="/service_man.png"
            alt="Service Professional"
            w="200px"
            h="200px"
            objectFit="cover"
            borderRadius="full"
            border="4px solid rgba(255,255,255,0.3)"
            shadow="2xl"
          />

          <VStack spacing="6">
            <Heading size="2xl" fontWeight="bold">
              Join Our Community!
            </Heading>
            <Text fontSize="lg" opacity="0.9" maxW="400px">
              Start your journey with trusted local service professionals.
              Create your account today.
            </Text>
          </VStack>

          <VStack spacing="4" opacity="0.8">
            <HStack spacing="6">
              <Box textAlign="center">
                <Text fontSize="3xl" fontWeight="bold">
                  500+
                </Text>
                <Text fontSize="sm">Service Providers</Text>
              </Box>
              <Box textAlign="center">
                <Text fontSize="3xl" fontWeight="bold">
                  1000+
                </Text>
                <Text fontSize="sm">Happy Customers</Text>
              </Box>
              <Box textAlign="center">
                <Text fontSize="3xl" fontWeight="bold">
                  50+
                </Text>
                <Text fontSize="sm">Cities Covered</Text>
              </Box>
            </HStack>
          </VStack>
        </VStack>
      </Box>

      {/* Right Side - Register Form */}
      <Box
        flex="1"
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        // px={{ base: "6", md: "12", lg: "10" }}
        py="8"
      >
        <VStack spacing="8" w="full" maxW="500px">
          {/* Header */}
          <VStack spacing="4" textAlign="center">
            <Heading size="xl" color="gray.800">
              Create Account
            </Heading>
            <Text color="gray.600">
              Join thousands of users who trust our platform.
            </Text>
          </VStack>

          {/* Social Login Buttons */}
          <VStack spacing="4" w="full">
            <Box
              w="full"
              p="3"
              border="1px solid"
              borderColor="gray.200"
              borderRadius="lg"
              cursor="pointer"
              _hover={{ bg: "gray.50", borderColor: "gray.300" }}
              transition="all 0.2s ease"
              display="flex"
              alignItems="center"
              justifyContent="center"
              gap="3"
            >
              <Image src="/icons8-google.svg" alt="Google" w="5" h="5" />
              <Text fontWeight="medium" color="gray.700">
                Continue with Google
              </Text>
            </Box>

            <Box
              w="full"
              p="3"
              border="1px solid"
              borderColor="gray.200"
              borderRadius="lg"
              cursor="pointer"
              _hover={{ bg: "gray.50", borderColor: "gray.300" }}
              transition="all 0.2s ease"
              display="flex"
              alignItems="center"
              justifyContent="center"
              gap="3"
            >
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
                alt="Facebook"
                w="5"
                h="5"
              />
              <Text fontWeight="medium" color="gray.700">
                Continue with Facebook
              </Text>
            </Box>
          </VStack>

          {/* Divider */}
          <HStack w="full" spacing="4">
            <Divider />
            <Text fontSize="sm" color="gray.500" whiteSpace="nowrap">
              or continue with email
            </Text>
            <Divider />
          </HStack>

          {/* Register Form */}
          <RegisterForm />

          {/* Sign In Link */}
          <HStack spacing="1" fontSize="sm">
            <Text color="gray.600">Already have an account?</Text>
            <Text
              color="#FF6C37"
              cursor="pointer"
              fontWeight="semibold"
              _hover={{ textDecoration: "underline" }}
              onClick={() => (window.location.href = "/login")}
            >
              Sign in
            </Text>
          </HStack>
        </VStack>
      </Box>
    </Flex>
  );
}
