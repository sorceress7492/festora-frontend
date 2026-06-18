import { Box, Stack, Typography } from "@mui/material";
import HeroButtons from "./HeroButtons";
import HeroFeatures from "./HeroFeatures";

export default function HeroContent() {
  return (
    <Box
      sx={{
        flex: 1,
        width: "100%",
      }}
    >
      <Stack spacing={4}>
        {/* HEADING */}
        <Box>
          <Typography
            sx={{
              fontWeight: 900,
              color: "#fffff",
              lineHeight: 1.05,
              fontSize: {
                xs: "3rem",
                sm: "4rem",
                md: "5rem",
                lg: "6rem",
              },
            }}
          >
            Discover,
            <br />
            Book,
            <br />
            Celebrate.
          </Typography>

          <Typography
            sx={{
              mt: 3,
              color: "#E0E0E0",
              maxWidth: "600px",
              lineHeight: 1.8,

              fontSize: {
                xs: "1rem",
                md: "1.1rem",
              },
            }}
          >
            Discover premium events, modern venues,
            seamless ticket booking, and unforgettable
            experiences with Festora.
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}
