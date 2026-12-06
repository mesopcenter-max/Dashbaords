import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={() => navigate("/ExecutiveCockpit")}>
            Executive Cockpit
          </button>

          <button onClick={() => navigate("/MaintenanceDashboard")}>
            MaintenanceDashboard
          </button>

          <button onClick={() => navigate("/BottleneckDashboard")}>
            BottleneckDashboard
          </button>

          <button onClick={() => navigate("/SupervisorDashboard")}>
            Supervisor Dashboard
          </button>

          <button onClick={() => navigate("/ManagementReviewDashboard")}>
            Management Review Dashboard
          </button>

          <button onClick={() => navigate("/ProductionDashboard")}>
            ProductionDashboard
          </button>

          <button onClick={() => navigate("/OEEDashboard")}>
            OEEDashboard
          </button>

          <button onClick={() => navigate("/ProductionFlow")}>
            Digital Twin | Plant Visualization
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Home;
