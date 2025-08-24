"use client";

import {
  Box,
  Flex,
  Image,
  Text,
  VStack,
  HStack,
  Badge,
  Grid,
  GridItem,
  Avatar,
  Divider,
  Button,
} from "@chakra-ui/react";
import {
  FaStar,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
  FaCheckCircle,
  FaTools,
  FaHome,
  FaPalette,
} from "react-icons/fa";

const enhancedServiceProviders = [
  {
    id: 1,
    name: "Ahmad Khan",
    profession: "Master Plumber",
    specialization: "Residential & Commercial",
    experience: "8+ years",
    rating: 4.8,
    reviews: 156,
    completedJobs: 420,
    responseTime: "2-4 hours",
    location: "Kabul",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    skills: ["Pipe Installation", "Leak Repair", "Water Heater"],
    hourlyRate: "$25-35",
    verified: true,
  },
  {
    id: 2,
    name: "Zahra Noor",
    profession: "Professional Housekeeper",
    specialization: "Deep Cleaning & Organization",
    experience: "5+ years",
    rating: 4.9,
    reviews: 98,
    completedJobs: 280,
    responseTime: "Same day",
    location: "Herat",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    skills: ["Deep Cleaning", "Window Cleaning", "Kitchen Sanitization"],
    hourlyRate: "$18-25",
    verified: true,
  },
  {
    id: 3,
    name: "Omid Rahimi",
    profession: "Licensed Electrician",
    specialization: "Electrical Installation & Repair",
    experience: "12+ years",
    rating: 4.7,
    reviews: 203,
    completedJobs: 650,
    responseTime: "3-6 hours",
    location: "Mazar-e-Sharif",
    image: "https://randomuser.me/api/portraits/men/67.jpg",
    skills: ["Wiring", "Circuit Repair", "Lighting"],
    hourlyRate: "$30-45",
    verified: true,
  },
  {
    id: 4,
    name: "Fatima Alizadeh",
    profession: "Interior Designer",
    specialization: "Home & Office Design",
    experience: "6+ years",
    rating: 4.9,
    reviews: 87,
    completedJobs: 95,
    responseTime: "24-48 hours",
    location: "Kandahar",
    image: "https://randomuser.me/api/portraits/women/22.jpg",
    skills: ["Space Planning", "Color Schemes", "Furniture Selection"],
    hourlyRate: "$40-60",
    verified: true,
  },
];

export default function ServiceProviders() {
  return (
    <Box id="providers" py="16" px={{ base: "4", md: "12" }} bg="gray.50">
      <VStack spacing="8" mb="12">
        <Text
          fontSize={{ base: "2xl", md: "4xl" }}
          fontWeight="bold"
          textAlign="center"
          color="gray.600"
        >
          Meet Our Expert Service Providers
        </Text>
        <Text fontSize="lg" textAlign="center" color="gray.600" maxW="2xl">
          Professional, verified, and experienced service providers ready to
          help with your needs
        </Text>
      </VStack>

      <Grid
        templateColumns={{
          base: "1fr",
          md: "repeat(2, 1fr)",
          lg: "repeat(3, 1fr)",
          xl: "repeat(4, 1fr)",
        }}
        gap="6"
        maxW="7xl"
        mx="auto"
      >
        {enhancedServiceProviders.map((provider) => (
          <GridItem key={provider.id}>
            <Box
              bg="white"
              shadow="lg"
              borderRadius="xl"
              overflow="hidden"
              border="1px solid"
              borderColor="gray.200"
              _hover={{
                transform: "translateY(-2px)",
                shadow: "xl",
                transition: "all 0.3s ease",
              }}
            >
              {/* Header with profile picture and basic info */}
              <Box p="4" textAlign="center">
                <VStack spacing="3">
                  <Avatar
                    size="xl"
                    src={provider.image}
                    name={provider.name}
                    border="4px solid"
                    borderColor="blue.100"
                    _hover={{ borderColor: "blue.300" }}
                    transition="all 0.3s ease"
                  />
                  {provider.verified && (
                    <Badge
                      colorScheme="green"
                      variant="solid"
                      borderRadius="full"
                      px="3"
                      py="1"
                      fontSize="xs"
                    >
                      ✓ Verified
                    </Badge>
                  )}
                </VStack>
              </Box>

              {/* Provider information */}
              <VStack align="start" px="4" pb="4" spacing="3">
                {/* Name and profession */}
                <VStack align="start" spacing="1" w="full">
                  <Text fontWeight="bold" fontSize="lg" color="gray.800">
                    {provider.name}
                  </Text>
                  <HStack spacing="2" align="center">
                    {provider.profession.includes("Plumber") && (
                      <FaTools color="#4a5568" size="16" />
                    )}
                    {provider.profession.includes("Housekeeper") && (
                      <FaHome color="#4a5568" size="16" />
                    )}
                    {provider.profession.includes("Electrician") && (
                      <FaTools color="#4a5568" size="16" />
                    )}
                    {provider.profession.includes("Designer") && (
                      <FaPalette color="#4a5568" size="16" />
                    )}
                    <Text fontSize="md" color="gray.600" fontWeight="semibold">
                      {provider.profession}
                    </Text>
                  </HStack>
                  <Text fontSize="xs" color="gray.600">
                    {provider.specialization}
                  </Text>
                </VStack>

                {/* Rating and reviews */}
                <HStack spacing="2" w="full" justify="center">
                  <HStack spacing="1">
                    {Array(5)
                      .fill("")
                      .map((_, i) => (
                        <FaStar
                          key={i}
                          color={
                            i < Math.round(provider.rating)
                              ? "#F6E05E"
                              : "#E2E8F0"
                          }
                          size="14"
                        />
                      ))}
                  </HStack>
                  <Text fontSize="xs" color="gray.600">
                    {provider.rating} ({provider.reviews})
                  </Text>
                </HStack>

                <Divider />

                {/* Key details in compact format */}
                <VStack spacing="2" w="full">
                  <HStack justify="space-between" w="full">
                    <HStack spacing="2">
                      <FaClock color="#FF6C37" size="14" />
                      <Text fontSize="xs" color="gray.600">
                        {provider.experience}
                      </Text>
                    </HStack>
                    <HStack spacing="2">
                      <FaCheckCircle color="#FF6C37" size="14" />
                      <Text fontSize="xs" color="gray.600">
                        {provider.completedJobs}
                      </Text>
                    </HStack>
                  </HStack>

                  <HStack justify="space-between" w="full">
                    <HStack spacing="2">
                      <FaPhone color="#FF6C37" size="14" />
                      <Text fontSize="xs" color="gray.600">
                        {provider.responseTime}
                      </Text>
                    </HStack>
                    <HStack spacing="2">
                      <FaMapMarkerAlt color="#FF6C37" size="14" />
                      <Text fontSize="xs" color="gray.600">
                        {provider.location}
                      </Text>
                    </HStack>
                  </HStack>
                </VStack>

                {/* Skills */}
                <VStack align="start" spacing="2" w="full">
                  <Text fontSize="xs" fontWeight="semibold" color="gray.700">
                    Skills:
                  </Text>
                  <Flex wrap="wrap" gap="1">
                    {provider.skills.slice(0, 2).map((skill, index) => (
                      <Badge
                        key={index}
                        colorScheme="orange"
                        variant="subtle"
                        borderRadius="full"
                        px="2"
                        py="1"
                        fontSize="xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                    {provider.skills.length > 2 && (
                      <Badge
                        colorScheme="gray"
                        variant="subtle"
                        borderRadius="full"
                        px="2"
                        py="1"
                        fontSize="xs"
                      >
                        +{provider.skills.length - 2} more
                      </Badge>
                    )}
                  </Flex>
                </VStack>

                {/* Action buttons */}
                <HStack spacing="2" w="full">
                  <Button
                    bg="#FF6C37"
                    variant="solid"
                    color="#fff"
                    size="sm"
                    flex="1"
                    fontSize="xs"
                    _hover={{ transform: "translateY(-1px)" }}
                  >
                    Book Now
                  </Button>
                  <Button
                    colorScheme="gray"
                    variant="outline"
                    size="sm"
                    flex="1"
                    fontSize="xs"
                    _hover={{ transform: "translateY(-1px)" }}
                  >
                    Profile
                  </Button>
                </HStack>
              </VStack>
            </Box>
          </GridItem>
        ))}
      </Grid>
    </Box>
  );
}
