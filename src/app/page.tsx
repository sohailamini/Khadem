"use client";
import { Main } from "./Main";
import { Box } from "@chakra-ui/react";
import { Header } from "./views/header";
export default function App() {
  return (
    <Box display="flex" p={0} m={0} flexDirection="column" w="100vw" h="100vh">
      <Header />
      <Main />
    </Box>
  );
}
