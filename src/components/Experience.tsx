import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { education, experience } from "../data/portfolio";

export function Experience() {
  const [view, setView] = useState<"experience" | "education">("experience");
  const [expanded, setExpanded] = useState<number | null>(0);
  const rows =
    view === "experience"
      ? experience.map((e) => ({
          title: e.role,
          place: e.organisation,
          date: e.dates,
          body: e.description,
        }))
      : education.map((e) => ({
          title: e.qualification,
          place: e.institution,
          date: e.dates,
          body: e.detail,
        }));
  return (
    <section id="experience" className="experience-section section-space">
      <div className="page-width experience-layout">
        <div>
          <p className="eyebrow section-label">
            <span className="label-rule" />
            04 / Background
          </p>
          <h2>
            Beyond the <em>code.</em>
          </h2>
          <p className="section-description">
            Leadership, mentorship, and the education that shaped my work.
          </p>
          <div className="view-switch" aria-label="Choose background section">
            {(["experience", "education"] as const).map((tab) => (
              <button
                key={tab}
                aria-pressed={view === tab}
                onClick={() => {
                  setView(tab);
                  setExpanded(0);
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="timeline">
          {rows.map((r, i) => (
            <div className="timeline-row" key={r.title}>
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                aria-expanded={expanded === i}
                aria-controls={`experience-${i}`}
              >
                <span>
                  <span className="small-index">{r.date}</span>
                  <span className="timeline-title">{r.title}</span>
                  <span className="timeline-place">{r.place}</span>
                </span>
                {expanded === i ? <Minus size={17} /> : <Plus size={17} />}
              </button>
              <div id={`experience-${i}`} hidden={expanded !== i}>
                <p>{r.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
