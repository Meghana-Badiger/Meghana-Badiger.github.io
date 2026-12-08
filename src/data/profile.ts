/**
 * Profile facts — the only source of personal content on the site.
 * Everything here comes from Meghana's own words (content/about-answers.md,
 * content/story-drafts.md, her résumé). Never invent.
 */
export const ENGINEER = {
  name: 'Meghana Badiger',
  role: 'Data Engineer',
  based_in: 'Bengaluru, India',
  stack: 'Azure, AWS',
  notice: '30 days',
};

export const TAGLINE = 'Messy data? Handled with grace. Delivered with precision.';
export const MOTTO = "If it's messy, it's mine.";
export const FUN_FACT = "Off the clock, I'm sketching plans for my own chaat shop. Crispy corn first; world domination to follow.";

/** Story paragraphs (Meghana's story, polished). {icon} tokens become small animated icons. */
export const STORY = [
  'I picked Big Data in college because "Medium Data" felt like settling {sparkle}. One gold medal later {medal}, I found myself in a full-blown situationship with error logs {heart}: they ignore me all day {ghost}, then slide into my DMs at 2 AM {alert}.',
  'My three-month internship turned permanent, mostly because nobody else could decode my pipelines {wrench}. Job security through mystery {sparkle}. These days I tidy up everyone else\'s data messes {broom}, while my own room has filed a formal complaint with HR {flag}.',
];
export const ENJOY = [
  'Nothing beats the moment a pipeline I\'ve wrestled with for hours finally turns green {check}. It feels like defusing a bomb {bomb}.',
  'I love taking data that arrives looking like it got dressed in the dark {eye} and sending it out runway-ready {star}. Think of me as a stylist for spreadsheets {sparkle}.',
  'And when someone makes a big decision on data I cleaned? That\'s my Oscar moment {trophy}.',
];

export const EXPERIENCE = [
  { role: 'Data Engineer', org: 'Inclined Plane', period: 'Jul 2025 to now', note: 'Converted to full time after the internship' },
  { role: 'Data Engineering Intern', org: 'Inclined Plane', period: 'Mar 2025 to Jun 2025', note: 'Three-month internship' },
];

export const EDUCATION = [
  { degree: 'B.Tech, CSE (Big Data)', institution: 'Presidency University', cgpa: 9.56, honours: 'Gold Medal', period: '2021 to 2025' },
];

export const CERTIFICATIONS = [
  { code: 'DP-900', name: 'Azure Data Fundamentals', issuer: 'Microsoft', status: 'passed Jan 2026' },
  { code: 'DP-700', name: 'Fabric Data Engineer Associate', issuer: 'Microsoft', status: 'passed Sep 2026' },
  { code: 'DP-800', name: 'Next Microsoft exam', issuer: 'Microsoft', status: 'in progress' },
];

export const AWARDS = [
  { stage: 'Engineering', year: '2025', title: 'Dr. Vikram Sarabhai Memorial Gold Medal', note: 'University rank holder, awarded for academic excellence', big: true },
  { stage: 'Engineering', title: '9.56 CGPA', note: 'B.Tech, Computer Science (Big Data), Presidency University' },
  { stage: 'Pre-university', title: 'College topper, PCMC', note: '96.8%' },
  { stage: 'Pre-university', title: 'Student of the Year' },
  { stage: 'Pre-university', title: 'Head Girl' },
  { stage: 'School', title: 'School topper, Class 10', note: '91.8%, distinction' },
  { stage: 'School', title: 'Student of the Year' },
  { stage: 'School', title: 'School Captain' },
];

export const LANGUAGES = [
  { name: 'English', level: 'Professional' },
  { name: 'Kannada', level: 'Native' },
  { name: 'Hindi', level: 'Professional' },
  { name: 'Telugu', level: 'Fluent (spoken)' },
  { name: 'Tamil', level: 'Fluent (spoken)' },
];

export const HOBBIES = ['Dancing', 'Badminton', 'Cooking', 'Tech events', 'Casual mobile games', 'Napping', 'Instagram reels'];

/** How I work with people — drafted from her briefs, approved by her. */
export const PEOPLE = [
  { title: 'Stakeholder communication', text: 'I turn tangled data problems into clear, plain-language updates. When two reports disagreed, I traced every gap to its root cause and walked business users and the client through the findings on validation calls.' },
  { title: 'Mentoring and knowledge sharing', text: 'I led a knowledge-transfer session that took junior engineers through an entire Azure lakehouse platform, from storage and orchestration to the medallion layers and the metadata that drives them.' },
  { title: 'End-to-end ownership', text: 'I own a production SAP-to-Redshift pipeline from end to end: the business rules, the loads, the validation, and the fix when something breaks.' },
  { title: 'Cross-functional collaboration', text: 'My tables power reports built by the BI team. I flag mapping errors back to business analysts with clear notes, and escalate data questions to subject-matter experts instead of guessing.' },
  { title: 'Fast learner', text: 'I onboarded two ERP systems I had never worked with, Rascal and Infor LN, into a schema designed around JD Edwards.' },
  { title: 'Continuous learning', text: 'Microsoft certified in DP-900 and DP-700, now preparing for DP-800. I sharpen SQL and Python on LeetCode every day and stay close to the Microsoft Fabric and AWS communities.' },
];

/**
 * Tech stack — exactly the TECHNICAL SKILLS section of Meghana's résumé.
 * `core` = highlighted skills; `used` = projects (slugs) where the skill was used.
 */
export interface Skill { name: string; core?: boolean; used: string[]; note?: string; proof: string; short?: string; mark: string }
export const STACK: { table: string; label: string; blurb: string; items: Skill[] }[] = [
  { table: 'languages', label: 'Languages', blurb: 'What I write every day.', items: [
    { name: 'Python', mark: 'Py', core: true, used: ['aws-sap-redshift', 'retail360'], short: 'Glue ETL, pandas reconciliation', proof: 'AWS Glue ETL jobs, pandas and NumPy business rules, and a line-by-line reconciliation of two reports.' },
    { name: 'SQL', mark: 'SQ', core: true, used: ['azure-emea', 'aws-sap-redshift', 'retail360'], short: 'Redshift, dbt, daily LeetCode', proof: 'Redshift loads and verification queries, dbt models, and daily practice on LeetCode.' },
    { name: 'PySpark', mark: 'PS', core: true, used: ['azure-emea', 'retail360'], short: 'Multi-region Silver notebooks', proof: 'Multi-region Silver notebooks on Databricks, and batch ingestion into a PostgreSQL bronze layer.' },
    { name: 'Spark SQL', mark: 'SS', used: [], note: 'listed', proof: 'SQL on Spark, used alongside PySpark.' },
    { name: 'Core Java', mark: 'Jv', used: [], note: 'academic', proof: 'Learned in college.' },
  ]},
  { table: 'azure', label: 'Azure & Fabric', blurb: 'An EMEA lakehouse, eight ERPs, one schema.', items: [
    { name: 'Azure Databricks', mark: 'Db', core: true, used: ['azure-emea'], short: '8 ERPs into one model', proof: 'Silver-layer facts and dimensions that bring eight ERP systems into one conformed sales model.' },
    { name: 'Delta Lake', mark: 'Δ', core: true, used: ['azure-emea'], short: 'Conformed facts & dims', proof: 'Conformed fact and dimension tables, including a 106-column shared sales fact.' },
    { name: 'Azure Data Factory', mark: 'DF', core: true, used: ['azure-emea'], short: 'Metadata-driven orchestration', proof: 'Metadata-driven orchestration with parent/child pipelines, which I also taught in knowledge-transfer sessions.' },
    { name: 'ADLS Gen2', mark: 'AL', used: ['azure-emea'], proof: 'Storage layers of the EMEA lakehouse.' },
    { name: 'Synapse Analytics', mark: 'Sy', used: ['azure-emea'], proof: 'Part of the EMEA lakehouse platform stack.' },
    { name: 'Apache Spark', mark: 'Sp', used: ['azure-emea', 'retail360'], proof: 'Spark tuning, join optimisation and partitioning that cut a pipeline runtime by 69%.' },
    { name: 'Microsoft Fabric', mark: 'Fb', used: [], note: 'certified', proof: 'Microsoft Certified: Fabric Data Engineer Associate (DP-700).' },
  ]},
  { table: 'aws', label: 'AWS', blurb: 'SAP data into Redshift, seven times a day.', items: [
    { name: 'AWS Glue', mark: 'Gl', core: true, used: ['aws-sap-redshift'], short: '7 runs a day, ~11 min each', proof: 'A Python Shell job that pulls SAP data seven times a day, about 11 minutes per run.' },
    { name: 'Amazon Redshift', mark: 'RS', core: true, used: ['aws-sap-redshift'], short: '3 tables, safe live schema change', proof: 'Three tables loaded with TRUNCATE and COPY; a live schema change done with copy-on-write and a rollback plan.' },
    { name: 'Amazon S3', mark: 'S3', used: ['aws-sap-redshift'], proof: 'A medallion-style data lake with Raw, Processed, Master and Logs layers, built from scratch.' },
    { name: 'AWS Lambda', mark: 'λ', used: ['aws-sap-redshift'], proof: 'Serverless, event-driven scheduling that replaced a traditional workflow scheduler.' },
    { name: 'Amazon EventBridge', mark: 'EB', used: ['aws-sap-redshift'], proof: 'Event-driven triggers for the serverless orchestration.' },
  ]},
  { table: 'open_source', label: 'Open source', blurb: 'A full platform, built solo in Docker.', items: [
    { name: 'Apache Airflow', mark: 'Af', used: ['retail360'], proof: 'A daily DAG: generate data, Spark ingestion, then a row-count validation gate, with retries.' },
    { name: 'Apache Kafka', mark: 'Kf', used: ['retail360'], proof: 'A producer publishing an order every 2 seconds; a consumer tracking running revenue.' },
    { name: 'dbt', mark: 'dbt', used: ['retail360'], proof: '5 models from Bronze to Gold, 19 tests, 100% passing.' },
    { name: 'PostgreSQL', mark: 'Pg', used: ['retail360'], proof: 'A medallion warehouse with Bronze, Silver and Gold schemas.' },
  ]},
  { table: 'data_engineering', label: 'Data engineering', blurb: 'The craft behind the tools.', items: [
    { name: 'Medallion architecture', mark: 'Md', core: true, used: ['azure-emea', 'aws-sap-redshift', 'retail360'], short: 'On Azure, AWS and Postgres', proof: 'Bronze, Silver and Gold layers on Databricks, on S3, and in PostgreSQL.' },
    { name: 'ETL/ELT pipeline design', mark: 'ET', core: true, used: ['azure-emea', 'aws-sap-redshift', 'retail360'], short: 'End to end, 3 platforms', proof: 'End-to-end pipelines from source systems to reporting on Azure, AWS and open-source tools.' },
    { name: 'Dimensional data modelling', mark: 'DM', core: true, used: ['azure-emea'], short: 'Facts & dims across 6+ systems', proof: 'Fact and dimension models across 6+ ERP and CRM systems, including a contract master dimension for six regions.' },
    { name: 'Performance tuning', mark: '%', used: ['azure-emea'], proof: '69% less pipeline runtime after Spark tuning, join optimisation and partitioning.' },
    { name: 'Incremental load', mark: 'IL', used: ['aws-sap-redshift'], proof: 'Turned a daily full rebuild into an incremental load, with history back to September 2024 (~390K rows).' },
    { name: 'Schema evolution', mark: 'SE', used: ['azure-emea'], proof: 'Aligning regional schema variations into one shared target schema.' },
    { name: 'Serverless orchestration', mark: 'SO', used: ['aws-sap-redshift'], proof: 'Lambda and EventBridge instead of a workflow scheduler.' },
    { name: 'Real-time stream processing', mark: 'RT', used: ['retail360'], proof: 'A Kafka stream with one order event every 2 seconds.' },
    { name: 'Data quality (Great Expectations)', mark: 'GE', used: ['retail360'], proof: '15 Great Expectations checks on source data, plus 19 dbt tests.' },
  ]},
  { table: 'bi', label: 'BI & visualisation', blurb: 'Where the data ends up.', items: [
    { name: 'Power BI (basics)', mark: 'BI', used: ['aws-sap-redshift'], proof: 'Reconciled Power BI reports against emailed reports, line by line.' },
    { name: 'Apache Superset', mark: 'Ss', used: ['retail360'], proof: 'A revenue-by-category dashboard on Gold tables.' },
  ]},
  { table: 'integrations', label: 'Integrations', blurb: 'Getting data out of enterprise systems.', items: [
    { name: 'SAP OData', mark: 'SAP', core: true, used: ['aws-sap-redshift'], short: 'Windowed pulls, retries', proof: 'Sales invoices, pending orders and deliveries pulled in date windows, with retries and backoff.' },
    { name: 'REST APIs', mark: 'API', used: ['aws-sap-redshift'], proof: 'API ingestion, including diagnosing malformed SAP responses and server errors.' },
    { name: 'ERP & CRM systems', mark: 'ERP', used: ['azure-emea'], proof: 'JD Edwards, Infor LN and Rascal, plus CRM sources, unified into one model.' },
  ]},
  { table: 'devops', label: 'DevOps & tools', blurb: 'Shipping it safely.', items: [
    { name: 'Git', mark: 'Git', used: ['retail360'], proof: 'Version control, including recovering safely from a stuck rebase.' },
    { name: 'GitHub', mark: 'GH', used: ['retail360'], proof: 'Hosting project code, including the Retail360 repository.' },
    { name: 'GitHub Actions (CI/CD)', mark: 'CI', used: ['retail360'], proof: 'Runs all dbt models and tests on every push, in about a minute.' },
    { name: 'Docker', mark: 'Dk', used: ['retail360'], proof: '7 Docker Compose services and a custom Airflow image with Java and PySpark.' },
  ]},
];
export const CORE_SKILLS = STACK.flatMap((t) => t.items.filter((i) => i.core).map((i) => i.name));
export const CORE_DETAIL = STACK.flatMap((t) => t.items.filter((i) => i.core).map((i) => ({ ...i, area: t.label })));
/** Back-compat for the SQL console: one row per area. */
export const SKILLS = STACK.map((t) => ({ group: t.label, items: t.items.map((i) => ({ name: i.name })) }));

export const AVAILABILITY = {
  notice: '30 days',
  roles: ['Data Engineer', 'AI Engineer', 'Data Scientist'],
  mode: 'Remote, hybrid or onsite',
  cities: ['Bengaluru', 'Pune', 'Hyderabad'],
};
