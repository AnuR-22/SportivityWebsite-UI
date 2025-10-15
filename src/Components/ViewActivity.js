
import { Box, Typography, TextField, Grid, Avatar, CircularProgress } from "@mui/material";
import Arrow from "../Images/arrow.svg";
import Walk from "../Images/walksymbol-viewpage.svg";
import Edit from "../Images/Edit.svg";
import Delete from "../Images/delete.svg";
import { useState, useEffect } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_METHODS } from "../Service";


function ViewActivity() {
  const { activityId } = useParams(); // Extract activityId from URL
  const location = useLocation();
  const activity = location.state?.activity; // Extract full activity data

  console.log("Activity ID from URL:", activityId);
  console.log("Full Activity Data:", activity);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    activityname: activity.name || "",
    activitytype: activity.type || "walking",
    activitydate: activity.date || "",
    activitystarttime: activity.startDate || "",
    maxparticipants: activity.joined || "2",
  });

  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDetails, setShowDetails] = useState(true);

  useEffect(() => {
    const fetchParticipants = async () => {
      setLoading(true);
      setError(null);

      try {
        console.log("Fetching participants...");
        // const response = await axios.post("https://localhost:7096/Activity/GetActivityParticipants", {
        //   ActivityID: 1
        // });
        const response = await API_METHODS.post("/Activity/GetActivityParticipants", {
          ActivityID: activityId, // Use the activityId from URL    
        });

        console.log("Response received:", response.data);

        // Change condition to accept data even if success is false
        if (response.data?.data?.length > 0) {
          setParticipants(response.data.data);
        } else {
          setParticipants([]);
          setError("No participants found.");
        }
      } catch (error) {
        console.error("Error fetching participants:", error);
        setError("Failed to fetch participants.");
      } finally {
        console.log("Setting loading to false");
        setLoading(false);
      }
    };

    fetchParticipants();
  }, []);


  const handleDelete = async () => {
    try {
      
      const response = await API_METHODS.post("/Activity/DeleteActivities", {
        ActivityTypeID: activityId,
      });

      if (response.data && response.data.success) {
        alert("Activity deleted successfully.");
        navigate("/dashboard");
      } else {
        alert(response.data.message || "Failed to delete activity.");
      }
    } catch (error) {
      console.error("Error deleting activity:", error);
      alert("An error occurred while deleting the activity.");
    }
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
      {/* Header */}
      <Box sx={{ display: "flex", gap: "10px", marginLeft: "20px", marginTop: "20px" }}>
        <img
          src={Arrow}
          alt="Icon"
          style={{ cursor: "pointer" }}
          onClick={() => navigate('/dashboard')}
        />

        <img src={Walk} alt="Icon" />
      </Box>

      <Box sx={{ width: "100%", borderBottom: "2px solid #B86E68", marginTop: 1 }} />
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, marginBottom: "10px" }}>
        <img src={Edit} alt="Edit" />
        <img src={Delete} alt="Delete" onClick={handleDelete} style={{ cursor: "pointer" }} />
      </Box>

      {showDetails && (
        <>
          {/* Activity Details */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: "10px", marginLeft: "5px" }}>
            {[
              { label: "Activity Name", key: "activityname" },
              { label: "Activity Type", key: "activitytype" },
              { label: "Activity Date", key: "activitydate" },
              { label: "Activity Start Time", key: "activitydate" },
              { label: "Max.Participants", key: "maxparticipants" },
            ].map((field, index) => (
              <Box key={index} sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Typography variant="body2" sx={{ width: "150px", color: "text.secondary" }}>
                  {field.label}
                </Typography>
                <TextField
                  fullWidth
                  value={formData[field.key]}
                  variant="outlined"
                  size="small"
                  sx={{ maxWidth: "300px" }}
                />
              </Box>
            ))}
          </Box>
          {/* <Typography variant="h8" sx={{ mb: 2, fontWeight: "bold" }}>
                List of Participants
              </Typography> */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px",
              marginTop: "20px",
              backgroundColor: "#F8F9FA",
              borderRadius: "8px",
            }}
          >
            <Box sx={{ flex: 1 }}>
              <Typography variant="h8" sx={{ mb: 2, fontWeight: "bold" }}>
                List of Participants
              </Typography>

              {loading ? (
                <CircularProgress />
              ) : error ? (
                <Typography color="error">{error}</Typography>
              ) : (
                <Grid container spacing={1}>
                  {participants.length > 0 ? (
                    participants.map((participant, index) => (
                      <Grid item xs={4} key={index} sx={{ textAlign: "center" }}>
                        <Avatar sx={{ width: 25, height: 25, backgroundColor: "#ddd", margin: "auto" }} />
                        <Typography sx={{ fontSize: "14px", color: "#3366CC" }}>
                          {participant.name}
                        </Typography>
                      </Grid>
                    ))
                  ) : (
                    <Typography>No Participants Found</Typography>
                  )}
                </Grid>
              )}
            </Box>

            {/* Slot Information */}
            <Box
              sx={{
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                textAlign: "center",
                backgroundColor: "#F0F4FF",
                width: "160px",
                marginLeft: "20px",
              }}
            >
              <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                Slot Maximum Limit: {activity.maxparticipants || "N/A"}
              </Typography>
              <Typography variant="body2">Joined: {participants.length}</Typography>
              <Typography variant="body2">
                Vacancy: {activity.maxparticipants - participants.length}
              </Typography>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
}

export default ViewActivity;
