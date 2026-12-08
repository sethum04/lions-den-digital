import { ArrowUpRight, Download, ChevronDown } from "lucide-react";
import {
  education,
  experience,
  profile,
  references,
  tools,
} from "../data/portfolio";

export function ProfileDetails() {
  return (
    <div className="profile-detail">
      <p className="eyebrow section-label">Professional profile</p>
      <h2>
        Sesethu <em>Matyolo.</em>
      </h2>
      <p className="modal-lead">
        BA Information Systems graduate from Rhodes University, based in
        Makhanda, South Africa.
      </p>
      <p>
        I work at the intersection of systems analysis, data visualisation,
        interface design, and software development. My interest in public-sector
        technology comes from a practical question: how can a system make a
        service easier for the people who rely on it?
      </p>
      <p>
        At Rhodes, I brought that question to my capstone team, student
        leadership, and computing tutorials. I enjoy documenting a requirement
        as much as turning it into a working website or a useful report.
      </p>
      <a className="button button-dark" href={profile.cv} download>
        Download my CV <Download size={15} />
      </a>
      <div className="profile-disclosures">
        <details open>
          <summary>
            Academic foundation <ChevronDown size={16} />
          </summary>
          <div>
            {education.map((e) => (
              <section key={e.qualification}>
                <p className="small-index">{e.dates}</p>
                <h3>{e.qualification}</h3>
                <strong>{e.institution}</strong>
                <p>{e.detail}</p>
              </section>
            ))}
          </div>
        </details>
        <details>
          <summary>
            Leadership & mentorship <ChevronDown size={16} />
          </summary>
          <div>
            {experience.map((e) => (
              <section key={e.role}>
                <p className="small-index">{e.dates}</p>
                <h3>{e.role}</h3>
                <strong>{e.organisation}</strong>
                <p>{e.description}</p>
              </section>
            ))}
          </div>
        </details>
        <details>
          <summary>
            Skills & certifications <ChevronDown size={16} />
          </summary>
          <div>
            <h3>My service toolkit</h3>
            <p>{tools.map((t) => t.name).join(", ")}.</p>
            <h3>Academic development</h3>
            <p>
              Requirements gathering, system design specifications, wireframing,
              and data visualisation formed part of my undergraduate work.
            </p>
            <h3>DataCamp certifications</h3>
            <ul className="plain-list">
              <li>Introduction to Tableau</li>
              <li>Data Science for Business</li>
            </ul>
          </div>
        </details>
        <details>
          <summary>
            Personal details <ChevronDown size={16} />
          </summary>
          <dl className="fact-list">
            <div>
              <dt>Nationality</dt>
              <dd>South African</dd>
            </div>
            <div>
              <dt>Date of birth</dt>
              <dd>04 October 2004</dd>
            </div>
            <div>
              <dt>Marital status</dt>
              <dd>Single</dd>
            </div>
          </dl>
        </details>
        <details>
          <summary>
            Professional references <ChevronDown size={16} />
          </summary>
          <div>
            {references.map((person) => (
              <section key={person.name}>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
                <a href={`mailto:${person.email}`} className="reference-link">
                  {person.email}
                  <ArrowUpRight size={13} />
                </a>
                {person.phone && (
                  <a className="reference-phone" href={`tel:${person.tel}`}>
                    {person.phone}
                  </a>
                )}
              </section>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
