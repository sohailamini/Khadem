import React, { useRef, useEffect } from "react";
import {
  Box,
  Heading,
  Text,
  InputGroup,
  InputLeftElement,
  Input,
  Button,
} from "@chakra-ui/react";
import { SearchIcon, ArrowForwardIcon } from "@chakra-ui/icons";
import SearchResult from "../components/SearchResult";
import Services from "./Services";
export default function Hero() {
  const [showSearchResults, setShowSearchResults] = React.useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);
  return (
    <Box
      id="home"
      display="flex"
      alignItems="center"
      position="relative"
      flexDirection="column"
      flex="1"
      // p={4}
      width="100%"
      h="120vh"
      // overflow="hidden"
      pt={{ base: "20%", md: "18%", lg: "20%" }}
      // bgImage="url('./hero.jpg')" // <-- your image here
      bgSize="cover" // cover the entire box
      bgRepeat="no-repeat" // prevent repeating
      bgPosition="center" // center the image
      // pb="20"
      bgImage="linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/hero.jpg')"
      m=""
    >
      <Box alignItems="center" textAlign="center" w={"60%"}>
        {/* Hero content */}
        <Heading as="h1" size="xl" color="white" lineHeight="1.2">
          Find Trusted Local Service Professionals
        </Heading>
        <Text fontSize="md" color="white" my="4" width="50%" mx="auto">
          Connect with verified professionals for every home service, from
          cleaning to repairs.
        </Text>
      </Box>

      <Box position="relative" width={{ base: "80%", md: "60%", lg: "50%" }}>
        <Box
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
                ref={inputRef}
                type="text"
                border="none"
                outline="none"
                onClick={() => setShowSearchResults(true)}
                _focus={{ boxShadow: "none", borderColor: "transparent" }}
                placeholder="Find cleaning, repairing, and more…"
              />
            </InputGroup>

            {/* <InputGroup size="lg" flex="1">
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
            </InputGroup> */}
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
        {showSearchResults && <SearchResult />}
      </Box>
    </Box>
  );
}
