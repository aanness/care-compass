import { theme } from "../styles/theme";
import { CATEGORIES } from "../constants/categories";

export default function FilterBar({ active, onChange, counts }) {
  return (
    <nav
      aria-label="Filter recommendations by category"
      style={{
        display:    "flex",
        gap:        8,
        flexWrap:   "wrap",
        marginBottom: 20,
        animation:  "fadeUp 0.4s ease both",
        animationDelay: "0.1s",
        opacity:    0,
        animationFillMode: "forwards",
      }}
    >
      {Object.entries(CATEGORIES).map(([key, cat]) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            aria-pressed={isActive}
            aria-label={`Filter by ${cat.label}${counts[key] ? `, ${counts[key]} items` : ""}`}
            style={{
              padding:    "7px 16px",
              borderRadius: 999,
              border:     isActive
                ? `1.5px solid ${theme.teal}`
                : "1.5px solid rgba(11,31,58,0.12)",
              background: isActive ? theme.tealGhost : theme.white,
              color:      isActive ? theme.teal : theme.slate,
              fontFamily: "'DM Sans', sans-serif",
              fontSize:   "0.83rem",
              fontWeight: isActive ? 600 : 400,
              cursor:     "pointer",
              transition: "all 0.18s",
              display:    "flex",
              alignItems: "center",
              gap:        5,
              whiteSpace: "nowrap",
            }}
          >
            <span aria-hidden="true">{cat.icon}</span>
            {cat.label}
            {counts[key] != null && (
              <span
                style={{
                  background:  isActive ? theme.teal : "rgba(11,31,58,0.08)",
                  color:       isActive ? theme.white : theme.slate,
                  borderRadius: 999,
                  padding:     "1px 7px",
                  fontSize:    "0.72rem",
                  fontWeight:  600,
                  minWidth:    22,
                  textAlign:   "center",
                }}
              >
                {counts[key]}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
