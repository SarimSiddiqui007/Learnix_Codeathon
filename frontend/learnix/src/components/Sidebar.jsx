import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const { pathname } = useLocation();

  return (
    <div className="sidebar">
      <h3 className="text-gradient mb-4">Learnix</h3>
      <p className="text-muted mb-4" style={{ fontSize: "13px" }}>
        Build together, grow together
      </p>

      <Link to="/dashboard" className={pathname === "/dashboard" ? "active" : ""}>
        📊 Dashboard
      </Link>
      <Link to="/discover">✨ Discover</Link>
      <Link to="/projects">🚀 Projects</Link>
      <Link to="/build-team">👥 Build Team</Link>
      <Link to="/skills">⚡ Skill Market</Link>
      <Link to="/co-domain">🧠 Co-Domain</Link>
      <Link to="/messages">💬 Messages</Link>
      <Link to="/profile">👤 My Profile</Link>
      <Link to="/build-team">👥 Build Team</Link>

    </div>
  );
}

export default Sidebar;
