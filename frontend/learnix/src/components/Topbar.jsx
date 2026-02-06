function Topbar() {
  return (
    <div className="glass d-flex justify-content-between align-items-center p-3 mb-4">
      <input
        className="form-control bg-dark text-white border-0"
        placeholder="Search projects, skills, people..."
        style={{ maxWidth: "360px" }}
      />

      <div className="d-flex align-items-center gap-3">
        <button className="btn btn-primary">+ New Project</button>
        <span className="badge bg-info">⚡ 100</span>
        <div className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center"
             style={{ width: 40, height: 40 }}>
          S
        </div>
      </div>
    </div>
  );
}

export default Topbar;
