import { useEffect, useState, useContext } from "react";
import { Box, Typography, CardActionArea, Card, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import hugeicon from "../Images/hugeicon-dashboardpage.svg";
import CreateActivity from "../Images/Create-activity-icon.svg";
import Walk from "../Images/Walk.svg";
import Calender from "../Images/Calender.svg";
import Joinnumber from "../Images/JoinNumber.svg";
import Location from "../Images/Location.svg";
import Vector from "../Images/Vector.svg";
import Threedot from "../Images/Threedot.svg";
import { MyContext } from "../App";
import { Pagination } from "@mui/material";
import { API_METHODS } from "../Service";
import { ENDPOINTS } from "../Service/endPoint";


function DashboardPage() {
  const navigate = useNavigate();
  let BAG = useContext(MyContext);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  


  const [currentPage, setCurrentPage] = useState(1);
const pageSize = 3; // Number of activities per page

const indexOfLast = currentPage * pageSize;
const indexOfFirst = indexOfLast - pageSize;
const currentActivities = activities.slice(indexOfFirst, indexOfLast);

const totalPages = Math.ceil(activities.length / pageSize);


 useEffect(() => {
  const fetchActivities = async () => {
    setLoading(true);
    try {
      console.log("Triggerinf")
      const response = await API_METHODS.post(
        ENDPOINTS.ACTIVITY.DASHBOARD,
        { userId: BAG.userId }
      );

      console.log("Fetched Activities:", response.data);
      setActivities(response.data || []);
    } catch (error) {
      console.error("Error fetching activities:", error);
    } finally {
      setLoading(false);
    }
  };

  if (BAG.userId) {
    fetchActivities();
  }
  console.log("BAG",BAG)
}, [BAG.userId]);
  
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
      {/* Dashboard Title */}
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
          Dashboard
        </Box>
      </Box>

      {/* Total Activities Card */}
      <Card
        sx={{
          width: 300,
          height: 140,
          margin: "30px 0 0 20px",
          backgroundColor: "#eeeeee",
          borderRadius: "0 0 10px 10px",
        }}
      >
        <CardActionArea>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#B0A8A6",
              padding: 2,
            }}
          >
            <img src={hugeicon} alt="Icon" />
            <Typography variant="h6" sx={{ color: "white", fontSize: 15 }}>
              Total Activities
            </Typography>
          </Box>
          <Typography variant="h3" sx={{ textAlign: "center" }}>
            {activities.length}
          </Typography>
        </CardActionArea>
      </Card>

      {/* Upcoming Activities Header */}
      <Box sx={{ marginTop: 5, paddingLeft: "20px" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="body2" sx={{ fontWeight: "bold", color: "#3366CC" }}>
            Upcoming Activities
          </Typography>
          <Box onClick={() => navigate("/createactivity")} sx={{ cursor: "pointer", marginRight: "20px" }}>
            <img src={CreateActivity} alt="Icon" />
          </Box>
        </Box>
        <Box sx={{ width: "100%", borderBottom: "2px solid #B86E68", marginTop: 1 }} />
      </Box>

      {/* Activities List */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "flex-start", 
          gap: 2,
          marginLeft: "20px",
          marginTop: 3,
        }}
      >
        {activities.length > 0 ? (
          currentActivities.map((activity, index) => (
            <Card
              key={activity.activity || index}
              sx={{
                flex: "1 1 300px", 
                maxWidth: 320,
                minWidth: 300,
                height: 170,
                display: "flex",
                flexDirection: "column",
                borderRadius: 3,
                boxShadow: 3,
                overflow: "hidden",
                marginBottom: 3,
                position: "relative",
               
              }}
            >
              {/* Side Border */}
              <Box
                sx={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: "5px",
                  backgroundColor: "#B86E68",
                  borderRadius: "10px 0 0 10px",
                }}
              />

              {/* Activity Details */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, padding: 1 }}>
                <img src={Walk} alt="Walk Icon" />{activity.Icon}
                <Typography sx={{ color: "#3366CC", fontWeight: "bold" }}>{activity.name}</Typography>
                {activity.isHost === 1 && (
                  <Chip label="Host" sx={{ backgroundColor: "#A0A0A0", color: "#fff" }} />
                )}
                <img src={Threedot} alt="Options Icon" style={{ marginLeft: "auto" }} />
              </Box>

              {/* Date */}
              <Box sx={{ display: "flex", alignItems: "center", padding: 1 }}>
                <img src={Calender} alt="Calendar Icon" />
                <Typography sx={{ color: "#666" }}>
                  {activity.date} - {activity.startDate}
                </Typography>
              </Box>

              {/* Location */}
              <Box sx={{ display: "flex", alignItems: "center", padding: 1 }}>
                <img src={Location} alt="Location Icon" />
                <Typography sx={{ color: "#666" }}>{activity.location}</Typography>
                <img
                  src={Vector}
                  alt="View Activity Icon"
                  style={{ marginLeft: "auto", cursor: "pointer" }}
                  onClick={() => navigate(`/viewActivity/${activity.activity}`, { state: { activity } })}
                />
              </Box>

              {/* Joined Count */}
              <Box sx={{ display: "flex", alignItems: "center", padding: 1 }}>
                <img src={Joinnumber} alt="Joined Icon" />
                <Typography sx={{ color: "#666" }}>{activity.joined} Joined</Typography>
                {activity?.vacancy?<Chip
                  label={`${activity?.vacancy||""}`}
                  sx={{ backgroundColor: "#86A892", color: "#fff", height: 20 }}
                />:null}
                
              </Box>
            </Card>
          ))
        ) : (
          <Typography sx={{ color: "#666", padding: 2 }}>No upcoming activities found.</Typography>
        )}
      </Box>
      <Box
  sx={{
    display: "flex",
    justifyContent: "flex-end",
    paddingRight: "40px",
    marginTop: 2,
    marginBottom: 2,
  }}
>
  <Pagination
    count={totalPages}
    page={currentPage}
    onChange={(e, value) => setCurrentPage(value)}
    color="primary"
    shape="rounded"
  />
</Box>
    </Box>
  );
}

export default DashboardPage;

