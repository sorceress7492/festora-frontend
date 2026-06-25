"use client";

import { Box } from "@mui/material";
import AuthBackground from "@/components/auth/AuthBackground";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <AuthBackground />

      <Box
        sx={{
          position: "relative",
          zIndex: 10,

          minHeight: "100vh",

          display: "flex",
          justifyContent: "center",
          alignItems: "center",

          px: 2,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
