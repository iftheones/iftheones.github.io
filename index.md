---
layout: page
title: "About Me"
description: "Tao Fang — Personal homepage. Xiamen University (Institute of Artificial Intelligence). Multi-Agent Systems, Model Context Protocol (MCP), Full-Stack & Backend Architecture, and Applied Deep Learning."
---

# About Me

<img src="{{ '/images/fangtao.jpg' | relative_url }}" class="floatpic" alt="Tao Fang">

Here is **Tao Fang**.<br>

I studied **Software Engineering** for my B.Eng. degree at the School of Artificial Intelligence, <span class="hl-primary">Jiangxi Normal University</span> (2023–2027), and was admitted via **recommended postgraduate exemption** to the <span class="hl-primary">Institute of Artificial Intelligence, Xiamen University</span> for my M.S. in Artificial Intelligence (2027–2030).

My work sits at the intersection of <span class="hl-mark">Agentic AI Systems</span>, <span class="hl-mark">Full-Stack &amp; Backend Architecture</span>, and <span class="hl-mark">Applied Deep Learning</span>. I focus on designing reliable **multi-agent runtimes** (asynchronous Agent-to-Agent orchestration, standardized **Model Context Protocol (MCP)** tool governance, and domain-ontology guardrails), algorithmic data-verification backends, and efficient deep learning models for high-resolution visual understanding.

To turn these ideas into end-to-end production software, I architected and open-sourced **[Anxun Intelligence](https://github.com/iftheones/anxun-intelligence)**—a **five-agent industrial network security operations platform** incubated at the Yangzhou OPC Community—and **[Near Science (Kelin)](https://github.com/iftheones/kelin)**, a cross-regional scientific field survey collaboration, instrument sharing, and **multi-sample statistical verification** platform under the CAS Innovation Program.

<div class="about-focus-bar">
  <span class="hl-accent">Focus &amp; Collaboration:</span> Building verifiable multi-agent infrastructures, algorithmic full-stack systems, and efficient visual foundation models. Feel free to reach out at <code>ningyan [at] jxnu.edu.cn</code> or connect on <a href="https://github.com/iftheones" target="_blank" rel="noopener"><strong>GitHub (@iftheones)</strong></a>.
</div>

<div class="clearfix"></div>

---

## Featured Projects

<div class="projects-stack">

  <!-- Project 1: Anxun Intelligence -->
  <div class="project-card">
    <div class="project-card__top">
      <div class="project-card__identity">
        <div class="project-logo">
          <img src="{{ '/images/projects/anxun/icon.png' | relative_url }}" alt="Anxun Intelligence Logo">
        </div>
        <div>
          <div class="project-card__title-row">
            <h3 class="project-card__title">
              <a href="https://github.com/iftheones/anxun-intelligence" target="_blank" rel="noopener">Anxun Intelligence</a>
            </h3>
            <a class="repo-badge" href="https://github.com/iftheones/anxun-intelligence" target="_blank" rel="noopener">
              <svg width="13" height="13" aria-hidden="true"><use href="#icon-github"/></svg>
              <span>iftheones/anxun-intelligence</span>
              <svg width="11" height="11" aria-hidden="true"><use href="#icon-arrow-up-right"/></svg>
            </a>
          </div>
          <div class="project-card__sub">AI Multi-Agent Industrial Network (OT/ICS) Security Operations Platform · Project Lead · Yangzhou OPC Resident Project</div>
        </div>
      </div>
    </div>

    <div class="project-metrics">
      <span class="metric-pill metric-pill--emerald"><strong>100%</strong> Intent Classification Acc</span>
      <span class="metric-pill metric-pill--accent"><strong>&lt; 5%</strong> Two-Stage False Alarm Rate</span>
      <span class="metric-pill"><strong>5-Agent</strong> Asyncio A2A Closed Loop</span>
      <span class="metric-pill"><strong>MCP + MITRE ICS</strong> Guardrailed Execution</span>
    </div>

    <figure class="arch-showcase js-lightbox" data-full="{{ '/images/projects/anxun/architecture.png' | relative_url }}" data-caption="Anxun Intelligence — 4-Tier Architecture: Presentation, A2A Message Bus, MCP Capability Layer & YAML Knowledge Base">
      <img src="{{ '/images/projects/anxun/architecture.png' | relative_url }}" alt="Anxun Intelligence System Architecture" loading="lazy">
      <span class="arch-showcase__hint">Click to zoom architecture</span>
    </figure>

    <ul class="project-bullets">
      <li><strong>Five-Agent Closed-Loop Orchestration</strong>: Coordinates <code>DetectAgent → IntentAgent → PolicyAgent → ExecuteAgent → VerifyAgent</code> over an asynchronous <strong>A2A Message Bus</strong> (<code>asyncio.Queue</code>), automating sliding-window OT protocol anomaly detection (unauthorized Modbus writes, reconnaissance, data exfiltration, PLC SYN floods), threat reasoning, policy synthesis, and post-execution verification.</li>
      <li><strong>Standardized MCP Multi-Device Governance</strong>: Unifies heterogeneous firewalls (<code>fw-mcp</code>), switches (<code>switch-mcp</code>), PLCs (<code>plc-mcp</code>), telemetry logs (<code>log-mcp</code>), and knowledge graphs (<code>kg-mcp</code>) over JSON-RPC 2.0 <strong>Model Context Protocol (MCP)</strong> interfaces with tool whitelisting, strict CIDR/TTL validation, timeout circuit-breaking, and symmetric rollback actions.</li>
      <li><strong>Purdue 4-Layer Topology &amp; MITRE ATT&amp;CK for ICS</strong>: Combines Purdue L1–L4 asset context with MITRE ICS ontology validation (<code>T0836</code>, <code>T0855</code>, <code>T0814</code>, etc.) and local offline fallback guardrails, delivered as a full-stack <strong>FastAPI + React 18 + TypeScript + ECharts + Electron</strong> workbench.</li>
    </ul>

    <div class="visual-gallery">
      <figure class="vtile js-lightbox" data-full="{{ '/images/projects/anxun/home-overview.png' | relative_url }}" data-caption="Anxun Intelligence — Purdue 4-Layer OT Topology & Live 5-Agent Posture">
        <img src="{{ '/images/projects/anxun/home-overview.png' | relative_url }}" alt="Anxun Home Overview" loading="lazy">
        <span class="vtile__cap"><span>Purdue 4-Layer Dashboard</span><span>↗</span></span>
      </figure>
      <figure class="vtile js-lightbox" data-full="{{ '/images/projects/anxun/agent-collaboration.png' | relative_url }}" data-caption="Anxun Intelligence — Five-Agent Closed-Loop Collaboration Workspace">
        <img src="{{ '/images/projects/anxun/agent-collaboration.png' | relative_url }}" alt="5-Agent Collaboration" loading="lazy">
        <span class="vtile__cap"><span>5-Agent A2A Workspace</span><span>↗</span></span>
      </figure>
      <figure class="vtile js-lightbox" data-full="{{ '/images/projects/anxun/mcp-tools.png' | relative_url }}" data-caption="Anxun Intelligence — MCP Multi-Device Tool Center">
        <img src="{{ '/images/projects/anxun/mcp-tools.png' | relative_url }}" alt="MCP Multi-Device Tool Center" loading="lazy">
        <span class="vtile__cap"><span>MCP Multi-Device Center</span><span>↗</span></span>
      </figure>
    </div>

    <div class="tag-row">
      <span class="mono-tag mono-tag--primary">Python</span>
      <span class="mono-tag mono-tag--primary">FastAPI</span>
      <span class="mono-tag mono-tag--accent">Multi-Agent (A2A)</span>
      <span class="mono-tag mono-tag--accent">MCP Protocol</span>
      <span class="mono-tag">MITRE ATT&amp;CK for ICS</span>
      <span class="mono-tag">React 18</span>
      <span class="mono-tag">TypeScript</span>
      <span class="mono-tag">Apache ECharts</span>
      <span class="mono-tag">Electron</span>
      <span class="mono-tag">Docker Compose</span>
    </div>
  </div>

  <!-- Project 2: Near Science (Kelin) -->
  <div class="project-card">
    <div class="project-card__top">
      <div class="project-card__identity">
        <div class="project-logo project-logo--wide">
          <img src="{{ '/images/projects/kelin/logo.svg' | relative_url }}" alt="Near Science (Kelin) Logo">
        </div>
        <div>
          <div class="project-card__title-row">
            <h3 class="project-card__title">
              <a href="https://github.com/iftheones/kelin" target="_blank" rel="noopener">Near Science (Kelin)</a>
            </h3>
            <a class="repo-badge" href="https://github.com/iftheones/kelin" target="_blank" rel="noopener">
              <svg width="13" height="13" aria-hidden="true"><use href="#icon-github"/></svg>
              <span>iftheones/kelin</span>
              <svg width="11" height="11" aria-hidden="true"><use href="#icon-arrow-up-right"/></svg>
            </a>
          </div>
          <div class="project-card__sub">Cross-Regional Scientific Field Survey Collaboration, Instrument Sharing &amp; Multi-Sample Verification Platform · Project Lead (CAS Innovation Program)</div>
        </div>
      </div>
    </div>

    <div class="project-metrics">
      <span class="metric-pill"><strong>Haversine K-Means++</strong> Geo-Task Decomposition</span>
      <span class="metric-pill metric-pill--emerald"><strong>MAD + Modified Z-Score</strong> Outlier Rejection</span>
      <span class="metric-pill metric-pill--accent"><strong>SHA-256</strong> Tamper-Evident Dataset Digest</span>
      <span class="metric-pill"><strong>JWT + BCrypt</strong> Stateless Security</span>
    </div>

    <figure class="arch-showcase js-lightbox" data-full="{{ '/images/projects/kelin/architecture.jpg' | relative_url }}" data-caption="Near Science (Kelin) — 4-Tier Layered System & Scientific Quality Control Engine Architecture">
      <img src="{{ '/images/projects/kelin/architecture.jpg' | relative_url }}" alt="Near Science (Kelin) System Architecture" loading="lazy">
      <span class="arch-showcase__hint">Click to zoom architecture</span>
    </figure>

    <ul class="project-bullets">
      <li><strong>Four-Party Closed-Loop Ecosystem</strong>: Addresses cross-regional field survey bottlenecks—high travel overhead, uneven sampling quality, underutilized specialized instruments (YSI water meters, RTK GNSS, portable XRF), and isolated datasets—by connecting <strong>Researchers, Certified Local Collectors, Equipment Providers, and Data Verifiers</strong>.</li>
      <li><strong>Geo-Spatial Decomposition &amp; Explainable Recommender</strong>: Partitions multi-point surveys into spatially balanced sub-tasks via deterministic <strong>K-Means++ over Haversine great-circle distance</strong> with workload-weighted budget allocation, paired with a four-factor recommendation engine (Domain 35%, Spatial Decay <code>exp(-d/150)</code> 30%, Tier/Credit <code>L1–L4</code> 20%, Collaborative Affinity 15%).</li>
      <li><strong>Robust Statistical Cross-Verification &amp; Security Hygiene</strong>: Evaluates peer field submissions via <strong>Median / MAD / Modified Z-Score</strong> outlier rejection, dynamic credit governance (<code>+5 / -10</code>), and <strong>SHA-256</strong> tamper-evident open repository archival—backed by zero hardcoded secrets, stateless JWT <code>AuthInterceptor</code>, BCrypt write-only protection, PII masking, and JUnit test coverage.</li>
    </ul>

    <div class="tag-row">
      <span class="mono-tag mono-tag--primary">Java 17</span>
      <span class="mono-tag mono-tag--primary">Spring Boot 3.1.5</span>
      <span class="mono-tag">MyBatis</span>
      <span class="mono-tag">MySQL 8.0</span>
      <span class="mono-tag mono-tag--accent">Spatial K-Means++</span>
      <span class="mono-tag mono-tag--accent">Robust Statistics (MAD)</span>
      <span class="mono-tag">SHA-256 Integrity</span>
      <span class="mono-tag">Vue.js / Vuex</span>
      <span class="mono-tag">ECharts</span>
      <span class="mono-tag">JWT + BCrypt</span>
    </div>
  </div>

</div>

<p><a href="{{ '/projects/' | relative_url }}">Explore full system architectures, detection rules, API endpoints, and mathematical formulations →</a></p>

---

## Research & Technical Stack

- **Agentic AI & Tool Protocols** — Multi-agent asynchronous orchestration (A2A message buses), standardized Model Context Protocol (MCP) tool servers, domain-ontology validation, and deterministic execution/rollback guardrails.
- **Backend Architecture & Algorithmic Systems** — High-reliability service design with FastAPI and Spring Boot 3, spatial clustering, robust statistical quality control, cryptographic data integrity, and relational query/index optimization.
- **Deep Learning & Visual Understanding** — High-resolution remote sensing semantic segmentation, State-Space Models (Mamba), Vision Transformers, and multimodal representation learning.

<div class="tech-grid">
  <div class="tech-box">
    <div class="tech-box__head">&gt;_ Languages</div>
    <div class="tech-box__body"><code>Python</code> · <code>Java 17</code> · <code>TypeScript / JavaScript</code> · <code>C / C++</code> · <code>SQL</code></div>
  </div>
  <div class="tech-box">
    <div class="tech-box__head">&gt;_ AI Agents &amp; Deep Learning</div>
    <div class="tech-box__body"><code>Multi-Agent (A2A)</code> · <code>MCP (JSON-RPC 2.0)</code> · <code>PyTorch</code> · <code>Mamba SSM</code> · <code>Vision Transformers</code></div>
  </div>
  <div class="tech-box">
    <div class="tech-box__head">&gt;_ Backend &amp; Data Systems</div>
    <div class="tech-box__body"><code>FastAPI</code> · <code>Asyncio / Pydantic v2</code> · <code>Spring Boot 3</code> · <code>MyBatis</code> · <code>MySQL 8.0</code> · <code>REST / WebSocket</code></div>
  </div>
  <div class="tech-box">
    <div class="tech-box__head">&gt;_ Frontend, Desktop &amp; DevOps</div>
    <div class="tech-box__body"><code>React 18</code> · <code>Vue.js</code> · <code>Apache ECharts</code> · <code>Electron</code> · <code>PyQt</code> · <code>Docker Compose</code> · <code>Git / CI</code></div>
  </div>
</div>

---

## Education & Experience

<div class="timeline">
  <div class="timeline-progress" id="timeline-progress"></div>

  <div class="timeline-item timeline-item--current">
    <div class="timeline-dot">
      <img src="{{ '/images/logo/xmu-seal-light.png' | relative_url }}" alt="Xiamen University">
    </div>
    <div class="timeline-card">
      <div class="timeline-header">
        <div class="timeline-role">M.S. in Artificial Intelligence <span class="timeline-sep">|</span> <span class="timeline-company">Xiamen University</span></div>
        <span class="timeline-time">Sep. 2027 – Jun. 2030</span>
      </div>
      <div class="timeline-details">
        Institute of Artificial Intelligence · Admitted via Recommended Postgraduate Exemption.
      </div>
    </div>
  </div>

  <div class="timeline-item">
    <div class="timeline-dot">
      <img src="{{ '/images/logo/jxnu-seal.png' | relative_url }}" alt="Jiangxi Normal University">
    </div>
    <div class="timeline-card">
      <div class="timeline-header">
        <div class="timeline-role">B.Eng. in Software Engineering <span class="timeline-sep">|</span> <span class="timeline-company">Jiangxi Normal University</span></div>
        <span class="timeline-time">Sep. 2023 – Jun. 2027</span>
      </div>
      <div class="timeline-details">
        School of Artificial Intelligence · National Scholarship, First-Class Academic Scholarship.
      </div>
    </div>
  </div>

  <div class="timeline-item">
    <div class="timeline-dot">
      <img src="{{ '/images/logo/ikkem.svg' | relative_url }}" alt="Tan Kah Kee Innovation Laboratory">
    </div>
    <div class="timeline-card">
      <div class="timeline-header">
        <div class="timeline-role">Software Engineering Intern <span class="timeline-sep">|</span> <span class="timeline-company">Tan Kah Kee Innovation Laboratory</span></div>
        <span class="timeline-time">Jul. 2026 – Oct. 2026</span>
      </div>
      <div class="timeline-details">
        Participated in scientific data analysis software development using Python and PyQt.
      </div>
    </div>
  </div>

  <div class="timeline-item">
    <div class="timeline-dot">
      <img src="{{ '/images/logo/hsae.svg' | relative_url }}" alt="Shenzhen Hangsheng Electronics">
    </div>
    <div class="timeline-card">
      <div class="timeline-header">
        <div class="timeline-role">Software Engineering Intern <span class="timeline-sep">|</span> <span class="timeline-company">Shenzhen Hangsheng Electronics</span></div>
        <span class="timeline-time">Jun. 2024 – Sep. 2024</span>
      </div>
      <div class="timeline-details">
        Assisted in backend API development and SQL optimization for production scheduling services with Spring Boot and MySQL.
      </div>
    </div>
  </div>

</div>

---

## Selected Publications & Patents

<div class="publications-grid">

  <div class="publication-card">
    <div class="publication-thumb js-lightbox" data-full="{{ '/images/papers/dream-mamba.svg' | relative_url }}" data-caption="DREAM-Mamba: Dynamic Scanning & Adaptive Convolution for VHR Remote Sensing Segmentation">
      <img src="{{ '/images/papers/dream-mamba.svg' | relative_url }}" alt="DREAM-Mamba Architecture" loading="lazy">
      <span class="publication-overlay"><span>View Schematic</span></span>
    </div>
    <div class="publication-info">
      <div class="publication-title">DREAM-Mamba: Segmentation of VHR Remote Sensing Imagery Based on Dynamic Scanning and Adaptive Convolution</div>
      <div class="publication-authors"><span class="author-highlight">Tao Fang</span> (Co-First Author) et al.</div>
      <div class="publication-venue">IEEE Geoscience and Remote Sensing Letters (IEEE GRSL)</div>
      <div class="tag-row">
        <span class="mono-tag mono-tag--primary">SCI Q3</span>
        <span class="mono-tag mono-tag--accent">Accepted</span>
        <span class="mono-tag">Mamba SSM</span>
      </div>
    </div>
  </div>

  <div class="publication-card">
    <div class="publication-thumb js-lightbox" data-full="{{ '/images/papers/patent-vision.svg' | relative_url }}" data-caption="China National Invention Patent ZL 2026 1 0406992.0">
      <img src="{{ '/images/papers/patent-vision.svg' | relative_url }}" alt="Invention Patent ZL 2026 1 0406992.0" loading="lazy">
      <span class="publication-overlay"><span>View Schematic</span></span>
    </div>
    <div class="publication-info">
      <div class="publication-title">Crop Pest and Disease Identification and Classification Method, System, Storage Medium, and Device</div>
      <div class="publication-authors">China National Invention Patent</div>
      <div class="publication-venue">Patent No. ZL 2026 1 0406992.0</div>
      <div class="tag-row">
        <span class="mono-tag mono-tag--primary">Invention Patent</span>
        <span class="mono-tag">Computer Vision</span>
      </div>
    </div>
  </div>

</div>

---

## News & Updates

<div class="news-grid">
  <div class="news-card">
    <div class="news-meta">
      <span class="news-date">November 2026</span>
      <span class="news-tag news-tag--opensource">Open Source</span>
    </div>
    <p>Open-sourced <a href="https://github.com/iftheones/anxun-intelligence" target="_blank" rel="noopener"><strong>Anxun Intelligence</strong></a>, a five-agent industrial network security operations platform incubated at the Yangzhou OPC Community.</p>
  </div>

  <div class="news-card">
    <div class="news-meta">
      <span class="news-date">September 2026</span>
      <span class="news-tag news-tag--milestone">Milestone</span>
    </div>
    <p>Admitted to the <strong>Institute of Artificial Intelligence, Xiamen University</strong> for the M.S. program via recommended postgraduate exemption.</p>
  </div>

  <div class="news-card">
    <div class="news-meta">
      <span class="news-date">2026</span>
      <span class="news-tag news-tag--publication">Publication</span>
    </div>
    <p>Co-first-author paper <strong>DREAM-Mamba</strong> accepted for publication in <em>IEEE Geoscience and Remote Sensing Letters (IEEE GRSL)</em>.</p>
  </div>
</div>
