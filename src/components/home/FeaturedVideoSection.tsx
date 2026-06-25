"use client";

import {
  Box,
  Container,
  Grid,
  Typography,
} from "@mui/material";

const videos = Array.from(
  { length: 8 },
  (_, index) => ({
    id: index,
    title: "LOREM IPSUM",
  })
);

export default function FeaturedVideoSection() {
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
        <Box
          sx={{
            display: "flex",
            justifyContent:
              "space-between",
            mb: 4,
          }}
        >
          <Typography
            sx={{
              fontSize: "32px",
              fontWeight: 700,
            }}
          >
            Featured Videos
          </Typography>

          <Typography>
            View All (50)
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {videos.map((item) => (
            <Grid
              key={item.id}
              size={{
                xs: 12,
                sm: 6,
                md: 3,
              }}
            >
              <Box
                sx={{
                  border:
                    "1px solid #ddd",
                  borderRadius: 2,
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    height: 180,
                    bgcolor: "#eee",
                  }}
                />

                <Box
                  sx={{
                    p: 2,
                  }}
                >
                  <Typography
                    sx={{
                      textAlign:
                        "center",
                      fontWeight: 700,
                    }}
                  >
                    {item.title}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
