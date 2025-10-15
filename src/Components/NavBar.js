
import {
  Box,
  Typography,
  AppBar,
  Drawer,
  Toolbar,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import { Home, AccountCircle, Dashboard, ExitToApp } from "@mui/icons-material";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import symbol from "../Images/symbol.svg";
import { MyContext } from "../App";
import cookies from "js-cookie";
import { CircularProgress } from "@mui/material"
import { API_METHODS } from "../Service";

const drawerWidth = 240;

function NavBar() {
  const [profilePicUrl, setProfilePicUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  let BAG = useContext(MyContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);



  // Retrieve profile picture URL from localStorage on initial load
  useEffect(() => {
    const storedProfilePicUrl = localStorage.getItem('profilePicUrl');
    if (storedProfilePicUrl) {
      setProfilePicUrl(storedProfilePicUrl);
    }
  }, []);

  // Handle File Selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setProfilePicUrl(URL.createObjectURL(file)); // Show preview
    }
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("EmailAddress", BAG.email);
    formData.append("File", selectedFile);

    try {
      const response = await API_METHODS .post("/user/UpdateProfilePicUrl", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data.success) {
        alert("Profile picture updated successfully");

        const newPicUrl = response.data.data.ProfilePicURL;
        setProfilePicUrl(newPicUrl);
        localStorage.setItem("profilePicUrl", newPicUrl);
        setSelectedFile(null);
        setOpenDialog(false);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Error updating profile picture:", error);
      alert("Failed to update profile picture.");
    }
  };
  const handleSignOut = () => {
    cookies.remove("access_token");
    localStorage.clear();
    sessionStorage.clear();
    navigate("/"); // Redirect to login or home
  };



  return (
    <>
      <Box sx={{ height: 100 }}>
        <AppBar
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            padding: "7px",
            backgroundColor: "#757575",
          }}
        >
          <img src={symbol} alt="Icon" style={{ height: "8vh" }} />
          <Typography variant="h5" sx={{ paddingLeft: 3 }}>
            SPORTIVITY
          </Typography>
        </AppBar>

        <Drawer
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              backgroundColor: "primary.main",
              color: "#fff",
              marginTop: 8,
            },
          }}
          variant="permanent"
          anchor="left"
        >

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              my: 2,
            }}
          >

            <Box
              sx={{
                position: "relative",
                width: 100,
                height: 100,
                borderRadius: "50%",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#f0f0f0",
                border: "3px solid #ddd",
                cursor: "pointer",
              }}
              onClick={() => setOpenDialog(true)}
            >
              <Avatar src={BAG.profilePictureUrl} sx={{ width: "100%", height: "100%" }} />
            </Box>
            <Box mt={1}>
              <Typography variant="subtitle1" fontWeight="medium" color="white">
                {BAG.name}
              </Typography>
            </Box>
            {/* Horizontal Line */}
            <Box
              sx={{
                width: "80%",
                borderBottom: "1px solid rgba(255, 255, 255, 0.3)", // light white line with opacity
                marginTop: 1.5,
                // marginBottom: 1,
                marginLeft: 3,

              }}
            />
          </Box>

          <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
            <DialogTitle>Select Profile Picture</DialogTitle>
            <DialogContent>
               {isLoading ? (
      <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
        <CircularProgress />
      </Box>
    ) : selectedFile ? (
      <Box sx={{ display: "flex", justifyContent: "center", my: 2 }}>
        <Avatar src={profilePicUrl} sx={{ width: 120, height: 120 }} />
      </Box>
    ) : null}
              {/* {selectedFile && (
                <Box sx={{ display: "flex", justifyContent: "center", my: 2 }}>
                  <Avatar src={profilePicUrl} sx={{ width: 120, height: 120 }} />
                </Box>
              )} */}

              {/* Hidden File Input */}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: "none" }}
                id="file-upload"
              />
              <label htmlFor="file-upload">
                <Button variant="contained" component="span" fullWidth>
                  Select File
                </Button>
              </label>
            </DialogContent>

            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
              <Button onClick={handleSubmit} variant="contained" disabled={!selectedFile}>
                Save
              </Button>
            </DialogActions>
          </Dialog>

          {/* Navigation List */}
          <Toolbar />
          <List>
            {[
              { text: "Home", icon: <Home />, path: "/Home" },
              { text: "Profile", icon: <AccountCircle />, path: "/profilepage" },
              { text: "Dashboard", icon: <Dashboard />, path: "/dashboard" },
              { text: "Activity Hub", icon: <DirectionsRunIcon />, path: "/activity" },
              // { text: "Sign Out", icon: <ExitToApp />, path: "/" },
              { text: "Sign Out", icon: <ExitToApp />, action: handleSignOut },
   
            ].map((item, index) => (
              <ListItem key={index} disablePadding sx={{ mb: 2 }}>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    borderRadius: 3,
                    mx: 2,
                    backgroundColor: location.pathname === item.path ? "#f8f0f0" : "transparent",
                    color: location.pathname === item.path ? "#333" : "#fff",
                    "&:hover": {
                      backgroundColor: location.pathname === item.path ? "#f8f0f0" : "#616161",
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: location.pathname === item.path ? "#333" : "#fff",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>

            ))}
          </List>
        </Drawer>
      </Box>
    </>
  );
}

export default NavBar;

