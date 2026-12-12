/**
 * Career pipeline (Pipeline page). Facts only, from Meghana's answers and résumé.
 */
export interface CNode {
  id: string;
  label: string;
  sub: string;
  stage: 'source' | 'bronze' | 'gate' | 'silver' | 'gold' | 'serve';
  title: string;
  facts: string[];
  href?: string;
  state?: 'ok' | 'warn';
  cert?: { id: string; verify: string; file: string };
}

export const STAGES = [
  { key: 'source', label: 'Sources' },
  { key: 'bronze', label: 'Bronze' },
  { key: 'gate', label: 'Gates' },
  { key: 'silver', label: 'Silver' },
  { key: 'gold', label: 'Gold' },
  { key: 'serve', label: 'Serve' },
] as const;

export const NODES: CNode[] = [
  { id: 'school', stage: 'source', label: 'School', sub: 'Class 10 · 2019', title: 'School · Class 10, 2019', facts: ['School topper in Class 10, 91.8% with distinction', 'Student of the Year', 'School Captain'] },
  { id: 'pu', stage: 'source', label: 'Pre-university', sub: '2019 to 2021', title: 'Pre-university · PCMC, 2019 to 2021', facts: ['College topper in PCMC, 96.8%', 'Student of the Year', 'Head Girl'] },
  { id: 'uni', stage: 'source', label: 'Presidency University', sub: '2021 to 2025', title: 'Presidency University', facts: ['B.Tech, Computer Science (Big Data)', '9.56 CGPA', 'Dr. Vikram Sarabhai Memorial Gold Medal, 2025, academic excellence'] },
  { id: 'intern', stage: 'source', label: 'Internship', sub: 'Mar to Jun 2025', title: 'Data engineering internship', facts: ['Inclined Plane, March to June 2025', 'Converted to a full-time role'] },
  { id: 'community', stage: 'source', label: 'Community', sub: 'Fabric · AWS Summit', title: 'Community', facts: ['Microsoft Fabric community', 'AWS Summit Bengaluru 2026'] },
  { id: 'practice', stage: 'source', label: 'Daily practice', sub: 'SQL · Python', title: 'Daily practice', facts: ['SQL and Python problems on LeetCode, every day'], href: 'https://leetcode.com/u/Meghana_Badiger/' },

  { id: 'bronze', stage: 'bronze', label: 'Foundations', sub: 'raw, unrefined', title: 'Bronze: foundations', facts: ['Big Data specialisation in college', 'SQL and Python fundamentals', 'Raw knowledge lands here first, before any refining'] },

  { id: 'dp900', stage: 'gate', label: 'DP-900', sub: 'passed Jan 2026', title: 'DP-900 · Azure Data Fundamentals', facts: ['Microsoft Certified', 'Earned on 31 January 2026'], state: 'ok',
    cert: { id: '791223448940596C', verify: 'https://learn.microsoft.com/en-us/users/meghanabadiger-4961/credentials/791223448940596c', file: '/certificates/dp-900.pdf' } },
  { id: 'dp700', stage: 'gate', label: 'DP-700', sub: 'passed Sep 2026', title: 'DP-700 · Fabric Data Engineer Associate', facts: ['Microsoft Certified', 'Earned on 12 September 2026', 'Valid until 13 September 2027'], state: 'ok',
    cert: { id: '213C88440607F4E5', verify: 'https://learn.microsoft.com/en-us/users/meghanabadiger-4961/credentials/213c88440607f4e5', file: '/certificates/dp-700.pdf' } },
  { id: 'dp800', stage: 'gate', label: 'DP-800', sub: 'passed Dec 2026', title: 'DP-800 · SQL AI Developer Associate', facts: ['Microsoft Certified', 'Earned on 12 December 2026', 'Valid until 13 December 2027'], state: 'ok',
    cert: { id: '9E43DD732DA82D15', verify: 'https://learn.microsoft.com/api/credentials/share/en-us/MeghanaBadiger-4961/9E43DD732DA82D15?sharingId=D67B4C69A38F2A65', file: '/certificates/dp-800.pdf' } },

  { id: 'silver', stage: 'silver', label: 'Data Engineer', sub: 'Jul 2025 to now', title: 'Silver: Data Engineer', facts: ['Inclined Plane, July 2025 to now', 'Lakehouse pipelines on Azure and AWS', 'Spark tuning that cut a pipeline runtime by 69%'] },

  { id: 'azure-emea', stage: 'gold', label: '8 ERPs, one model', sub: 'Azure', title: 'One sales model from eight ERPs', facts: ['Azure Databricks, PySpark, Delta Lake', 'Onboarded South Africa and Italy'], href: '/work/azure-emea/' },
  { id: 'aws-sap-redshift', stage: 'gold', label: 'SAP to Redshift', sub: 'AWS', title: 'SAP to Redshift, seven times a day', facts: ['AWS Glue, S3, Redshift, SAP OData', '3,102 order lines reconciled exactly'], href: '/work/aws-sap-redshift/' },
  { id: 'retail360', stage: 'gold', label: 'Retail360', sub: 'personal', title: 'Retail360, batch and streaming platform', facts: ['PySpark, Kafka, Airflow, dbt', '19/19 dbt tests passing'], href: '/work/retail360/' },
  { id: 'inclever', stage: 'gold', label: 'IncLever', sub: 'company product', title: 'IncLever', facts: ['AI-readiness audit platform', 'I designed and built its interactive product demo'], href: '/work/#inclever' },

  { id: 'consumers', stage: 'serve', label: 'Real consumers', sub: 'reports · regions', title: 'Who uses my tables today', facts: ['Power BI reports', 'Daily emailed division reports', 'Regional reporting across EMEA'], state: 'ok' },
  { id: 'next', stage: 'serve', label: 'Your team, next', sub: 'open to roles', title: 'Your team, next', facts: ['Data Engineer, AI Engineer or Data Scientist roles', 'Bengaluru, Pune or Hyderabad · remote, hybrid or onsite', 'Notice period: 30 days'], href: '/contact/', state: 'warn' },
];

/** Edges: each stage feeds the next. */
export const EDGES: [string, string][] = [
  ...['school', 'pu', 'uni', 'intern', 'community', 'practice'].map((s) => [s, 'bronze'] as [string, string]),
  ['bronze', 'dp900'], ['bronze', 'dp700'], ['bronze', 'dp800'],
  ['dp900', 'silver'], ['dp700', 'silver'], ['dp800', 'silver'],
  ['silver', 'azure-emea'], ['silver', 'aws-sap-redshift'], ['silver', 'retail360'], ['silver', 'inclever'],
  ['azure-emea', 'consumers'], ['aws-sap-redshift', 'consumers'], ['retail360', 'next'], ['inclever', 'next'],
];
