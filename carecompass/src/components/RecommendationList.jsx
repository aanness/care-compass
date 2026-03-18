import { theme } from "../styles/theme";
import FilterBar from "./FilterBar";
import RecommendationCard from "./RecommendationCard";
import PatientSummary from "./PatientSummary";
import RiskBanner from "./RiskBanner";
import EmptyState from "./EmptyState";

export default function RecommendationList({
  results,
  profile,
  filter,
  onFilterChange,
  counts,
  resultsRef,
}) {
  const filtered =
    filter === "all"
      ? results
      : results.filter((r) => r._category === filter);

  return (
    <section
      ref={resultsRef}
      aria-label="Recommendations"
      aria-live="polite"
      style={{ marginTop: 32 }}
    >
      {/* Section heading + count */}
      <div
        style={{
          display:        "flex",
          alignItems:     "baseline",
          justifyContent: "space-between",
          flexWrap:       "wrap",
          gap:            8,
          marginBottom:   16,
        }}
      >
        <h2
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize:   "1.5rem",
            fontWeight: 400,
            color:      theme.navy,
            animation:  "fadeUp 0.4s ease both",
          }}
        >
          Your Recommendations
        </h2>
        <span style={{ fontSize: "0.82rem", color: theme.muted, animation: "fadeIn 0.5s ease both" }}>
          {filtered.length} of {results.length} shown
        </span>
      </div>

      <PatientSummary age={profile.age} sex={profile.sex} pregnant={profile.pregnant} />
      <RiskBanner age={profile.age} />
      <FilterBar active={filter} onChange={onFilterChange} counts={counts} />

      {filtered.length === 0 ? (
        <EmptyState filtered={filter !== "all"} />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {filtered.map((topic, i) => (
            <RecommendationCard key={topic.Id || i} topic={topic} index={i} />
          ))}
        </div>
      )}

      {/* Attribution footer */}
      <p
        style={{
          marginTop:  28,
          fontSize:   "0.78rem",
          color:      theme.muted,
          textAlign:  "center",
          lineHeight: 1.5,
          animation:  "fadeIn 0.6s ease both",
          animationDelay: "0.3s",
          opacity:    0,
          animationFillMode: "forwards",
        }}
      >
        Data provided by{" "}
        <a
          href="https://odphp.health.gov/myhealthfinder"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: theme.teal, textDecoration: "none" }}
        >
          ODPHP MyHealthFinder
        </a>
        . This tool is for informational purposes only. Consult your healthcare
        provider for personalized medical advice.
      </p>
    </section>
  );
}
