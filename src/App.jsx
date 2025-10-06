import React, { useEffect, useState } from "react";
import ModuleListPage from "./pages/ModuleListPage";
import ModuleDetailPage from "./pages/ModuleDetailPage";
import Sidebar from "./components/Sidebar";
import api from "./api/api";
import { Box } from "@mui/material";
import { BrowserRouter, Route, Router, Routes } from "react-router-dom";

function App() {
  const [modules, setModules] = useState([]);
  const [selectedModule, setSelectedModule] = useState(null);

  const fetchModules = async () => {
    try {
      await api.get("http://localhost:8080/api/modules").then(res => {
        setModules(res.data);
      }).catch(error => {
        console.error("Error fetching modules:", error);
      });
    } catch (error) {
      console.error("Error fetching modules:", error);
    }
  };

  useEffect(() => {
    fetchModules();
  }, []);

  

  return (
    <BrowserRouter>
    <Box style={{ display: "flex", width:"98vw", height:"100vh" }}>
      <Sidebar modules={modules} onSelect={setSelectedModule} />
      {/* <div style={{ marginLeft: 240, flex: 1 }}>
        {!selectedModule ? (
          <ModuleListPage onSelectModule={setSelectedModule} />
        ) : (
          <ModuleDetailPage module={selectedModule} />
        )}
      </div> */}

        <Box sx={{ width:"100%", flex: 1, padding: 2 }}>
          <Routes>
            <Route
              path="/"
              element={<ModuleListPage onSelectModule={setSelectedModule} />}
            />
            <Route
              path="/module"
              element={<ModuleDetailPage module={selectedModule} />}
            />
            <Route
              path="/upload"
              element={<ModuleListPage onUpload={setModules} />}
            />
          </Routes>
        </Box>
    </Box>
    </BrowserRouter>
  );
}

export default App;
