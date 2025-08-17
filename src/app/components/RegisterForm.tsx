/* eslint-disable @typescript-eslint/no-explicit-any */
// src/app/components/RegisterForm.tsx

"use client";

import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Stack,
  Heading,
  Text,
  useToast,
} from "@chakra-ui/react";
import { useState } from "react";

export const RegisterForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const toast = useToast();

  const handleSubmit = (event: any) => {
    event.preventDefault();
    console.log("Registering with Email:", email);
    console.log("Password:", password);

    toast({
      title: "Registration Successful",
      description: "Your account has been created!",
      status: "success",
      duration: 3000,
      isClosable: true,
    });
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
        Register
      </Heading>
      <Text fontSize="lg" color="gray.500" mb={6} textAlign="center">
        Create your new account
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
              placeholder="Create your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FormControl>
          <Button type="submit" colorScheme="blue" size="lg" mt={4}>
            Register
          </Button>
        </Stack>
      </form>
    </Box>
  );
};
