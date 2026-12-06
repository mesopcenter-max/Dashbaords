import { useNavigate } from "react-router-dom";
import "./BackButton.css";

/* Goes to the previous page. If the dashboard was opened directly
   (no earlier page in this tab), falls back to the home page. */
export default function BackButton() {
  const navigate = useNavigate();

  const goBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <button type="button" className="back-btn" onClick={goBack} title="Back" aria-label="Go back">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2.4"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>Back</span>
    </button>
  );
}