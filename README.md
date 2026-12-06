# SmartLens AI — Production-Grade Multi-Source Analysis Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI_0.111-009688.svg)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/Frontend-React_18-61DAFB.svg)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS_3.4-38B2AC.svg)](https://tailwindcss.com/)

SmartLens AI is a full-stack, enterprise-grade content analysis web application engineered to replace fake, hardcoded prototypes with real text extraction, live scrapers, deterministic scoring, and provider-agnostic AI adapters.

---

## 🌟 Core Features & Tools

1. **📄 Document Analyzer (`/document-analyzer`)**
   - High-throughput text parsing for **PDF, DOCX, and TXT** (up to 10MB).
   - Scanned PDF detection with explicit, friendly warnings.
   - Hierarchical summarization with bulleted key points and topic extraction.
   - Ephemeral file storage (files are immediately discarded from memory after processing).

2. **🎥 YouTube Summarizer (`/youtube-summarizer`)**
   - URL validation (`watch`, `youtu.be`, `shorts`, `embed`).
   - Closed-caption extraction via YouTube Transcripts API.
   - Time-coded key moments and actionable takeaways.

3. **💬 PDF Question & Answer (`/pdf-qa`)**
   - Page-indexed document Q&A powered by BM25 keyword retrieval.
   - Multi-turn conversation on a single uploaded PDF without re-uploading.
   - Strict factual citations (`[Page X]`) and anti-hallucination guardrails.

4. **🎯 Resume Analyzer & Job Matcher (`/resume-analyzer`)**
   - Deterministic ATS evaluation (temperature `0.0` for identical repeatable scoring).
   - Four-pillar breakdown: Formatting, Keywords, Impact, and Completeness.
   - Job matcher with skill gap detection and tailoring recommendations.

5. **🌐 URL Content Analyzer (`/url-analyzer`)**
   - SSRF-protected web fetcher (blocks private subnets, localhost, and cloud metadata).
   - Boilerplate stripping via Trafilatura and BeautifulSoup.
   - Word count, reading time estimation, and executive brief generation.

6. **🔒 Security, History & Administration (`/admin`, `/history`)**
   - Bcrypt password hashing, JWT access/refresh token rotation, and email verification.
   - Dedicated Admin Dashboard with real-time usage metrics and user management.
   - System-wide announcement banner and tool master switches.

---


