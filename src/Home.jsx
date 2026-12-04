import Header from "./Components/Header/Header";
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
        </div>
      </div>
    </>
  );
}

export default Home;