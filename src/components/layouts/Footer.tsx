"use client";

import {
  Box,
  Container,
  Grid,
  Typography,
} from "@mui/material";

export default function Footer() {
  return (
    <Box
      sx={{
        py: {
          xs: 8,
          md: 10,
        },

        background: "#F7F7F7",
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
        <Grid container spacing={5}>
          <Grid size={{xs:12,md:3}}>
            <Typography
              sx={{
                fontSize:"32px",
                fontWeight:700,
                mb:2
              }}
            >
              Company Logo
            </Typography>

            <Typography>
              Social Media
            </Typography>
          </Grid>

          <Grid size={{xs:6,md:2}}>
            <Typography
              sx={{
                fontWeight:700,
                mb:2
              }}
            >
              Venues
            </Typography>

            {[
              "Abu Dhabi",
              "Dubai",
              "Ajman",
              "Al Ain"
            ].map(item=>(
              <Typography key={item}>
                {item}
              </Typography>
            ))}
          </Grid>

          <Grid size={{xs:6,md:2}}>
            <Typography
              sx={{
                fontWeight:700
              }}
            >
              Suppliers
            </Typography>
          </Grid>

          <Grid size={{xs:6,md:2}}>
            <Typography
              sx={{
                fontWeight:700
              }}
            >
              Quick Links
            </Typography>
          </Grid>

          <Grid size={{xs:6,md:3}}>
            <Typography
              sx={{
                fontWeight:700
              }}
            >
              Newsletter
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
