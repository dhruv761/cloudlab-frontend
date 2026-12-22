function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className="project-icon">
          {project.name.charAt(0)}
        </div>

        <span className={`status ${project.status.toLowerCase().replaceAll(" ", "-")}`}>
          {project.status}
        </span>
      </div>

      <h3>{project.name}</h3>

      <p className="project-description">
        {project.description}
      </p>

      <div className="project-meta">
        <span>Environment</span>
        <strong>{project.environment}</strong>
      </div>

      <div className="project-card-footer">
        <span>{project.features} features</span>
        <span>Updated: {project.updatedAt}</span>
      </div>
    </article>
  );
}

export default ProjectCard;