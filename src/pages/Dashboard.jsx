import { useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="dash">
      <div className="dash-card">
        <div className="dash-top">
          <div className="brand-row">
            <span className="brand-icon">
              <BookOpen size={20} strokeWidth={2.25} />
            </span>
            <span className="brand">FuturaX Interactive Labs</span>
          </div>
          <button className="logout" onClick={handleLogout}>
            Log out
          </button>
        </div>

        <span className="status-pill">
          <span className="dot" /> SESSION ACTIVE
        </span>

        <h1 className="dash-heading">Welcome back, {currentUser.name}.</h1>
        {/* <p className="dash-copy">
          You're signed in to FuturaX Interactive Labs. Your session is tracked by the server with a
          secure cookie, and your account is stored in a real PostgreSQL database.
        </p> */}

        <div className="readout">
          <b>Name:</b> {currentUser.name}
          <br />
          <b>Email:</b> {currentUser.email}
          <br />
          <b>User ID:</b> {currentUser.id}
        </div>
      </div>
    </div>
  );
}
