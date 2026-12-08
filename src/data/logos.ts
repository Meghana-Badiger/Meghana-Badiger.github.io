/**
 * Skill name → logo file in src/assets/logos.
 * Brand logos come from Devicon (MIT) and Simple Icons (CC0). Concepts without
 * a brand (SQL, modelling, quality…) use simple line icons drawn for this site.
 */
const MAP: [RegExp, string][] = [
  [/^python$/i, 'python'], [/^sql$/i, 'sql'], [/pyspark|spark sql|apache spark|^spark$/i, 'apachespark'], [/fabric/i, 'fabric'], [/java/i, 'java'],
  [/databricks/i, 'databricks'], [/delta/i, 'delta'], [/data factory|^adf$/i, 'azuredatafactory'],
  [/adls|synapse|^azure$/i, 'azure'],
  [/glue|redshift|amazon s3|^s3$|lambda|eventbridge|^aws$/i, 'amazonwebservices'],
  [/airflow/i, 'apacheairflow'], [/kafka/i, 'apachekafka'], [/^dbt/i, 'dbt'], [/postgres/i, 'postgresql'], [/superset/i, 'apachesuperset'],
  [/sap/i, 'sap'], [/rest api|openapi/i, 'openapi'], [/erp|crm|jd edwards|infor|rascal/i, 'erp'],
  [/github actions|ci\/cd/i, 'githubactions'], [/^github$/i, 'github'], [/^git$/i, 'git'], [/docker/i, 'docker'], [/power bi/i, 'powerbi'],
  [/medallion/i, 'medallion'], [/etl|elt/i, 'etl'], [/model/i, 'model'], [/performance|tuning/i, 'tuning'],
  [/incremental/i, 'incremental'], [/schema/i, 'schema'], [/serverless/i, 'serverless'], [/real-time|stream/i, 'realtime'],
  [/quality|great expectations/i, 'quality'],
];
export const logoKey = (name: string) => MAP.find(([re]) => re.test(name))?.[1];
