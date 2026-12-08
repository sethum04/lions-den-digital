import { ArrowUpRight } from "lucide-react";
import { profile, projects, type Project } from "../data/portfolio";

export function Projects({ onSelect }: { onSelect: (item: Project) => void }) {
  return (
    <section id="work" className="work-section section-space">
      <div className="page-width">
        <p className="eyebrow section-label">
          <span className="label-rule" />
          03 / Selected work
        </p>
        <div className="section-heading">
          <h2>
            From the <em>portfolio.</em>
          </h2>
          <a
            className="text-action"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="projects-grid single">
          {projects.map((p) => (
            <article key={p.id}>
              <button
                className="project-entry"
                onClick={() => onSelect(p)}
                aria-label={`Read ${p.title} case study`}
              >
                <div className="project-art">
                  <img src={p.image} alt={p.imageAlt} loading="lazy" />
                </div>
                <div className="project-kicker">
                  <span>Project {p.number}</span>
                  <span>{p.category}</span>
                </div>
                <div className="project-title">
                  <h3>{p.title}</h3>
                  <ArrowUpRight size={22} strokeWidth={1.4} />
                </div>
                <p>{p.subtitle}</p>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
