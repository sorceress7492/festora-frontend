"use client";

import {
  Box,
  Container,
  Typography,
} from "@mui/material";

import Carousel from "../common/Carousel";

import ImageCard from "../common/ImageCard";

const categories = [
  {
    title: "Destination Weddings",
    image: "/searchbanner1.jpg",
  },

  {
    title: "Honeymoon & Travel Wedding",
    image: "/searchbanner2.jpg",
  },

  {
    title: "Videographers Wedding",
    image: "/searchbanner3.jpg",
  },

  {
    title: "Celebrant",
    image: "/searchbanner1.jpg",
  },

  {
    title: "Wedding Venues",
    image: "/searchbanner2.jpg",
  },
];

export default function VenueSection() {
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
      <Container
        maxWidth="xl"
        sx={{
          px: {
            xs: 3,
            sm: 4,
            md: 6,
            lg: 8,
          },
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            display: "flex",

            justifyContent:
              "space-between",

            alignItems: "center",

            mb: 5,
          }}
        >
          <Typography
            sx={{
              fontWeight: 800,

              fontSize: {
                xs: "1.7rem",
                md: "2rem",
              },
            }}
          >
            Popular Venue
          </Typography>

          <Typography
            sx={{
              cursor: "pointer",

              "&:hover": {
                color: "#FF5722",
              },
            }}
          >
            View All
          </Typography>
        </Box>

        <Carousel>
          {categories.map((category) => (
            <ImageCard
              key={category.title}
              title={category.title}
              image={category.image}
            />
          ))}
        </Carousel>
      </Container>
    </Box>
  );
}
