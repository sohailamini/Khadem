/* eslint-disable @typescript-eslint/no-explicit-any */
// src/app/components/LoginForm.tsx

"use client"; // This component uses React state, so it must be a client component

import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Stack,
  Heading,
  Text,
  useToast, // We'll use this for user feedback
} from "@chakra-ui/react";
import { useState } from "react";

export const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const toast = useToast();

  const handleSubmit = (event: any) => {
    event.preventDefault();

    // In a real application, you would handle authentication here
    // e.g., make an API call to your backend

    console.log("Email:", email);
    console.log("Password:", password);

    // Simulate a successful login
    toast({
      title: "Login Successful",
      description: `Welcome back, ${email}!`,
      status: "success",
      duration: 3000,
      isClosable: true,
    });

    // You would then redirect the user or update the UI
    // e.g., router.push('/dashboard');
  };

  return (
    <Box
      width={{ base: "100%", md: "500px", lg: "900px", xl: "600px" }}
      mx="auto"
      mt={10}
      p={8}
      bg="Background"
      borderWidth={1}
      borderRadius="lg"
      boxShadow="lg"
    >
      <Heading as="h2" size="xl" textAlign="center" mb={6}>
        Login
      </Heading>
      <Text fontSize="lg" color="gray.500" mb={6} textAlign="center">
        Sign in to your account
      </Text>
      <form onSubmit={handleSubmit}>
        <Stack spacing={4}>
          <FormControl id="email">
            <FormLabel>Email address</FormLabel>
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormControl>
          <FormControl id="password">
            <FormLabel>Password</FormLabel>
            <Input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FormControl>
          <Button type="submit" colorScheme="blue" size="lg" mt={4}>
            Log In
          </Button>
        </Stack>
      </form>
    </Box>
  );
};
