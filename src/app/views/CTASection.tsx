import React from "react";
import { Box, Text, Button, Stack } from "@chakra-ui/react";

export default function CTASection() {
  return (
    <Box
      bg="#FF6C37"
      color="white"
      py={20}
      px={{ base: 6, md: 20 }}
      textAlign="center"
    >
      {/* Text */}
      <Text fontSize={{ base: "3xl", md: "4xl" }} fontWeight="bold" mb={4}>
        Ready to Get Started?
      </Text>
      <Text fontSize={{ base: "md", md: "xl" }} mb={8}>
        Join thousands of satisfied customers who trust {""}
        <Text as="span" fontWeight="extrabold">
          khedmatYar
        </Text>{" "}
        with their home services
      </Text>

      {/* Buttons */}
      <Stack
        direction={{ base: "column", md: "row" }}
        spacing={6}
        justify="center"
      >
        <Button
          bg="white"
          color="#FF6C37"
          _hover={{ bg: "gray.100" }}
          size="lg"
        >
          Find Services
        </Button>
        <Button
          bg="transparent"
          border="2px"
          borderColor="white"
          color="white"
          _hover={{ bg: "white", color: "#FF6C37" }}
          size="lg"
        >
          Become a Provider
        </Button>
      </Stack>
    </Box>
  );
}
