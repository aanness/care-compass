import { useState, useRef } from "react";

import { fonts, globalCss, theme } from "./styles/theme";
import { fetchRecommendations } from "./api/recommendations";

import Header from "./components/Header";
import PatientForm from "./components/PatientForm";
import LoadingSpinner from "./components/LoadingSpinner";
import RecommendationList from "./components/RecommendationList";

export default function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);
  const [profile, setProfile] = useState(null);
  const [filter,  setFilter]  = useState("all");
  const resultsRef = useRef(null);

  const handleSubmit = async (age, sex, pregnant) => {
    setLoading(true);
    setError(null);
    setResults(null);
    setFilter("all");
    setProfile({ age, sex, pregnant });

    try {
      const data = await fetchRecommendations(age, sex, pregnant);
      setResults(data);
      setTimeout(
        () => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
        100
      );
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const counts = results
    ? {
        all:       results.length,
        screening: results.filter((r) => r._category === "screening").length,
        vaccine:   results.filter((r) => r._category === "vaccine").length,
        lifestyle: results.filter((r) => r._category === "lifestyle").length,
      }
    : {};

  return (
    <>
      <style>{fonts}</style>
      <style>{globalCss}</style>

      <div style={{ minHeight: "100vh", background: theme.cream }}>
        <Header />

        <main
          style={{
            maxWidth: 780,
            margin:   "0 auto",
            padding:  "clamp(20px,4vw,40px) clamp(16px,4vw,24px)",
          }}
        >
          <PatientForm onSubmit={handleSubmit} loading={loading} />

          {/* Error state */}
          {error && (
            <div
              role="alert"
              style={{
                marginTop:    24,
                padding:      "16px 20px",
                background:   "rgba(217,59,59,0.08)",
                border:       "1px solid rgba(217,59,59,0.25)",
                borderLeft:   `4px solid ${theme.error}`,
                borderRadius: "0 10px 10px 0",
                color:        "#7A1A1A",
                fontSize:     "0.9rem",
                animation:    "fadeIn 0.3s ease",
              }}
            >
              <strong>Error:</strong> {error}
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div style={{ marginTop: 32 }}>
              <LoadingSpinner />
            </div>
          )}

          {/* Results */}
          {results && !loading && (
            <RecommendationList
              results={results}
              profile={profile}
              filter={filter}
              onFilterChange={setFilter}
              counts={counts}
              resultsRef={resultsRef}
            />
          )}
        </main>
      </div>
    </>
  );
}
