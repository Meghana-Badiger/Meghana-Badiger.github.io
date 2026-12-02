---
title: SAP to Redshift, seven times a day
tagline: An AWS Glue pipeline that loads SAP sales and order data into Amazon Redshift seven times a day, feeding Power BI and emailed division reports.
stack: [AWS Glue, Amazon S3, Amazon Redshift, SAP OData, Python, pandas, NumPy]
problem: The region-wise sales table was wiped and rebuilt every day, so it only held two to three months of history. The labels that classify every row no longer matched how the business groups its divisions. And Power BI and the emailed reports disagreed, so people doubted both.
approach:
  - A Glue (Python Shell) job pulls invoices, pending orders and pending deliveries from SAP OData in date windows, with retries.
  - Classification rules in pandas and NumPy, files staged in S3, loaded into three Redshift tables.
  - An incremental load with an idempotent one-time backfill.
  - A line-by-line reconciliation between Power BI and the emailed reports.
results:
  - { value: "7×", label: "loads a day, about 11 minutes each" }
  - { value: "~390K", label: "rows of history, back to September 2024" }
  - { value: "3,102", label: "pending-order lines matched exactly" }
  - { value: "6", label: "root causes found for every other difference" }
mine:
  - "Owned the pipeline end to end: business rules, Redshift loads and validation."
  - Reworked the division classification across three tables and fixed a bug that mislabelled an entire division.
  - Built the incremental load and the history backfill.
  - Reconciled the two reports and explained the differences to business users and the client on validation calls.
team:
  - Power BI reports are built by the BI team.
challenges:
  - { title: "Two reports, two answers", text: "I matched pending orders on order, material, quantity and value. Every difference traced back to one of six causes, such as two SAP pulls at different times, USD versus INR and tax-inclusive versus tax-exclusive values." }
  - { title: "Changing live tables", text: "Two tables load by column position, so a new column could break the load. I used copy-on-write, sequenced the change so a load could never fail half-way, took backups and wrote the rollback first." }
  - { title: "Proving nothing else changed", text: "I tested a new consolidated report with mocked SAP, S3 and email to show the existing emails stayed exactly the same." }
differently: Avoid loads that depend on column position from the start. Name the columns in every load, so adding one is a small change instead of a careful operation.
---
