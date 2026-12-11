import { Check, FileText, Mic, Radio, ScanLine, ShieldAlert, X } from "lucide-react";

interface ProjectVisualProps {
  slug: string;
  title: string;
  image?: string;
  imageAlt?: string;
}

export function ProjectVisual({
  slug,
  title,
  image,
  imageAlt,
}: ProjectVisualProps) {
  if (slug === "attendly") {
    return (
      <div className="pv-shell pv-attendly" aria-label="Attendly attendance calculation preview">
        <div className="pv-attendly-card">
          <div className="pv-attendly-top">
            <span className="pv-mono-tag">OFFLINE CALCULATION · CONFIRMED CLASSES</span>
            <span className="pv-status-pill">0 INTERNET PERMISSIONS</span>
          </div>

          <div className="pv-attendly-main">
            <div>
              <span className="pv-subject-code">MATH-301 · REAL ANALYSIS</span>
              <div className="pv-ratio">
                <strong>18</strong> of <strong>25</strong> attended
              </div>
            </div>
            <div className="pv-percent-box">
              <strong>72%</strong>
              <span>today</span>
            </div>
          </div>

          <div className="pv-meter" aria-hidden="true">
            <div className="pv-meter-fill" style={{ width: "72%" }} />
            <div className="pv-meter-target" style={{ left: "75%" }}>
              <span>75%</span>
            </div>
          </div>

          <div className="pv-attendly-action">
            <span>Attend the next 3 to reach 75%</span>
            <span className="pv-chips">
              <span>Present</span>
              <span>Absent</span>
              <span className="pv-chip-muted">Cancelled ignored</span>
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "campuswhisper") {
    return (
      <div className="pv-shell pv-campuswhisper" aria-label="CampusWhisper two-phone concept preview">
        <div className="pv-cw-header">
          <span className="pv-concept-badge">Concept preview</span>
          <span className="pv-mono-tag">BLUETOOTH DISCOVERY · CONSENT-FIRST CHAT</span>
        </div>

        <div className="pv-phones">
          <div className="pv-phone">
            <div className="pv-phone-notch" aria-hidden="true" />
            <div className="pv-phone-bar">
              <Radio size={11} />
              <span>Nearby post</span>
            </div>
            <div className="pv-post-card">
              <span className="pv-post-meta">~18m away · Hostel block</span>
              <p>
                Wi-Fi dropped before the quiz upload—anyone still in the
                reading room?
              </p>
            </div>
            <div className="pv-phone-cta">Send chat request</div>
          </div>

          <div className="pv-phone pv-phone-right">
            <div className="pv-phone-notch" aria-hidden="true" />
            <div className="pv-phone-bar">
              <span>Chat request</span>
              <span className="pv-dot-accent" />
            </div>
            <div className="pv-post-card">
              <span className="pv-post-meta">From nearby student</span>
              <p>Can I message you about the reading room notes?</p>
            </div>
            <div className="pv-decision-row">
              <span className="pv-btn-accept">
                <Check size={11} />
                Accept
              </span>
              <span className="pv-btn-decline">
                <X size={11} />
                Decline
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "batchcheck") {
    const sampleBatch = "PCM-2409A";

    return (
      <div className="pv-shell pv-batchcheck" aria-label="BatchCheck three-step verification flow">
        <div className="pv-bc-grid">
          <div className="pv-bc-panel">
            <span className="pv-bc-step">
              <ScanLine size={12} />
              01 · Scan strip
            </span>
            <div className="pv-bc-body">
              <span className="pv-bc-label">Printed text via Gemini</span>
              <div className="pv-bc-strip">
                <span>B.NO.</span>
                <mark className="pv-batch-highlight">{sampleBatch}</mark>
                <span>EXP 08/27</span>
              </div>
            </div>
          </div>

          <div className="pv-bc-panel">
            <span className="pv-bc-step">
              <FileText size={12} />
              02 · Confirm batch number
            </span>
            <div className="pv-bc-body">
              <span className="pv-bc-label">User-editable before lookup</span>
              <div className="pv-bc-input">
                <mark className="pv-batch-highlight">{sampleBatch}</mark>
                <span className="pv-bc-verified">Verified</span>
              </div>
            </div>
          </div>

          <div className="pv-bc-panel">
            <span className="pv-bc-step">
              <ShieldAlert size={12} />
              03 · View alert source
            </span>
            <div className="pv-bc-body">
              <span className="pv-bc-label">CDSCO NSQ Alert · Demo list</span>
              <div className="pv-bc-result">
                <mark className="pv-batch-highlight">{sampleBatch}</mark>
                <span>Source list &amp; month shown</span>
              </div>
              <span className="pv-bc-audio">
                <Mic size={10} />
                Read aloud: HI / EN
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={image} alt={imageAlt ?? title} loading="lazy" />
    );
  }

  return <div className="work-visual-placeholder">{title}</div>;
}
