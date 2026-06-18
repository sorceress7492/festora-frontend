"use client";

import {
  Box,
  Button,
  Container,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";

interface SearchBannerProps {
  title: string;
  backgroundImage: string;
}

export default function SearchBanner({
  title,
  backgroundImage,
}: SearchBannerProps) {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        py: {
          xs: 10,
          md: 14,
        },
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: {
          xs: "scroll",
          md: "fixed",
        },
        overflow: "hidden",
        // black overlay
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "rgba(0,0,0,0.55)",

          zIndex: 1,
        },
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 2,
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
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >

          <Typography
            sx={{
              color: "white",
              fontWeight: 800,
              mb: 5,
              fontSize: {
                xs: "2rem",
                sm: "2.8rem",
                md: "3.5rem",
              },
            }}
          >
            {title}
          </Typography>

          <Stack
            direction={{
              xs: "column",
              md: "row",
            }}
            spacing={{
              xs: 2,
              md: 2,
            }}
            sx={{
              width: "100%",
              maxWidth: "980px",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
            }}
          >
            <Select
              defaultValue=""
              displayEmpty
              fullWidth
              size="small"
              sx={{
                flex: 1,
                height: 54,
                background: "rgba(255,255,255,.96)",
                borderRadius: "14px",
                backdropFilter: "blur(10px)",
                boxShadow: "0 8px 24px rgba(0,0,0,.10)",
                transition: "all .25s ease",
                "& .MuiOutlinedInput-notchedOutline":
                  {
                    border: "2px solid transparent",
                  },
                "&:hover .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "#CF75E7",
                  },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "#CF75E7",
                    borderWidth: "2px",
                  },
                "& .MuiSelect-select":
                  {
                    display: "flex",
                    alignItems: "center",
                    height: "54px",
                    padding: "0 18px !important",
                    fontWeight: 500,
                    color: "#2d2d2d",
                    fontSize: {
                      xs: ".95rem",
                      md: "1rem",
                    },
                  },
              }}
            >
              <MenuItem value="">
                Select Category
              </MenuItem>
              <MenuItem value="venue">
                Venue
              </MenuItem>
              <MenuItem value="photographer">
                Photographer
              </MenuItem>
              <MenuItem value="catering">
                Catering
              </MenuItem>
            </Select>

            <Select
              defaultValue=""
              displayEmpty
              fullWidth
              size="small"
              sx={{
                flex: 1,
                height: 54,
                background: "rgba(255,255,255,.96)",
                borderRadius: "14px",
                backdropFilter: "blur(10px)",
                boxShadow: "0 8px 24px rgba(0,0,0,.10)",
                transition: "all .25s ease",
                "& .MuiOutlinedInput-notchedOutline":
                  {
                    border: "2px solid transparent",
                  },
                "&:hover .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "#CF75E7",
                  },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "#CF75E7",
                    borderWidth: "1.5px",
                  },
                "& .MuiSelect-select":
                  {
                    display: "flex",
                    alignItems: "center",
                    height: "54px",
                    padding: "0 18px !important",
                    fontWeight: 500,
                    color: "#2d2d2d",
                    fontSize: {
                      xs: ".95rem",
                      md: "1rem",
                    },
                  },
              }}
            >
              <MenuItem value="">
                Select Location
              </MenuItem>
              <MenuItem value="mumbai">
                Mumbai
              </MenuItem>
              <MenuItem value="delhi">
                Delhi
              </MenuItem>
              <MenuItem value="bangalore">
                Bangalore
              </MenuItem>
            </Select>

            <Button
              variant="contained"
              sx={{
                height: 54,
                px: {
                  xs: 4,
                  md: 5,
                },
                py: 1.5,
                minWidth: {
                  xs: "100%",
                  md: 180,
                },
                borderRadius: "999px",
                background: "#CF75E7",
                fontWeight: 700,
                fontSize: "1rem",
                textTransform: "none",
                transition: "all .25s ease",
                "&:hover": {
                  background:
                    "#7458D3",
                },
              }}
            >
              Search
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
