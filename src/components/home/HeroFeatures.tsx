import { Box, Typography } from "@mui/material";

export default function HeroFeatures() {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 4,
        flexWrap: "wrap",
      }}
    >
      <Box sx={{ flex: 1, minWidth: 250 }}>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "1.4rem",
          }}
        >
          Expertise
        </Typography>

        <Typography
          sx={{
            mt: 1.5,
            color: "#E0E0E0",
            lineHeight: 1.8,
          }}
        >
          Powerful event management tools for organizers
          and attendees.
        </Typography>
      </Box>

      <Box sx={{ flex: 1, minWidth: 250 }}>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "1.4rem",
          }}
        >
          Solutions
        </Typography>

        <Typography
          sx={{
            mt: 1.5,
            color: "#E0E0E0",
            lineHeight: 1.8,
          }}
        >
          Modern venue booking and ticketing solutions
          for all event types.
        </Typography>
      </Box>
    </Box>
  );
}
