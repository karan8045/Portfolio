import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";
import { Navigation } from "@/components/Navigation";

export default function AboutPage() {
  const { identity, navigation, about, expertise, journey } = portfolioConfig;

  return (
    <>
      <Navigation
        brandName={identity.fullName}
        links={navigation.links}
        ctaLabel={navigation.ctaLabel}
        ctaHref={navigation.ctaHref}
        isSubpage
      />
      <main id="main" className="subpage-shell">
        <a className="text-link" href="/">
          <ArrowLeft size={14} /> Back to home
        </a>

        <div style={{ marginTop: 32 }}>
          <span className="eyebrow">01 / ABOUT &amp; STORY</span>
          <h1>
            {about.headingLines[0]} {about.headingLines[1]}{" "}
            <em>{about.headingEmphasis}</em>
          </h1>
          <p className="subpage-lead">{about.lead}</p>
        </div>

        <section id="section-1" className="case-section">
          <h2>Background</h2>
          <div style={{ display: "grid", gap: 18 }}>
            {about.longBio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        <section id="capabilities" className="case-section">
          <h2>Capabilities &amp; Tools</h2>
          <div style={{ display: "grid", gap: 28, marginTop: 20 }}>
            {expertise.disciplines.map((d) => (
              <article key={d.label}>
                <span className="eyebrow">{d.label}</span>
                <h3 style={{ fontSize: 28, margin: "8px 0" }}>{d.title}</h3>
                <p style={{ marginBottom: 8 }}>{d.description}</p>
                <p style={{ fontSize: 13, color: "var(--text)" }}>
                  Stack: {d.tools}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section">
          <h2>Timeline</h2>
          <div className="timeline" style={{ marginTop: 24 }}>
            {journey.stops.map((s) => (
              <article key={s.period}>
                <span>{s.period}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </article>
            ))}
          </div>
        </section>

        <div style={{ marginTop: 40 }}>
          <a className="pill-link" href="/work">
            Explore selected work <ArrowUpRight size={15} />
          </a>
        </div>
      </main>
    </>
  );
}
