import React from "react";
import { Box, Text } from "@chakra-ui/react";
import {
  MdCleaningServices,
  MdPlumbing,
  MdElectricalServices,
  MdLocalCarWash,
} from "react-icons/md";
import {
  GiAutoRepair,
  GiGardeningShears,
  GiPaintRoller,
  GiVacuumCleaner,
  GiCook,
} from "react-icons/gi";
import { FaChevronRight } from "react-icons/fa6";

import { FaTruckMoving } from "react-icons/fa";
export default function SearchResult() {
  const services_list = [
    {
      id: 1,
      name: "Home Cleaning",
      icon: <MdCleaningServices />,
      description: "Description of Home Cleaning",
    },
    {
      id: 2,
      name: "Repairs",
      icon: <GiAutoRepair />,
      description: "Description of Repairs",
    },
    {
      id: 3,
      name: "Plumbing",
      icon: <MdPlumbing />,
      description: "Description of Plumbing",
    },
    {
      id: 4,
      name: "Electrical",
      icon: <MdElectricalServices />,
      description: "Description of Electrical work",
    },
    {
      id: 5,
      name: "Gardening",
      icon: <GiGardeningShears />,
      description: "Description of Gardening services",
    },
    {
      id: 6,
      name: "Painting",
      icon: <GiPaintRoller />,
      description: "Description of Painting services",
    },
    {
      id: 7,
      name: "Car Wash",
      icon: <MdLocalCarWash />,
      description: "Description of Car Wash services",
    },
    {
      id: 8,
      name: "Moving Services",
      icon: <FaTruckMoving />,
      description: "Description of Moving & Relocation",
    },
    {
      id: 9,
      name: "Vacuum Cleaning",
      icon: <GiVacuumCleaner />,
      description: "Description of Vacuum Cleaning",
    },
    {
      id: 10,
      name: "Cooking",
      icon: <GiCook />,
      description: "Description of Cooking services",
    },
  ];
  return (
    <Box
      bg="white"
      boxShadow="md"
      position="absolute"
      top="20"
      width={"100%"}
      rounded="md"
      h="250px"
      overflowX="auto"
      sx={{
        "&::-webkit-scrollbar": {
          display: "none",
        },
        "-ms-overflow-style": "none",
        scrollbarWidth: "none",
      }}
    >
      {services_list.map((service) => (
        <Box
          key={service.id}
          display="flex"
          color="gray.600"
          _hover={{ bg: "gray.50" }}
          alignItems="center"
          justifyContent="space-between"
          gap="2"
          borderBottom="1px solid #efeeeeff"
          pr="2"
          cursor="pointer"
        >
          <Box ml="2" display="flex" alignItems="center" p="2" py="3" gap="2">
            <Text> {service.icon}</Text>
            <Text> {service.name}</Text>
          </Box>
          <FaChevronRight />
        </Box>
      ))}
    </Box>
  );
}
