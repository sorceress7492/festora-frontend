import { Box, Button, Stack, Typography } from "@mui/material";
import { FaCirclePlay } from "react-icons/fa6";

export default function HeroButtons() {
  return (
    <Stack
      spacing={3}
      direction={{
        xs: "column",
        sm: "row",
      }}
      sx={{
        alignItems: {
          xs: "flex-start",
          sm: "center",
        },
      }}
    >
      <Button
        variant="contained"
        sx={{
          background: "#FF5722",
          px: 4,
          py: 1.8,
          borderRadius: "14px",
          textTransform: "none",
          fontWeight: 700,
          fontSize: "1.1rem",

          "&:hover": {
            background: "#ff6f47",
          },
        }}
      >
        Explore Events
      </Button>

      <Stack
        direction="row"
        spacing={2}
        sx={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: "18px",
            background: "#FFD54F",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FaCirclePlay
            style={{
              color: "#d59f15",
              fontSize: 24,
            }}
          />
        </Box>

        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "1.2rem",
            lineHeight: 1,
          }}
        >
          Watch Video
        </Typography>
      </Stack>
    </Stack>
  );
}
