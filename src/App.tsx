import { useState } from "react";
import { ArrowUpRight, Check, Rocket } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FlowingSkills } from "./components/FlowingSkills";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Contact, EnquiryForm } from "./components/Contact";
import { Modal } from "./components/Modal";
import { ProfileDetails } from "./components/ProfileDetails";
import { services, type Project, type Service } from "./data/portfolio";

type Layer =
  | { kind: "profile" | "guide" }
  | { kind: "service"; service: Service }
  | { kind: "project"; project: Project }
  | { kind: "enquiry"; topic: string };
const labels = {
  profile: "Professional profile",
  guide: "Code guide",
  service: "Service details",
  project: "Case study",
  enquiry: "Enquiry",
};

export default function App() {
  const [layer, setLayer] = useState<Layer | null>(null);
  const enquire = (topic = "") => setLayer({ kind: "enquiry", topic });
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar onContact={() => enquire()} />
      <main id="main">
        <Hero />
        <FlowingSkills
          onSkill={(id) => {
            const service = services.find((s) => s.id === id);
            if (service) setLayer({ kind: "service", service });
          }}
        />
        <About onProfile={() => setLayer({ kind: "profile" })} />
        <Services
          onSelect={(service) => setLayer({ kind: "service", service })}
        />
        <Projects
          onSelect={(project) => setLayer({ kind: "project", project })}
        />
        <Experience />
      </main>
      <Contact
        onEnquiry={() => enquire()}
        onGuide={() => setLayer({ kind: "guide" })}
      />
      {layer && (
        <Modal
          key={layer.kind}
          label={labels[layer.kind]}
          wide={layer.kind === "project" || layer.kind === "profile"}
          onClose={() => setLayer(null)}
        >
          {layer.kind === "profile" && <ProfileDetails />}
          {layer.kind === "enquiry" && <EnquiryForm topic={layer.topic} />}
          {layer.kind === "service" && (
            <div className="service-detail">
              <p className="eyebrow section-label">
                Service / {layer.service.number}
              </p>
              <h2>
                {layer.service.title}
                <em>.</em>
              </h2>
              <p className="modal-lead">{layer.service.detail}</p>
              <div className="detail-block">
                <p className="eyebrow">What I can deliver</p>
                <ul className="deliverable-list">
                  {layer.service.deliverables.map((d) => (
                    <li key={d}>
                      <Check size={15} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="detail-block">
                <p className="eyebrow">Toolkit</p>
                <p>{layer.service.tools.join(" / ")}</p>
              </div>
              <div className="detail-block">
                <p className="eyebrow">In practice</p>
                <p>{layer.service.evidence}</p>
              </div>
              <button
                className="button button-dark"
                onClick={() => enquire(layer.service.title)}
              >
                Discuss this service <ArrowUpRight size={16} />
              </button>
            </div>
          )}
          {layer.kind === "project" && (
            <div className="case-study">
              <p className="eyebrow section-label">
                Project {layer.project.number} / {layer.project.category}
              </p>
              <h2>
                {layer.project.title}
                <em>.</em>
              </h2>
              <p className="modal-lead">{layer.project.subtitle}</p>
              <div
                className={`case-image ${layer.project.imageFit === "contain" ? "contain" : ""}`}
              >
                <img src={layer.project.image} alt={layer.project.imageAlt} />
              </div>
              <div className="detail-block">
                <p className="eyebrow">The project</p>
                <p>{layer.project.context}</p>
              </div>
              <div className="detail-block">
                <p className="eyebrow">My contribution</p>
                <p>{layer.project.role}</p>
                <ol className="contribution-list">
                  {layer.project.contributions.map((s, i) => (
                    <li key={s}>
                      <span>0{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
              {layer.project.team && (
                <div className="detail-block">
                  <p className="eyebrow">The team</p>
                  <p>{layer.project.team}</p>
                </div>
              )}
              <div className="detail-block">
                <p className="eyebrow">Built with</p>
                <p>{layer.project.technology}</p>
              </div>
              <div className="inline-actions">
                {layer.project.url && (
                  <a
                    className="button button-dark"
                    href={layer.project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Project repository <ArrowUpRight size={15} />
                  </a>
                )}
                <button
                  className="text-action"
                  onClick={() =>
                    enquire(`A project like ${layer.project.title}`)
                  }
                >
                  Discuss a similar project <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          )}
          {layer.kind === "guide" && (
            <div className="code-guide">
              <p className="eyebrow section-label">Behind the website</p>
              <h2>
                A simple <em>blueprint.</em>
              </h2>
              <p className="modal-lead">
                The content, layout, and presentation live in separate places,
                so you can learn one part at a time.
              </p>
              <div className="detail-block">
                <p className="eyebrow">01 / Content</p>
                <h3>Your portfolio data</h3>
                <p>
                  Edit <code>src/data/portfolio.ts</code> to update services,
                  project contributions, education, experience, and contact
                  details. Your CV lives in{" "}
                  <code>public/Sesethu-Matyolo-CV.pdf</code>.
                </p>
              </div>
              <div className="detail-block">
                <p className="eyebrow">02 / Layout</p>
                <h3>The page sections</h3>
                <p>
                  <code>src/App.tsx</code> arranges the components in{" "}
                  <code>src/components/</code>. Start with <code>Hero.tsx</code>{" "}
                  for the title or <code>About.tsx</code> for the introduction.
                </p>
              </div>
              <div className="detail-block">
                <p className="eyebrow">03 / Design</p>
                <h3>Type, colour & movement</h3>
                <p>
                  <code>src/index.css</code> controls the typography, copper
                  engraving palette, jumping letter, and flowing toolkit.
                  Motion is reduced automatically when requested by the
                  visitor.
                </p>
              </div>
              <div className="detail-block">
                <p className="eyebrow">04 / Your photo</p>
                <h3>Add your own portrait in VS Code</h3>
                <p>
                  Put your photo at <code>src/assets/sesethu-portrait.png</code>,
                  then add it in <code>src/components/About.tsx</code> with an{" "}
                  <code>&lt;img&gt;</code> inside the About section. Commit and
                  push in GitHub Desktop or VS Code — no photo is bundled with
                  this starter.
                </p>
              </div>
              <div className="detail-block">
                <p className="eyebrow">05 / Publish for free</p>
                <h3>Vercel or HubSpot</h3>
                <p>
                  <strong>Vercel (easiest):</strong> push this folder to a new
                  GitHub repository, sign in at vercel.com with GitHub, import
                  the repo, set build command <code>npm run build</code> and
                  output directory <code>dist</code>. You get a free
                  *.vercel.app URL with HTTPS and auto-deploys on every push.
                </p>
                <p>
                  <strong>HubSpot:</strong> build here with{" "}
                  <code>npm run build</code>, then in HubSpot go to{" "}
                  <em>Marketing → Files</em>, upload everything in{" "}
                  <code>dist/</code> (images, CV, fonts) and note their file
                  URLs, then create a landing page and paste{" "}
                  <code>dist/index.html</code> into a custom HTML module, fixing
                  asset paths to the HubSpot file URLs. HubSpot CMS Starter and
                  above can host custom pages this way.
                </p>
                <a
                  className="text-action"
                  href="https://vercel.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  vercel.com <Rocket size={15} />
                </a>
              </div>
            </div>
          )}
        </Modal>
      )}
    </>
  );
}
