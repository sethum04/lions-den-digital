import { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Hero() {
  const [hop, setHop] = useState(0);
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-paper" aria-hidden="true" />
      <div className="hero-art" aria-hidden="true">
        <img src="/images/lion-etching.webp" fetchPriority="high" alt="" />
      </div>
      <div className="page-width hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="label-rule" />
            Personal portfolio
          </p>
          <h1 id="hero-title" aria-label="Lions Den Digital">
            <span className="title-line">
              L
              <button
                className="jump-letter"
                onClick={() => setHop(hop + 1)}
                aria-label="Replay the jumping i"
                title="Make the i jump"
              >
                <span key={hop} className="jump-glyph">
                  i
                </span>
              </button>
              ons Den
            </span>
            <em>
              Digital<span className="title-stop">.</span>
            </em>
          </h1>
          <p className="hero-intro">
            I'm <strong>Sesethu Matyolo</strong>, a BA Information Systems
            graduate building websites and practical data solutions.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#work">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a className="hero-secondary" href="#about">
              About me <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
