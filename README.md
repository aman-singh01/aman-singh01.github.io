# Portfolio

Source of [aman-singh01.github.io](https://aman-singh01.github.io/): the work of Aman Singh Rajpoot, who analyses data and builds backend services (Python, SQL, Java) and states the uncertainty and limits of every result.

## Pages

| Page | What it is |
| --- | --- |
| [Home](https://aman-singh01.github.io/) | The projects, each with what it found and what it does not show, plus backend, data analyst and data scientist résumé downloads. |
| [Work with me](https://aman-singh01.github.io/work-with-me.html) | Freelance and contract work: what I build, an example of each, how a project runs, and a form that writes the enquiry email in the browser. |
| [Job match](https://aman-singh01.github.io/match.html) | Paste a job description and see related work and gaps; a small model runs in the browser. |
| [toolgate](https://aman-singh01.github.io/toolgate.html) | Case study of the Java security gateway for MCP tool calls: its defences, attack lab, test with real models, batched audit writes and Redis sessions. |
| [ClaimSaathi sample](https://aman-singh01.github.io/claimsaathi-sample.html) | The app's saved answer for its made-up sample claim, for reading without waiting for the free server. |
| [ClaimSaathi security](https://aman-singh01.github.io/claimsaathi-security.html) | Case study of the scans, access tests and guarded deploys added to a health insurance claims app, and their limits. |
| [MCP tool check](https://aman-singh01.github.io/mcp-check.html) | A free in-browser checker for MCP tool definitions, using the same rules toolgate uses to hold a poisoned tool for review. |
| [Khoj](https://aman-singh01.github.io/khoj.html) | Case study of a missing-persons finder for the 2026 Nepal floods: how name matching was measured on made-up names, and what changed. |
| [Order matters](https://aman-singh01.github.io/order-matters.html) | Writing on how often an LLM judge changes its verdict when only the answer order changes, on two datasets. |
| [API speed](https://aman-singh01.github.io/api-speed.html) | Writing on measuring and speeding up the flight tracker's API, with the numbers, the costs and what was not measured. |
| [NYC flight delays](https://aman-singh01.github.io/flights.html) | An interactive version of the 2013 versus 2023 delay analysis, with the model's calibration. |

## Where the numbers come from

Every figure on the site comes from a result file or a test run in the project repositories, not from this one:

- [toolgate](https://github.com/aman-singh01/toolgate): the attack lab scorecard and throughput benchmark
- [claimsaathi](https://github.com/aman-singh01/claimsaathi): the security pull requests and the test counts
- [judgemeter](https://github.com/aman-singh01/judgemeter): the MT-Bench and LLMBar studies
- [sales-visit-priorities](https://github.com/aman-singh01/sales-visit-priorities): the store ranking, its three yearly tests and the Power BI report
- [quarterly-business-review](https://github.com/aman-singh01/quarterly-business-review): the sales bridge, the luck test, the forecast and the Tableau dashboard
- [nyc-flight-delays-sql](https://github.com/aman-singh01/nyc-flight-delays-sql): the flight-delay analysis and model
- [khoj-nepal-floods](https://github.com/aman-singh01/khoj-nepal-floods): the name-matching evaluation and the test counts
- [exploited-or-not](https://github.com/aman-singh01/exploited-or-not): the CVSS and EPSS study, with its results file and analysis plan
- [india-flight-status](https://github.com/aman-singh01/india-flight-status) and [spreadsheet-quality-checker](https://github.com/aman-singh01/spreadsheet-quality-checker)

Each page states its limits next to the result, for example that Khoj was evaluated on made-up names and that the Nepali and Hindi text is AI-assisted.

## How it is built

The site is plain HTML with its own CSS and a little JavaScript, served by GitHub Pages. The HTML files in this repository are generated output, so edits to them are overwritten. Pages are checked with axe-core at 375 px and 1280 px wide, in light and dark themes, before they are published.
