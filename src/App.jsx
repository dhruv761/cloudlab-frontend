import { useState } from "react";
import Sidebar from "./components/sidebar";
import ProjectCard from "./components/projectCard";
import { initialProjects } from "./data/project";
import "./App.css";

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const totalFeatures = projects.reduce(
    (total, project) => total + project.features,
    0
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newProject = {
      id: Date.now(),
      name: formData.name,
      description: formData.description,
      status: "Planning",
      environment: "Development",
      features: 0,
      updatedAt: "Today",
    };

    setProjects((previous) => [...previous, newProject]);

    setFormData({ name: "", description: "" });
    setShowForm(false);
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Overview</p>
            <h1>Dashboard</h1>
          </div>

          <span className="environment-badge">
            Development Environment
          </span>
        </header>

        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h2>Welcome to CloudLab</h2>
            <p>
              Manage your projects, track features and monitor development
              progress from one place.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={() => setShowForm(true)}
          >
            + New Project
          </button>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span>Total Projects</span>
            <h2>{projects.length}</h2>
            <small>Registered projects</small>
          </div>

          <div className="stat-card">
            <span>Active Projects</span>
            <h2>
              {projects.filter((p) => p.status === "In Progress").length}
            </h2>
            <small>Currently in progress</small>
          </div>

          <div className="stat-card">
            <span>Total Features</span>
            <h2>{totalFeatures}</h2>
            <small>Across all projects</small>
          </div>

          <div className="stat-card">
            <span>Environments</span>
            <h2>1</h2>
            <small>Development</small>
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-heading">
            <div>
              <h2>Projects</h2>
              <p>Manage and monitor your registered projects.</p>
            </div>

            <span>{projects.length} projects</span>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {showForm && (
          <div className="modal-backdrop">
            <div className="modal">
              <div className="modal-heading">
                <div>
                  <h2>Create project</h2>
                  <p>Add a new project to your workspace.</p>
                </div>

                <button
                  className="close-button"
                  onClick={() => setShowForm(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <label htmlFor="name">Project name</label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter project name"
                  required
                />

                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="What is this project about?"
                  required
                />

                <div className="modal-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="primary-button">
                    Create Project
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;