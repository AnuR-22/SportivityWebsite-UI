
import React from "react";
import confirm from "../Images/confirm.svg";
import { Link } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";

function ConfirmPopUp({ onClose, onConfirm, activityName }) {
  const handleConfirm = () => {
    // Optional: API logic can go here
    // if (onConfirm) onConfirm();
    onClose();
  };
  const handleClose = () => {
    onClose();
  };

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        zIndex: 1300,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          maxWidth: 500,
          width: "90%",
          padding: 3,
          borderRadius: 2,
          boxShadow: 3,
          bgcolor: "white",
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <img src={confirm} alt="Confirmation Icon" style={{ height: "80px" }} />
        </Box>

        <Typography variant="body1" mb={3}>
          Are you sure you want to join the <strong><Link>{activityName}</Link></strong> Activity?
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          <Button variant="contained" size="small" color="primary" onClick={handleConfirm}>
            Confirm
          </Button>
          <Button variant="outlined" size="small" color="secondary" onClick={handleClose}>
            Cancel
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default ConfirmPopUp;
