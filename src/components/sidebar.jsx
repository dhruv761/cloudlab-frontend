function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">C</div>
        <div>
          <h2>CloudLab</h2>
          <span>Project Workspace</span>
        </div>
      </div>

      <div className="nav-section">
        <p className="nav-heading">WORKSPACE</p>

        <a className="nav-item active" href="#dashboard">
          <span>▦</span> Dashboard
        </a>

        <a className="nav-item" href="#projects">
          <span>▣</span> Projects
        </a>

        <a className="nav-item" href="#features">
          <span>◇</span> Features
        </a>
      </div>

      <div className="sidebar-footer">
        <div className="avatar">CL</div>
        <div>
          <strong>CloudLab Admin</strong>
          <span>Developer workspace</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;