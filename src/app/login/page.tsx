// src/app/login/page.tsx

"use client";

import { Box } from "@chakra-ui/react";
import { LoginForm } from "../components/LoginForm";

export default function LoginPage() {
  return (
    <Box
      width="100vw"
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <LoginForm />
    </Box>
  );
}
