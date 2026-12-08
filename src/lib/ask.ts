/**
 * "Ask Meghana" — a small, rule-based natural-language → SQL assistant.
 * No AI and no network: it matches the question to an intent, writes the SQL it
 * would run against her profile tables, runs it with the fake SQL engine, and
 * answers in plain English. Every answer comes from the site's own data.
 */
import { runQuery, type Result } from './sql';
import { STACK, AVAILABILITY, CERTIFICATIONS, LANGUAGES, HOBBIES, FUN_FACT, MOTTO, AWARDS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { LINKS } from '../config';
import { NODES } from '../data/career';
const certOf = (code: string) => NODES.find((n) => n.label === code)?.cert;

export interface Answer {
  intent: string;
  sql: string;
  text: string[];             // paragraphs; [[label|href]] becomes a link
  result?: Result;
  follow: string[];           // suggested next questions
}

const norm = (s: string) => ' ' + s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9+#.\s/-]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
const has = (q: string, words: string[]) => words.reduce((n, raw) => {
  const weak = raw.startsWith('~'); const w = weak ? raw.slice(1) : raw;   // ~word = weak signal (half weight)
  return n + (q.includes(' ' + w + ' ') || (w.includes(' ') && q.includes(w)) ? (weak ? 0.5 : 1) : 0);
}, 0);

/* ---- skills lookup (with friendly aliases) ---- */
const ALIASES: Record<string, string[]> = {
  'Azure Databricks': ['databricks'], 'Azure Data Factory': ['adf', 'data factory'], 'ADLS Gen2': ['adls', 'data lake storage'],
  'Synapse Analytics': ['synapse'], 'Apache Spark': ['spark'], 'Delta Lake': ['delta', 'delta lake'], 'AWS Glue': ['glue'],
  'Amazon Redshift': ['redshift'], 'Amazon S3': ['s3'], 'AWS Lambda': ['lambda'], 'Amazon EventBridge': ['eventbridge'],
  'Apache Airflow': ['airflow'], 'Apache Kafka': ['kafka', 'streaming'], 'Apache Superset': ['superset'], 'PostgreSQL': ['postgres', 'postgresql'],
  'Python': ['python'], 'SQL': ['sql'], 'PySpark': ['pyspark'], 'Core Java': ['java'], 'dbt': ['dbt'],
  'Medallion architecture': ['medallion', 'lakehouse', 'bronze silver gold'], 'ETL/ELT pipeline design': ['etl', 'elt', 'pipelines', 'pipeline'],
  'Dimensional data modelling': ['data modelling', 'data modeling', 'dimensional', 'star schema', 'modelling', 'modeling'],
  'Performance tuning': ['performance', 'optimisation', 'optimization', 'tuning'], 'Incremental load': ['incremental'],
  'Schema evolution': ['schema evolution'], 'Serverless orchestration': ['serverless', 'orchestration'],
  'Real-time stream processing': ['real time', 'real-time'], 'Data quality (Great Expectations)': ['great expectations', 'data quality'],
  'SAP OData': ['sap', 'odata'], 'REST APIs': ['rest', 'api', 'apis'], 'ERP & CRM systems': ['erp', 'crm'],
  'Git': ['git'], 'GitHub': ['github'], 'GitHub Actions (CI/CD)': ['ci/cd', 'cicd', 'github actions', 'ci cd'], 'Docker': ['docker', 'containers'],
  'Power BI (basics)': ['power bi', 'powerbi'], 'Spark SQL': ['spark sql', 'sparksql'], 'Microsoft Fabric': ['fabric', 'microsoft fabric'],
};
const NOT_ON_STACK = ['snowflake', 'tableau', 'gcp', 'bigquery', 'google cloud', 'scala', 'kubernetes', 'hadoop', 'hive', 'informatica', 'talend', 'mongodb', 'excel', 'r ', 'golang', 'rust', 'c++', 'javascript'];
const SKILLS = STACK.flatMap((t) => t.items.map((i) => ({ ...i, area: t.label })));
const projName = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;
const projLabel = (slug: string) => { const p = projName(slug); return `[[${p.title}|/work/${slug}/]]`; };

function findSkills(q: string) {
  // longest matching alias first, so "spark sql" beats "sql"
  const best = (s: { name: string }) => Math.max(0, ...(ALIASES[s.name] ?? [s.name.toLowerCase()]).filter((a) => q.includes(' ' + a + ' ') || (a.length > 4 && q.includes(a))).map((a) => a.length));
  return SKILLS.filter((s) => best(s) > 0).sort((a, b) => best(b) - best(a));
}

/* ---- intents ---- */
type Intent = { id: string; words: string[]; run: (q: string) => Omit<Answer, 'intent' | 'result'> };

const INTENTS: Intent[] = [
  { id: 'greeting', words: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good evening'], run: () => ({
    sql: "SELECT greeting FROM meghana WHERE mood = 'happy';",
    text: ["Hi! I'm a small assistant that turns your questions into SQL over Meghana's profile. Ask me anything a recruiter would: availability, skills, projects, education…"],
    follow: ['Is she open to work?', 'What are her top skills?', 'What has she built?'] }) },

  { id: 'availability', words: ['available', 'availability', 'open to work', 'notice', 'notice period', 'join', 'joining', 'start', 'hire', 'hiring', 'looking', 'job', 'roles', 'role', 'relocate', 'remote', 'hybrid', 'onsite', 'cities', 'city', 'open'], run: () => ({
    sql: 'SELECT status, notice, roles, mode, cities FROM availability;',
    text: [`Yes, Meghana is open to new roles: ${AVAILABILITY.roles.join(', ')}.`, `Her notice period is ${AVAILABILITY.notice}. She's happy to work ${AVAILABILITY.mode.toLowerCase()}, in ${AVAILABILITY.cities.join(', ')}.`, '[[Get in touch →|/contact/]]'],
    follow: ['How do I contact her?', 'How much experience does she have?', 'Can I see her résumé?'] }) },

  { id: 'experience', words: ['experience', 'years', 'how long', 'work history', 'worked', 'company', 'employer', 'current', 'currently', 'job title', 'intern', 'internship', 'career'], run: () => ({
    sql: 'SELECT role, org, period FROM experience;',
    text: ['Meghana has 1.9+ years of hands-on data engineering experience.', 'She has been a Data Engineer at Inclined Plane since July 2025, after a data engineering internship there from March to June 2025 that turned into a full-time offer.'],
    follow: ['What has she built?', 'Which cloud does she know?', 'Is she open to work?'] }) },

  { id: 'projects', words: ['projects', 'project', 'built', 'build', 'portfolio', 'work', 'case study', 'achievements', 'done', 'delivered', 'clients', 'client'], run: () => ({
    sql: 'SELECT title, client, cloud FROM projects;',
    text: ['Four highlights:', ...PROJECTS.map((p) => `• ${p.page ? `[[${p.title}|/work/${p.slug}/]]` : p.title} (${p.cloud}): ${p.stat.value} ${p.stat.label}.`)],
    follow: ['What did she do on Azure?', 'What did she do on AWS?', 'What are her top skills?'] }) },

  { id: 'certifications', words: ['certification', 'certifications', 'certified', 'certificate', 'certificates', 'dp-900', 'dp-700', 'dp-800', 'dp 900', 'dp 700', 'exam', 'exams'], run: () => ({
    sql: 'SELECT code, name, status FROM certifications;',
    text: [...CERTIFICATIONS.map((c) => { const k = certOf(c.code); return `• ${c.code}${c.name !== 'Next Microsoft exam' ? ` (${c.name})` : ''}: ${c.status}.${k ? ` [[Verify ↗|${k.verify}]]` : ''}`; }), 'You can open and download the certificates on the [[Pipeline page|/pipeline/]] (click the DP-900 or DP-700 gate).'],
    follow: ['Tell me about her education', 'What are her top skills?', 'Is she open to work?'] }) },

  { id: 'azure', words: ['azure', 'microsoft', 'databricks'], run: () => ({
    sql: "SELECT title, client, stack FROM projects WHERE cloud = 'Azure';",
    text: [`On Azure she builds Silver-layer facts and dimensions on Databricks that bring eight ERP systems across EMEA into one sales model. She onboarded South Africa and Italy, and Spark tuning she did cut a pipeline's runtime by 69%.`, projLabel('azure-emea'), 'Azure skills: Databricks, Delta Lake, Data Factory, ADLS Gen2, Synapse. Certified: DP-900 and DP-700.'],
    follow: ['What did she do on AWS?', 'Show her certifications', 'What are her top skills?'] }) },

  { id: 'aws', words: ['aws', 'amazon', 'glue', 'redshift'], run: () => ({
    sql: "SELECT title, client, stack FROM projects WHERE cloud = 'AWS';",
    text: ['On AWS she owns a pipeline that loads SAP sales and order data into Redshift seven times a day. She rebuilt the history load (~390K rows) and reconciled two disagreeing reports line by line: 3,102 order lines matched exactly.', projLabel('aws-sap-redshift'), 'AWS skills: Glue, Redshift, S3, Lambda, EventBridge.'],
    follow: ['What did she do on Azure?', 'What are her top skills?', 'Is she open to work?'] }) },

  { id: 'skills', words: ['skills', 'skill', 'tech stack', 'stack', 'technologies', 'tools', 'tech', 'technical', 'strengths', 'strong', 'expertise', 'good at', 'top skills', 'languages programming'], run: () => {
    const core = SKILLS.filter((s) => s.core).map((s) => s.name);
    return { sql: "SELECT area, tools FROM skills;",
      text: [`Her core skills: ${core.join(', ')}.`, `In total ${SKILLS.length} skills across ${STACK.length} areas, each linked to where she used it.`, '[[See the full stack →|/skills/]]'],
      follow: ['Does she know Python?', 'Does she know Kafka?', 'What did she do on Azure?'] }; } },

  { id: 'education', words: ['education', 'degree', 'college', 'university', 'studied', 'study', 'graduate', 'graduated', 'btech', 'b.tech', 'cgpa', 'gpa', 'marks', 'qualification', 'academic', 'school'], run: () => ({
    sql: 'SELECT degree, institution, cgpa, honours FROM education;',
    text: ['B.Tech in Computer Science (Big Data) from Presidency University, 2021 to 2025, with a 9.56 CGPA and the Dr. Vikram Sarabhai Memorial Gold Medal.', 'Before that: pre-university (PCMC) from 2019 to 2021, college topper with 96.8%, and Class 10 in 2019, school topper with 91.8%.'],
    follow: ['What awards has she won?', 'Show her certifications', 'How much experience does she have?'] }) },

  { id: 'awards', words: ['awards', 'award', 'medal', 'gold', 'topper', 'achievement', 'honours', 'honors', 'prize', 'rank'], run: () => ({
    sql: 'SELECT title, stage, note FROM awards;',
    text: AWARDS.map((a) => `• ${a.title}${a.note ? ` (${a.note})` : ''}, ${a.stage.toLowerCase()}`),
    follow: ['Tell me about her education', 'Why should we hire her?'] }) },

  { id: 'contact', words: ['contact', 'email', 'mail', 'reach', 'phone', 'call', 'linkedin', 'message', 'connect', 'talk'], run: () => ({
    sql: "INSERT INTO inbox VALUES ('you', 'hello');",
    text: [`Email is quickest: [[${LINKS.email}|mailto:${LINKS.email}]]`, `Or connect on [[LinkedIn|${LINKS.linkedin}]], or write a message on the [[contact page|/contact/]].`],
    follow: ['Is she open to work?', 'Can I see her résumé?'] }) },

  { id: 'resume', words: ['resume', 'résumé', 'cv', 'download'], run: () => ({
    sql: "SELECT file FROM documents WHERE name = 'resume';",
    text: ['Here you go: [[Download her résumé (PDF)|/resume.pdf]]'],
    follow: ['How do I contact her?', 'Is she open to work?'] }) },

  { id: 'why', words: ['why', 'hire her', 'stand out', 'unique', '~best', '~about her', '~who is', '~tell me about', '~summary', '~introduce', '~fit'], run: () => ({
    sql: "SELECT highlight FROM proof ORDER BY impact DESC LIMIT 5;",
    text: ['Five reasons, all with proof:', '• Unified 8 ERP systems into one sales model on Azure Databricks.', '• Reconciled two disagreeing reports line by line: 3,102 order lines matched exactly.', '• Cut a pipeline runtime by 69% with Spark tuning.', '• Owns a production SAP-to-Redshift pipeline end to end.', '• University gold medallist (9.56 CGPA), certified in DP-900 and DP-700.'],
    follow: ['What has she built?', 'Is she open to work?', 'How does she work with people?'] }) },

  { id: 'soft', words: ['soft skills', 'team', 'teamwork', 'communication', 'communicate', 'people', 'leadership', 'mentor', 'mentoring', 'collaborate', 'collaboration', 'stakeholder', 'personality', 'attitude'], run: () => ({
    sql: 'SELECT trait, example FROM soft_skills;',
    text: ['• Communication: she explains data problems in plain language, and walked business users and the client through a report reconciliation on validation calls.', '• Mentoring: she led a knowledge-transfer session for junior engineers on a full Azure lakehouse platform.', '• Ownership: she owns a production pipeline end to end, from business rules to the fix when it breaks.', '• Collaboration: she works closely with BI teams, business analysts and subject-matter experts.'],
    follow: ['Why should we hire her?', 'What languages does she speak?'] }) },

  { id: 'languages', words: ['speak', 'spoken', 'languages', 'kannada', 'hindi', 'english', 'telugu', 'tamil', 'language'], run: () => ({
    sql: 'SELECT name, level FROM languages;',
    text: [LANGUAGES.map((l) => `${l.name} (${l.level.toLowerCase().replace(' (spoken)', ', spoken')})`).join(', ') + '.'],
    follow: ['Where is she based?', 'What are her hobbies?'] }) },

  { id: 'location', words: ['where', 'based', 'location', 'live', 'lives', 'bangalore', 'bengaluru', 'india', 'located'], run: () => ({
    sql: 'SELECT based_in FROM engineers;',
    text: [`She's based in Bengaluru, India, and open to ${AVAILABILITY.cities.join(', ')} (${AVAILABILITY.mode.toLowerCase()}).`],
    follow: ['Is she open to work?', 'What languages does she speak?'] }) },

  { id: 'hobbies', words: ['hobbies', 'hobby', 'fun', 'free time', 'outside work', 'interests', 'weekend', 'chaat', 'motto', 'personal'], run: () => ({
    sql: 'SELECT hobby FROM off_the_clock;',
    text: [`Off the clock: ${HOBBIES.join(', ').toLowerCase()}.`, FUN_FACT, `Her motto: "${MOTTO}"`],
    follow: ['How does she work with people?', 'Why should we hire her?'] }) },

  { id: 'salary', words: ['salary', 'ctc', 'package', 'compensation', 'pay', 'expected', 'expectation', 'lpa'], run: () => ({
    sql: "SELECT expected_ctc FROM private_info; -- permission denied",
    text: ["That's best discussed with her directly.", `[[Email Meghana|mailto:${LINKS.email}]]`],
    follow: ['Is she open to work?', 'How do I contact her?'] }) },

  { id: 'links', words: ['github', 'leetcode', 'code', 'repo', 'repository', 'source'], run: () => ({
    sql: "SELECT url FROM profiles;",
    text: [`[[GitHub|${LINKS.github}]] · [[LeetCode|${LINKS.leetcode}]] · [[LinkedIn|${LINKS.linkedin}]]`, 'She practises SQL and Python on LeetCode every day.'],
    follow: ['What has she built?', 'What are her top skills?'] }) },

  { id: 'bot', words: ['who are you', 'are you ai', 'chatgpt', 'bot', 'how do you work', 'are you real'], run: () => ({
    sql: "SELECT * FROM how_this_works;",
    text: ["I'm a tiny rule-based assistant built by Meghana. I turn your question into SQL, run it on her profile tables in your browser, and answer in plain English. No AI service, and nothing you type leaves this page."],
    follow: ['What are her top skills?', 'Is she open to work?'] }) },
];

export const STARTERS = ['Is she open to work?', 'What are her top skills?', 'What has she built?', 'Why should we hire her?', 'Does she know Kafka?', 'Show her certifications'];

export function ask(input: string): Answer {
  const q = norm(input);
  if (/^\s*(select|show)\s/i.test(input)) {
    const r = runQuery(input);
    return { intent: 'sql', sql: input.trim(), result: r, text: [r.kind === 'error' ? r.message : 'Here are the rows:'], follow: STARTERS.slice(0, 3) };
  }

  // 1. "Does she know X?" style questions about a specific tool
  const asksSkill = has(q, ['know', 'knows', 'experience', 'experienced', 'use', 'used', 'uses', 'worked', 'work', 'familiar', 'can', 'does', 'skill', 'skilled', 'with', 'in']) > 0;
  const found = findSkills(q);
  const missing = NOT_ON_STACK.find((w) => q.includes(' ' + w.trim() + ' '));
  const cloudOnly = found.length === 0 && /( azure | aws | amazon | microsoft )/.test(q);
  if (asksSkill && missing && !found.length) {
    const word = missing.trim();
    return { intent: 'skill', sql: `SELECT area FROM skills WHERE tools = '${word}';`, result: runQuery(`SELECT area FROM skills WHERE tools = '${word}';`),
      text: [`${word[0].toUpperCase() + word.slice(1)} isn't on her stack yet.`, 'She does learn new platforms fast, though: she onboarded two ERP systems she had never used into a live data model.', '[[See what she does use →|/skills/]]'],
      follow: ['What are her top skills?', 'Does she know Python?'] };
  }
  if (found.length && !cloudOnly && found.length <= 3 && has(q, ['skills', 'stack', 'tools', 'technologies']) === 0) {
    const s = found[0];
    const sql = `SELECT area, tools FROM skills WHERE tools = '${s.name}';`;
    const where = s.used.length ? `She has used it in ${s.used.map(projLabel).join(' and ')}.` : s.note === 'academic' ? 'She learned it in college.' : s.note === 'certified' ? 'She is Microsoft certified in it (DP-700, Fabric Data Engineer Associate).' : s.note === 'listed' ? 'It is part of her Spark toolkit.' : 'She knows the basics.';
    return { intent: 'skill', sql, result: runQuery(sql),
      text: [`Yes, ${s.name} is on her stack${s.core ? ' and is one of her core skills' : ''} (${s.area.toLowerCase()}).`, ...(s.used.length ? [`What she did with it: ${s.proof.charAt(0).toLowerCase() + s.proof.slice(1)}`] : []), where, ...(found.length > 1 ? [`Also yes to ${found.slice(1).map((f) => f.name).join(' and ')}.`] : [])],
      follow: ['What are her top skills?', 'What has she built?', 'Is she open to work?'] };
  }

  // 2. best-scoring intent
  let best: Intent | null = null; let score = 0;
  for (const it of INTENTS) { const n = has(q, it.words); if (n > score) { score = n; best = it; } }
  if (best && score > 0) {
    const a = best.run(q);
    const runnable = /^(select|show)/i.test(a.sql) && !/proof|soft_skills|off_the_clock|private_info|profiles|documents|how_this_works|meghana/.test(a.sql);
    return { intent: best.id, ...a, result: runnable ? runQuery(a.sql) : undefined };
  }

  // 3. raw SQL typed into English mode
  if (/^\s*(select|show)\b/i.test(input)) {
    const r = runQuery(input);
    return { intent: 'sql', sql: input.trim(), result: r, text: [r.kind === 'error' ? r.message : 'Here are the rows:'], follow: STARTERS.slice(0, 3) };
  }

  return { intent: 'unknown', sql: "SELECT answer FROM knowledge WHERE question = ?; -- 0 rows",
    text: ["I don't have that one in my tables yet. Try one of these, or ask her directly:", `[[Email Meghana|mailto:${LINKS.email}]]`],
    follow: STARTERS.slice(0, 4) };
}
