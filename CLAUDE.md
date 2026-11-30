# Portfolio: Meghana, Data Engineer

## Concept
The site behaves like a data platform. Visitors explore me the way a data
engineer explores a lakehouse. It must still be recruiter-fast: someone
non-technical should understand my career in 30 seconds.

## Page structure
1. Hero: SQL console. A query editor with preset query chips, e.g.
   SELECT * FROM meghana.projects WHERE cloud = 'Azure'.
   Running a query filters the project cards live. The chips make it usable
   without typing SQL. Only a tiny fake SQL parser is needed (SELECT/WHERE on
   known columns: cloud, stack, layer, type). Bad queries show a friendly
   error with a suggestion.
2. Career lineage graph, directly below the hero: a dbt/Databricks-style DAG.
   Presidency University -> Internship -> Data Engineer -> project nodes.
   Clicking a project node opens its case study.
3. Projects: cards filtered by the SQL console. Each case study opens with
   role, stack, context and outcome.
4. Data quality checks: credentials shown as passing tests, e.g.
   expect_cgpa >= 9.5 ✓ (9.56), expect_certified('DP-700') ✓.
5. Contact.
Also: a sticky left rail nav on desktop, and a Ctrl+K / Cmd+K command
palette to jump to any section or project.

## Content (facts only, never invent anything else)
- Data Engineer at Inclined Plane (formerly Sail Analytics), Bengaluru.
  Intern Mar–Jun 2025, then converted to full time.
- B.Tech CSE (Big Data), Presidency University. Gold Medal, 9.56 CGPA.
- Certifications: DP-900, DP-700.
- Azure: Databricks, ADF, ADLS Gen2, Delta Lake, Synapse, PySpark, Fabric.
  AWS: S3, Glue, Redshift, SAP OData.
- Strengths: medallion architecture, SAP / JD Edwards / Infor LN integration,
  ERP/CRM dimensional modeling. Led an optimization that cut pipeline
  runtime by 69%.
- Projects:
  1. Multi-ERP EMEA sales platform on Azure for a global industrial manufacturer
  2. SAP to AWS retail reporting (S3, Glue, Redshift)
  3. Fabric + Copilot proof of concept
  4. Pipeline IQ: an AI tool that explains pipeline failures (in progress)

## Rules
- NEVER use real client names. Use "global industrial manufacturer" and
  "retail and distribution business". No client-specific table names,
  schemas, or identifying numbers.
- Keep all personal links (email, LinkedIn, GitHub, resume.pdf) in one
  file: src/config.ts, with placeholders for now.
- Keep project and credential data in src/data/*.ts so the content is
  separate from the design.
- Accessibility: fully keyboard usable, visible focus, respects
  prefers-reduced-motion, good contrast.
- Performance: fast on mobile, minimal JavaScript, no heavy libraries.
- Dark theme by default, with a light mode toggle.
- Work one step at a time. Don't build sections I haven't asked for yet.
