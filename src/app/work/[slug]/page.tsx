import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";
import { Navigation } from "@/components/Navigation";
import { ProjectVisual } from "@/components/ProjectVisual";

export function generateStaticParams() {
  return [
    ...portfolioConfig.work.featuredProjects.map((p) => ({ slug: p.slug })),
    ...portfolioConfig.work.moreProjects.map((p) => ({ slug: p.slug })),
  ];
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { identity, navigation, work } = portfolioConfig;

  const featured = work.featuredProjects.find((p) => p.slug === slug);
  const compact = work.moreProjects.find((p) => p.slug === slug);

  if (!featured && !compact) {
    notFound();
  }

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
        <a className="text-link" href="/work">
          <ArrowLeft size={14} /> All work
        </a>

        {featured ? (
          <>
            <div style={{ marginTop: 32 }}>
              <span className="eyebrow">
                {featured.number} / {featured.category}
              </span>
              <h1>{featured.title}</h1>
              <p className="subpage-lead">{featured.summary}</p>
              <div className="work-visual-frame" style={{ marginBottom: 28, border: "1px solid var(--border)" }}>
                <ProjectVisual
                  slug={featured.slug}
                  title={featured.title}
                  image={featured.image}
                  imageAlt={featured.imageAlt}
                />
              </div>
              {featured.externalUrl && (
                <a
                  className="pill-link"
                  href={featured.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {featured.externalLabel ?? "Visit project"}{" "}
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>

            <section className="case-section" style={{ marginTop: 40 }}>
              <h2>Role &amp; Timeline</h2>
              <p>
                {featured.caseStudy.role} · {featured.caseStudy.timeline}
              </p>
            </section>

            <section className="case-section">
              <h2>Overview</h2>
              <p>{featured.caseStudy.overview}</p>
            </section>

            <section className="case-section">
              <h2>Challenge</h2>
              <p>{featured.caseStudy.challenge}</p>
            </section>

            <section className="case-section">
              <h2>Solution</h2>
              <p>{featured.caseStudy.solution}</p>
            </section>

            <section className="case-section">
              <h2>Stack &amp; Outcomes</h2>
              <p style={{ marginBottom: 14 }}>
                Technologies: {featured.caseStudy.stack.join(" · ")}
              </p>
              <ul>
                {featured.caseStudy.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </section>
          </>
        ) : (
          compact && (
            <>
              <div style={{ marginTop: 32 }}>
                <span className="eyebrow">
                  {compact.number} / {compact.category}
                </span>
                <h1>
                  {compact.title}{" "}
                  {compact.emphasis && <em>{compact.emphasis}</em>}
                </h1>
                <p className="subpage-lead">{compact.overview}</p>
                {compact.externalUrl && (
                  <a
                    className="pill-link"
                    href={compact.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {compact.externalLabel ?? "Visit project"}{" "}
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
              {compact.detailsCopy && (
                <section className="case-section">
                  <h2>Engineering Notes</h2>
                  <p>{compact.detailsCopy}</p>
                </section>
              )}
              <section className="case-section">
                <h2>Stack</h2>
                <p>{compact.stack.join(" · ")}</p>
              </section>
            </>
          )
        )}
      </main>
    </>
  );
}
