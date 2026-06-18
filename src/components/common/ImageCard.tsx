"use client";

import {
  Card,
  CardActionArea,
  CardMedia,
} from "@mui/material";

interface ImageCardProps {
  title: string;
  image: string;
}

export default function ImageCard({
  title,
  image,
}: ImageCardProps) {
  return (
    <Card
      elevation={0}
      sx={{
        position: "relative",
        width: "100%",
        borderRadius: "22px",
        overflow: "hidden",
        background: "#fff",
        border: "none",
        boxShadow:
          "0 10px 30px rgba(0,0,0,0.08)",

        "& .card-image": {
          transition: "transform 0.5s ease",
          willChange: "transform",
          transform: "translateZ(0)",
          backfaceVisibility: "hidden",
        },

        "&:hover .card-image": {
          transform: "scale(1.04)",
        },
      }}
    >
      <CardActionArea>
        <div
          style={{
            overflow: "hidden",
            background: "#211949"
          }}
        >
          <CardMedia
            component="img"
            image={image}
            alt={title}
            className="card-image"
            loading="eager"
            sx={{
              height: {
                xs: 280,
                sm: 300,
                md: 350,
              },
              width: "100%",
              objectFit: "cover",
              border: "2px solid #211949",
              borderRadius: "20px"
            }}
          />
        </div>
      </CardActionArea>
    </Card>
  );
}
