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
    title: "event one",
    image: "event1.jpg",
  },

  {
    title: "event two",
    image: "event2.jpg",
  },

  {
    title: "event three",
    image: "event3.jpg",
  },

  {
    title: "event four",
    image: "event4.jpg",
  },

  {
    title: "event five",
    image: "event5.jpg",
  },
  {
    title: "event six",
    image: "event6.jpg",
  },

  {
    title: "event seven",
    image: "event7.jpg",
  },

  {
    title: "event eight",
    image: "event8.jpg",
  },

  {
    title: "event nine",
    image: "event9.jpg",
  },
];

export default function CategorySection() {
  return (
    <Box
      sx={{
        py: {
          xs: 2,
          md: 4,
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
            justifyContent: "space-between",
            alignItems: "center",
            mb: 5,
          }}
        >
          {/* <Typography
            sx={{
              fontWeight: 800,

              fontSize: {
                xs: "1.7rem",
                md: "2rem",
              },
            }}
          >
            Browse By Category
          </Typography> */}

          {/* <Typography
            sx={{
              cursor: "pointer",

              "&:hover": {
                color: "#FF5722",
              },
            }}
          >
            View All
          </Typography> */}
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
