---
title: Retail360, batch and streaming platform
tagline: An end-to-end retail data platform with batch and real-time ingestion, a medallion warehouse, automated data quality, dashboards and CI/CD, all in Docker.
stack: [Python, PySpark, Apache Airflow, dbt, PostgreSQL, Apache Kafka, Great Expectations, Apache Superset, Docker Compose, GitHub Actions]
problem: I wanted to build the whole lifecycle a real data team runs, from raw sources to a dashboard, on one machine and by myself.
approach:
  - Synthetic orders, customers and products generated with Python and Faker.
  - A daily Airflow DAG runs PySpark ingestion into a Bronze schema, with a row-count gate.
  - A Kafka producer publishes an order every 2 seconds; a consumer tracks running revenue.
  - dbt models Bronze into Silver and Gold, tested by dbt and Great Expectations, charted in Superset.
  - GitHub Actions runs the models and all tests on every push.
results:
  - { value: "19/19", label: "dbt tests passing" }
  - { value: "15", label: "Great Expectations checks" }
  - { value: "7", label: "Docker Compose services" }
  - { value: "~1 min", label: "CI run on every push" }
mine:
  - Everything. Designed, built, debugged and documented end to end, solo.
team:
  - No team on this one.
challenges:
  - { title: "Containers missing their tools", text: "Airflow tasks failed because PySpark, Java and Faker weren't inside the container. I built a custom image (Airflow, OpenJDK 17, PySpark) and fixed networking to use service names instead of localhost." }
  - { title: "Hidden errors", text: "I surfaced subprocess errors in the Airflow task logs to find exact root causes instead of guessing." }
  - { title: "Version clashes", text: "I pinned working versions of dbt, Great Expectations and the Kafka client for a newer Python runtime." }
differently: "Make Bronze loads rerun-safe from the start, run Great Expectations as an Airflow task, and stream Kafka straight into Bronze. Next up: a customer segmentation layer and a cloud deployment."
github: https://github.com/Meghana-Badiger/retail360-pipeline
---
