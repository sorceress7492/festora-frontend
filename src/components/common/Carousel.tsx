"use client";

import {
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";

import { Box } from "@mui/material";

import useEmblaCarousel from "embla-carousel-react";

import AutoScroll from "embla-carousel-auto-scroll";

interface CarouselProps {
  children: ReactNode[];

  slidesToShow?: {
    xs?: string;
    sm?: string;
    md?: string;
    lg?: string;
  };
}

export default function Carousel({
  children,

  slidesToShow = {
    xs: "0 0 78%",
    sm: "0 0 48%",
    md: "0 0 31%",
    lg: "0 0 23%",
  },
}: CarouselProps) {
  const [selectedIndex, setSelectedIndex] =
    useState(0);

  const autoScroll = useMemo(
    () =>
      AutoScroll({
        speed: 1.2,
        startDelay: 0,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    []
  );

  const [emblaRef, emblaApi] =
    useEmblaCarousel(
      {
        loop: true,
        align: "start",
        dragFree: true,
      },
      [autoScroll]
    );

  const scrollSnaps =
    emblaApi?.scrollSnapList() || [];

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
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <>
      <Box
        ref={emblaRef}
        sx={{
          overflow: "hidden",
          cursor: "grab",

          "&:active": {
            cursor: "grabbing",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            ml: "-20px",
          }}
        >
          {children.map((child, index) => (
            <Box
              key={index}
              sx={{
                flex: slidesToShow,
                minWidth: 0,
                pl: "35px",
              }}
            >
              {child}
            </Box>
          ))}
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 1.2,
          mt: 4,
        }}
      >
        {scrollSnaps.map((_, index) => (
          <Box
            key={index}
            onClick={() =>
              emblaApi?.scrollTo(index)
            }
            sx={{
              width:
                selectedIndex === index
                  ? 28
                  : 10,

              height: 10,

              borderRadius: "999px",

              background:
                selectedIndex === index
                  ? "#7458D3"
                  : "#CF75E7",

              cursor: "pointer",

              transition:
                "all 0.3s ease",
            }}
          />
        ))}
      </Box>
    </>
  );
}
