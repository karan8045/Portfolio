"use client";

import { useState } from "react";
import { ArrowUpRight, Instagram, Linkedin, Play, X, Youtube } from "lucide-react";
import { SignalText } from "./SignalText";
import type { PortfolioConfig, VideoItem } from "@/config/portfolio.config";

function VideoCard({ video }: { video: VideoItem }) {
  const [playing, setPlaying] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <article className="film-card">
      <div className="film-screen">
        {playing ? (
          <>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
              title={video.subtitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <button
              type="button"
              className="film-close"
              onClick={() => setPlaying(false)}
              aria-label={`Close ${video.title}`}
            >
              <X size={18} />
            </button>
          </>
        ) : (
          <button
            type="button"
            className="film-play"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${video.title}`}
          >
            {!imgError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                alt={video.subtitle}
                loading="lazy"
                onError={() => setImgError(true)}
              />
            ) : (
              <span className="film-image-fallback">{video.title}</span>
            )}
            <span className="film-play-icon">
              <Play size={23} fill="currentColor" />
            </span>
            <span className="film-channel">{video.category}</span>
          </button>
        )}
      </div>

      <div className="film-caption">
        <span className="eyebrow">
          {video.channel} / {video.role}
        </span>
        <h3>{video.title}</h3>
        <p>{video.subtitle}</p>
        <a
          href={`https://www.youtube.com/watch?v=${video.id}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Watch on YouTube <ArrowUpRight size={13} />
        </a>
      </div>
    </article>
  );
}

export function MediaShowcase({
  media,
}: {
  media: NonNullable<PortfolioConfig["media"]>;
}) {
  const [filter, setFilter] = useState(media.filters[0] ?? "All films");

  const visibleVideos = media.videos.filter((v) =>
    filter === media.filters[0] ? true : v.category === filter
  );

  return (
    <section id="content" className="media-showcase chapter solid-section">
      <div className="section-label">
        <span>
          <SignalText>
            {`${media.sectionNumber} / ${media.sectionTitle}`}
          </SignalText>
        </span>
        <span>{media.sectionTag}</span>
      </div>

      <div className="media-heading" data-editorial-reveal="true">
        <div>
          <h2>
            {media.headingLine}
            <br />
            <em>{media.headingEmphasis}</em>
          </h2>
        </div>
        <div>
          <p>{media.intro}</p>
          <a
            className="text-link"
            href={media.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {media.channelLabel} <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div className="media-controls">
        <div className="media-filters" role="group" aria-label="Filter videos">
          {media.filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <span className="eyebrow">
          {String(visibleVideos.length).padStart(2, "0")} SELECTED FILMS
        </span>
      </div>

      <div className="film-grid">
        {visibleVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>

      {media.spotlights.length > 0 && (
        <div className="social-editorial">
          <div className="social-intro" data-editorial-reveal="true">
            <span className="eyebrow">THE CONVERSATION CONTINUES</span>
            <h3>
              Different formats.
              <br />
              <em>The same curiosity.</em>
            </h3>
          </div>

          <div className="social-feature">
            {media.spotlights.map((card) => (
              <a
                key={card.eyebrow}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {card.platform === "instagram" ? (
                  <Instagram size={18} />
                ) : (
                  <Linkedin size={18} />
                )}
                <span className="eyebrow">{card.eyebrow}</span>
                <h4>
                  {card.headingPrefix}
                  <br />
                  <em>{card.headingEmphasis}</em>
                </h4>
                <p>{card.description}</p>
                <span className="social-action">
                  {card.ctaLabel} <ArrowUpRight size={14} />
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      {media.footerBarLabel && media.footerBarUrl && (
        <a
          className="media-channel-link"
          href={media.footerBarUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Youtube size={18} />
          <span>{media.footerBarLabel}</span>
          <ArrowUpRight size={16} />
        </a>
      )}
    </section>
  );
}
