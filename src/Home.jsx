import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <div>
        <div>
          <button onClick={() => navigate("/ExecutiveCockpit")}>
            Executive Cockpit
          </button>

          <button onClick={() => navigate("/MaintenanceDashboard")}>
            MaintenanceDashboard
          </button>

          <button onClick={() => navigate("/ManagementReviewDashboard")}>
            Management Review Dashboard
          </button>
        </div>
      </div>
    </>
  );
}

export default Home;
