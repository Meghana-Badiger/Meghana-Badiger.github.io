---
title: One sales model from eight ERPs
tagline: A conformed EMEA sales model on Azure Databricks, built from eight ERP systems across three ERP families.
period: Jul 2025 to now
stack: [Azure Databricks, PySpark, Delta Lake, ADLS Gen2, Azure Data Factory, Azure Synapse, Dimensional modelling, Medallion architecture]
problem: Eight ERP systems across EMEA, from three ERP families (JD Edwards, Infor LN and Rascal). Each describes sales orders, customers, items and contracts its own way, and the target schema was designed around JD Edwards. Every region needed to report against one schema.
approach:
  - Multi-region Silver notebooks read the same business entity from every source, align the columns and union them into one table.
  - SHA-256 surrogate keys salted with the source system, so codes never collide across regions.
  - Metadata-driven orchestration with Azure Data Factory and a shared transform library.
  - Source data profiled before trusting the mapping sheet.
results:
  - { value: "8", label: "source systems in one schema" }
  - { value: "106", label: "column shared fact schema, South Africa included" }
  - { value: "0", label: "changes to logic six other regions rely on" }
  - { value: "69%", label: "less pipeline runtime after Spark tuning" }
mine:
  - Onboarded South Africa (Rascal) end to end, from source analysis across 18 tables to testing live in production.
  - Built the Italy (Infor LN) sales order fact and an account dimension on a 363-column schema.
  - Built the contract master dimension across all six JD Edwards regions.
  - Spark tuning, join optimisation and partitioning that cut pipeline runtime by 69%.
  - Ran a knowledge-transfer session for junior engineers on the whole platform.
team:
  - The wider platform, shared framework and orchestration.
  - Business analysts own the mapping sheets; subject-matter experts sign off data questions.
challenges:
  - { title: "Shared code, many regions", text: "Every notebook serves all regions, so a change for one could break six in production. I aliased the new source's columns to the existing names, so South Africa joined with zero changes to the shared logic." }
  - { title: "A source with no history", text: "Rascal keeps no ledger or archive history, so I removed the history windows and derived date variances from current versus original due dates." }
  - { title: "The spec was wrong", text: "The spec joined sales reps on a code field. Production data showed a different key matched 100%, so I validated joins against production, not the document." }
  - { title: "A silent bug", text: "Unit weights were cast to integer before converting kilograms to tonnes, which turned every part under 1,000 kg into zero. I raised it for sign-off." }
differently: Profile the source data on day one, before reading the mapping sheet. Profiling caught a wrong column name, trailing spaces on every name and the kilogram bug that the spec missed. A mapping spec is the starting point, not the final word.
---
