import { theme } from "../styles/theme";

export default function PatientSummary({ age, sex, pregnant }) {
  const chips = [
    { label: "Age",  value: `${age} years` },
    { label: "Sex",  value: sex.charAt(0).toUpperCase() + sex.slice(1) },
    ...(sex === "female"
      ? [{ label: "Pregnancy", value: pregnant === "yes" ? "Pregnant" : "Not pregnant" }]
      : []),
  ];

  return (
    <div
      style={{
        display:    "flex",
        gap:        10,
        flexWrap:   "wrap",
        marginBottom: 20,
        animation:  "fadeUp 0.4s ease both",
        animationDelay: "0.05s",
        opacity:    0,
        animationFillMode: "forwards",
      }}
      aria-label="Patient profile summary"
    >
      {chips.map((chip) => (
        <span
          key={chip.label}
          style={{
            background:   theme.navy,
            color:        theme.white,
            borderRadius: 999,
            padding:      "5px 14px",
            fontSize:     "0.8rem",
            fontWeight:   500,
          }}
        >
          <span style={{ opacity: 0.6, marginRight: 4 }}>{chip.label}:</span>
          {chip.value}
        </span>
      ))}
    </div>
  );
}
