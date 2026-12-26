import { marqueeSkills } from '../data/content';

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {marqueeSkills.map((skill) => (
        <span className="marquee-item" key={skill}>
          <span className="marquee-skill">{skill}</span>
          <span className="marquee-star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export function CapabilitiesMarquee() {
  return (
    <section className="capability-marquee" aria-label="能力关键词">
      <ul className="sr-only">
        {marqueeSkills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <div className="marquee-track" aria-hidden="true">
        <MarqueeGroup />
        <MarqueeGroup />
        <MarqueeGroup />
        <MarqueeGroup hidden />
        <MarqueeGroup hidden />
        <MarqueeGroup hidden />
      </div>
    </section>
  );
}
