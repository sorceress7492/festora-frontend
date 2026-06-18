import { Box } from "@mui/material";
import { MdEvent } from "react-icons/md";
import { FaTicketAlt } from "react-icons/fa";
import { IoMusicalNotes } from "react-icons/io5";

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

        <Box
          sx={{
            position: "absolute",
            top: "5%",
            right: "5%",
            color: "#FFEB3B",
            filter:
              "drop-shadow(0 0 5px #FFEB3B) drop-shadow(0 0 30px #FFEB3B) drop-shadow(0 0 50px #FFEB3B)",
            zIndex: 3,
            fontSize: {
              xs: 40,
              md: 40,
            },
            animation: "float 3s ease-in-out infinite",
            "@keyframes float": {
              "0%, 100%": {
                transform: "translateY(0px)",
              },
              "50%": {
                transform: "translateY(-10px)",
              },
            },
          }}
        >
          <IoMusicalNotes />
        </Box>

        {/* EYE */}
        <Box
          sx={{
            position: "absolute",
            bottom: "16%",
            left: "70%",
            color: "#e879f9",
            filter:
              "drop-shadow(0 0 5px #e879f9) drop-shadow(0 0 30px #e879f9) drop-shadow(0 0 50px #e879f9)",
            zIndex: 3,
            fontSize: {
              xs: 40,
              md: 40,
            },
            animation: "float 3s ease-in-out infinite",
            "@keyframes float": {
              "0%, 100%": {
                transform: "translateY(0px)",
              },
              "50%": {
                transform: "translateY(-10px)",
              },
            },
          }}
        >
          <FaTicketAlt />
        </Box>

        <Box
          sx={{
            position: "absolute",
            top: "25%",
            left: "10%",
            color: "#22d3ee",
            filter:
              "drop-shadow(0 0 5px #22d3ee) drop-shadow(0 0 30px #22d3ee) drop-shadow(0 0 50px #22d3ee)",
            zIndex: 3,
            fontSize: {
              xs: 40,
              md: 50,
            },
            animation: "float 3s ease-in-out infinite",
            "@keyframes float": {
              "0%, 100%": {
                transform: "translateY(0px)",
              },
              "50%": {
                transform: "translateY(-10px)",
              },
            },
          }}
        >
          <MdEvent />
        </Box>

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
                filter:
                  "drop-shadow(0 0 5px #FF5722) drop-shadow(0 0 50px #FF5722) drop-shadow(0 0 70px #FF5722)",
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
                filter:
                  "drop-shadow(0 0 5px #F2A7C5) drop-shadow(0 0 50px #F2A7C5) drop-shadow(0 0 70px #F2A7C5)",
                borderBottom: 0,
                borderRadius: "999px 999px 0 0",
              }}
            />
          </Box>
      </Box>
    </Box>
  );
}
