import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./Components/Header/Header.jsx";
import ExecutiveCockpit from "./Executive_Cockpit/ExecutiveCockpit.jsx";
import MaintenanceDashboard from "./Maintenance_Dashboard/MaintenanceDashboard.jsx";
import BottleneckDashboard from "./Bottleneck_Dashboard/BottleneckDashboard.jsx";
import SupervisorDashboard from "./Supervisor_Dashboard/SupervisorDashboard.jsx";
import ManagementReviewDashboard from "./Management_Review/ManagementReview.jsx";
import ProductionDashboard from "./Production_Dashboard/ProductionDashboard.jsx";
import OEEDashboard from "./OEEDashboard/OEEDashboard.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import Home from "./Home.jsx";
import ProductionFlow from "./Digital_Twin/ProductionFlow.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/ExecutiveCockpit" element={<ExecutiveCockpit />} />
      <Route path="/MaintenanceDashboard" element={<MaintenanceDashboard />} />
      <Route path="/ManagementReviewDashboard" element={<ManagementReviewDashboard />} />
      <Route path="/BottleneckDashboard" element={<BottleneckDashboard />}/>
      <Route path="/SupervisorDashboard" element={<SupervisorDashboard />}/>
      <Route path="/ProductionDashboard" element={<ProductionDashboard />}/>
      <Route path="/OEEDashboard" element={<OEEDashboard />}/>
      <Route path="/ProductionFlow" element={<ProductionFlow />}/>

    </Routes>
  );
}
