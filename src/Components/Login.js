import { TextField, Box, Typography, Button, InputAdornment } from '@mui/material';
import { useState } from "react"
import symbol from "../Images/symbol.svg"
import loginsymbol from "../Images/logsymbol.svg"
import { useNavigate, Link } from 'react-router-dom';
import { MyContext } from "../App";
import React, { useContext } from "react";
import cookies from "js-cookie";
import { generateOtp } from '../Components/Service';


const expiryInMinutes = 2;

function Login() {
  let BAG = useContext(MyContext);
 
  const [user, setUser] = useState({
    email: "",
    otp: ""

  });
  const [otp, setOtpSent] = useState(false);

  const navigate = useNavigate();
  const [refreshParams, setRefreshParams] = useState({
    email: "",
    accessToken: "",
    expiryTime: null,
  });
 
  const handleGetOtp = async () => {
    if (!user.email.includes("@") || !user.email.includes(".")) {
      alert("please enter a valid email address.");
      return;
    }
    try {
      // const response = await fetch("https://localhost:7096/api/Auth/GeneratedOTP", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify({ emailAddress: user.email }),
      // });
      // const data = await response.json();
      const data = await generateOtp(user.email);
      if (data.success) {
        alert("OTP sent successfully!");
        cookies.set("userEmailId", user.email)
        BAG.setEmail(user.email);
        setOtpSent(true);
      } else {
        alert("Failed to send OTP: " + data.message);
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      alert("Something went wrong. Try again.");
    }
  };


  // const handleChange = (e) => {
  //   setUser({ ...user, [e.target.name]: e.target.value });
  // };

  const handleChange = (e) => {
    const { name, value } = e.target;


    if (name === "otp") {
      const cleanedOtp = value.replace(/\D/g, "").slice(0, 6); // Remove non-numeric characters, allow max 6 digits
      setUser((prevUser) => ({
        ...prevUser,
        otp: cleanedOtp,
      }));
    } else {
      setUser((prevUser) => ({
        ...prevUser,
        [name]: value,
      }));
    }
  };


  const handleValidateOtp = async () => {
    const userEmail = user.email;
    const userOtp = user.otp;
  
    if (!userEmail || !userOtp) {
      alert("Please enter your email and OTP");
      return;
    }
  
    try {
      const token = localStorage.getItem("jwtToken");
      console.log(token);
      const response = await fetch("https://localhost:7096/api/Auth/ValidateOTP", {
        method: "POST",
        headers: { "Content-Type": "application/json"}, 
        body: JSON.stringify({ emailAddress: userEmail, otp: userOtp }),
      });
      //const data = await ValidateOTP(user.emailAddress, user.otp);

      const data = await response.json();
    
  
      if (data.success && data.data?.token) {
        const accessToken = data.data.token;
        const expiryInMinutes = 15; // Or whatever your expiry duration is
        const expiresAt = new Date().getTime() + expiryInMinutes * 60 * 1000;
        const expiryDate = new Date(expiresAt).toUTCString();
  
        document.cookie = `access_token=${accessToken}; expires=${expiryDate}; path=/`;
  
        setRefreshParams({
          email: userEmail,
          accessToken,
          expiryTime: expiresAt,
          expiryInMinutes,
        });
  
        setTimeout(() => {
          window.location.href = "/navbar";
        }, 300);
      } else {
        alert("OTP validation failed or token not received.");
      }
    } catch (error) {
      console.error("Error validating OTP:", error);
      alert("Something went wrong.");
    }
  };
  



// const refreshAccessToken = async (email, token) => {
//   try {
//     const response = await fetch("https://localhost:7096/api/Auth/RefreshToken", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         emailAddress: email,
//         token: token,
//       }),
//     });

//     const data = await response.json();
//     console.log(" Refresh token response:", data);

//     if (data.success && data.data?.Token) {
//       const accessToken = data.data.Token;
//       currentAccessToken = accessToken;

//       const newExpiresAt = new Date().getTime() + expiryInMinutes * 60 * 1000;
//       setAccessTokenCookie(accessToken, newExpiresAt);
//       setRefreshTimer(email, accessToken, newExpiresAt);
//     } else {
//       console.warn("Failed to refresh token:", data.message);
//     }
//   } catch (error) {
//     console.error(" Error refreshing token:", error);
//   }
// };

// const setAccessTokenCookie = (token, expiryTime) => {
//   const expiryDate = new Date(expiryTime).toUTCString();
//   document.cookie = `access_token=${token}; expires=${expiryDate}; path=/`;
//   console.log("Access token cookie updated:", document.cookie);
// };

// const setRefreshTimer = (email, accessToken, expiryTime) => {
//   const now = new Date().getTime();
//   const timeUntilRefresh = expiryTime - now - 60 * 1000; // 1 minute before expiry

//   if (timeUntilRefresh > 0) {
//     setTimeout(() => {
//       refreshAccessToken(email, accessToken);
//     }, timeUntilRefresh);
//   }
// };

// const setupInactivityTimer = (email, accessToken) => {
//   let inactivityTimeout;
//   const resetTimeout = () => {
//     clearTimeout(inactivityTimeout);
//     inactivityTimeout = setTimeout(() => {
//       alert("Session expired due to inactivity.");
//       window.location.href = "/login";
//     }, expiryInMinutes * 60 * 1000);
//   };

//   ["click", "mousemove", "keypress"].forEach(event =>
//     document.addEventListener(event, resetTimeout)
//   );

//   resetTimeout();
// };


  const isFormFilled =
    user.email.includes("@") &&
    user.email.includes(".") &&
    user.otp.length === 6

  return (
    <>
      <Box sx={{
        display: "flex",
        justifyContent: "center",
        height: "15vh",
        mt: 1
      }}>
        <img
          src={symbol}
          alt="Icon"
          style={{ alignItems: "center", justifyContent: "center", ml: "50%" }}
        />
      </Box>

      <Box sx={{ maxWidth: 500, margin: "auto", padding: 3, borderRadius: 2, boxShadow: 3, bgcolor: "white", mt: 3 }}>

        <Typography variant="h5" textAlign="center" fontWeight="bold" mt={2} mb={3}>
          SPORTIVITY
        </Typography>
        <Box sx={{
          display: "flex",
          justifyContent: "center",
          height: "5vh",
          mt: 1,
          mb: 2
        }}>
          <img
            src={loginsymbol}
            alt="Icon"
            style={{ alignItems: "center", justifyContent: "center", ml: "50%" }}
          />
        </Box>


        <Box display="flex" flexDirection="column" gap={2}  >
          <TextField className='log'
            fullWidth
            label="Email Address"
            variant="outlined"
            name="email"
            onChange={handleChange}
            sx={{ paddingRight: "0px" }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end" >
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    onClick={handleGetOtp}
                    sx={{ height: "54px", borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
                  >
                    Get OTP
                  </Button>
                </InputAdornment>
              ),
            }}
          />

          <Typography variant="body2" color="primary" size="large">
            Enter OTP
          </Typography>
          <TextField fullWidth placeholder="Enter 6 digit otp" name="otp" onChange={handleChange} variant="outlined" size="small" sx={{ mb: 2 }} />
          <Typography variant="body2" mt={2} ml={2}>
            <Link onClick={handleGetOtp} sx={{ color: "red" }}>Resend OTP</Link>
          </Typography>
          <Button
            variant="contained"
            fullWidth
            size="large"
            value={user.otp}
            onClick={handleValidateOtp}
            disabled={!isFormFilled}
          >
            Login
          </Button>

          <Typography variant="body2" textAlign="center" mt={1}>
            Don't have on account? {" "}
            <Link to="/sign">Sign Up</Link>
          </Typography>
        </Box>
      </Box>
    </>

  )
}

export default Login;