import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile } from "../data/portfolio";

export function About({ onProfile }: { onProfile: () => void }) {
  return (
    <section id="about" className="about-section section-space">
      <div className="page-width about-layout single-column">
        <div className="about-copy">
          <p className="eyebrow section-label">
            <span className="label-rule" />
            01 / About me
          </p>
          <h2>
            Sesethu <em>Matyolo.</em>
          </h2>
          <p className="profile-location">
            <MapPin size={14} /> Makhanda (Grahamstown), Eastern Cape, South
            Africa
          </p>
          <p>
            I'm a BA Information Systems graduate from Rhodes University. My work
            brings together web development, databases, and a belief that
            technology should be useful to the people it serves.
          </p>
          <p>
            From building a municipal reporting platform with my capstone team
            to teaching Excel, I enjoy turning technical ideas into practical
            tools.
          </p>
          <div className="inline-actions">
            <button className="text-action" onClick={onProfile}>
              My full profile <ArrowUpRight size={15} />
            </button>
            <a className="quiet-action" href={profile.cv} download>
              Download CV <Download size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
