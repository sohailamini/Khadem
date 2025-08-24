import React from "react";
import { Box, Text, Button } from "@chakra-ui/react";
import { services, Service } from "../../constants";

export default function Services() {
  return (
    <Box id="services" flex="1" p="0" m="0" textAlign="center" mb="10">
      <Box my="16">
        <Text color="gray.600" mb="2" fontSize="3xl" fontWeight="bold">
          Popular Services
        </Text>
        <Text
          color="gray.500"
          fontSize="xl"
          fontWeight="400"
          width="60%"
          m="auto"
        >
          Browse our most requested home services and find the perfect
          professional for your needs
        </Text>
      </Box>
      <Box
        display="grid"
        px="40"
        gridTemplateColumns="repeat(3, 1fr)"
        justifyContent="center"
      >
        {services.map((service: Service, idx: number) => (
          <Box
            key={idx}
            bg="gray.50"
            display="flex"
            justifyContent="center"
            alignItems="center"
            flexDirection="column"
            boxShadow="sm"
            border="1px solid #eee"
            gap="4"
            p="4"
            m="2"
            py="10"
            rounded="xl"
          >
            <service.icon size={40} color="#FF6C37" />
            <Text color="gray.600" fontSize="md" fontWeight="bold">
              {service.title}
            </Text>
            <Text color="gray.500">{service.description}</Text>
          </Box>
        ))}
      </Box>
      <Box my="5">
        <Button color="#FF6C37">View All Services</Button>
      </Box>
    </Box>
  );
}
