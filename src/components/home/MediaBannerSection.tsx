"use client";

import {
  Box,
  Button,
  Container,
  Typography,
} from "@mui/material";

export default function MediaBannerSection() {
  return (
    <Box
      sx={{
        py: {
          xs: 8,
          md: 10,
        },

        background: "#211949",
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            background: "#211949",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            py: {
              xs: 4,
              md: 6,
            },
          }}
        >
          <Typography
            sx={{
              color: "#fff",
              fontWeight: 800,
              textTransform: "uppercase",
              maxWidth: "1100px",
              mx: "auto",

              fontSize: {
                xs: "2.5rem",
                sm: "3.5rem",
                md: "4rem",
                lg: "5rem",
              },

              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              mb: 4,
            }}
          >
            Discover Events That Bring Your City To Life
          </Typography>

          <Typography
            sx={{
              color: "#fff",
              maxWidth: "700px",
              mx: "auto",
              fontSize: {
                xs: "0.5rem",
                md: "1rem",
              },
              lineHeight: 1.6,
              mb: 5,
            }}
          >
            From concerts and food festivals to workshops and meetups,
            discover unforgettable experiences happening around you every day.
          </Typography>

          <Button
            variant="contained"
            sx={{
              px: 5,
              py: 1.5,
              borderRadius: "999px",
              background: "#CF75E7",
              textTransform: "uppercase",
              fontWeight: 700,
              "&:hover":{
                background: "#7458D3",
              }
            }}
          >
            Explore Events
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
