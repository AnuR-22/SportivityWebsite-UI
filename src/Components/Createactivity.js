
import React, { useState } from "react";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { LocalizationProvider, DatePicker, TimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../App";
import  {useContext } from "react";
import { API_METHODS } from "../Service";


function CreateActivity() {
  const navigate = useNavigate();
    let BAG = useContext(MyContext);
  const [formData, setFormData] = useState({
    activityType: "",
    activityName: "",
    date: null,
    startTime: null,
    maxParticipants: "",
    location: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");


  
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setMessage("");
  
    if (!formData.date || !formData.startTime) {
      setMessage("Error: Please select a valid date and time.");
      setLoading(false);
      return;
    }
  
    if (formData.date.isBefore(dayjs(), "day")) {
      setMessage("Error: The activity date cannot be in the past.");
      setLoading(false);
      return;
    }
  
    try {
      const formattedDate = formData.date.format("YYYY-MM-DD");
      const formattedStartTime = formData.startTime.format("HH:mm:ss");
  
      const requestBody = {
        HostID: BAG.userId,
        ActivityTypeID: 1,
        ActivityName: formData.activityName.trim(),
        Date: formattedDate,
        StartTime: `${formattedDate}T${formattedStartTime}`,
        MaxParticipants: Number(formData.maxParticipants) ,
        Location: formData.location.trim(),
      };
  
      console.log("Sending request:", requestBody);
  
      // const response = await axios.post(
      //   "https://localhost:7096/Activity/CreateActivities",
      //   requestBody,
      //   { headers: { "Content-Type": "application/json" } }
      // );
       const response = await API_METHODS.post(
        "/Activity/CreateActivities"
        , requestBody,      
        { headers: { "Content-Type": "application/json" } }
      );
  
      console.log("API Response:", response.data);
  
      if (response.data.success) { 
        console.log("Navigating to dashboard...");
        setTimeout(() => navigate("/dashboard", { state: { successMessage: response.data.message } }), 500);
      } else {
        setMessage(response.data.message || "Failed to create activity.");
      }
    } catch (error) {
      // console.error("API Error:", error.response?.data);
      // setMessage("Error: " + (error.response?.data?.message || error.message));
 
  console.error("API Error:", error.response?.data);

  const apiError = error.response?.data;

  if (apiError?.errors) {
    // Flatten the errors into a single array of messages
    const validationMessages = Object.values(apiError.errors).flat();
    setMessage(validationMessages.join(" | ")); // Join them with a separator (or display individually in a list)
  } else {
    setMessage("Error: " + (apiError?.message || error.message));
  }
}
  
    setLoading(false);
  };
  

  const menuItems = [
    { id: 1, label: "Walking" },
    { id: 2, label: "Jogging" },
    { id: 3, label: "Cycling" },
  ];

  return (
    <Box
      role="form"
      sx={{
        maxWidth: 800,
        bgcolor: "white",
        p: 4,
        borderRadius: 2,
        boxShadow: 3,
        mt: 13,
        mx: "auto",
      }}
    >
      <Typography variant="h6" sx={{ color: "#0D6CF9", mb: 2 }}>
        Create Activity
      </Typography>

      {message && <Typography color="error">{message}</Typography>}

      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel id="Activity-Type">Activity Type</InputLabel>
        <Select labelId="Activity-Type" id="Activity "
          value={formData.activityType}
          onChange={(e) => handleChange("activityType", Number(e.target.value))}
        >
          {menuItems.map((item) => (
            <MenuItem key={item.id} value={item.id}>
              {item.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        fullWidth
        label="Activity Name"
        variant="outlined"
        size="small"
        sx={{ mb: 2 }}
        value={formData.activityName || ""}
        onChange={(e) => handleChange("activityName", e.target.value)}
      />

      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
          <DatePicker
            label="Date"
            value={formData.date}
            onChange={(newValue) => handleChange("date", newValue)}
            sx={{ flex: 1 }}
            slotProps={{ textField: { role: "textbox" } }}
          />
          <TimePicker
            label="Start Time"
            value={formData.startTime}
            onChange={(newValue) => handleChange("startTime", newValue)}
            sx={{ flex: 1 }}
            slotProps={{ textField: { role: "textbox" } }}
          />
        </Box>
      </LocalizationProvider>

      <TextField
        fullWidth
        type="number"
        label="Max. Participants"
        variant="outlined"
        size="small"
        sx={{ mb: 2 }}
        value={formData.maxParticipants}
        onChange={(e) => handleChange("maxParticipants", e.target.value)}
      />

      <TextField
        fullWidth
        label="Location"
        variant="outlined"
        size="small"
        sx={{ mb: 3 }}
        value={formData.location || ""}
        onChange={(e) => handleChange("location", e.target.value)}
      />

      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 2 }}>
        <Button variant="contained" color="primary" onClick={handleSubmit} >
          {loading ? "Creating..." : "Create"}
        </Button>
        <Button variant="contained" color="inherit" onClick={() => navigate("/dashboard")}>
          Cancel
        </Button>
      </Box>
    </Box>
  );
}

export default CreateActivity;
//-----------------------------------------------
