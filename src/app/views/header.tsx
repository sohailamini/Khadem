import React from "react";
import { Box, Text, Button } from "@chakra-ui/react";
export const Header = () => {
  const list = ["Home", "Services", "How it works?", "Providers"];
  return (
    <Box display="flex" p={2} alignItems="center">
      <Text fontSize="xl" color="#FF6C37" fontWeight="bold" mx="4">
        KhedmatYar
      </Text>
      <Box
        flex="1"
        justifyContent="center"
        as="ul"
        m="0 auto"
        display="flex"
        gap={10}
        listStyleType="none"
      >
        {list.map((nav, i) => (
          <li key={i}>
            <Text
              cursor="pointer"
              color="gray.500"
              _hover={{ color: "gray.700" }}
            >
              {nav}
            </Text>
          </li>
        ))}
      </Box>
      <Box display="flex" gap="2">
        <Text color="gray.600" cursor="pointer" textDecoration="underline">
          Login{" "}
        </Text>{" "}
        /
        <Text color="gray.600" cursor="pointer" textDecoration="underline">
          Signup
        </Text>
      </Box>
    </Box>
  );
};
