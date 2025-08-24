import React from "react";
import { Box, Text, Badge } from "@chakra-ui/icons";
import {
  FaSearch,
  FaCalendarAlt,
  FaHandsHelping,
  FaSmile,
} from "react-icons/fa";
import { IconType } from "react-icons";
interface Step {
  id: number;
  icon: IconType;
  title: string;
  description: string;
}

export default function HowItWorks() {
  const steps: Step[] = [
    {
      id: 1,
      icon: FaSearch,
      title: "Find a Service",
      description:
        "Search for trusted local service providers in your city — cleaning, plumbing, carpentry, and more.",
    },
    {
      id: 2,
      icon: FaCalendarAlt,
      title: "Book a Time",
      description:
        "Schedule an appointment at a time that suits you. Easy and convenient for busy households.",
    },
    {
      id: 3,
      icon: FaHandsHelping,
      title: "Service Delivered",
      description:
        "Our skilled professionals arrive at your doorstep to complete the job with quality and care.",
    },
    {
      id: 4,
      icon: FaSmile,
      title: "Rate & Review",
      description:
        "Give feedback to help others choose reliable service providers, and help us improve our platform.",
    },
  ];
  return (
    <Box
      id="how-it-works"
      flex="1"
      py="5"
      m="0"
      textAlign="center"
      bg="gray.50"
      px="40"
    >
      <Box my="16">
        <Text color="gray.600" mb="2" fontSize="3xl" fontWeight="bold">
          How It Works?
        </Text>
        <Text
          color="gray.500"
          fontSize="xl"
          fontWeight="400"
          width="60%"
          m="auto"
        >
          Get professional home services in just a few simple steps
        </Text>
      </Box>
      <Box
        display="grid"
        gridTemplateColumns="repeat(4, 1fr)"
        bg="white"
        gap="6"
        p="5"
      >
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <Box
              key={idx}
              border="1px"
              bg="gray.50"
              p="2"
              borderColor="gray.200"
              display="flex"
              flexDirection="column"
              justifyContent="center"
              alignItems="center"
              rounded="md"
              py="10"
              position="relative"
            >
              <Box
                bg="gray.100"
                w="8"
                color="gray.500"
                h="8"
                display="flex"
                alignItems="center"
                justifyContent="center"
                rounded="full"
                top="2"
                left="2"
                position="absolute"
                fontWeight="bold"
              >
                {step.id}
              </Box>
              <Box bg="#FF6C37" p="5" rounded="full">
                <Icon size={30} color="#fff" />
              </Box>
              {/* Title & Description */}
              <Text fontWeight="bold" mt={4}>
                {step.title}
              </Text>
              <Text color="gray.500">{step.description}</Text>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
