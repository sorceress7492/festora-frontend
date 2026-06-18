"use client";

import { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Container,
  IconButton,
  Typography,
} from "@mui/material";

import {
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import useEmblaCarousel from "embla-carousel-react";

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt.",
  },
  {
    id: 2,
    name: "Emma Watson",
    text: "Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi.",
  },
  {
    id: 3,
    name: "John Smith",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse.",
  },
  {
    id: 4,
    name: "Robert Brown",
    text: "Excepteur sint occaecat cupidatat non proident.",
  },
];

export default function ReviewSection() {
  const [selectedIndex, setSelectedIndex] =
    useState(0);

  const [emblaRef, emblaApi] =
    useEmblaCarousel({
      loop: true,
      align: "center",
    });

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(
        emblaApi.selectedScrollSnap()
      );
    };

    emblaApi.on("select", onSelect);

    onSelect();

    return () => {
      emblaApi.off(
        "select",
        onSelect
      );
    };
  }, [emblaApi]);

  return (
    <Box
      sx={{
        py: {
          xs: 8,
          md: 12,
        },

        bgcolor: "#fafafa",

        overflowX: "hidden", // fix page scrollbar
      }}
    >
      <Container maxWidth="xl">
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: {
              xs: "2rem",
              md: "2.5rem",
            },
            mb: 2,
          }}
        >
          Reviews
        </Typography>

        <Box
          sx={{
            py: 1, // extra space for scaling
          }}
        >
          <Box
            ref={emblaRef}
            sx={{
              overflow: "hidden", // fix horizontal overflow
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
              }}
            >
              {reviews.map(
                (
                  review,
                  index
                ) => {
                  const active =
                    selectedIndex ===
                    index;

                  return (
                    <Box
                      key={
                        review.id
                      }
                      sx={{
                        flex: {
                          xs:
                            "0 0 90%",
                          sm:
                            "0 0 70%",
                          md:
                            "0 0 55%",
                        },

                        minWidth: 0,

                        px: 2,

                        pt: 6,

                        opacity:
                          active
                            ? 1
                            : 0.35,

                        transition:
                          "all .4s ease",

                        cursor:
                          "pointer",

                        "&:hover":
                          {
                            opacity: 1,

                            "& .review-card":
                              {
                                transform:
                                  "scale(1.04) translateY(-15px)",

                                boxShadow:
                                  "0 30px 60px rgba(0,0,0,.2)",
                              },

                            "& .review-avatar":
                              {
                                transform:
                                  "translateX(-50%) scale(1.15)",
                              },
                          },
                      }}
                    >
                      <Box
                        sx={{
                          mt: 5,
                          position:
                            "relative",
                        }}
                      >
                        <Avatar
                          className="review-avatar"
                          sx={{
                            width: 100,
                            height: 100,

                            position:
                              "absolute",

                            top: -50,

                            left:
                              "50%",

                            transform:
                              "translateX(-50%)",

                            bgcolor:
                              "#bbb",

                            zIndex: 2,

                            transition:
                              "all .4s ease",

                            boxShadow:
                              "0 10px 20px rgba(0,0,0,.15)",
                          }}
                        />

                        <Box
                          className="review-card"
                          sx={{
                            bgcolor:
                              "#d9d9d9",

                            borderRadius: 4,

                            minHeight: 220,

                            p: 5,

                            pt: 8,

                            transform:
                              active
                                ? "scale(.94)"
                                : "scale(.82)",

                            transition:
                              "all .4s ease",

                            boxShadow:
                              "0 8px 20px rgba(0,0,0,.08)",
                          }}
                        >
                          <Typography
                            sx={{
                              textAlign:
                                "center",
                              fontWeight: 700,
                              mb: 3,
                            }}
                          >
                            {
                              review.name
                            }
                          </Typography>

                          <Typography
                            sx={{
                              textAlign:
                                "center",
                              lineHeight: 1.8,
                            }}
                          >
                            {
                              review.text
                            }
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  );
                }
              )}
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent:
              "center",
            mt: 5,
            gap: 2,
          }}
        >
          <IconButton
            onClick={() =>
              emblaApi?.scrollPrev()
            }
          >
            <FaChevronLeft />
          </IconButton>

          <IconButton
            onClick={() =>
              emblaApi?.scrollNext()
            }
          >
            <FaChevronRight />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
}
