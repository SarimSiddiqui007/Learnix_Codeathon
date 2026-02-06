import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { useEffect, useState } from "react";
import { getLeaderboard } from "../services/api";

function Leaderboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getLeaderboard().then(res => setUsers(res.data));
  }, []);

  return (
    <>
      <Sidebar />

      <div className="main-content">
        <Topbar />

        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="text-gradient">🏆 Leaderboard</h2>
          <span className="text-muted">Top collaborators this week</span>
        </div>

        {/* Leaderboard Table */}
        <div className="glass p-4">
          <div className="table-responsive">
            <table className="table table-dark table-borderless align-middle mb-0">
              <thead>
                <tr className="text-muted">
                  <th>#</th>
                  <th>User</th>
                  <th>Karma</th>
                  <th>Badges</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user, index) => (
                  <tr key={user.id} className="border-bottom border-secondary">
                    <td>
                      <span className="badge bg-secondary">
                        {index + 1}
                      </span>
                    </td>

                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={`https://i.pravatar.cc/150?img=${index + 5}`}
                          alt="avatar"
                          className="rounded-circle"
                          width="36"
                          height="36"
                        />
                        <div>
                          <div className="fw-semibold">{user.name}</div>
                          <small className="text-muted">
                            {user.skillsTeaching || "Collaborator"}
                          </small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="fw-bold text-info">
                        ⚡ {user.karma}
                      </span>
                    </td>

                    <td>
                      {user.badges ? (
                        user.badges.split(",").map((badge, i) =>
                          badge.trim() ? (
                            <span
                              key={i}
                              className="badge me-1"
                              style={{
                                background:
                                  "linear-gradient(90deg,#7c3aed,#ec4899)",
                              }}
                            >
                              {badge}
                            </span>
                          ) : null
                        )
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                  </tr>
                ))}

                {users.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center text-muted py-4">
                      No users yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </>
  );
}

export default Leaderboard;
