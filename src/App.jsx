
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ExecutiveCockpit from "./Executive_Cockpit/ExecutiveCockpit.jsx";
import MaintenanceDashboard from "./Maintenance Dashboard/MaintenanceDashboard.jsx";
import Home from "./Home.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/ExecutiveCockpit" element={<ExecutiveCockpit />}/>
      <Route path="/MaintenanceDashboard" element={<MaintenanceDashboard />}/>
    </Routes>
  );
}
