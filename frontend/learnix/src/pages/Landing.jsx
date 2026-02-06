import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="container-fluid vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-md-6">
            <h1 className="display-4 fw-bold text-gradient">
              Build Together.<br />Grow Together.
            </h1>

            <p className="text-muted mt-3 fs-5">
              Learnix is a collaborative learning & project-building platform
              where skills are exchanged, teams are formed, and ideas turn into
              real products.
            </p>

            <div className="mt-4">
              <Link to="/" className="btn btn-primary btn-lg me-3">
                Get Started
              </Link>

              <Link to="/dashboard" className="btn btn-outline-light btn-lg">
                Explore Platform
              </Link>
            </div>

            <div className="mt-5 text-muted">
              ⚡ Skill Exchange &nbsp; 👥 Team Building &nbsp; 🧠 Co-Domain Collaboration
            </div>
          </div>

          {/* RIGHT VISUAL CARD */}
          <div className="col-md-6 d-none d-md-block">
            <div className="glass p-4">
              <h5 className="mb-3">Why Learnix?</h5>

              <ul className="list-unstyled text-muted">
                <li>✔ No money. Skill credits only.</li>
                <li>✔ AI-based team & skill matching.</li>
                <li>✔ Cross-domain collaboration.</li>
                <li>✔ Real projects, real people.</li>
              </ul>

              <div className="mt-3">
                <span className="badge bg-info me-2">Gen-Z</span>
                <span className="badge bg-warning me-2">Startup</span>
                <span className="badge bg-success">Hackathon-ready</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Landing;
