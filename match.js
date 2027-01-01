// Matches the lines of a job description to evidence from this portfolio. Runs entirely in the browser.
const MODEL_LIB = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2";
const MODEL = "Xenova/all-MiniLM-L6-v2";

const CV = {
  analyst: ["Data analyst résumé", "Aman_Singh_Rajpoot_DataAnalyst_CV.pdf"],
  backend: ["Backend résumé", "Aman_Singh_Rajpoot_Resume.pdf"],
  scientist: ["Data scientist résumé", "Aman_Singh_Rajpoot_DataScientist_CV.pdf"],
};

// Each entry: what was done, where to check it, the roles it supports, and the skill words it shows.
const EVIDENCE = [
  ["Sales analysis of 12.5 million invoice lines in SQL and Python: ranked the stores a sales rep should visit first and tested the ranking on three years.", "https://aman-singh01.github.io/sales-visit-priorities/", "Sales visit priorities", ["analyst"], ["sql", "duckdb", "python", "pandas", "data analysis", "sales analysis", "business analysis"]],
  ["Quarterly business review for a sales head: Tableau dashboard, Excel model with live formulas, PowerPoint slides and a forecast tested on past quarters.", "https://github.com/aman-singh01/quarterly-business-review", "Quarterly business review", ["analyst"], ["tableau", "excel", "powerpoint", "forecasting", "business analysis", "stakeholder", "sql"]],
  ["Power BI report with DAX headlines that change with the filters, and a hover chart for each store.", "https://github.com/aman-singh01/sales-visit-priorities/tree/main/powerbi", "Sales Power BI report", ["analyst"], ["power bi", "dax", "dashboard", "data visualisation", "data visualization", "reporting"]],
  ["SQL analysis of 336,776 flights (2013) and 435,352 (2023) with CTEs and window functions in DuckDB.", "flights.html", "NYC flight delays", ["analyst"], ["sql", "duckdb", "cte", "window functions", "data analysis"]],
  ["Weather model and placebo tests on whether Delhi's pollution curbs reduced PM2.5.", "https://github.com/aman-singh01/delhi-air-restrictions", "Delhi air study", ["analyst", "scientist"], ["python", "pandas", "scikit-learn", "statistics", "hypothesis testing", "data analysis", "machine learning", "data visualisation", "data visualization"]],
  ["Power BI dashboard with DAX measures and 95% Wilson intervals.", "https://github.com/aman-singh01/nyc-flight-delays-sql/tree/main/powerbi", "Power BI build", ["analyst"], ["power bi", "dax", "dashboard", "data visualisation", "data visualization", "reporting"]],
  ["Excel workbook driven by SUMIFS formulas over a table, with a Power Query script.", "https://github.com/aman-singh01/flight-delays-excel", "Excel workbook", ["analyst"], ["excel", "power query", "reporting"]],
  ["Browser tool with 30+ data quality checks for Excel and CSV files.", "https://aman-singh01.github.io/spreadsheet-quality-checker/", "Data quality checker", ["analyst"], ["data quality", "data cleaning", "excel", "csv"]],
  ["Logistic regression on flight delay risk, AUC 0.69 on unseen days, rechecked on data ten years later.", "flights.html", "Delay risk model", ["scientist"], ["machine learning", "logistic regression", "scikit-learn", "predictive modelling", "predictive modeling", "python", "pandas"]],
  ["Tested CVSS against EPSS with a written analysis plan and bootstrap confidence intervals.", "https://github.com/aman-singh01/exploited-or-not", "Exploited or not", ["scientist", "analyst"], ["statistics", "hypothesis testing", "bootstrap", "experiment design", "python", "pandas", "scikit-learn", "cybersecurity"]],
  ["Python library that tests whether an LLM judge can be trusted; GPT-4 changed 15.8% of 2,400 verdicts when answer order was swapped.", "https://github.com/aman-singh01/judgemeter", "judgemeter", ["scientist"], ["llm", "evaluation", "generative ai", "nlp", "statistics", "python", "pypi"]],
  ["AI/LLM Analyst at Innodata: about 5,000 evaluations of AI model outputs, including code.", "index.html#background", "Work experience", ["scientist"], ["llm", "evaluation", "annotation", "rlhf", "code review", "quality assurance"]],
  ["Merged changes in seven open-source projects: the documentation site of Google's Angular, the cloud security tool Prowler, the security findings tool DefectDojo, DeepEval, Opik, lm-evaluation-harness and AgentPrecheck.", "index.html#open-source", "Open source", ["scientist", "backend"], ["open source", "git", "github", "llm", "evaluation", "python", "cybersecurity"]],
  ["Java 21 and Spring Boot security gateway for AI agents, 2,000 to 3,000 calls per second in load tests on one 4-core machine.", "toolgate.html", "toolgate", ["backend"], ["java", "spring boot", "spring", "microservices", "backend", "rest api", "performance", "hibernate", "jpa"]],
  ["OAuth 2.0, single sign-on, per-agent access rules and secret rotation through HashiCorp Vault.", "toolgate.html", "toolgate security", ["backend"], ["oauth", "sso", "authentication", "authorization", "security", "vault"]],
  ["PostgreSQL audit log with batched writes, Redis sessions, and Testcontainers tests against both.", "https://github.com/aman-singh01/toolgate", "toolgate storage", ["backend"], ["postgresql", "redis", "database", "junit", "testcontainers", "testing", "integration testing"]],
  ["FastAPI and WebSockets service; caching a response raised load-test throughput from 59 to 609 requests a second on a laptop.", "api-speed.html", "API speed write-up", ["backend"], ["fastapi", "websockets", "api", "rest api", "caching", "python", "performance", "sqlite"]],
  ["Java 21, Spring Boot and React app that checks health insurance claims against the policy, with PostgreSQL vector search and a live demo.", "https://github.com/aman-singh01/claimsaathi", "ClaimSaathi", ["backend"], ["java", "spring boot", "spring", "react", "typescript", "postgresql", "rest api", "docker", "testcontainers", "llm", "full stack", "backend"]],
  ["Built the Django REST API, PostgreSQL database and admin panel of an IPO web application in an internship.", "index.html#background", "Bluestock internship", ["backend"], ["django", "rest api", "postgresql", "python", "backend"]],
  ["Serverless API defined in Terraform (Lambda, API Gateway, S3, IAM), tested locally with moto and not deployed to AWS.", "https://github.com/aman-singh01/flight-delay-api", "flight-delay-api", ["backend"], ["aws", "terraform", "lambda", "serverless", "cloud", "iam"]],
  ["CI pipelines in GitHub Actions that run tests and rebuild published results.", "https://github.com/aman-singh01/exploited-or-not/blob/main/.github/workflows/ci.yml", "CI workflow", ["backend"], ["ci/cd", "github actions", "devops", "automation"]],
  ["Next.js and TypeScript missing-persons search with browser tests in Playwright.", "khoj.html", "Khoj", ["backend"], ["typescript", "javascript", "next.js", "react", "playwright", "full stack", "frontend"]],
].map(([text, href, label, roles, skills]) => ({ text, href, label, roles, skills }));

// Skills that job descriptions often ask for and that nothing on this site shows.
const NOT_SHOWN = ["tableau", "spark", "hadoop", "kafka", "kubernetes", "azure", "gcp", "snowflake", "databricks", "airflow", "pytorch", "tensorflow", "c++", "c#", ".net", "golang", "rust", "scala", "angular", "vue", "graphql", "salesforce", "sap", "looker", "sas"];

const MIN_SIMILARITY = 0.3;
const $ = (id) => document.getElementById(id);
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const has = (line, skill) => new RegExp(`(^|[^a-z0-9])${escapeRe(skill)}($|[^a-z0-9+#])`, "i").test(line);

// Headings and very short fragments are not requirements.
function requirements(text) {
  return text.split(/\n|(?<=[.;!?])\s+(?=[A-Z])|•/)
    .map((l) => l.replace(/^[\s\-*\u2022\d.)]+/, "").trim())
    .filter((l) => (l.split(/\s+/).length >= 3 && !l.endsWith(":")) || EVIDENCE.some((e) => e.skills.some((s) => has(l, s))) || NOT_SHOWN.some((s) => has(l, s)))
    .slice(0, 40);
}

let embed = null;
async function loadModel() {
  if (embed) return embed;
  const { pipeline } = await import(MODEL_LIB);
  const extract = await pipeline("feature-extraction", MODEL, { dtype: "q8" });
  const run = async (texts) => (await extract(texts, { pooling: "mean", normalize: true })).tolist();
  const vectors = await run(EVIDENCE.map((e) => e.text));
  EVIDENCE.forEach((e, i) => (e.vector = vectors[i]));
  embed = run;
  return embed;
}

const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);

// A named skill counts as a match; otherwise the closest meaning does, if it is close enough.
function match(line, vector) {
  const scored = EVIDENCE.map((e) => ({
    e,
    words: e.skills.filter((s) => has(line, s)),
    similarity: vector ? dot(vector, e.vector) : 0,
  }));
  scored.sort((a, b) => b.words.length - a.words.length || b.similarity - a.similarity);
  const hits = scored.filter((s) => s.words.length || s.similarity >= MIN_SIMILARITY).slice(0, 2);
  return { line, hits, missing: NOT_SHOWN.filter((s) => has(line, s)) };
}

function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

function render(results, usedModel) {
  const out = $("results");
  out.replaceChildren();
  const found = results.filter((r) => r.hits.length);
  const votes = { analyst: 0, backend: 0, scientist: 0 };
  found.forEach((r) => r.hits[0].e.roles.forEach((role) => (votes[role] += 1)));
  const best = Object.keys(votes).sort((a, b) => votes[b] - votes[a])[0];

  out.append(el("h2", `Related work found for ${found.length} of ${results.length} lines`, "d"));
  if (votes[best]) {
    const p = el("p", "Closest résumé: ");
    const a = el("a", CV[best][0]);
    a.href = CV[best][1];
    p.append(a);
    out.append(p);
  }
  for (const r of results) {
    const card = el("article", "", r.hits.length ? "row" : "row none");
    card.append(el("h3", r.line));
    for (const h of r.hits) {
      const p = el("p", `${h.e.text} `);
      const a = el("a", h.e.label);
      a.href = h.e.href;
      p.append(a, el("small", h.words.length ? ` Names: ${h.words.join(", ")}.` : " Matched by meaning; please check it applies."));
      card.append(p);
    }
    if (!r.hits.length) card.append(el("p", "Nothing on this site shows this."));
    if (r.missing.length) card.append(el("p", `Not shown on this site: ${r.missing.join(", ")}.`, "gap"));
    out.append(card);
  }
  if (!usedModel) out.prepend(el("p", "The AI model could not load, so this compares skill names only.", "gap"));
}

$("go").addEventListener("click", async () => {
  const lines = requirements($("jd").value);
  const status = $("status");
  if (!lines.length) {
    status.textContent = "Paste a job description first.";
    return;
  }
  $("go").disabled = true;
  status.textContent = embed ? "Matching..." : "Loading the model (first time only)...";
  let vectors = [];
  try {
    const run = await loadModel();
    vectors = await run(lines);
  } catch (err) {
    console.error(err);
  }
  render(lines.map((line, i) => match(line, vectors[i])), vectors.length > 0);
  status.textContent = "Done.";
  $("go").disabled = false;
});
