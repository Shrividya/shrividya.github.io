# Shrividya Hegde

Senior Applied AI Engineer — Agentic Workflows, RAG, LLMs, Guardrails & Airflow
Alpharetta, GA (Atlanta metro) | shrividyahegde222@gmail.com | linkedin.com/in/shrividya-hegde-shri-91562365
github.com/Shrividya | shrividya.github.io | medium.com/@shrihegde | sessionize.com/shrividya-hegde

---

## Summary

Senior Applied AI Engineer building agentic workflows, RAG systems and agent tool gateways, with evaluation, guardrails, and observability and monitoring for AI workloads, orchestrated on Apache Airflow. Authorized to work in the US (H4 EAD).

---

## Key Achievements

- **Production RAG:** built and deployed a release-risk service answering in ~2 s end to end at ~$0.005 per query, cutting release decision time ~40%.
- **Agentic reliability:** built a self-healing Airflow 3 pipeline in which an LLM agent proposes SQL fixes that deterministic code verifies, behind a risk-based approval gate with PII redaction and a sandboxed agent pod.
- **Open source:** Apache Airflow Champion (#1 globally in Q3 2026, Top 5 in Q2 2026) with 7 merged pull requests.
- **Speaking:** Airflow Summit 2026, Austin ("Orchestrating and Testing RAG Pipelines with Airflow"); Airflow Summit Online Reconnect, Nov 2026 ("Self-Healing Airflow: Pipelines That Fix Themselves"); Apache Airflow NYC Meetup (Jun 2026); dbt community session on Airflow + dbt with Cosmos.
- **Recognition:** Top 21 finalist, WomenTech Network Global Awards 2026 (Community Contribution).

---

## Technical Skills

**LLM & RAG:** LLM applications, RAG, tool/function calling, AI agents (Claude Agent SDK, MCP), hybrid search, reranking, embeddings, vector search (ChromaDB, FAISS, Qdrant), LangChain, OpenAI API, Azure OpenAI, Amazon Bedrock, OCR (Amazon Textract), FastAPI

**Evaluation & Reliability:** RAGAS, RAG quality gates, MLflow on Databricks (observability and evals), NeMo Guardrails, human-in-the-loop, Langfuse, monitoring, CI/CD release gating, regression testing, data security, PII masking, data governance

**Platform & Data:** Apache Airflow 3.x/2.x (Dynamic Task Mapping, Assets, DAG Versioning), Astronomer, dbt and Cosmos, PySpark, Databricks, Delta Lake, DuckDB, PostgreSQL, ETL/ELT

**Cloud & Languages:** AWS, GCP, Azure, Kubernetes, Docker, Terraform, GitHub Actions; Python, SQL, Bash

---

## Professional Experience

### Freelance AI & Data Engineer | Sep 2026 – Present
*Self-employed | Remote, United States*

- Scope ambiguous client problems and deliver end-to-end RAG pipelines and orchestrated AI/data workflows via Topmate, with validation checks and failure handling for production reliability.
- Mentor engineers on data and AI architectures and production debugging (Ediso.ai Founding Expert Spotlight; Topmate 5.0 rating across 13 reviews).

### Apache Airflow Open-Source Contributor | Jan 2026 – Present
*The Apache Software Foundation | Remote*

- Named Apache Airflow Champion (Jan 2026) for community contributions beyond code.
- Merged 7 pull requests into Apache Airflow (docs and typo fixes, a SparkKubernetesOperator improvement, a UI rendering fix and issue-template improvements); review PRs for Apache Airflow and Apache Spark; contribute to Airflow 3 feature work and governance discussions.

### Career Break | Dec 2025 – Aug 2026
*Work authorization renewal*

- Named Apache Airflow Champion (Jan 2026) and merged 7 pull requests into Apache Airflow; spoke at the Apache Airflow NYC Meetup (Jun 2026) on Airflow + AI; talk accepted for Airflow Summit 2026, Austin.
- Volunteered as Chapter Lead for Women in Data New Jersey (Mar–Nov 2026), running bootcamps on SQL, Python, PySpark and applied ML.

### Senior Software Engineer, Observability | Mar 2022 – Nov 2025
*Astronomer | Bengaluru, India (Remote) and Parsippany, NJ*

- Joined as an SDET, grew into data platform and AI engineering; sole engineer owning quality, release reliability and Airflow 3 regression testing for Astro Observe.
- Built and deployed a RAG release-risk service (LangChain, ChromaDB, OpenAI) that matches failures from CI test logs (~3,000 tests, 500–700 per run, twice weekly) to a dynamically updated golden dataset (~150 hand-written seeds) with layered text and embedding matching, and answers CLI release-risk questions with citations to error logs.
- Built an LLM-powered test-log summarizer to speed up debugging and root-cause analysis in the Astro release pipeline.
- Designed cloud-native Airflow pipeline frameworks across AWS, GCP and Azure, lifting throughput 30%.
- Built enterprise-grade test automation pipelines for API and backend testing that served as release gates, running tests based on pytest markers configured for each use case.
- Built Airflow DAGs for commit-level release gating and sign-off, and embedded data quality and observability checks in GitHub Actions CI/CD.
- Automated cloud resource lifecycle management with GCP and AWS CLI tooling, cutting cloud bills ~40% (acknowledged in stakeholder feedback).

### Senior Automation Engineer, Core Payments Data | May 2021 – Feb 2022
*Commonwealth Bank of Australia | Bengaluru, India*

- Led automation strategy across microservices (95% coverage, testing costs down 15%) and built end-to-end test and data validation frameworks for payment orchestration pipelines; received the Best Partner Award for cross-team quality impact.
- Implemented service virtualization with CA DevTest across multiple platforms in test automation frameworks, eliminating regression suite flakiness.

### Senior Automation Engineer | May 2020 – May 2021
*KPMG India (Center of Excellence) | Bengaluru, India (Client: Shell India)*

- Designed enterprise-standard frameworks for test automation, Terraform cloud automation and Azure Data Factory pipelines across 4+ delivery teams, cutting manual QA cycles 25%.
- Built a Python/VBScript PII anonymization gateway ahead of data pipelines so dashboards showed statistics only, supporting data governance.
- SME and day-to-day stakeholder contact for the client (Power BI management dashboards); owned multi-vendor tool evaluations and delivered an SAP S/4 HANA automation proof of concept (BrowserStack, Appium).

### Senior Automation Engineer | Jun 2014 – Apr 2020
*Tata Consultancy Services | Bengaluru & Sydney (Clients: American Express, Commonwealth Bank of Australia)*

- Built Selenium and Java automation frameworks with CI/CD (Jenkins, Maven) for banking platforms (manual testing down 50%, deployment frequency up 35%) and Java tooling for SQL/PL/SQL operations (manual database intervention down 60%).
- Initiated test log validation automation (Java, VBScript); at the Sydney client site, built enterprise automation frameworks for the Retail and Commerce platform with CA DevTest service virtualization to simulate dependent systems and reduce onboarding effort. Earned the TCS Star, Service Commitment and three On the Spot awards.

---

## Projects

- **Agentic Pipeline Reliability** (Airflow 3, Kubernetes, Claude Haiku, MLflow on Databricks): self-healing Airflow pipeline where an LLM agent triages data-contract violations and proposes SQL fixes that deterministic code verifies, behind a risk-based approval gate, with PII redaction and a sandboxed agent pod. github.com/Shrividya/Agentic-Pipeline-Reliability
- **Proactive POS Fraud Detection** (Kafka, Claude Haiku, MLflow, Airflow 3, Streamlit): real-time demo on simulated card payments, where an ML model scores each one and two Claude agents investigate uncertain cases and fraud rings, with capped automatic blocks and a human approval queue. github.com/Shrividya/ProactiveFraudDetection
- **Airflow DAG Anti-Pattern Checker** (Python, Streamlit, GitHub Actions): linter that flags reliability, performance and security problems in Airflow 3 DAGs, from the command line or CI. github.com/Shrividya/airflow-dag-anti-pattern-checker
- **DuckDB Data Analyst Agent** (Claude API, DuckDB, MotherDuck): read-only SQL agent over the Olist e-commerce dataset. github.com/Shrividya/duckdbAgents
- **Resume Analyser RAG** (LangChain, FAISS, OpenAI API): semantic search and Q&A over uploaded resumes. github.com/Shrividya/article-insights-pipeline/tree/main/rag_resume
- **Article Insights NLP Pipeline** (Airflow 3, NLTK): parallel DAG tasks for keywords, summaries, sentiment, entities and readability, with JSON output. github.com/Shrividya/article-insights-pipeline

---

## Writing and Community

- **Writing & Editing:** Writer for the Apache Airflow Medium publication, Data Engineer Things, Code to Deploy and Data Engineering Bytes (Packt); editor for Python in Plain English, Stackademic, AI in Plain English, dbt Analytics, AWS in Plain English and the IIP series (Volume 6S3, 2026). YouTube tutorials; "The DataFlow" podcast guest.
- **Community:** Director, Women in Big Data, Atlanta (Oct 2026 – Present); Chapter Lead, Women in Data, Atlanta (Nov 2026 – Present) and New Jersey (Mar 2026 – Nov 2026); volunteer AI Implementation Engineer, AI Engine Labs (Women Applying AI).

---

## Education and Certifications

**Education:** B.E. Computer Science and Engineering, Malnad College of Engineering, 2014 (CGPA 9.06 / 10)

**Certifications:** Astronomer: AI Orchestration with Apache Airflow (2026), DAG Authoring for Airflow 3 (2025) and Airflow 2 (2025); DataCamp: AI Engineer for Developers Associate (2026); AWS Certified Cloud Practitioner (2025); Databricks Academy: Generative AI Fundamentals (2025)
