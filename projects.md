---
layout: page
title: "Projects"
permalink: /projects/
description: "Engineering architecture and algorithmic deep-dives into Anxun Intelligence (iftheones/anxun-intelligence) and Near Science / Kelin (iftheones/kelin)."
---

# Projects & Engineering Architecture

A comprehensive technical overview of my two flagship software systems—**[Anxun Intelligence](https://github.com/iftheones/anxun-intelligence)** and **[Near Science (Kelin)](https://github.com/iftheones/kelin)**—covering multi-agent asynchronous runtimes, Model Context Protocol (MCP) tool governance, geo-spatial clustering, and robust statistical quality control. Click any architecture diagram or UI screenshot to inspect it in full resolution.

---

## 1. Anxun Intelligence

<div class="project-card__identity" style="margin: 12px 0 14px;">
  <div class="project-logo">
    <img src="{{ '/images/projects/anxun/icon.png' | relative_url }}" alt="Anxun Intelligence Logo">
  </div>
  <div>
    <div class="project-card__title-row">
      <a class="repo-badge" href="https://github.com/iftheones/anxun-intelligence" target="_blank" rel="noopener">
        <svg width="13" height="13" aria-hidden="true"><use href="#icon-github"/></svg>
        <span>github.com/iftheones/anxun-intelligence</span>
        <svg width="11" height="11" aria-hidden="true"><use href="#icon-arrow-up-right"/></svg>
      </a>
      <span class="mono-tag mono-tag--primary">Python · FastAPI · Asyncio</span>
      <span class="mono-tag mono-tag--accent">MCP / A2A · MITRE ATT&amp;CK for ICS</span>
      <span class="mono-tag">React 18 · TypeScript · Electron</span>
    </div>
    <div class="project-card__sub">AI Multi-Agent Industrial Network Security Operations Assistant · Project Lead · Resident Project at Yangzhou OPC Community</div>
  </div>
</div>

**Anxun Intelligence** transforms complex Operational Technology (OT) and Industrial Control System (ICS) security workflows into an automated, guardrailed closed loop for compact IT/OT operations teams. Rather than relying on fragmented log dashboards or manual device CLI sessions, Anxun orchestrates five autonomous agents over an asynchronous **A2A (Agent-to-Agent) Message Bus** (`asyncio.Queue`) and exposes heterogeneous network/field assets through standardized **Model Context Protocol (MCP)** servers.

### Layered System Architecture

<figure class="arch-showcase js-lightbox" data-full="{{ '/images/projects/anxun/architecture.png' | relative_url }}" data-caption="Anxun Intelligence — 4-Tier Architecture: Presentation Layer, Orchestration & A2A Bus, MCP Capability Layer, and YAML Ontology Layer">
  <img src="{{ '/images/projects/anxun/architecture.png' | relative_url }}" alt="Anxun Intelligence System Architecture">
  <span class="arch-showcase__hint">Click to zoom</span>
</figure>

<div class="pipeline-flow">
  <span class="pipeline-node">DetectAgent</span>
  <span class="pipeline-arrow">→</span>
  <span class="pipeline-node">IntentAgent</span>
  <span class="pipeline-arrow">→</span>
  <span class="pipeline-node">PolicyAgent</span>
  <span class="pipeline-arrow">→</span>
  <span class="pipeline-node">ExecuteAgent</span>
  <span class="pipeline-arrow">→</span>
  <span class="pipeline-node">VerifyAgent</span>
  <span class="pipeline-arrow">↺</span>
  <span class="pipeline-node">Symmetric Rollback &amp; Replan</span>
</div>

### Sliding-Window OT Anomaly Detection Engine (`backend/app/agents.py`)

<div class="table-wrap">
  <table class="spec-table">
    <thead>
      <tr>
        <th>Rule ID</th>
        <th>Threat Scenario</th>
        <th>Sliding-Window Detection Logic</th>
        <th>Window / Threshold</th>
        <th>Severity</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><code>R-UNAUTH-WRITE</code></td>
        <td>Unauthorized Modbus Write</td>
        <td>Modbus write function codes (<code>FC ∈ {5, 6, 15, 16}</code>) targeting PLCs from non-whitelisted hosts</td>
        <td><code>60s / &gt;= 1</code></td>
        <td><strong>High</strong></td>
      </tr>
      <tr>
        <td><code>R-RECON</code></td>
        <td>Network Reconnaissance</td>
        <td>Single source probing multiple distinct internal OT destination IPs</td>
        <td><code>10s / &gt; 12 targets</code></td>
        <td>Medium</td>
      </tr>
      <tr>
        <td><code>R-EXFIL</code></td>
        <td>Industrial Data Exfiltration</td>
        <td>Internal control-zone host transferring anomalous outbound byte volume</td>
        <td><code>30s / &gt; 2 MB</code></td>
        <td><strong>High</strong></td>
      </tr>
      <tr>
        <td><code>R-SYN-FLOOD</code></td>
        <td>Field Device SYN Flood</td>
        <td>TCP <code>SYN=1, ACK=0</code> flood surge targeting PLC control ports</td>
        <td><code>5s / &gt; 80 packets</code></td>
        <td><strong>High</strong></td>
      </tr>
    </tbody>
  </table>
</div>

### MITRE ATT&CK for ICS Ontology & MCP Execution Guardrails

- **Ontology-Grounded Intent Reasoning**: `IntentAgent` fuses 4-layer **Purdue Enterprise Reference Architecture** topology context (`L4 Enterprise`, `L3 Operations`, `L2 Process Control`, `L1 Field Devices`) with **MITRE ATT&CK for ICS** technique mappings (`T0836`, `T0855`, `T0840`, `T0846`, `T0859`, `T0866`, `T0883`, `T0814`, `T0815`), classifying incidents into five structured intents (`RECON`, `LATERAL_MOVEMENT_TO_OT`, `UNAUTHORIZED_SETPOINT_CHANGE`, `DATA_EXFILTRATION`, `DOS_ON_FIELD_DEVICE`) with four-stage validation and offline fallback—achieving **100% intent classification accuracy** and **<5% two-stage false alarm rate**.
- **Deterministic Tool Guardrails & Rollback**: `ExecuteAgent` enforces strict MCP tool whitelisting (`ALLOWED_TOOLS`), CIDR network validation, positive integer TTL bounds, and risk-radar scoring; `VerifyAgent` evaluates post-execution telemetry assertions (`==`, `!=`, `<`, `<=`, `>`, `>=`) and triggers automated symmetric rollback whenever verification fails.
- **REST & Real-Time WebSocket API Surface**: Exposes `/api/topology`, `/api/incidents`, `/api/flows/ingest` (5-agent closed-loop ingestion), `/api/command` (natural-language operator intent parsing), and `/ws/events` (live A2A bus streaming).

### Operational Workbench Showcase

<div class="visual-gallery">
  <figure class="vtile js-lightbox" data-full="{{ '/images/projects/anxun/home-overview.png' | relative_url }}" data-caption="Anxun Intelligence — Home Overview & Purdue 4-Layer Model">
    <img src="{{ '/images/projects/anxun/home-overview.png' | relative_url }}" alt="Home Overview" loading="lazy">
    <span class="vtile__cap"><span>1. Home &amp; Purdue Model</span><span>↗</span></span>
  </figure>
  <figure class="vtile js-lightbox" data-full="{{ '/images/projects/anxun/network-topology.png' | relative_url }}" data-caption="Anxun Intelligence — Industrial Network Asset Topology">
    <img src="{{ '/images/projects/anxun/network-topology.png' | relative_url }}" alt="Network Topology" loading="lazy">
    <span class="vtile__cap"><span>2. Purdue Asset Topology</span><span>↗</span></span>
  </figure>
  <figure class="vtile js-lightbox" data-full="{{ '/images/projects/anxun/attack-analysis.png' | relative_url }}" data-caption="Anxun Intelligence — AI Attack Intent & MITRE ICS Analysis">
    <img src="{{ '/images/projects/anxun/attack-analysis.png' | relative_url }}" alt="Attack Analysis" loading="lazy">
    <span class="vtile__cap"><span>3. MITRE Intent Analysis</span><span>↗</span></span>
  </figure>
  <figure class="vtile js-lightbox" data-full="{{ '/images/projects/anxun/agent-collaboration.png' | relative_url }}" data-caption="Anxun Intelligence — Five-Agent Closed-Loop Collaboration Workspace">
    <img src="{{ '/images/projects/anxun/agent-collaboration.png' | relative_url }}" alt="5-Agent Collaboration" loading="lazy">
    <span class="vtile__cap"><span>4. 5-Agent Collaboration</span><span>↗</span></span>
  </figure>
  <figure class="vtile js-lightbox" data-full="{{ '/images/projects/anxun/mcp-tools.png' | relative_url }}" data-caption="Anxun Intelligence — MCP Multi-Device Tool Center">
    <img src="{{ '/images/projects/anxun/mcp-tools.png' | relative_url }}" alt="MCP Tools" loading="lazy">
    <span class="vtile__cap"><span>5. MCP Multi-Device Center</span><span>↗</span></span>
  </figure>
  <figure class="vtile vtile--diagram js-lightbox" data-full="{{ '/images/projects/anxun/architecture.png' | relative_url }}" data-caption="Anxun Intelligence — 4-Tier System Architecture">
    <img src="{{ '/images/projects/anxun/architecture.png' | relative_url }}" alt="System Architecture" loading="lazy">
    <span class="vtile__cap"><span>6. Layered Architecture</span><span>↗</span></span>
  </figure>
</div>

---

## 2. Near Science (Kelin)

<div class="project-card__identity" style="margin: 12px 0 14px;">
  <div class="project-logo project-logo--wide">
    <img src="{{ '/images/projects/kelin/logo.svg' | relative_url }}" alt="Near Science (Kelin) Logo">
  </div>
  <div>
    <div class="project-card__title-row">
      <a class="repo-badge" href="https://github.com/iftheones/kelin" target="_blank" rel="noopener">
        <svg width="13" height="13" aria-hidden="true"><use href="#icon-github"/></svg>
        <span>github.com/iftheones/kelin</span>
        <svg width="11" height="11" aria-hidden="true"><use href="#icon-arrow-up-right"/></svg>
      </a>
      <span class="mono-tag mono-tag--primary">Java 17 · Spring Boot 3.1.5</span>
      <span class="mono-tag mono-tag--accent">Spatial K-Means++ · Robust Statistics</span>
      <span class="mono-tag">MySQL 8.0 · Vue.js · ECharts</span>
    </div>
    <div class="project-card__sub">Cross-Regional Scientific Field Survey Collaboration, Instrument Sharing &amp; Multi-Sample Verification Platform · Project Lead (CAS Innovation Program)</div>
  </div>
</div>

**Near Science (Kelin)** addresses four structural bottlenecks in cross-regional scientific field surveys: prohibitive travel and logistics overhead, uneven field-sampling quality, low utilization of specialized scientific instruments (e.g., YSI multiparameter water meters, RTK GNSS receivers, portable XRF analyzers), and isolated, non-reusable survey datasets.

### Four-Tier Architecture & Scientific Computation Engine

<div class="visual-gallery visual-gallery--two" style="margin: 14px 0 18px;">
  <figure class="vtile vtile--diagram js-lightbox" data-full="{{ '/images/projects/kelin/architecture.jpg' | relative_url }}" data-caption="Near Science (Kelin) — Four-Party Client Tier, Stateless JWT API Gateway, Scientific QC Engine & Hybrid Storage">
    <img src="{{ '/images/projects/kelin/architecture.jpg' | relative_url }}" alt="Near Science System Architecture">
    <span class="vtile__cap"><span>4-Tier System Architecture</span><span>↗</span></span>
  </figure>
  <figure class="vtile vtile--diagram js-lightbox" data-full="{{ '/images/projects/kelin/scientific-engine.svg' | relative_url }}" data-caption="Near Science (Kelin) — Haversine K-Means++, 4-Factor Hybrid Dispatch & MAD Modified Z-Score Pipeline">
    <img src="{{ '/images/projects/kelin/scientific-engine.svg' | relative_url }}" alt="Near Science Algorithmic Pipeline">
    <span class="vtile__cap"><span>Scientific Computation &amp; QC Pipeline</span><span>↗</span></span>
  </figure>
</div>

<div class="pipeline-flow">
  <span class="pipeline-node">Spatial Task Decomposition</span>
  <span class="pipeline-arrow">→</span>
  <span class="pipeline-node">4-Factor Hybrid Dispatch</span>
  <span class="pipeline-arrow">→</span>
  <span class="pipeline-node">Local Sampling &amp; Instrument Rental</span>
  <span class="pipeline-arrow">→</span>
  <span class="pipeline-node">MAD Cross-Verification</span>
  <span class="pipeline-arrow">→</span>
  <span class="pipeline-node">SHA-256 Open Archival</span>
</div>

### Core Algorithmic Modules (`ScientificAlgorithmService.java`)

<div class="formula-block">
1. Spatial-Temporal Task Decomposition (POST /algorithm/decompose):<br>
   d(φ₁, λ₁, φ₂, λ₂) = 2R · atan2(√a, √(1 − a)),   R = 6371.0 km<br>
   a = sin²(Δφ / 2) + cos(φ₁)·cos(φ₂)·sin²(Δλ / 2)<br>
   → Deterministic K-Means++ initialization + Lloyd refinement (≤ 100 iterations), outputting cluster centroids, coverage radii (km), and workload-weighted budget allocations.<br><br>
2. Hybrid Multi-Factor Task Recommendation (GET /algorithm/recommend):<br>
   S(u, t) = 0.35 · S_domain + 0.30 · exp(−d(u, t) / 150) + 0.20 · S_tier(L1..L4) + 0.15 · S_collab<br>
   → Combines scientific domain alignment (35%), exponential Haversine proximity decay (30%), collector qualification tier &amp; credit compatibility (20%), and historical collaborative affinity (15%).<br><br>
3. Multi-Sample Statistical Cross-Verification (POST /sample/verify/{taskId}):<br>
   Median x̃ = median({x₁, …, xₙ}),   MAD = median(|xᵢ − x̃|)<br>
   Modified Z-Score: Mᵢ = 0.6745 · |xᵢ − x̃| / MAD<br>
   → Rejects statistical outliers against task tolerance_pct, computes Consensus Mean &amp; Confidence Score, updates collector credit (+5 verified / −10 rejected) across tiers L1–L4, and anchors a SHA-256 integrity digest in the open research_datasets repository.
</div>

### Security & Backend Engineering Highlights

- **Zero Hardcoded Secrets**: Database credentials, JWT signing keys, and object-storage parameters are strictly injected through environment variables.
- **Stateless JWT & Credential Protection**: Passwords are salted and hashed with **BCrypt** (`spring-security-crypto`) under `@JsonProperty(access = WRITE_ONLY)` serialization guards; real-name identity numbers are masked prior to persistence; protected routes validate `Authorization: Bearer <token>` via `AuthInterceptor`.
- **Resilient Storage & Automated Tests**: Supports seamless fallback from Aliyun OSS to local disk storage when `OSS_ENABLED=false`, accompanied by JUnit suites (`ScientificAlgorithmServiceTest` & `SecurityUtilsTest`).

---

## 3. Technical Capabilities Matrix

<div class="table-wrap">
  <table class="spec-table">
    <thead>
      <tr>
        <th>Domain</th>
        <th>Technologies &amp; Engineering Practices</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Agentic AI &amp; Protocols</strong></td>
        <td>Multi-Agent Asynchronous Orchestration (A2A Message Bus), Model Context Protocol (MCP / JSON-RPC 2.0), Ontology-Driven Intent Validation (MITRE ATT&amp;CK for ICS), Deterministic Guardrails &amp; Symmetric Rollback</td>
      </tr>
      <tr>
        <td><strong>Backend &amp; Data Systems</strong></td>
        <td>Python (FastAPI, Asyncio, Pydantic v2, Pytest), Java 17 (Spring Boot 3.1, MyBatis, JUnit), MySQL 8.0 (Query Optimization, Composite Indexing, Concurrency Control), RESTful APIs &amp; WebSockets, Stateless JWT &amp; BCrypt, SHA-256 Integrity Digests</td>
      </tr>
      <tr>
        <td><strong>Algorithms &amp; Deep Learning</strong></td>
        <td>Geo-Spatial Clustering (Haversine K-Means++), Multi-Factor Recommendation Systems, Robust Statistical Quality Control (MAD &amp; Modified Z-Score), PyTorch, State-Space Models (Mamba), Vision Transformers</td>
      </tr>
      <tr>
        <td><strong>Frontend, Desktop &amp; DevOps</strong></td>
        <td>React 18, TypeScript, Vue.js, Vuex, Apache ECharts (Topology &amp; Telemetry Visualization), Electron Desktop Packaging, PyQt Scientific Visualization, Docker Compose, GitHub Actions CI/CD</td>
      </tr>
    </tbody>
  </table>
</div>
