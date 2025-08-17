"use client";

import React from "react";
import {
  Box,
  Heading,
  Text,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Input,
  Button,
} from "@chakra-ui/react";
import { SearchIcon, ArrowForwardIcon } from "@chakra-ui/icons";

import Link from "next/link"; // Import Next.js Link component
import serviceman from "../../assets/service_man.png";
// import a from
export const Main = () => {
  const services = [
    "Home Cleaning",
    "Apartment Cleaning",
    "Office Cleaning",
    "Repairs",
    "Electrical",
    "Plumbing",
    "Painting",
    "Furniture Assembly",
  ];
  return (
    <Box
      display="flex"
      alignItems="center"
      // justifyContent="center"

      flexDirection="column"
      flex="1"
      p={4}
      px="20"
      pt="6%"
      bg="gray.100"
    >
      <Box alignItems="center" textAlign="center" w={"60%"}>
        {/* Hero content */}
        <Heading as="h1" size="2xl" color="gray.600" mb={4} lineHeight="1.2">
          Find Trusted Local Service Professionals
        </Heading>
        <Text fontSize="md" mb={6} color="gray.500">
          Connect with verified professionals for all your home service needs.
          From cleaning to repairs, we&apos;ve got you covered.
        </Text>
      </Box>

      <Box
        width="80%"
        bg="white"
        display="flex"
        boxShadow="md"
        py="2"
        px="4"
        alignItems="center"
        borderRadius="md"
      >
        {/* Inputs wrapper */}
        <Box display="flex" flex="1" gap={2}>
          <InputGroup size="lg" flex="2">
            <InputLeftElement pointerEvents="none">
              <SearchIcon color="gray.300" />
            </InputLeftElement>
            <Input
              type="text"
              border="none"
              outline="none"
              _focus={{ boxShadow: "none", borderColor: "transparent" }}
              placeholder="Find cleaning, repairing, and more…"
            />
          </InputGroup>

          <InputGroup size="lg" flex="1">
            <InputLeftElement pointerEvents="none">
              <ArrowForwardIcon color="gray.300" />
            </InputLeftElement>
            <Input
              type="text"
              border="none"
              outline="none"
              _focus={{ boxShadow: "none", borderColor: "transparent" }}
              bg="gray.100"
              placeholder="Your location"
            />
          </InputGroup>
        </Box>

        {/* Search button */}
        <Button
          size="lg"
          ml={4}
          bg="#FF6C37"
          color="white"
          _hover={{ bg: "#f55e27ff" }}
        >
          Search
        </Button>
      </Box>
    </Box>
  );
};
