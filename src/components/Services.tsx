import { ArrowUpRight, Database, PanelsTopLeft, Table2 } from "lucide-react";
import { services, type Service } from "../data/portfolio";

const icons = [PanelsTopLeft, Database, Table2];
export function Services({ onSelect }: { onSelect: (item: Service) => void }) {
  return (
    <section id="services" className="services-section section-space">
      <div className="page-width">
        <p className="eyebrow section-label">
          <span className="label-rule" />
          02 / Services
        </p>
        <div className="section-heading">
          <h2>
            What I <em>do.</em>
          </h2>
          <p>
            A focused set of services for the web,
            <br className="desktop-break" /> your databases, and your
            spreadsheets.
          </p>
        </div>
        <div className="service-list">
          {services.map((item, i) => {
            const Icon = icons[i];
            return (
              <button
                key={item.id}
                className="service-entry"
                onClick={() => onSelect(item)}
                aria-label={`View ${item.title} service`}
              >
                <span className="service-top">
                  <Icon size={28} strokeWidth={1.3} />
                  <span className="small-index">S / {item.number}</span>
                </span>
                <span className="service-title">{item.title}</span>
                <span className="service-summary">{item.summary}</span>
                <span className="service-bottom">
                  <span>{item.tools.join(" / ")}</span>
                  <ArrowUpRight size={17} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
