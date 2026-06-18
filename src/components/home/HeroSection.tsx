"use client";

import { Box, Container } from "@mui/material";
import Header from "../layouts/Header";
import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";
import NeatBackground from "../common/NeatBackground";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden text-white">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <NeatBackground />
      </div>

      {/* Optional overlay */}
      <div className="absolute inset-0 bg-black/10 z-[1]" />

      {/* Content */}
      <div className="relative z-10">
        <Header />

        <Container
          maxWidth="xl"
          sx={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            px: {
              xs: 3,
              sm: 4,
              md: 6,
              lg: 8,
            },
            pt: {
              xs: 20,
              md: 18,
            },
            pb: 4,
          }}
        >
          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 4,
              flexDirection: {
                xs: "column-reverse",
                lg: "row",
              },
            }}
          >
            <HeroContent />
            <HeroVisual />
          </Box>
        </Container>
      </div>
    </section>
  );
}
