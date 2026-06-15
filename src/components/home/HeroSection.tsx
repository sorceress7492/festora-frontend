"use client";

import { Box, Container } from "@mui/material";
import Header from "../layouts/Header";
import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";

export default function HeroSection() {
  return (
    <div>
      <section className="min-h-screen overflow-hidden bg-[#4B2BBE] text-white relative">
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
              xs: 14,
              md: 12,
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
      </section>
    </div>
  );
}
