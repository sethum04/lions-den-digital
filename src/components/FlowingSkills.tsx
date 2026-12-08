import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { tools } from "../data/portfolio";

export function FlowingSkills({ onSkill }: { onSkill: (id: string) => void }) {
  const [paused, setPaused] = useState(false);
  return (
    <div
      className={`toolkit-stream ${paused ? "stream-paused" : ""}`}
      aria-label="My technical toolkit"
    >
      <div className="stream-viewport">
        <div className="stream-track">
          {[0, 1, 2, 3].map((copy) => (
            <div
              className="stream-group"
              key={copy}
              aria-hidden={copy > 0 || undefined}
            >
              {tools.map((tool) => (
                <div className="stream-item" key={tool.name}>
                  <button
                    onClick={() => onSkill(tool.service)}
                    tabIndex={copy ? -1 : 0}
                    aria-label={`Explore ${tool.name} services`}
                  >
                    {tool.name}
                  </button>
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 0v16M0 8h16M2.35 2.35l11.3 11.3m0-11.3-11.3 11.3"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                  </svg>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        className="stream-toggle"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Resume flowing skills" : "Pause flowing skills"}
        aria-pressed={paused}
      >
        {paused ? <Play size={12} /> : <Pause size={12} />}
      </button>
    </div>
  );
}
