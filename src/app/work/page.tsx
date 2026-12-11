import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";
import { Navigation } from "@/components/Navigation";

export default function WorkIndexPage() {
  const { identity, navigation, work } = portfolioConfig;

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
          <span className="eyebrow">02 / ALL WORK</span>
          <h1>
            {work.headingLine} <em>{work.headingEmphasis}</em>
          </h1>
          <p className="subpage-lead">{work.intro}</p>
        </div>

        <section className="case-section">
          <h2>Featured Projects</h2>
          <div style={{ display: "grid", gap: 28, marginTop: 20 }}>
            {work.featuredProjects.map((p) => (
              <article
                key={p.slug}
                style={{
                  padding: 24,
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                }}
              >
                <span className="eyebrow">
                  {p.number} / {p.category}
                </span>
                <h3 style={{ fontSize: 30, margin: "10px 0" }}>{p.title}</h3>
                <p style={{ marginBottom: 16 }}>{p.summary}</p>
                <a className="text-link" href={`/work/${p.slug}`}>
                  Read case study <ArrowUpRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section">
          <h2>Additional Explorations</h2>
          <div style={{ display: "grid", gap: 20, marginTop: 20 }}>
            {work.moreProjects.map((p) => (
              <article
                key={p.slug}
                style={{
                  padding: 20,
                  border: "1px solid var(--border)",
                }}
              >
                <span className="eyebrow">
                  {p.number} / {p.category}
                </span>
                <h3 style={{ fontSize: 24, margin: "8px 0" }}>
                  {p.title} {p.emphasis && <em>{p.emphasis}</em>}
                </h3>
                <p style={{ marginBottom: 12 }}>{p.overview}</p>
                <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
                  <a className="text-link" href={`/work/${p.slug}`}>
                    View notes <ArrowUpRight size={14} />
                  </a>
                  {p.externalUrl && (
                    <a
                      className="pill-link"
                      href={p.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {p.externalLabel ?? "Visit"} <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
