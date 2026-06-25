"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerUser } from "@/features/auth/api/auth.api";
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  InputAdornment,
  IconButton,
} from "@mui/material";
import {
  MdVisibility,
  MdVisibilityOff,
  MdPersonAdd,
} from "react-icons/md";

export default function RegisterForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [formData, setFormData] =
    useState({
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState("");

  const [error, setError] =
    useState<string[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const textFieldStyles = {
    "& .MuiOutlinedInput-root": {
      height: 48,
      borderRadius: "12px",
      background:
        "rgba(255,255,255,0.03)",
      backdropFilter: "blur(10px)",
      color: "#fff",

      "& fieldset": {
        borderColor:
          "rgba(255,255,255,0.08)",
      },

      "&:hover fieldset": {
        borderColor: "#00EFFF",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#00EFFF",
      },

      "&.Mui-focused": {
        boxShadow:
          "0 0 15px rgba(0,239,255,0.15)",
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

  const handleSubmit = async () => {
    try {
      setError([]);
      setSuccess("");

      if (
        formData.password !==
        formData.confirmPassword
      ) {
        setError([
          "Passwords do not match",
        ]);
        return;
      }

      setLoading(true);

      await registerUser({
        firstName:
          formData.firstName,
        lastName:
          formData.lastName,
        username:
          formData.username,
        email: formData.email,
        phone: formData.phone,
        password:
          formData.password,
      });

      setSuccess(
        "Account created successfully! Redirecting..."
      );

      setFormData({
        firstName: "",
        lastName: "",
        username: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (error: any) {
      console.error(error);

      const apiError =
        error?.response?.data?.message;

      if (Array.isArray(apiError)) {
        setError(apiError);
      } else if (
        Array.isArray(apiError?.message)
      ) {
        setError(apiError.message);
      } else if (
        typeof apiError?.message ===
        "string"
      ) {
        setError([
          apiError.message,
        ]);
      } else if (
        typeof apiError === "string"
      ) {
        setError([apiError]);
      } else {
        setError([
          "Registration failed",
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 520,

        px: {
          xs: 2,
          md: 4,
        },

        py: {
          xs: 2,
          md: 2,
        },

        position: "relative",

        borderRadius: "30px",

        background:
          "rgba(255,255,255,0.025)",

        backdropFilter:
          "blur(18px)",

        WebkitBackdropFilter:
          "blur(18px)",

        border:
          "1px solid rgba(255,255,255,0.08)",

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

          WebkitMaskComposite:
            "xor",

          pointerEvents: "none",
        },
      }}
    >
      {/* Icon */}
      <Box
        sx={{
          width: 50,
          height: 50,
          mx: "auto",
          mb: 2,
          borderRadius: "50%",

          display: "flex",
          alignItems: "center",
          justifyContent: "center",

          background:
            "rgba(255,255,255,0.08)",

          border:
            "1px solid rgba(255,255,255,0.12)",

          boxShadow:
            "0 0 20px rgba(255,0,234,0.25)",
        }}
      >
        <MdPersonAdd
          size={34}
          color="#00EFFF"
        />
      </Box>

      {/* Heading */}
      <Typography
        align="center"
        sx={{
          color: "#fff",
          fontWeight: 800,
          fontSize: {
            xs: "1.5rem",
            md: "1.8rem",
          },
        }}
      >
        Create Account
      </Typography>

      <Typography
        align="center"
        sx={{
          color:
            "rgba(255,255,255,0.7)",
          mb: 2,
          fontSize: "0.95rem",
        }}
      >
        Join Festora and discover
        amazing events
      </Typography>

      {/* Names */}
      <Grid
        container
        spacing={2}
        sx={{ mb: 2 }}
      >
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            size="small"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="First Name"
            sx={textFieldStyles}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            size="small"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Last Name"
            sx={textFieldStyles}
          />
        </Grid>
      </Grid>

      <TextField
        fullWidth
        size="small"
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Username"
        sx={{
          ...textFieldStyles,
          mb: 2,
        }}
      />

      <TextField
        fullWidth
        size="small"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email Address"
        sx={{
          ...textFieldStyles,
          mb: 2,
        }}
      />

      <TextField
        fullWidth
        size="small"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Phone Number"
        sx={{
          ...textFieldStyles,
          mb: 2,
        }}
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
        placeholder="Password"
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

      <TextField
        fullWidth
        size="small"
        name="confirmPassword"
        value={
          formData.confirmPassword
        }
        onChange={handleChange}
        type={
          showConfirmPassword
            ? "text"
            : "password"
        }
        placeholder="Confirm Password"
        sx={{
          ...textFieldStyles,
          mb: 3,
        }}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  edge="end"
                  sx={{
                    color:
                      "rgba(255,255,255,0.7)",
                  }}
                >
                  {showConfirmPassword ? (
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

      {/* Error */}
      {error.length > 0 && (
        <Box
          sx={{
            mb: 2,
            p: 2,
            borderRadius: "12px",
            background:
              "rgba(255,107,107,0.08)",
            border:
              "1px solid rgba(255,107,107,0.2)",
          }}
        >
          {error.map(
            (message, index) => (
              <Typography
                key={index}
                sx={{
                  color: "#ff6b6b",
                  fontSize: "0.9rem",
                  mb: 0.5,
                  lineHeight: 1.6,
                }}
              >
                • {message}
              </Typography>
            )
          )}
        </Box>
      )}

      {/* Success */}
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

      {/* Button */}
      <Button
        fullWidth
        onClick={handleSubmit}
        disabled={loading}
        sx={{
          height: 52,
          borderRadius: "12px",
          color: "#fff",
          fontWeight: 700,
          textTransform: "none",
          fontSize: "1rem",
          background:
            "#CF75E7",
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
          ? "Creating Account..."
          : "Create Account"}
      </Button>

      {/* Login Link */}
      <Typography
        align="center"
        sx={{
          mt: 3,
          color:
            "rgba(255,255,255,0.8)",
          fontSize: "0.95rem",
        }}
      >
        Already have an account?{" "}
        <Link
          href="/login"
          style={{
            color: "#00EFFF",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Sign In
        </Link>
      </Typography>
    </Box>
  );
}
