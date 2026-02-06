import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { useEffect, useState } from "react";
import { getDashboard } from "../services/api";

function Dashboard() {
  const [user, setUser] = useState({});
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    getDashboard(userId).then(res => setUser(res.data));
  }, []);

  return (
    <>
      <Sidebar />

      <div className="main-content">
        <Topbar />

        {/* Welcome Card */}
        <div className="glass p-4 mb-4">
          <p>👋 Good afternoon</p>
          <h2 className="text-gradient">{user.name}</h2>
          <p>Ready to build something amazing today?</p>

          <button className="btn btn-primary me-2">+ New Project</button>
          <button className="btn btn-outline-light">Find Matches</button>
        </div>

        {/* Stats */}
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="glass stat-card text-center">
              <h3>100</h3>
              <p>Skill Credits</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="glass stat-card text-center">
              <h3>{user.karma}</h3>
              <p>Collab Score</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="glass stat-card text-center">
              <h3>0</h3>
              <p>Projects</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="glass stat-card text-center">
              <h3>0</h3>
              <p>Collaborations</p>
            </div>
          </div>
        </div>

        {/* Smart Matches */}
        <h5 className="mb-3">🧠 Smart Matches</h5>
        <div className="row">
          {[1,2,3,4].map(i => (
            <div key={i} className="col-md-3">
              <div className="glass p-3 profile-card">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <img src={`https://i.pravatar.cc/150?img=${i}`} />
                  <b>User {i}</b>
                </div>
                <p>⚡ 100 credits · 👥 0 collabs</p>
                <button className="btn btn-sm btn-primary w-100">
                  View Profile →
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}

export default Dashboard;
