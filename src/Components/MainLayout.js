import React from "react";
import { Box } from "@mui/material";
import NavBar from '../Components/NavBar'

const MainLayout = ({ children }) => {
  return (
    <Box sx={{ display: "flex" }}>
      <NavBar />
      <Box sx={{ flexGrow: 1, p: 3, marginLeft: "40px", marginRight: "20px" }}>{children}</Box>
    </Box>
  );
};

export default MainLayout;
