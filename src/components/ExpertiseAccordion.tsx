"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { SignalText } from "./SignalText";
import type { DisciplineItem } from "@/config/portfolio.config";

interface ExpertiseAccordionProps {
  headingLine: string;
  headingEmphasis: string;
  subtitle: string;
  disciplines: DisciplineItem[];
}

export function ExpertiseAccordion({
  headingLine,
  headingEmphasis,
  subtitle,
  disciplines,
}: ExpertiseAccordionProps) {
  const [expanded, setExpanded] = useState<number | null>(0);
  const active = disciplines[expanded ?? 0];

  return (
    <div className="expertise-grid expertise-studio">
      <div className="expertise-intro">
        <h2>
          {headingLine}
          <br />
          <em>{headingEmphasis}</em>
        </h2>
        <p className="muted">{subtitle}</p>

        <div className="thinking-path" aria-live="polite">
          <span className="eyebrow">
            <SignalText>{active.pathName}</SignalText>
          </span>
          <ol key={active.pathName}>
            {active.stages.map((stage, idx) => (
              <li key={stage} style={{ animationDelay: `${70 * idx}ms` }}>
                <span>0{idx + 1}</span>
                {stage}
              </li>
            ))}
          </ol>
          <a href={active.href} className="text-link">
            {active.linkLabel} ↗
          </a>
        </div>
      </div>

      <div className="expertise-list">
        {disciplines.map((item, idx) => {
          const isOpen = expanded === idx;
          return (
            <article
              key={item.title}
              className={`expertise-item ${isOpen ? "expanded" : ""}`}
            >
              <h3>
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`expertise-${idx}`}
                >
                  <span>
                    <small className="eyebrow">
                      <SignalText>{item.label}</SignalText>
                    </small>
                    {item.title}
                  </span>
                  {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </button>
              </h3>

              <div
                id={`expertise-${idx}`}
                hidden={!isOpen}
                className="expertise-body"
              >
                <p>{item.description}</p>
                <p className="strengths">{item.strengths}</p>
                <a href="/about#capabilities" className="expertise-depth">
                  Background &amp; full capabilities ↗
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
