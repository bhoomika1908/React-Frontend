// src/App.jsx
import React from "react";
import { styled, alpha } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import InputBase from "@mui/material/InputBase";
import TaskManager from "./components/Taskmanager";
import "./components/Taskmanager.css";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(3),
    width: "auto",
  },
}));

const SearchInput = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  padding: theme.spacing(1, 1, 1, 1),
  width: "100%",
  [theme.breakpoints.up("md")]: {
    width: "20ch",
  },
  backgroundColor: "white",
  borderRadius: 4,
  paddingLeft: theme.spacing(1.5),
}));

export default function App() {
  const [searchTerm, setSearchTerm] = React.useState("");

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" elevation={3}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 700 }}>
            SmartTasker
          </Typography>

          <Box sx={{ flex: 1, display: "flex", justifyContent: "center", px: 2 }}>
            <Search style={{ maxWidth: 520, width: "100%" }}>
              <SearchInput
                placeholder="Search tasks..."
                inputProps={{ "aria-label": "search" }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Search>
          </Box>

          <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
            <Typography variant="button" sx={{ cursor: "pointer" }}>Dashboard</Typography>
            <Typography variant="button" sx={{ cursor: "pointer" }}>Tasks</Typography>
            <Typography variant="button" sx={{ cursor: "pointer" }}>Categories</Typography>
            <Typography variant="button" sx={{ cursor: "pointer" }}>Profile</Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <main style={{ background: "#f8fafc", minHeight: "calc(100vh - 72px)" }}>
        {/* pass searchTerm prop to Taskmanager */}
        <TaskManager searchTerm={searchTerm} />
      </main>
    </Box>
  );
}
