"use client";

import {
  Box,
  Container,
  Grid,
  Typography,
} from "@mui/material";

const media = Array.from(
  { length: 4 },
  (_, index) => ({
    id: index,
  })
);

export default function LatestMediaSection() {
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
            mb: 5,
          }}
        >
          <Typography
            sx={{
              fontSize: "32px",
              fontWeight: 700,
            }}
          >
            Latest Media
          </Typography>

          <Typography>
            View All (100)
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {media.map((item) => (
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
                    height: 200,
                    bgcolor:
                      "#bdbdbd",
                  }}
                />

                <Box
                  sx={{
                    p: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight:
                        700,
                    }}
                  >
                    LOREM IPSUM
                  </Typography>

                  <Typography
                    sx={{
                      my: 2,
                    }}
                  >
                    Lorem ipsum dolor sit amet
                  </Typography>

                  <Typography
                    sx={{
                      textAlign:
                        "right",
                      fontStyle:
                        "italic",
                      fontWeight:
                        700,
                    }}
                  >
                    Read More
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
