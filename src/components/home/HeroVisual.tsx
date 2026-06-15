import { Box } from "@mui/material";
import { PiStarFourFill } from "react-icons/pi";

export default function HeroVisual() {
  return (
    <Box
      sx={{
        flex: 1,
        width: "100%",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          position: "relative",

          width: {
            xs: 350,
            sm: 450,
            md: 550,
            lg: 650,
          },

          height: {
            xs: 350,
            sm: 450,
            md: 550,
            lg: 650,
          },
        }}
      >
        {/* BIG BLOB */}
        <Box
          component="svg"
          viewBox="0 0 200 200"
          sx={{
            position: "absolute",
            top: "-5%",
            right: "-5%",
            width: "75%",
            zIndex: 1,
          }}
        >
          <path
            fill="#F2A7C5"
            d="M58.8,-54C72.7,-44.9,78.1,-22.5,78.6,0.6C79.2,23.6,74.9,47.1,61,57.1C47.1,67.1,23.6,63.5,0.8,62.7C-21.9,61.9,-43.9,63.9,-57.9,53.9C-72,43.9,-78.2,21.9,-75.4,2.8C-72.6,-16.3,-60.8,-32.6,-46.7,-41.7C-32.6,-50.9,-16.3,-52.8,3.1,-55.8C22.5,-58.9,44.9,-63.2,58.8,-54Z"
            transform="translate(100 100)"
          />
        </Box>

        {/* SECOND BLOB */}
        <Box
          component="svg"
          viewBox="0 0 200 200"
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "78%",
            zIndex: 1,
          }}
        >
          <path
            fill="#D97B82"
            d="M49.3,-59.7C61.8,-48.3,68.5,-30.8,71.4,-12.8C74.4,5.2,73.6,23.6,66,39.5C58.5,55.3,44.1,68.6,26.4,76.9C8.7,85.1,-12.3,88.5,-28.8,81.5C-45.3,74.5,-57.2,57.2,-67.2,39.1C-77.1,21.1,-85.2,2.3,-81.8,-14C-78.4,-30.3,-63.5,-44.1,-47.9,-55C-32.4,-66,-16.2,-74.1,1.1,-75.4C18.4,-76.7,36.8,-71.2,49.3,-59.7Z"
            transform="translate(100 100)"
          />
        </Box>

        {/* MAIN IMAGE */}
        <img
          src="/banner-img.png"
          alt="Event"
          style={{
            position: "absolute",
            top: "0%",
            right: "5%",
            width: "55%",
            zIndex: 2,
          }}
        />

        {/* SECOND IMAGE */}
        <img
          src="/banner-img-2.png"
          alt="Speaker"
          style={{
            position: "absolute",
            bottom: "5%",
            left: "5%",
            width: "45%",
            zIndex: 2,
          }}
        />

        {/* STAR */}
        <Box
          sx={{
            position: "absolute",
            top: "10%",
            left: "10%",
            color: "#FFD54F",
            zIndex: 3,
            fontSize: {
              xs: 40,
              md: 60,
            },
          }}
        >
          <PiStarFourFill />
        </Box>

        {/* EYE */}
        <img
          src="/eye.svg"
          alt="Eye"
          style={{
            position: "absolute",
            bottom: "5%",
            right: "10%",
            width: "90px",
            zIndex: 3,
          }}
        />

        {/* RING */}
        <Box
          sx={{
            position: "absolute",
            bottom: "0%",
            right: "35%",
            width: 80,
            height: 80,
            borderRadius: "50%",
            border: "14px solid #FF5722",
            zIndex: 2,

            display: {
              xs: "none",
              md: "block",
            },
          }}
        />

          {/* ARCH 1 */}
          <Box
            sx={{
              position: "absolute",
              top: "10%",
              left: "20%",
              zIndex: 2,
              display: {
                xs: "none",
                md: "block",
              },
            }}
          >
            <Box
              sx={{
                width: 110,
                height: 80,
                border: "20px solid #FF5722",
                borderBottom: 0,
                borderRadius: "999px 999px 0 0",
              }}
            />
          </Box>

          {/* ARCH 2 */}
          <Box
            sx={{
              position: "absolute",
              top: "100px",
              left: "160px",
              zIndex: 2,
              display: {
                xs: "none",
                md: "block",
              },
            }}
          >
            <Box
              sx={{
                width: "20px",
                height: "30px",
                border: "25px solid #F2A7C5",
                borderBottom: 0,
                borderRadius: "999px 999px 0 0",
              }}
            />
          </Box>
      </Box>
    </Box>
  );
}
