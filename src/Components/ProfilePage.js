
import { Box, Typography, TextField, IconButton, Button } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { useState, useEffect, useContext } from "react";
import axios from "axios";
import React from "react";
import { MyContext } from "../App";
import {getUserProfile} from '../Components/Service'
import { API_METHODS } from "../Service";



const ProfilePage = () => {
  let BAG = useContext(MyContext);
  const [formErrors, setFormErrors] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false); // New state for loading
  const [formData, setFormData] = useState({
    userId: "",
    name: "",
    emailAddress: "",
    phoneNumber: "",
    yearOfBirth: "",
    location: "",
    pincode: "",
  });


useEffect(() => {
  const fetchProfile = async () => {
    try {
      const response = await API_METHODS.post(
        "/user/GetUserProfile",
        { emailAddress: BAG.email },
      );
      console.log(response,"response")

      if (response.success) {
        const userData = response.data[0];
        BAG.setUserId(userData.userId);
        BAG.setProfilePictureUrl(userData.profilePictureUrl ?? "");
        BAG.setName(userData.name);

        setFormData({
          userId: userData.userId ?? "",
          name: userData.name ?? "",
          emailAddress: userData.emailAddress ?? "",
          phoneNumber: userData.phoneNumber ?? "",
          yearOfBirth: userData.yearOfBirth ?? "",
          location: userData.location ?? "",
          pincode: userData.pincode ?? "",
          profilePictureUrl: userData.profilePictureUrl ?? "",
        });
      } else {
        console.error("Failed to fetch profile:", response.data.message);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  if (BAG.email) {
    fetchProfile();
  }
}, [BAG.email]); // Narrow dependency to just BAG.email



  // const handleSave = async () => {
  //   setIsSaving(true);
  //   setFormErrors({});
  //   try {
  //     const updatedUser = { ...formData };
  //     const response = await axios.post("https://localhost:7096/user/UpdateProfile", updatedUser);

  //     if (response.data.success) {
  //       console.log("Profile updated successfully!");
  //       setFormData(updatedUser);
  //       setIsEditing(false);
  //     } else {
  //       console.error("Failed to update profile:", response.data.message);
  //     }
  //   } catch (error) {
  //     console.error("Error updating profile:", error);
  //   } finally {
  //     setIsSaving(false);
  //   }
  // };
  const handleSave = async () => {
  setIsSaving(true);
  setFormErrors({}); // Clear previous errors
console.log("Form Errors", formErrors);

  try {
    const updatedUser = { ...formData };
    const response = await  API_METHODS .post("/user/UpdateProfile", updatedUser);

    if (response.data.success) {
      console.log("Profile updated successfully!");
      setFormData(updatedUser);
      setIsEditing(false);
    } else {
      console.error("Failed to update profile:", response.data.message);
    }
  } catch (error) {
   if (error.response && error.response.status === 400 && error.response.data.errors) {
  const errors = error.response.data.errors;
  const formattedErrors = {};

  Object.keys(errors).forEach((key) => {
    // Convert PascalCase key to camelCase to match your form keys
    const camelKey = key.charAt(0).toLowerCase() + key.slice(1);
    // or use lodash: const camelKey = camelCase(key);

    formattedErrors[camelKey] = errors[key][0]; // take first error message per field
  });

  setFormErrors(formattedErrors);
}  else {
      console.error("Error updating profile:", error);
    }
  } finally {
    setIsSaving(false);
  }
};



  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "80vh",
        backgroundColor: "#fff",
        borderRadius: "16px",
        padding: "10px",
        boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
        marginTop: 10,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "left", position: "relative", width: "100%", paddingBottom: "6px" }}>
        <Box sx={{ position: "absolute", top: "-12px", left: "20px", padding: "6px 12px", color: "white", backgroundColor: "#3366CC", borderRadius: "20px", width: "100px", display: "flex", justifyContent: "center", alignItems: "center", textAlign: "center", fontSize: "15px" }}>
          Profile
        </Box>

        {!isEditing ? (
          <IconButton onClick={handleEditClick} sx={{ position: "absolute", top: "20px", right: "640px" }}>
            <EditIcon />
          </IconButton>
        ) : (
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button variant="outlined" size="small" onClick={handleCancel} sx={{ position: "absolute", top: "30px", right: "720px", color: "white", backgroundColor: "grey" }}>
              Cancel
            </Button>
            <Button
              variant="contained"
              size="small"
              onClick={handleSave}
              disabled={isSaving}
              sx={{ position: "absolute", top: "30px", right: "640px", color: "white", backgroundColor: "primary.main" }}>
              {isSaving ? "Saving..." : "Save"}
            </Button>
          </Box>
        )}

        <Box sx={{ position: "relative", margin: "90px 15px 0 40px", width: "50%" }}>
          <Box sx={{ position: "absolute", top: "-12px", left: "20px", backgroundColor: "#fff", padding: "6px 12px", fontWeight: "bold", boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)", borderRadius: "4px" }}>
            Basic Information
          </Box>

          <Box sx={{ border: "1px solid #E0E0E0", borderRadius: "8px", padding: "20px", position: "relative", height: "60vh" }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: "16px", margin: 10 }}>
              {[
                { label: "Name", key: "name" },
                { label: "Email Address", key: "emailAddress" },
                { label: "Phone Number", key: "phoneNumber" },
                { label: "Year of Birth", key: "yearOfBirth" },
                { label: "Location", key: "location" },
                { label: "Pincode", key: "pincode" }
              ].map((field, index) => (
                <Box key={index} sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Typography variant="body2" sx={{ width: "150px", color: "text.secondary" }}>{field.label}</Typography>
                  <TextField
                    fullWidth
                    variant="outlined"
                    size="small"
                    disabled={!isEditing}
                    value={formData[field.key] || ""}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                     error={!!formErrors[field.key]}
                    helperText={formErrors[field.key] || ""}
                  />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ProfilePage;
