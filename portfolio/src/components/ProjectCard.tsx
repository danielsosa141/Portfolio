import type { Project } from "../data/projects";

type Props = {
  project: Project;
  index: number;
};

const ProjectCard = ({ project, index }: Props) => {
  const { title, subtitle, school, status, tags, image, github, demo } =
    project;
  // Le premier lien disponible couvre toute la carte (voir .proj-link-main)
  const links = [
    { label: "Code ↗", href: github },
    { label: "Démo ↗", href: demo },
  ].filter((l) => l.href);

  return (
    <div className={`project-row ${links.length > 0 ? "clickable" : ""}`}>
      <div className="proj-left">
        <div className="proj-num">{String(index).padStart(2, "0")}</div>
        {status && (
          <span className={`proj-badge ${status === "wip" ? "wip" : "done"}`}>
            {status === "wip" ? "En cours" : "Complété"}
          </span>
        )}
        {school && <p className="proj-school">{school}</p>}
        <h3 className="proj-title">{title}</h3>
        <p className="proj-subtitle">{subtitle}</p>
        <div className="proj-tags">
          {tags.map((tag) => (
            <span key={tag} className="proj-tag">
              {tag}
            </span>
          ))}
        </div>
        <p className="proj-desc">{project.description}</p>
        {links.length > 0 && (
          <div className="proj-links">
            {links.map((l, i) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${l.label} — ${title}`}
                className={`proj-link ${i === 0 ? "proj-link-main" : ""}`}
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="proj-right">
        <div className="proj-placeholder">
          {image ? (
            <img src={image} alt={title} />
          ) : (
            <div className="proj-fallback" aria-hidden="true">
              <span className="proj-fallback-title">{title}</span>
              <span>{tags.join(" · ")}</span>
            </div>
          )}
        </div>
        {links.length > 0 && <div className="proj-arrow">↗</div>}
      </div>
    </div>
  );
};

export default ProjectCard;
