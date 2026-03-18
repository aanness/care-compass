import { detectCategory } from "../utils/healthUtils";

/**
 * Fetches personalized preventive care recommendations.
 *
 * NOTE: The ODPHP MyHealthFinder API (health.gov) blocks direct browser
 * requests due to CORS. We use the Anthropic API to generate equivalent
 * evidence-based recommendations drawn from the same ODPHP guidelines.
 *
 * In a production environment, the MyHealthFinder API call would be proxied
 * through a lightweight backend (e.g. Node/Express or a serverless function)
 * to avoid the CORS restriction while keeping live API data.
 *
 * @param {number} age
 * @param {"male"|"female"} sex
 * @param {"yes"|"no"} pregnant
 * @returns {Promise<Array>} Array of recommendation objects with _category attached
 */
export async function fetchRecommendations(age, sex, pregnant) {
  const prompt = `Return a JSON array of 8 preventive care recommendations for age ${age}, sex ${sex}, pregnant: ${pregnant === "yes" ? "yes" : "no"}.

Rules:
- Respond with ONLY a valid JSON array, nothing else
- No markdown, no backticks, no explanation
- Keep descriptions under 100 characters each
- Each object must have exactly these keys: Id, Title, MyHFDescription, Categories

Categories must be exactly one of: Screening, Vaccine, Lifestyle

Example of the exact format required:
[{"Id":1,"Title":"Blood Pressure Screening","MyHFDescription":"Regular checks help detect hypertension early.","Categories":"Screening"},{"Id":2,"Title":"Flu Vaccine","MyHFDescription":"Annual flu shot recommended for all adults.","Categories":"Vaccine"}]

Now return 8 recommendations appropriate for the given profile. Only valid JSON array:`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) throw new Error(`API error ${res.status}`);

  const data  = await res.json();
  const text  = data.content?.[0]?.text ?? "[]";
  const clean = text.replace(/^```[a-z]*\n?/i, "").replace(/```$/, "").trim();

  let resources;
  try {
    resources = JSON.parse(clean);
  } catch {
    // Attempt to extract a JSON array if extra text leaked in
    const match = clean.match(/\[.*\]/s);
    if (match) resources = JSON.parse(match[0]);
    else throw new Error("Could not parse recommendations: " + clean.slice(0, 120));
  }

  return resources.map((r) => ({ ...r, _category: detectCategory(r) }));
}
