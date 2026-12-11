import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";
import { Experience } from "@/components/Experience";
import { Navigation } from "@/components/Navigation";
import { SignalText } from "@/components/SignalText";
import { SignalExplorer } from "@/components/SignalExplorer";
import { ExpertiseAccordion } from "@/components/ExpertiseAccordion";
import { MediaShowcase } from "@/components/MediaShowcase";
import { ProjectVisual } from "@/components/ProjectVisual";

export default function HomePage() {
  const {
    identity,
    navigation,
    proofStrip,
    about,
    work,
    expertise,
    impact,
    media,
    speaking,
    journey,
    contact,
  } = portfolioConfig;

  return (
    <>
      <Experience portraitImage={identity.portraitImage} />
      <Navigation
        brandName={identity.fullName}
        links={navigation.links}
        ctaLabel={navigation.ctaLabel}
        ctaHref={navigation.ctaHref}
      />

      <main id="main">
        {/* HERO */}
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-topline">
            <span>
              <i className="live-dot" />
              {identity.roleTriplet}
            </span>
            <span>{identity.locationBadge}</span>
          </div>

          <div className="hero-content">
            <span className="hero-kicker">
              <SignalText>{identity.heroKicker}</SignalText>
            </span>
            <h1>
              <span className="line-mask">
                <span className="reveal-line">
                  {identity.firstName} <em>{identity.lastName}</em>
                </span>
              </span>
            </h1>
            <div className="hero-description">
              <p>{identity.heroSubtitle}</p>
              <div className="hero-actions">
                <a className="pill-link" href="#work">
                  <SignalText>Explore my work</SignalText>
                  <ArrowDown size={15} />
                </a>
                <a className="text-link" href="#contact">
                  <SignalText>Start a conversation</SignalText>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>

          <div className="hero-side-note">
            <span>{identity.sideLabel}</span>
            <span>
              {identity.sidePillars[0]}
              <br />
              {identity.sidePillars[1]}
              <br />
              {identity.sidePillars[2]}
            </span>
          </div>

          <div className="hero-bottom">
            <a href="#about">
              <span className="scroll-line" />
              SCROLL TO DISCOVER
              <ArrowDown size={12} />
            </a>
            <span>{identity.sinceText}</span>
            <span className="hero-edition">{identity.editionText}</span>
          </div>
        </section>

        {/* PROOF STRIP */}
        <section className="proof-strip" aria-label="Career highlights">
          {proofStrip.metrics.map((metric) => (
            <div key={metric.label}>
              <strong>
                {metric.value}
                {metric.suffix && <span>{metric.suffix}</span>}
              </strong>
              <p>{metric.label}</p>
            </div>
          ))}
          <a href={proofStrip.calloutHref}>
            <span>{proofStrip.calloutLabel}</span>
            <ArrowUpRight size={16} />
          </a>
        </section>

        {/* 01 / ABOUT */}
        <section id="about" className="about chapter solid-section">
          <div className="section-label">
            <span>{`${about.sectionNumber} / ${about.sectionTitle}`}</span>
            <span>{about.sectionTag}</span>
          </div>

          <div className="about-grid">
            <div className="about-copy" data-reveal="true">
              <h2>
                {about.headingLines[0]}
                <br />
                {about.headingLines[1]}
                <br />
                <em>{about.headingEmphasis}</em>
              </h2>
              <p className="lead">{about.lead}</p>
              <p>
                {about.bodyPrefix}
                <strong className="copy-highlight">{about.bodyHighlight}</strong>
              </p>
              <a className="text-link" href={about.storyHref}>
                {about.storyLinkLabel} <ArrowUpRight size={14} />
              </a>
              <div className="identity-notes">
                {about.notes.map((note) => (
                  <span key={note}>{note}</span>
                ))}
              </div>
            </div>

            <SignalExplorer
              items={about.perspectives}
              eyebrow="THREE DISCIPLINES. ONE PERSPECTIVE."
              ariaLabel="Explore my disciplines"
              variant="about"
              initialIndex={0}
            />
          </div>
        </section>

        {/* 02 / SELECTED WORK */}
        <section id="work" className="selected-work chapter solid-section">
          <div className="section-label">
            <span>
              <SignalText>{`${work.sectionNumber} / ${work.sectionTitle}`}</SignalText>
            </span>
            <span>{work.sectionTag}</span>
          </div>

          <div className="selected-heading" data-editorial-reveal="true">
            <h2>
              {work.headingLine}
              <br />
              <em>{work.headingEmphasis}</em>
            </h2>
            <p>{work.intro}</p>
          </div>

          <div className="work-gallery">
            {work.featuredProjects.map((project, index) => (
              <article
                key={project.slug}
                className={`work-piece ${
                  index === 0 || project.featured ? "work-piece-featured" : ""
                }`}
              >
                <a className="work-artwork" href={`/work/${project.slug}`}>
                  {project.externalLabel && (
                    <div className="work-browser-bar">
                      <span className="work-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span>{project.externalLabel} ↗</span>
                    </div>
                  )}

                  <div className="work-visual-frame">
                    <ProjectVisual
                      slug={project.slug}
                      title={project.title}
                      image={project.image}
                      imageAlt={project.imageAlt}
                    />
                  </div>

                  <div className="work-artwork-footer">
                    <span>{project.badgeText ?? project.category}</span>
                    <span className="work-artwork-arrow" aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </a>

                <div className="work-caption">
                  <div>
                    <span className="work-number">{project.number}</span>
                    <span className="eyebrow">{project.category}</span>
                  </div>
                  <h3>
                    <a href={`/work/${project.slug}`}>{project.title}</a>
                  </h3>
                  <p>{project.summary}</p>
                  <a className="text-link" href={`/work/${project.slug}`}>
                    Explore the story <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="work-more" data-editorial-reveal="true">
            <span className="eyebrow">MORE WAYS I BUILD</span>
            {work.moreProjects.map((item) => (
              <div key={item.slug} className="work-more-item">
                <a className="work-more-main" href={`/work/${item.slug}`}>
                  <span>
                    <small>{`${item.number} / ${item.category}`}</small>
                    <span className="work-more-title">
                      {item.title}{" "}
                      {item.emphasis && <em>{item.emphasis}</em>}
                    </span>
                    <span className="work-more-summary">{item.overview}</span>
                  </span>
                </a>
                <div className="work-more-actions">
                  {item.externalUrl && (
                    <a
                      className="pill-link work-more-btn"
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.externalLabel ?? "Visit"} <ArrowUpRight size={14} />
                    </a>
                  )}
                  <a
                    className="work-more-notes"
                    href={`/work/${item.slug}`}
                    aria-label={`View ${item.title} details`}
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            ))}

            {(() => {
              const detailedItem = work.moreProjects.find((p) => p.detailsTitle);
              if (!detailedItem) return null;
              return (
                <details>
                  <summary>
                    <span>{detailedItem.detailsTitle}</span>
                    <span aria-hidden="true">+</span>
                  </summary>
                  <div className="workbench-detail">
                    <p>{detailedItem.detailsCopy}</p>
                    <a
                      className="text-link"
                      href={`/work/${detailedItem.slug}`}
                    >
                      Read the engineering notes <ArrowUpRight size={14} />
                    </a>
                  </div>
                </details>
              );
            })()}

            <a className="all-work-link" href="/work">
              {work.allWorkLabel} <ArrowRight size={16} />
            </a>
          </div>
        </section>

        {/* CHAPTER INDEX STRIP */}
        <div className="chapter-index solid-section">
          {work.chapterIndexLinks.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label} ↗
            </a>
          ))}
        </div>

        {/* 03 / HOW I THINK & WORK */}
        <section className="expertise chapter solid-section" id="expertise">
          <div className="section-label">
            <span>{`${expertise.sectionNumber} / ${expertise.sectionTitle}`}</span>
            <span>{expertise.sectionTag}</span>
          </div>

          <ExpertiseAccordion
            headingLine={expertise.headingLine}
            headingEmphasis={expertise.headingEmphasis}
            subtitle={expertise.subtitle}
            disciplines={expertise.disciplines}
          />
        </section>

        {/* 04 / IMPACT STAGE */}
        <section id="impact" className="impact-stage chapter">
          <div className="impact-stage-content">
            <div className="section-label">
              <span>
                <SignalText>{`${impact.sectionNumber} / ${impact.sectionTitle}`}</SignalText>
              </span>
              <span>{impact.sectionTag}</span>
            </div>

            <div className="impact-title" data-editorial-reveal="true">
              <h2>
                {impact.headingLine}
                <br />
                <em>{impact.headingEmphasis}</em>
              </h2>
              <p>{impact.subtitle}</p>
            </div>

            <div className="impact-lead" data-editorial-reveal="true">
              <div className="impact-value">
                <span>{impact.leadMetric.value}</span>
                <em>{impact.leadMetric.suffix}</em>
              </div>
              <div className="impact-context">
                <h3>{impact.leadMetric.title}</h3>
                <p>{impact.leadMetric.description}</p>
                <a className="text-link" href={impact.leadMetric.href}>
                  {impact.leadMetric.linkLabel} <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="impact-pair">
              {impact.secondaryMetrics.map((m) => (
                <div key={m.title} data-editorial-reveal="true">
                  <strong>
                    {m.value}
                    <em>{m.suffix}</em>
                  </strong>
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                </div>
              ))}

              <div className="impact-principle" data-editorial-reveal="true">
                <span className="eyebrow">{impact.commonThread.label}</span>
                <p>
                  {impact.commonThread.lines[0]}
                  <br />
                  {impact.commonThread.lines[1]}
                  <br />
                  <em>{impact.commonThread.emphasis}</em>
                </p>
              </div>
            </div>

            <div className="brand-story" data-editorial-reveal="true">
              <div className="brand-story-heading">
                <span className="eyebrow">{impact.storyBlock.eyebrow}</span>
                <h3>
                  {impact.storyBlock.headingLine}
                  <br />
                  <em>{impact.storyBlock.headingEmphasis}</em>
                </h3>
                <p>
                  {impact.storyBlock.copyPrefix}
                  <strong className="copy-highlight">
                    {impact.storyBlock.copyHighlight}
                  </strong>
                  {impact.storyBlock.copySuffix}
                </p>
                <a className="text-link" href={impact.storyBlock.href}>
                  {impact.storyBlock.linkLabel} <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="brand-milestones">
                {impact.storyBlock.milestones.map((ms) => (
                  <div key={ms.year}>
                    <span>{ms.year}</span>
                    <p>
                      <b>{ms.headline}</b> {ms.copy}
                    </p>
                    {ms.linkLabel && ms.linkHref && (
                      <a
                        className="text-link"
                        href={ms.linkHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {ms.linkLabel} <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <SignalExplorer
              items={impact.perspectives}
              eyebrow="HOW THE IMPACT TRAVELS"
              ariaLabel="Explore how impact travels"
              variant="impact"
              initialIndex={1}
            />

            {impact.reachStrip && (
              <div className="reach-strip">
                <div className="reach-intro">
                  <span className="eyebrow">{impact.reachStrip.eyebrow}</span>
                  <p>{impact.reachStrip.intro}</p>
                </div>
                {impact.reachStrip.stats.map((s) => (
                  <div key={s.label}>
                    <strong>
                      {s.value}
                      <em>{s.suffix}</em>
                    </strong>
                    <p>{s.label}</p>
                  </div>
                ))}
                <p className="reach-attribution">
                  {impact.reachStrip.disclaimer}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* 05 / MEDIA & CONTENT */}
        {media?.enabled && <MediaShowcase media={media} />}

        {/* 06 / SPEAKING */}
        {speaking?.enabled && (
          <section id="speaking" className="voice chapter solid-section">
            <div className="section-label">
              <span>{`${speaking.sectionNumber} / ${speaking.sectionTitle}`}</span>
              <span>{speaking.sectionTag}</span>
            </div>

            <div className="stage-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="stage-image"
                src={speaking.stageImage}
                alt={speaking.stageAlt}
                loading="lazy"
              />
              <div className="stage-shade" />
              <div className="stage-copy">
                <span className="eyebrow">{speaking.eyebrow}</span>
                <h2>
                  {speaking.headingLine}
                  <em>{speaking.headingEmphasis}</em>
                </h2>
                <a className="pill-link" href={speaking.ctaHref}>
                  {speaking.ctaLabel} <ArrowUpRight size={15} />
                </a>
              </div>
              <span className="stage-footnote">{speaking.footnote}</span>
            </div>

            <div className="voice-grid">
              <div>
                <h3>{speaking.subheading}</h3>
                <p>{speaking.description}</p>
                <div className="speaking-topics">
                  {speaking.topics.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
              </div>

              <div className="content-list">
                {speaking.featuredLinks.map((item) => (
                  <a key={item.title} href={item.href}>
                    <span>
                      <small>{item.eyebrow}</small>
                      {item.title}
                    </span>
                    <ArrowUpRight size={16} />
                  </a>
                ))}
                {speaking.contextNote && (
                  <p className="content-context">{speaking.contextNote}</p>
                )}
              </div>
            </div>
          </section>
        )}

        {/* INTERLUDE / JOURNEY */}
        <section id="journey" className="journey chapter solid-section">
          <div className="section-label">
            <span>{journey.eyebrowLeft}</span>
            <span>{journey.eyebrowRight}</span>
          </div>

          <div className="journey-grid">
            <h2 data-reveal="true">
              {journey.headingLine}
              <br />
              <em>{journey.headingEmphasis}</em>
            </h2>

            <div className="timeline">
              {journey.stops.map((stop) => (
                <article key={stop.period} data-reveal="true">
                  <span>{stop.period}</span>
                  <h3>{stop.title}</h3>
                  <p>{stop.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT & FOOTER */}
        <section id="contact" className="contact chapter">
          <div className="section-label">
            <span>{`${contact.sectionNumber} / ${contact.sectionTitle}`}</span>
            <span>{contact.sectionTag}</span>
          </div>

          <div className="contact-inner" data-reveal="true">
            <span className="availability">
              <i />
              {contact.availabilityLabel}
            </span>
            <h2>
              {contact.headingLine}
              <em>{contact.headingEmphasis}</em>
            </h2>
            <a className="contact-cta" href={contact.ctaHref}>
              {contact.ctaLabel} <ArrowUpRight size={22} />
            </a>
            <p>{contact.note}</p>
          </div>

          <footer>
            <a className="footer-name" href="#top">
              {identity.fullName}
              <span>.</span>
            </a>

            <div className="socials">
              {contact.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>

            <a href="#top" className="back-top" aria-label="Back to top">
              <ArrowUp size={16} />
            </a>

            <div className="footer-bottom">
              <span>
                © {identity.copyrightYear} {identity.fullName.toUpperCase()}
              </span>
              <span>{identity.footerTagline}</span>
              <span>{identity.footerOrigin}</span>
            </div>
          </footer>
        </section>
      </main>
    </>
  );
}
