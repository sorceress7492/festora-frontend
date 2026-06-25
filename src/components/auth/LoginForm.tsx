"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Box,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
} from "@mui/material";
import {
  MdVisibility,
  MdVisibilityOff,
} from "react-icons/md";
import { loginUser } from "@/features/auth/api/auth.api";

export default function LoginForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] =
    useState({
      identifier: "",
      password: "",
    });

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState("");

  const [error, setError] =
    useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      setError("");
      setSuccess("");

      if (
        !formData.identifier ||
        !formData.password
      ) {
        setError(
          "Please fill all fields"
        );
        return;
      }

      setLoading(true);

      const response =
        await loginUser({
          identifier:
            formData.identifier,
          password:
            formData.password,
        });

      localStorage.setItem(
        "accessToken",
        response.accessToken
      );

      localStorage.setItem(
        "user",
        JSON.stringify(
          response.user
        )
      );

      setSuccess(
        "Login successful! Redirecting..."
      );

      setFormData({
        identifier: "",
        password: "",
      });

      setTimeout(() => {
        router.push("/");
      }, 1500);
    } catch (error: any) {
      console.error(error);

      const apiError =
        error?.response?.data?.message;

      if (typeof apiError === "string") {
        setError(apiError);
      } else if (
        Array.isArray(apiError)
      ) {
        setError(
          apiError.join(", ")
        );
      } else if (
        typeof apiError?.message ===
        "string"
      ) {
        setError(apiError.message);
      } else if (
        Array.isArray(
          apiError?.message
        )
      ) {
        setError(
          apiError.message.join(
            ", "
          )
        );
      } else {
        setError(
          "Invalid credentials"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const textFieldStyles = {
    mb: 2.5,
    "& .MuiOutlinedInput-root": {
      height: 48,
      borderRadius: "12px",
      background:
        "rgba(255,255,255,0.03)",
      backdropFilter: "blur(10px)",
      color: "#fff",
      fontSize: "0.95rem",
      "& fieldset": {
        borderColor:
          "rgba(255,255,255,0.08)",
      },
      "&:hover fieldset": {
        borderColor: "#00EFFF",
      },
      "&.Mui-focused": {
        boxShadow:
          "0 0 15px rgba(0,239,255,0.15)",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#00EFFF",
      },
    },
    "& input": {
      color: "#fff",
    },
    "& input::placeholder": {
      color:
        "rgba(255,255,255,0.55)",
      opacity: 1,
    },
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 420,
        p: {
          xs: 3,
          md: 4,
        },
        position: "relative",
        borderRadius: "30px",
        background:
          "rgba(255,255,255,0.025)",
        backdropFilter: "blur(25px)",
        WebkitBackdropFilter:
          "blur(30px)",
        border:
          "2px solid rgba(255,255,255,0.08)",
        overflow: "hidden",
        boxShadow: `
          0 0 0 1px rgba(255,255,255,0.05),
          0 8px 32px rgba(0,0,0,0.4),
          0 0 40px rgba(255,0,234,0.15),
          0 0 80px rgba(0,239,255,0.08)
        `,
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          borderRadius: "30px",
          padding: "1px",
          background:
            "linear-gradient(135deg, rgba(255,0,234,0.7), rgba(139,106,230,0.7), rgba(0,239,255,0.7))",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          pointerEvents: "none",
        },
      }}
    >
      <Typography
        align="center"
        sx={{
          color: "#fff",
          fontWeight: 800,
          fontSize: {
            xs: "1.8rem",
            md: "2rem",
          },
        }}
      >
        Welcome Back
      </Typography>

      <Typography
        align="center"
        sx={{
          color:
            "rgba(255,255,255,0.7)",

          mt: 1,
          mb: 4,
          fontSize: "0.95rem",
        }}
      >
        Sign in to continue your
        journey
      </Typography>

      <TextField
        fullWidth
        size="small"
        name="identifier"
        value={formData.identifier}
        onChange={handleChange}
        placeholder="Email or Username"
        sx={textFieldStyles}
      />

      <TextField
        fullWidth
        size="small"
        name="password"
        value={formData.password}
        onChange={handleChange}
        type={
          showPassword
            ? "text"
            : "password"
        }
        placeholder="Enter your password"
        sx={{
          ...textFieldStyles,
          mb: 2,
        }}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  edge="end"
                  sx={{
                    color:
                      "rgba(255,255,255,0.7)",
                  }}
                >
                  {showPassword ? (
                    <MdVisibilityOff />
                  ) : (
                    <MdVisibility />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />

      <Box
        sx={{
          display: "flex",
          justifyContent:
            "flex-end",
          mb: 3,
        }}
      >
        <Typography
          sx={{
            color: "#00EFFF",
            fontSize: "0.9rem",
            cursor: "pointer",

            "&:hover": {
              textDecoration:
                "underline",
            },
          }}
        >
          Forgot Password?
        </Typography>
      </Box>

      {error && (
        <Typography
          sx={{
            color: "#ff6b6b",
            mb: 2,
            textAlign: "center",
            fontSize: "0.9rem",
          }}
        >
          {error}
        </Typography>
      )}

      {success && (
        <Typography
          sx={{
            color: "#00EFFF",
            mb: 2,
            textAlign: "center",
            fontSize: "0.9rem",
          }}
        >
          {success}
        </Typography>
      )}

      <Button
        fullWidth
        onClick={handleSubmit}
        disabled={loading}
        sx={{
          height: 50,
          borderRadius: "12px",
          color: "#fff",
          fontWeight: 700,
          textTransform: "none",
          fontSize: "1rem",
          background: "#CF75E7",
          transition:
            "all 0.3s ease",
          "&:hover": {
            background:
              "#7458D3",
            boxShadow: `
              0 0 20px rgba(255,0,234,0.4),
              0 0 40px rgba(0,239,255,0.25)
            `,
          },

          "&:disabled": {
            background:
              "rgba(255,255,255,0.15)",
            color:
              "rgba(255,255,255,0.5)",
          },
        }}
      >
        {loading
          ? "Signing In..."
          : "Sign In"}
      </Button>

      <Typography
        align="center"
        sx={{
          mt: 3,

          color:
            "rgba(255,255,255,0.8)",

          fontSize: "0.95rem",
        }}
      >
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          style={{
            color: "#00EFFF",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Create Account
        </Link>
      </Typography>
    </Box>
  );
}
