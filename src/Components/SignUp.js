import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import symbol from "../Images/symbol.svg";

function SignUp() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    yearofbirth: "",
    captcha: "",
  });

  const [generatedCaptcha, setGeneratedCaptcha] = useState("");
  const navigate = useNavigate();

  // Function to generate random Captcha
  function generateCaptcha() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (user.captcha !== generatedCaptcha || !user.email) {
      alert("Invalid Captcha! Please try again.");
      return;

    }
    try {
      const response = await fetch("https://localhost:7096/user/RegisterUser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          Name: user.name,
          EmailAddress: user.email,
          YearOfBirth: user.yearofbirth
        }),
      });

      const data = await response.json();
      if (data.success) {
        alert(data.message);
        navigate("/");
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error("Error validating OTP:", error);
      alert("Something went wrong. Try again.");
    }
  }
  const refreshCaptcha = () => {
    setGeneratedCaptcha(generateCaptcha());
  };



  const isFormFilled =
    user.name.trim() !== "" &&
    user.email.includes("@") &&
    user.email.includes(".") &&
    user.yearofbirth.length === 4 &&
    user.captcha.length === 6;


  return (
    <>
      {/* Logo */}
      <Box sx={{ display: "flex", justifyContent: "center", height: "15vh", mt: 1 }}>
        <img src={symbol} alt="Icon" sx={{ alignItems: "center", justifyContent: "center" }} />
      </Box>

      {/* Signup Form */}
      <Box sx={{ maxWidth: 500, margin: "auto", padding: 3, borderRadius: 2, boxShadow: 3, bgcolor: "white", mt: 3 }}>
        <Typography variant="h6" fontWeight="bold" align="center">
          SPORTYVITY
        </Typography>
        {/* <Typography to="/" variant="subtitle1" align="center" color="primary" mb={2}>
         Login
        </Typography> */}
        <Typography ><Link
          to="/"
          sx={{
            justifyContent: "center",
            color: '#1976d2',
            textDecoration: "none",
            display: "inline-block",
          }}
        >
          Login
        </Link></Typography>

        {/* Name Field */}
        <Typography variant="body2" color="primary">
          Name
        </Typography>
        <TextField
          fullWidth
          placeholder="Enter your name here"
          name="name"
          value={user.name}
          onChange={handleChange}
          variant="outlined"
          size="small"
          sx={{ mb: 2 }}
        />

        {/* Email Field */}
        <Typography variant="body2" color="primary">
          Email Address
        </Typography>
        <TextField
          fullWidth
          placeholder="Enter your email here"
          name="email"
          value={user.email}
          onChange={handleChange}
          variant="outlined"
          size="small"
          sx={{ mb: 2 }}
        />

        {/* Year of Birth Field */}
        <Typography variant="body2" color="primary">
          Year of Birth
        </Typography>
        <TextField
          fullWidth
          placeholder="----"
          variant="outlined"
          name="yearofbirth"
          value={user.yearofbirth}
          onChange={handleChange}
          size="small"
          sx={{ mb: 2 }}
        />

        {/* Captcha Field */}
        <Typography variant="body2" color="primary">
          Captcha: <strong>{generatedCaptcha}</strong>
        </Typography>
        <Box display="flex" alignItems="center">
          <TextField
            placeholder="Enter Captcha here"
            name="captcha"
            value={user.captcha}
            onChange={handleChange}
            variant="outlined"
            size="small"
            sx={{ mr: 1 }}
          />
          <Link color="primary" underline="none" onClick={refreshCaptcha} sx={{ cursor: "pointer" }}>
            Refresh Captcha
          </Link>
        </Box>


        <Button variant="contained" fullWidth size="large" sx={{ mt: 3 }} onClick={handleSubmit} disabled={!isFormFilled}>
          Sign Up
        </Button>
      </Box>
    </>
  );
}

export default SignUp;
