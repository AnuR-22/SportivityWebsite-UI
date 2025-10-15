
import React, { useState, useEffect, useContext } from "react";
import { Box, Card, Typography, Chip, FormControl, InputLabel, Select, MenuItem, CircularProgress, Button } from "@mui/material";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Walk from "../Images/Walk.svg";
import Calender from "../Images/Calender.svg";
import Joinnumber from "../Images/JoinNumber.svg";
import Location from "../Images/Location.svg";
import Vector from "../Images/Vector.svg";
import Threedot from "../Images/Threedot.svg";
import { MyContext } from "../App";
import ConfirmPopUp from "./ConfirmPopUp";
import Pagination from "@mui/material/Pagination";
import { API_METHODS } from "../Service";

const ActivityCard = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    activityType: "",
    date: null,
  });
  const BAG = useContext(MyContext);
  const activityTypes = [
    { id: 1, name: "Walking" },
    { id: 2, name: "Jogging" },
    { id: 3, name: "Cycling" },
  ];
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openConfirm, setOpenConfirm] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [currentPage, setCurrentPage] = useState(1); // For Pagination

  const pageSize = 6; // Number of activities per page
  const indexOfLast = currentPage * pageSize;
  const indexOfFirst = indexOfLast - pageSize;
  const currentActivities = activities.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(activities.length / pageSize);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleJoinClick = (activity) => {
    setSelectedActivity(activity);
    setOpenConfirm(true);
  };

  const handleConfirmClick = () => {
    console.log("Joining activity:", selectedActivity);
    setOpenConfirm(false);
    navigate("/confirm");
  };

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  const searchActivities = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await API_METHODS.post("/Activity/SearchActivity", {
        userID: BAG.userId,
        date: formData.date ? formData.date.format("YYYY-MM-DD") : null,
        activitytypeIDs: formData.activityType ? formData.activityType.toString() : "",
      });

      if (response.data && response.data) {
        setActivities(response.data);
      } else {
        setActivities([]);
        console.error("API returned an error:", response.message);
      }
    } catch (error) {
      setActivities([]);
      console.error("Error fetching activities:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("Activities Updated:", activities);
  }, [activities]);

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "80vh",
        backgroundColor: "#fff",
        borderRadius: "16px",
        padding: "10px",
        boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
        marginTop: 10,
      }}
    >
      <Box sx={{ position: "relative", paddingBottom: "6px" }}>
        <Box
          sx={{
            position: "absolute",
            top: "-12px",
            left: "20px",
            padding: "6px 12px",
            color: "white",
            backgroundColor: "#3366CC",
            borderRadius: "20px",
            width: "100px",
            textAlign: "center",
            fontSize: "15px",
          }}
        >
          Activity Hub
        </Box>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <FormControl fullWidth sx={{ display: "flex", gap: 2, mb: 2, width: "150px", paddingRight: "10px" }}>
          <InputLabel>Type</InputLabel>
          <Select value={formData.activityType} onChange={(e) => handleChange("activityType", e.target.value)}>
            {activityTypes.map((activity) => (
              <MenuItem key={activity.id} value={activity.id}>
                {activity.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <DatePicker
              label="Date"
              value={formData.date}
              onChange={(newValue) => handleChange("date", newValue)}
              sx={{ flex: 1 }}
            />
          </Box>
        </LocalizationProvider>
        <Button onClick={searchActivities}>Search</Button>
      </Box>

      <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 2, marginLeft: "20px", marginTop: 3 }}>
        {activities.length > 0 ? (
          currentActivities.map((activity) => (
            <Card
              key={activity.activityId}
              sx={{
                maxWidth: 320,
                minWidth: 300,
                height: 170,
                display: "flex",
                flexDirection: "column",
                borderRadius: 3,
                boxShadow: 3,
                overflow: "hidden",
                marginBottom: 3,
                paddingLeft: 2,
                position: "relative",
              }}
            >
              <Box sx={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "5px", backgroundColor: "#B86E68", borderRadius: "10px 0 0 10px" }} />
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, padding: 1 }}>
                <img src={Walk} alt="Walk Icon" />
                <Typography sx={{ color: "#3366CC", fontWeight: "bold" }}>{activity.name}</Typography>
                {activity.isHost && <Chip label="Host" sx={{ backgroundColor: "#A0A0A0", color: "#fff" }} />}
                <img src={Threedot} alt="Options Icon" style={{ marginLeft: "auto" }} />
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", padding: 1 }}>
                <img src={Calender} alt="Calendar Icon" />
                <Typography sx={{ color: "#666" }}>
                  {new Date(activity.date).toLocaleDateString()} - {new Date(activity.startTime).toLocaleTimeString()}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", padding: 1 }}>
                <img src={Location} alt="Location Icon" />
                <Typography sx={{ color: "#666" }}>{activity.location}</Typography>
                <img
                  src={Vector}
                  alt="View Activity Icon"
                  style={{ marginLeft: "auto", cursor: "pointer" }}
                  onClick={() => navigate("/viewactivity")}
                />
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", padding: 1 }}>
                <img src={Joinnumber} alt="Joined Icon" />
                <Typography sx={{ color: "#666" }}>{activity.joined} Joined</Typography>
                <Chip label={`${activity?.vacancy} - vacancy`} sx={{ backgroundColor: "#86A892", color: "#fff", height: 20 }} />
                <Button
                  sx={{
                    backgroundColor: "#1673FF",
                    color: "white",
                    fontSize: "14px",
                    fontWeight: "bold",
                    borderRadius: "8px",
                    padding: "6px 2px",
                    marginRight: "20px",
                    width: "2px",
                    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
                    "&:hover": {
                      backgroundColor: "#135ad5",
                    },
                  }}
                  onClick={() => handleJoinClick(activity)}
                >
                  Join
                </Button>
              </Box>
            </Card>
          ))
        ) : (
          <Typography>No activities found.</Typography>
        )}
      </Box>
    
      <Pagination count={totalPages} page={currentPage} onChange={handlePageChange} color="primary" />
     
      {openConfirm && (
        <ConfirmPopUp
          onClose={() => setOpenConfirm(false)}
          onConfirm={handleConfirmClick}
          activityName={selectedActivity?.name || ""}
        />
      )}
    </Box>
  );
};

export default ActivityCard;
