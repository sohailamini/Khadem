"use client";

import React, { useState } from "react";
import {
  Box,
  VStack,
  HStack,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputLeftElement,
  Button,
  Text,
  Checkbox,
  Link,
  useToast,
  InputRightElement,
  IconButton,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  const router = useRouter();
  const { login } = useAuth();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);

      // Create mock user data (in real app, this would come from API)
      const userData = {
        id: "1",
        name: email.split("@")[0], // Use email prefix as name for demo
        email: email,
        avatar: undefined,
      };

      // Log the user in
      login(userData);

      toast({
        title: "Success",
        description: "Login successful!",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      router.push("/");
    }, 1500);
  };

  return (
    <Box as="form" onSubmit={handleSubmit} w="full">
      <VStack spacing="6" w="full">
        {/* Email Field */}
        <FormControl isRequired>
          <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
            Email Address
          </FormLabel>
          <InputGroup>
            <InputLeftElement
              pointerEvents="none"
              h="full"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <FaEnvelope color="#9CA3AF" />
            </InputLeftElement>
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              size="lg"
              borderRadius="lg"
              border="1px solid"
              borderColor="gray.200"
              _focus={{
                borderColor: "#FF6C37",
                boxShadow: "0 0 0 1px #FF6C37",
              }}
              _hover={{ borderColor: "gray.300" }}
              transition="all 0.2s ease"
            />
          </InputGroup>
        </FormControl>

        {/* Password Field */}
        <FormControl isRequired>
          <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
            Password
          </FormLabel>
          <InputGroup>
            <InputLeftElement
              pointerEvents="none"
              h="full"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <FaLock color="#9CA3AF" />
            </InputLeftElement>
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              size="lg"
              borderRadius="lg"
              border="1px solid"
              borderColor="gray.200"
              _focus={{
                borderColor: "#FF6C37",
                boxShadow: "0 0 0 1px #FF6C37",
              }}
              _hover={{ borderColor: "gray.300" }}
              transition="all 0.2s ease"
            />
            <InputRightElement>
              <IconButton
                aria-label={showPassword ? "Hide password" : "Show password"}
                icon={showPassword ? <FaEyeSlash /> : <FaEye />}
                onClick={() => setShowPassword(!showPassword)}
                variant="ghost"
                size="sm"
                color="gray.500"
                _hover={{ color: "gray.700" }}
              />
            </InputRightElement>
          </InputGroup>
        </FormControl>

        {/* Remember Me & Forgot Password */}
        <HStack w="full" justify="space-between" align="center">
          <Checkbox
            isChecked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            colorScheme="orange"
            size="md"
          >
            <Text fontSize="sm" color="gray.600">
              Remember me
            </Text>
          </Checkbox>
          <Link
            color="#FF6C37"
            fontSize="sm"
            fontWeight="medium"
            _hover={{ textDecoration: "underline" }}
          >
            Forgot password?
          </Link>
        </HStack>

        {/* Submit Button */}
        <Button
          type="submit"
          w="full"
          size="lg"
          bg="#FF6C37"
          color="white"
          _hover={{ bg: "#e55a2b", transform: "translateY(-1px)" }}
          _active={{ transform: "translateY(0)" }}
          isLoading={isLoading}
          loadingText="Signing in..."
          borderRadius="lg"
          fontWeight="semibold"
          transition="all 0.2s ease"
          boxShadow="0 4px 12px rgba(255, 108, 55, 0.3)"
        >
          Sign In
        </Button>
      </VStack>
    </Box>
  );
}
