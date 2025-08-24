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
  useToast,
  InputRightElement,
  IconButton,
} from "@chakra-ui/react";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUser,
  FaPhone,
} from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  const router = useRouter();
  const { login } = useAuth();

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (!agreeToTerms) {
      toast({
        title: "Error",
        description: "Please agree to the terms and conditions",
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

      // Create user data from form
      const userData = {
        id: "1",
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        avatar: undefined,
      };

      // Log the user in
      login(userData);

      toast({
        title: "Success",
        description: "Account created successfully!",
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
        {/* Name Fields */}
        <HStack w="full" spacing="4">
          <FormControl isRequired>
            <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
              First Name
            </FormLabel>
            <InputGroup>
              <InputLeftElement
                pointerEvents="none"
                h="full"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <FaUser color="#9CA3AF" />
              </InputLeftElement>
              <Input
                type="text"
                placeholder="First name"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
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

          <FormControl isRequired>
            <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
              Last Name
            </FormLabel>
            <InputGroup>
              <InputLeftElement
                pointerEvents="none"
                h="full"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <FaUser color="#9CA3AF" />
              </InputLeftElement>
              <Input
                type="text"
                placeholder="Last name"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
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
        </HStack>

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
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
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

        {/* Phone Field */}
        <FormControl>
          <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
            Phone Number (Optional)
          </FormLabel>
          <InputGroup>
            <InputLeftElement
              pointerEvents="none"
              h="full"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <FaPhone color="#9CA3AF" />
            </InputLeftElement>
            <Input
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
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

        {/* Password Fields */}
        <HStack w="full" spacing="4">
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
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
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

          <FormControl isRequired>
            <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
              Confirm Password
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
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  handleInputChange("confirmPassword", e.target.value)
                }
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
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  icon={showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  variant="ghost"
                  size="sm"
                  color="gray.500"
                  _hover={{ color: "gray.700" }}
                />
              </InputRightElement>
            </InputGroup>
          </FormControl>
        </HStack>

        {/* Terms and Conditions */}
        <FormControl>
          <HStack align="flex-start" spacing="3">
            <Checkbox
              isChecked={agreeToTerms}
              onChange={(e) => setAgreeToTerms(e.target.checked)}
              colorScheme="orange"
              size="md"
              mt="1"
            />
            <Text fontSize="sm" color="gray.600" lineHeight="1.5">
              I agree to the{" "}
              <Text
                as="span"
                color="#FF6C37"
                fontWeight="medium"
                cursor="pointer"
                _hover={{ textDecoration: "underline" }}
              >
                Terms of Service
              </Text>{" "}
              and{" "}
              <Text
                as="span"
                color="#FF6C37"
                fontWeight="medium"
                cursor="pointer"
                _hover={{ textDecoration: "underline" }}
              >
                Privacy Policy
              </Text>
            </Text>
          </HStack>
        </FormControl>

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
          loadingText="Creating account..."
          borderRadius="lg"
          fontWeight="semibold"
          transition="all 0.2s ease"
          boxShadow="0 4px 12px rgba(255, 108, 55, 0.3)"
        >
          Create Account
        </Button>
      </VStack>
    </Box>
  );
}
