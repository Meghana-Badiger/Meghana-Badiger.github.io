/**
 * Projects — card, diagram and SQL-console data. Case-study copy lives in
 * src/content/work/<slug>.md. Clients are anonymous (Meghana's choice).
 * IncLever is her company's product: card only, no case page, no internals.
 */
export interface Project {
  slug: string;
  no: string;
  title: string;
  client: string;
  kind: 'client' | 'product' | 'personal';
  cloud: string;
  stack: string[];
  stat: { value: string; label: string };
  summary: string;
  diagram: string[];      // stages for the animated architecture diagram
  page: boolean;          // has a case-study page
  github?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'azure-emea',
    no: '01',
    title: 'One sales model from eight ERPs',
    client: 'A global industrial engineering manufacturer',
    kind: 'client',
    cloud: 'Azure',
    stack: ['Azure Databricks', 'PySpark', 'Delta Lake', 'Data Factory'],
    stat: { value: '8', label: 'ERP sources, one schema' },
    summary: 'Silver-layer facts and dimensions on Azure Databricks that bring eight ERP systems across EMEA into one conformed model. I onboarded South Africa and Italy.',
    diagram: ['8 ERPs', 'Data Factory', 'ADLS', 'Databricks', 'Silver'],
    page: true,
  },
  {
    slug: 'aws-sap-redshift',
    no: '02',
    title: 'SAP to Redshift, seven times a day',
    client: 'A leading Indian engineering and mobility company',
    kind: 'client',
    cloud: 'AWS',
    stack: ['AWS Glue', 'Amazon S3', 'Redshift', 'SAP OData'],
    stat: { value: '3,102', label: 'order lines reconciled exactly' },
    summary: 'I own the pipeline that moves SAP sales and order data into Redshift seven times a day: its business rules, a history backfill and a reconciliation that explained every difference.',
    diagram: ['SAP OData', 'Glue', 'S3', 'Redshift', 'Power BI'],
    page: true,
  },
  {
    slug: 'retail360',
    no: '03',
    title: 'Retail360, batch and streaming platform',
    client: 'Personal project, built solo',
    kind: 'personal',
    cloud: 'Docker',
    stack: ['PySpark', 'Kafka', 'Airflow', 'dbt'],
    stat: { value: '19/19', label: 'dbt tests passing' },
    summary: 'A retail data platform end to end: PySpark batch and Kafka streaming into a PostgreSQL medallion warehouse, modelled with dbt, validated, charted in Superset and tested on every push.',
    diagram: ['Faker', 'Kafka · Spark', 'Bronze', 'dbt', 'Superset'],
    page: true,
    github: 'https://github.com/Meghana-Badiger/retail360-pipeline',
  },
  {
    slug: 'inclever',
    no: '04',
    title: 'IncLever',
    client: 'Company product',
    kind: 'product',
    cloud: 'Web',
    stack: ['React', 'TypeScript', 'Data quality', 'Semantic layer'],
    stat: { value: 'Demo', label: 'designed and built by me' },
    summary: 'An AI-readiness audit platform that checks finance data and its business definitions before an AI assistant answers from them. I designed and built its interactive product demo.',
    diagram: ['Data', 'Rules', 'Audit', 'AI gate', 'Answer'],
    page: false,
  },
];
