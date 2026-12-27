<div align="center">

# Hi, I'm Sahan Nipuna 👋
### Computer Science Undergraduate · Full-Stack Software & Web Developer · Aspiring AI Engineer

*Building production web platforms, desktop POS systems, and personal AI/RAG applications while growing toward a career in AI Engineering.*

<p>
  <a href="https://www.linkedin.com/in/sahan-nipuna-7113292a6/">
    <img src="https://img.shields.io/badge/LinkedIn-Sahan_Nipuna-0284C7?style=flat-square&logo=linkedin&logoColor=white&labelColor=0F172A" alt="LinkedIn" />
  </a>
  <a href="mailto:sahannipun3@gmail.com">
    <img src="https://img.shields.io/badge/Email-sahannipun3%40gmail.com-0284C7?style=flat-square&logo=gmail&logoColor=white&labelColor=0F172A" alt="Email" />
  </a>
  <a href="https://github.com/sahannipuna">
    <img src="https://img.shields.io/badge/Portfolio-GitHub_Work-0284C7?style=flat-square&logo=github&logoColor=white&labelColor=0F172A" alt="Portfolio" />
  </a>
</p>

</div>

---

### About &amp; Engineering Direction

I am a **Computer Science undergraduate** and **Full-Stack Software &amp; Web Developer** focused on building reliable, maintainable software. My practical work spans production web platforms, multi-tenant business applications, offline-first desktop POS systems, and commercial websites built with TypeScript, Next.js, Node.js, C#/.NET, and PostgreSQL.

Alongside full-stack engineering, I build personal **AI and Retrieval-Augmented Generation (RAG)** projects using existing foundation models—working on deterministic document chunking, vector search with PostgreSQL `pgvector`, structured LLM outputs, and automated evaluation as I grow toward an **AI Engineering** career.

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>Full-Stack &amp; Enterprise Web</h4>
      <p>Designing scalable web platforms, REST APIs, custom authentication, double-entry accounting engines, and role-based admin dashboards.</p>
    </td>
    <td width="50%" valign="top">
      <h4>Applied AI &amp; Retrieval (RAG)</h4>
      <p>Developing grounded RAG microservices with deterministic chunking, PostgreSQL <code>pgvector</code> indexing, structured LLM synthesis, and automated evaluation.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>Desktop &amp; Local-First Systems</h4>
      <p>Building cross-platform .NET / Avalonia UI applications with SQLite local-first persistence and cloud database synchronization.</p>
    </td>
    <td width="50%" valign="top">
      <h4>Testing &amp; Cloud Delivery</h4>
      <p>Shipping production software backed by Playwright E2E suites, xUnit tests, Docker containers, and CI/CD pipelines.</p>
    </td>
  </tr>
</table>

---

### Engineering Practices: Debugging, Data Structures &amp; Test Harnesses

- **Systems Debugging &amp; Performance Troubleshooting:** Resolving query and index trade-offs (relational schemas, `pgvector` HNSW parameters), auth and session edge cases (JWT/HttpOnly cookie lifecycles with SHA-256 session digests), and E2E test stability (eliminating async race conditions in Playwright).
- **Data Structures &amp; Algorithms in Practice:** Applying B-tree vs. HNSW vector indexing trade-offs, hashing and deduplication (session digests, idempotency keys, deterministic sentence-boundary chunking), explicit state transitions (double-entry ledger posting, offline-to-cloud sync), and retrieval precision/recall tuning.
- **Benchmark &amp; Test Harness Readiness:** Building reproducible environments (Docker, pinned runtimes, isolated local database fixtures), writing invariant- and behavior-based tests that accept any valid fix rather than brittle implementation details, and identifying or dropping ambiguous specifications early. See [`coding-challenge-samples/`](./coding-challenge-samples/) for a sanitized example.

---

### Featured Completed Projects

<table>
  <tr>
    <td width="100%" colspan="2" valign="top">
      <p>
        <img src="https://img.shields.io/badge/PRODUCTION_ENTERPRISE_PLATFORM-v1.0.0-059669?style=flat-square&labelColor=0F172A" alt="Production Enterprise Platform v1.0.0" />
      </p>
      <h3>Nexora AccBots — Multi-Tenant Accounting &amp; Financial ERP Platform</h3>
      <p>
        End-to-end FinTech and corporate advisory platform serving Sri Lanka and GCC markets. Interactive Sri Lanka &amp; UAE tax calculators, client receipt &amp; document portal, double-entry general ledger (real-time Trial Balance &amp; P&amp;L), custom JWT/HttpOnly auth with SHA-256 session digests, RBAC admin telemetry, and 15 Playwright E2E test suites.
      </p>
      <p>
        <code>TypeScript</code> <code>Next.js</code> <code>Node.js</code> <code>PostgreSQL</code> <code>Supabase</code> <code>Cloudflare R2</code> <code>Playwright</code>
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <p>
        <img src="https://img.shields.io/badge/AI_RETRIEVAL_%28RAG%29-COMPLETED-059669?style=flat-square&labelColor=0F172A" alt="AI Retrieval (RAG) Completed" />
      </p>
      <h4>DocuGrounded RAG</h4>
      <p>
        Grounded Retrieval-Augmented Generation microservice &amp; evaluation suite using deterministic sentence-boundary chunking, PostgreSQL 16 (<code>pgvector</code> HNSW indexing), and Google Gemini 2.5 Flash structured JSON synthesis with provenance citation popovers.
      </p>
      <p>
        <code>TypeScript</code> <code>Python</code> <code>PostgreSQL 16</code> <code>pgvector</code> <code>Gemini 2.5 Flash</code> <code>Docker</code>
      </p>
    </td>
    <td width="50%" valign="top">
      <p>
        <img src="https://img.shields.io/badge/DESKTOP_POS-COMPLETED-059669?style=flat-square&labelColor=0F172A" alt="Desktop POS Completed" />
      </p>
      <h4>Hardware Store POS System</h4>
      <p>
        Offline-first Windows desktop POS supporting multi-unit inventory (pieces, boxes, rolls, metres, kg, bags, cubic units), variants, tiered pricing, credit accounts, and supplier deliveries with local SQLite commits and Supabase cloud sync.
      </p>
      <p>
        <code>C#</code> <code>.NET 10 LTS</code> <code>Avalonia UI 12</code> <code>MVVM</code> <code>SQLite</code> <code>EF Core 10</code> <code>xUnit</code>
      </p>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="33%" valign="top">
      <p>
        <img src="https://img.shields.io/badge/COMPLETED-059669?style=flat-square" alt="Completed" />
        <img src="https://img.shields.io/badge/Private_Repository-334155?style=flat-square" alt="Private Repository" />
      </p>
      <h4>Tourism Website</h4>
      <p>
        Responsive tourism and destination web platform built for travel discovery and inquiry workflows.
      </p>
      <p>
        <code>TypeScript</code> · <code>🔒 Private Repository</code>
      </p>
    </td>
    <td width="33%" valign="top">
      <p>
        <img src="https://img.shields.io/badge/COMPLETED-059669?style=flat-square" alt="Completed" />
        <img src="https://img.shields.io/badge/Private_Repository-334155?style=flat-square" alt="Private Repository" />
      </p>
      <h4>Saloon Booking Website</h4>
      <p>
        Modern salon web platform featuring service showcases and appointment booking workflows.
      </p>
      <p>
        <code>TypeScript</code> · <code>🔒 Private Repository</code>
      </p>
    </td>
    <td width="33%" valign="top">
      <p>
        <img src="https://img.shields.io/badge/COMPLETED-059669?style=flat-square" alt="Completed" />
        <img src="https://img.shields.io/badge/Private_Repository-334155?style=flat-square" alt="Private Repository" />
      </p>
      <h4>Construction Website</h4>
      <p>
        Commercial construction company web platform showcasing services, completed works, and client inquiries.
      </p>
      <p>
        <code>JavaScript</code> · <code>🔒 Private Repository</code>
      </p>
    </td>
  </tr>
</table>

---

### Currently Building

<table>
  <tr>
    <td width="50%" valign="top">
      <p>
        <img src="https://img.shields.io/badge/IN_PROGRESS-FULL--STACK_WEB-D97706?style=flat-square&labelColor=0F172A" alt="In Progress Full-Stack Web" />
      </p>
      <h4>E-Commerce Marketplace Website</h4>
      <p>Full-stack online commerce platform covering dynamic product catalogs, cart and checkout flows, and administrative order management.</p>
    </td>
    <td width="50%" valign="top">
      <p>
        <img src="https://img.shields.io/badge/IN_PROGRESS-HOSPITALITY_WEB-D97706?style=flat-square&labelColor=0F172A" alt="In Progress Hospitality Web" />
      </p>
      <h4>Hotel &amp; Booking Website</h4>
      <p>Responsive hospitality web experience featuring room showcases, availability/booking inquiry workflows, and local destination discovery.</p>
    </td>
  </tr>
</table>

---

### Technical Stack

<div align="center">

**Languages**  
![JavaScript](https://img.shields.io/badge/JavaScript-0F172A?style=flat-square&logo=javascript&logoColor=38BDF8)
![TypeScript](https://img.shields.io/badge/TypeScript-0F172A?style=flat-square&logo=typescript&logoColor=38BDF8)
![Python](https://img.shields.io/badge/Python-0F172A?style=flat-square&logo=python&logoColor=38BDF8)
![Java](https://img.shields.io/badge/Java-0F172A?style=flat-square&logo=openjdk&logoColor=38BDF8)
![C#](https://img.shields.io/badge/C%23-0F172A?style=flat-square&logo=csharp&logoColor=38BDF8)
![PHP](https://img.shields.io/badge/PHP-0F172A?style=flat-square&logo=php&logoColor=38BDF8)
![C++](https://img.shields.io/badge/C%2B%2B-0F172A?style=flat-square&logo=cplusplus&logoColor=38BDF8)
![Dart](https://img.shields.io/badge/Dart-0F172A?style=flat-square&logo=dart&logoColor=38BDF8)
![SQL](https://img.shields.io/badge/SQL-0F172A?style=flat-square&logo=postgresql&logoColor=38BDF8)

**Frontend &amp; Desktop UI**  
![React](https://img.shields.io/badge/React-0F172A?style=flat-square&logo=react&logoColor=38BDF8)
![Next.js](https://img.shields.io/badge/Next.js-0F172A?style=flat-square&logo=nextdotjs&logoColor=38BDF8)
![Avalonia UI](https://img.shields.io/badge/Avalonia_UI_%28.NET_10%29-0F172A?style=flat-square&logo=dotnet&logoColor=38BDF8)
![HTML5](https://img.shields.io/badge/HTML5-0F172A?style=flat-square&logo=html5&logoColor=38BDF8)
![CSS3](https://img.shields.io/badge/CSS3-0F172A?style=flat-square&logo=css3&logoColor=38BDF8)

**Backend &amp; AI Engineering**  
![Node.js](https://img.shields.io/badge/Node.js-0F172A?style=flat-square&logo=nodedotjs&logoColor=38BDF8)
![Express.js](https://img.shields.io/badge/Express.js-0F172A?style=flat-square&logo=express&logoColor=38BDF8)
![ASP.NET Core](https://img.shields.io/badge/ASP.NET_Core-0F172A?style=flat-square&logo=dotnet&logoColor=38BDF8)
![REST APIs](https://img.shields.io/badge/REST_APIs-0F172A?style=flat-square&logo=fastapi&logoColor=38BDF8)
![Google Gemini API](https://img.shields.io/badge/Google_Gemini_API-0F172A?style=flat-square&logo=googlegemini&logoColor=38BDF8)
![pgvector & RAG](https://img.shields.io/badge/pgvector_%26_RAG-0F172A?style=flat-square&logo=postgresql&logoColor=38BDF8)

**Databases, Cloud &amp; DevOps**  
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-0F172A?style=flat-square&logo=postgresql&logoColor=38BDF8)
![Supabase](https://img.shields.io/badge/Supabase-0F172A?style=flat-square&logo=supabase&logoColor=38BDF8)
![SQLite](https://img.shields.io/badge/SQLite-0F172A?style=flat-square&logo=sqlite&logoColor=38BDF8)
![MySQL](https://img.shields.io/badge/MySQL-0F172A?style=flat-square&logo=mysql&logoColor=38BDF8)
![MongoDB](https://img.shields.io/badge/MongoDB-0F172A?style=flat-square&logo=mongodb&logoColor=38BDF8)
![Docker](https://img.shields.io/badge/Docker-0F172A?style=flat-square&logo=docker&logoColor=38BDF8)
![AWS](https://img.shields.io/badge/AWS-0F172A?style=flat-square&logo=amazonwebservices&logoColor=38BDF8)
![Cloudflare & R2](https://img.shields.io/badge/Cloudflare_%26_R2-0F172A?style=flat-square&logo=cloudflare&logoColor=38BDF8)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-0F172A?style=flat-square&logo=githubactions&logoColor=38BDF8)

**Tools &amp; QA**  
![Git](https://img.shields.io/badge/Git-0F172A?style=flat-square&logo=git&logoColor=38BDF8)
![GitHub](https://img.shields.io/badge/GitHub-0F172A?style=flat-square&logo=github&logoColor=38BDF8)
![VS Code](https://img.shields.io/badge/VS_Code-0F172A?style=flat-square)
![Postman](https://img.shields.io/badge/Postman-0F172A?style=flat-square&logo=postman&logoColor=38BDF8)
![Figma](https://img.shields.io/badge/Figma-0F172A?style=flat-square&logo=figma&logoColor=38BDF8)
![Playwright](https://img.shields.io/badge/Playwright-0F172A?style=flat-square&logo=playwright&logoColor=38BDF8)

</div>

<br />

<details>
<summary><strong>View full technical stack breakdown</strong></summary>

- **Nexora AccBots:** `TypeScript`, `Next.js`, `Node.js`, `PostgreSQL`, `Supabase`, `Cloudflare R2`, `Playwright`
- **DocuGrounded RAG:** `TypeScript`, `Python`, `PostgreSQL 16`, `pgvector`, `Gemini 2.5 Flash`, `Docker`
- **Hardware Store POS System:** `C#`, `.NET 10 LTS`, `Avalonia UI 12`, `MVVM`, `SQLite`, `EF Core 10`, `xUnit`
- **Tourism Website:** `TypeScript` *(🔒 Private Repository)*
- **Saloon Booking Website:** `TypeScript` *(🔒 Private Repository)*
- **Construction Website:** `JavaScript` *(🔒 Private Repository)*

</details>

---

### Education &amp; Credentials

- **BSc (Hons) in Computer Science** — University of Bedfordshire (UK), delivered at SLIIT City UNI · `2027 – 2028 (expected)`
- **Higher National Diploma (HND) in Information Technology** — SLIIT City UNI · `2024 – 2026`
- **Certificate Programme in IT Applications (CPITA)** — Sri Lanka Institute of Information Technology (SLIIT) · `Feb 2023 – Aug 2023`

---

<div align="right">

[![Portfolio](https://img.shields.io/badge/Portfolio-View_Work-7C3AED?style=flat&labelColor=555555)](https://github.com/sahannipuna)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat&labelColor=555555)](https://www.linkedin.com/in/sahan-nipuna-7113292a6/)
[![Email](https://img.shields.io/badge/Email-Contact_Me-10B981?style=flat&labelColor=555555)](mailto:sahannipun3@gmail.com)

</div>
