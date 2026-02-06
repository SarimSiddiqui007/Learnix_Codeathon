import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function BuildTeam() {
  return (
    <>
      <Sidebar />

      <div className="main-content">
        <Topbar />

        <h2 className="text-gradient mb-4">👥 Build Your Team</h2>

        <div className="glass p-4 mb-4">
          <h5>Create a Project</h5>
          <input className="form-control bg-dark text-white border-0 mb-2"
                 placeholder="Project Title" />

          <textarea className="form-control bg-dark text-white border-0 mb-3"
                    placeholder="Describe your project idea..." />

          <button className="btn btn-primary">Post Project</button>
        </div>

        <div className="row">
          {["Frontend Dev", "Backend Dev", "UI/UX Designer", "ML Engineer"].map(role => (
            <div className="col-md-3" key={role}>
              <div className="glass p-3 mb-3">
                <h6>{role}</h6>
                <p className="text-muted">Looking for collaborator</p>
                <button className="btn btn-sm btn-outline-light w-100">
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}

export default BuildTeam;
