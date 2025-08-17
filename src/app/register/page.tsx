// src/app/register/page.tsx

"use client";

import { Box } from "@chakra-ui/react";
import { RegisterForm } from "../components/RegisterForm";

export default function RegisterPage() {
  return (
    <Box
      width="100vw"
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <RegisterForm />
    </Box>
  );
}
