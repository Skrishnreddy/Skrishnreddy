<p align="center">
  <img src="assets/banner.svg" alt="Sai Krishna G — DevOps / DevSecOps Engineer at Siemens Healthineers. Building Secure Cloud Infrastructure | Kubernetes | DevSecOps | Platform Engineering | AI Automation" width="100%" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=16&duration=3200&pause=1200&color=8B949E&center=true&vCenter=true&width=640&lines=Secure+CI%2FCD+%C2%B7+Kubernetes+platforms+%C2%B7+Infrastructure+as+Code;Exploring+AI-powered+DevSecOps+with+local+and+cloud+LLMs" alt="Secure CI/CD, Kubernetes platforms, Infrastructure as Code. Exploring AI-powered DevSecOps." />
</p>

## About

I'm a **DevOps / DevSecOps Engineer at Siemens Healthineers** in Bengaluru, with 4+ years in IT and engineering. I build scalable cloud infrastructure, secure CI/CD pipelines and Kubernetes platforms, and I care about making security a default part of delivery rather than a gate at the end.

Outside work, I build hands-on projects to go deeper: real Kubernetes environments on my own machine, infrastructure automation with Terraform and Ansible, and AI-assisted DevSecOps tooling that pairs deterministic scanners with LLM reasoning. The projects below are personal and hackathon work, not company systems.

| Cloud & Platform Engineering | DevSecOps & Security | AI-powered DevOps |
|---|---|---|
| Infrastructure as Code, Kubernetes, CI/CD and observability on AWS and Azure | SAST, SCA, secret detection and container security built into pipelines | LLM-assisted triage, remediation and learning tools that never act without verification |

## Tech stack

**Cloud & IaC**  
![AWS](https://img.shields.io/badge/AWS-232F3E?style=flat-square&logo=amazonwebservices&logoColor=white)
![Azure](https://img.shields.io/badge/Azure-0078D4?style=flat-square&logo=microsoftazure&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-1f2328?style=flat-square&logo=linux&logoColor=white)
![Terraform](https://img.shields.io/badge/Terraform-7B42BC?style=flat-square&logo=terraform&logoColor=white)
![Ansible](https://img.shields.io/badge/Ansible-EE0000?style=flat-square&logo=ansible&logoColor=white)

**DevOps & Platform**  
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=flat-square&logo=kubernetes&logoColor=white)
![Helm](https://img.shields.io/badge/Helm-0F1689?style=flat-square&logo=helm&logoColor=white)
![Jenkins](https://img.shields.io/badge/Jenkins-D24939?style=flat-square&logo=jenkins&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)

**DevSecOps**  
![SonarQube](https://img.shields.io/badge/SonarQube-4E9BCD?style=flat-square&logo=sonarqube&logoColor=white)
![Semgrep](https://img.shields.io/badge/Semgrep-1f2328?style=flat-square&logo=semgrep&logoColor=white)
![Trivy](https://img.shields.io/badge/Trivy-1904DA?style=flat-square&logo=aqua&logoColor=white)
![SAST · DAST · SCA](https://img.shields.io/badge/SAST_·_DAST_·_SCA-30363d?style=flat-square)
![Supply chain security](https://img.shields.io/badge/Supply_chain_security-30363d?style=flat-square)

**Observability**  
![Prometheus](https://img.shields.io/badge/Prometheus-E6522C?style=flat-square&logo=prometheus&logoColor=white)
![Grafana](https://img.shields.io/badge/Grafana-F46800?style=flat-square&logo=grafana&logoColor=white)
![Elastic](https://img.shields.io/badge/ELK-005571?style=flat-square&logo=elasticstack&logoColor=white)
![OpenTelemetry](https://img.shields.io/badge/OpenTelemetry-425CC7?style=flat-square&logo=opentelemetry&logoColor=white)

**AI & Automation**  
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=flat-square&logo=langchain&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-1C3C3C?style=flat-square&logo=langgraph&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-1f2328?style=flat-square&logo=ollama&logoColor=white)

## Featured projects

### PandaShield AI — AI-powered DevSecOps remediation

**The problem:** scanners produce long lists of findings with little context, and AI assistants on their own can invent vulnerabilities that don't exist.

**The approach:** PandaShield runs deterministic scanners first, then uses an LLM only to explain, prioritise and fix what the scanners actually verified. The full platform (private, in active development) scans repositories, proposes AI-guided fixes, checks them through pre-flight safety gates and opens pull requests. GitHub support is verified live; Azure DevOps support is implemented and mock-tested.

The public **[Hackathon Edition](https://github.com/Skrishnreddy/pandashield-ai-hackathon)** is a separate build for the Google Cloud AI Builder Cup 2026: 35 SAST rules, secret detection with redaction, OSV.dev dependency CVEs, and Gemini triage. Any finding ID Gemini returns that the scanners didn't produce is discarded.

```mermaid
flowchart LR
  U([Developer]) -->|Google sign-in| FE[React UI]
  FE -->|HTTPS + Firebase ID token| API[Node.js API on Cloud Run]
  API --> S[Scanners: SAST · secrets · OSV.dev]
  S -->|verified findings only| G[Gemini on Vertex AI]
  G -->|explanation · priority · fix| API
  API --> DB[(Cloud Firestore)]
  FE -.->|live read-only history| DB
```

`Node.js` `React` `Gemini` `Vertex AI` `Cloud Run` `Firestore` `Firebase Auth` `SARIF`

### DevOpsLab — local-first DevOps & Kubernetes playground

**The problem:** learning Kubernetes and DevOps properly needs a real cluster you're free to break, not slides or a shared sandbox.

**The approach:** one command brings up a 3-node kind cluster on Colima, with browser terminals in hardened sandboxes, a Kubernetes explorer, live infrastructure health checks and a deployable microservice shop (CloudMart) to deploy, break and reset. It's built in phases: phases 1–4 work today, and lessons, troubleshooting scenarios and a local AI teacher on Ollama are planned and labelled as such.

**[Repository →](https://github.com/Skrishnreddy/devopslab)**

```mermaid
flowchart LR
  L([Learner]) -->|127.0.0.1 only| UI[React UI]
  UI -->|REST + WebSocket| API[FastAPI]
  API --> DB[(SQLite)]
  API -->|fixed CLI calls| T[colima · docker · kind · helm]
  API -->|scoped kubeconfig| K
  subgraph VM[Colima VM]
    subgraph K[kind cluster · 3 nodes]
      CM[CloudMart: React · FastAPI · PostgreSQL · Redis]
    end
  end
```

`FastAPI` `React` `Kubernetes` `kind` `Colima` `Helm` `Docker` `Ollama`

### Bengaluru Bites on Kubernetes — a three-tier app, run like production

**The problem:** most Kubernetes demos stop at a single Deployment. Real services need state, scaling, backups and network isolation.

**The approach:** a FastAPI API, PostgreSQL as a StatefulSet on a persistent volume, and an nginx front end, behind a Traefik Ingress. The HPA scales the API from 2 to 6 pods, a CronJob takes database backups, and default-deny NetworkPolicies allow only frontend → API → database. Pods run as non-root, with a read-only root filesystem for the API, and database credentials live in a Kubernetes Secret, never in Git. Everything is assembled with Kustomize. It's a hands-on learning build run on a local Docker Desktop cluster, not a hosted service.

**[Repository →](https://github.com/Skrishnreddy/bengaluru-bites-k8s)**

```mermaid
flowchart LR
  B([Browser]) --> I[Traefik Ingress]
  I --> F[nginx frontend]
  F --> A[FastAPI pods · HPA 2–6]
  A --> P[(postgres-0 StatefulSet)]
  P --> V[(PersistentVolumeClaim)]
  C[CronJob backups] --> P
```

`Kubernetes` `FastAPI` `PostgreSQL` `nginx` `Traefik` `HPA` `NetworkPolicy` `Kustomize`

## More projects

| Project | What it is | Stack |
|---|---|---|
| [SnowShield CoCo Copilot](https://github.com/Skrishnreddy/SnowShield-CoCo-Copilot) | Risk, fraud and regulatory intelligence copilot (hackathon) | Snowflake Cortex AI · Streamlit · Python |
| [aegisops](https://github.com/Skrishnreddy/aegisops-demo-vulnerable-app) | AI-driven DevSecOps remediation demo with GitHub PR automation | Python · GitHub Actions |
| [gemini-journal](https://github.com/Skrishnreddy/gemini-journal) | AI journaling app on Cloud Run (Google Cloud Gen AI Academy) | React · Cloud Run · Firestore · Gemini |
| [Ansible-RealTime-Projects](https://github.com/Skrishnreddy/Ansible-RealTime-Projects) | Playbooks for Jenkins, Prometheus as a service and MySQL backups | Ansible · Vagrant |

## Experience

| Role | Organisation | Period |
|---|---|---|
| DevOps / DevSecOps Engineer | Siemens Healthineers | Current |
| Senior Software Engineer | CitiusTech | Sep 2024 – Sep 2026 |
| Engineer | Cisco (via Adecco India) | May 2022 – Aug 2024 |

Highlights from CitiusTech, as shared on my LinkedIn:

- **Windows Server 2022 image automation:** built images with Packer and used Ansible to install and manage Tomcat, NGINX, JDK and system tools, giving consistent server environments with less manual work.
- **Generative AI for Azure DevOps (prototype):** an agentic assistant that drafts YAML pipelines, suggests fixes for pipeline errors and proposes infrastructure changes from prompts.

## Certifications & recognition

| | Credential | Issued by | Date |
|---|---|---|---|
| ![Microsoft](https://img.shields.io/badge/-0078D4?style=flat-square&logo=microsoft&logoColor=white) | [DevOps Engineer Expert (AZ-400)](https://learn.microsoft.com/en-us/users/gsaikrishnareddy-6558/credentials/certification/devops-engineer?tab=credentials-tab) | Microsoft | Oct 2025 |
| ![Microsoft](https://img.shields.io/badge/-0078D4?style=flat-square&logo=microsoft&logoColor=white) | [Azure Administrator Associate (AZ-104)](https://learn.microsoft.com/en-us/users/gsaikrishnareddy-6558/credentials/certification/azure-administrator?tab=credentials-tab) | Microsoft | Oct 2025 |
| ![Microsoft](https://img.shields.io/badge/-0078D4?style=flat-square&logo=microsoft&logoColor=white) | [Azure Fundamentals (AZ-900)](https://learn.microsoft.com/api/credentials/share/en-us/Gsaikrishnareddy-6558/8D6A340E776B0EAE?sharingId) | Microsoft | Apr 2024 |
| ![nasscom](https://img.shields.io/badge/nasscom-1f2328?style=flat-square) | [AI-Assisted Coding Developer Workshop](https://www.linkedin.com/feed/update/urn:li:ugcPost:7521143445860593664/) | nasscom | 2026 |
| ![Google Cloud](https://img.shields.io/badge/-4285F4?style=flat-square&logo=googlecloud&logoColor=white) | [Gen AI Academy APAC 2026, Cohort 3 Ideathon: participation](https://www.linkedin.com/feed/update/urn:li:activity:7523440782507188224/) (submission: Gemini Journal) | Google Cloud · Hack2skill | 2026 |
| ![Google Cloud](https://img.shields.io/badge/-4285F4?style=flat-square&logo=googlecloud&logoColor=white) | [PandaShield showcased in #MeetTheBuilders](https://www.linkedin.com/feed/update/urn:li:activity:7525594336361635840/) | Google Cloud · Hack2skill | 2026 |

## Writing

I post practical DevOps, SRE and DevSecOps explainers on [LinkedIn](https://www.linkedin.com/in/saikrishna-cloudops/recent-activity/all/), including [why I don't blindly trust AI-generated security fixes](https://www.linkedin.com/feed/update/urn:li:activity:7522500901966651393/). Recent topics: secure CI/CD pipelines, Terraform state locking and modules vs workspaces, Kubernetes requests and limits, DNS debugging in Kubernetes, GitOps vs push-based CD, SLIs/SLOs/SLAs, secrets management, and blameless post-mortems.

## GitHub activity

<p>
  <img src="assets/stats.svg" alt="GitHub activity: contributions, commits, pull requests, repositories and stars" width="49%" />
  <img src="assets/languages.svg" alt="Most-used languages across public repositories" width="49%" />
</p>
<p>
  <img src="https://github-readme-streak-stats.herokuapp.com/?user=Skrishnreddy&theme=github-dark-blue&hide_border=true&background=0D1117" alt="GitHub contribution streak" width="98%" />
</p>

## Contact

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/saikrishna-cloudops/)
[![Portfolio](https://img.shields.io/badge/Portfolio-0d1117?style=flat-square&logo=githubpages&logoColor=white)](https://skrishnreddy.github.io/saikrishna.github.io/)
