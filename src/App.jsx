
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ExecutiveCockpit from "./Executive_Cockpit/ExecutiveCockpit.jsx";
import MaintenanceDashboard from "./Maintenance_Dashboard/MaintenanceDashboard.jsx";
import BottleneckDashboard from "./Bottleneck_Dashboard/BottleneckDashboard.jsx";
import SupervisorDashboard from "./Supervisor_Dashboard/SupervisorDashboard.jsx";
import Home from "./Home.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/ExecutiveCockpit" element={<ExecutiveCockpit />}/>
      <Route path="/MaintenanceDashboard" element={<MaintenanceDashboard />}/>
      <Route path="/BottleneckDashboard" element={<BottleneckDashboard />}/>
      <Route path="/SupervisorDashboard" element={<SupervisorDashboard />}/>
    </Routes>
  );
}
