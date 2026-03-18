import { useState } from "react";
import { theme } from "../styles/theme";
import { CATEGORIES } from "../constants/categories";
import { resolveUrl } from "../utils/healthUtils";

export default function RecommendationCard({ topic, index }) {
  const [expanded, setExpanded] = useState(false);

  const cat     = CATEGORIES[topic._category] || CATEGORIES.lifestyle;
  const descId  = `desc-${topic.Id || index}`;

  const cleanHtml = (html = "") =>
    html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

  const description = cleanHtml(
    topic.MyHFDescription ||
    topic.Sections?.section?.[0]?.Description ||
    ""
  );
  const shortDesc = description.slice(0, 160);

  return (
    <article
      aria-labelledby={`card-title-${index}`}
      style={{
        background:   theme.white,
        borderRadius: 14,
        border:       "1px solid rgba(11,31,58,0.08)",
        padding:      "20px 22px",
        transition:   "box-shadow 0.2s, transform 0.2s",
        animation:    "fadeUp 0.45s ease both",
        animationDelay: `${0.05 * index}s`,
        opacity:      0,
        animationFillMode: "forwards",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 20px rgba(11,31,58,0.1), 0 1px 4px rgba(11,31,58,0.06)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Card header row */}
      <div
        style={{
          display:        "flex",
          alignItems:     "flex-start",
          justifyContent: "space-between",
          gap:            12,
          marginBottom:   description ? 10 : 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          <span aria-hidden="true" style={{ fontSize: 22, lineHeight: 1, marginTop: 2, flexShrink: 0 }}>
            {cat.icon}
          </span>
          <div>
            <h3
              id={`card-title-${index}`}
              style={{
                fontSize:   "1rem",
                fontWeight: 600,
                color:      theme.navy,
                lineHeight: 1.3,
                marginBottom: 4,
              }}
            >
              {topic.Title}
            </h3>
            <span
              style={{
                display:       "inline-block",
                fontSize:      "0.7rem",
                fontWeight:    600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color:         cat.color,
                background:    `${cat.color}18`,
                padding:       "2px 9px",
                borderRadius:  999,
              }}
              aria-label={`Category: ${cat.label}`}
            >
              {cat.label}
            </span>
          </div>
        </div>

        {/* Learn more link */}
        <a
          href={resolveUrl(topic.Title)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Learn more about ${topic.Title} on health.gov (opens in new tab)`}
          onClick={(e) => e.stopPropagation()}
          style={{
            color:          theme.teal,
            fontSize:       "0.78rem",
            fontWeight:     500,
            whiteSpace:     "nowrap",
            textDecoration: "none",
            padding:        "4px 10px",
            border:         `1px solid ${theme.teal}`,
            borderRadius:   6,
            flexShrink:     0,
            transition:     "all 0.15s",
          }}
          onMouseEnter={(e) => { e.target.style.background = theme.teal; e.target.style.color = "white"; }}
          onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = theme.teal; }}
        >
          Learn →
        </a>
      </div>

      {/* Description */}
      {description && (
        <div>
          <p
            id={descId}
            style={{ fontSize: "0.88rem", color: theme.slate, lineHeight: 1.65, marginTop: 8 }}
          >
            {expanded ? description : shortDesc}
            {!expanded && description.length > 160 && "…"}
          </p>
          {description.length > 160 && (
            <button
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
              aria-controls={descId}
              style={{
                background: "none",
                border:     "none",
                color:      theme.teal,
                cursor:     "pointer",
                fontSize:   "0.8rem",
                fontWeight: 500,
                padding:    "4px 0",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {expanded ? "Show less ↑" : "Read more ↓"}
            </button>
          )}
        </div>
      )}
    </article>
  );
}
