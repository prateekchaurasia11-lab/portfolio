---
title: "Sourcewise — Document Similarity Checker"
description: "A document similarity checker with web and academic source discovery, highlighted matching passages, and downloadable evidence reports."
order: 1
status: "Deployed · Access code required"
tags:
  - Python
  - JavaScript
  - REST APIs
  - Netlify
  - Render
github: "https://github.com/prateekchaurasia11-lab/sourcewise"
githubPrivate: true
liveUrl: "https://sourcewise-prateekworks11.netlify.app"
linkNote: "The interface is available to view; running a scan requires an access code. The GitHub repository is private."
---

### What it does

- Accepts PDF, DOCX, TXT, and pasted text for document similarity checking.
- Discovers candidate sources across the web and academic services, then verifies matching text against retrieved evidence.
- Normalizes text, deduplicates overlapping matches, and excludes quotations and bibliography sections from the relevant results.
- Streams scan progress and presents highlighted passages, source coverage, and downloadable HTML and JSON reports.

### Recent progress

The frontend is deployed on Netlify and the authenticated Python backend runs on Render with restricted CORS and request limits. Functional verification covers document handling, matching, reporting, and a deployed scan.

### Continuing work

An independent held-out evaluation is still pending. The current matcher checks text overlap; semantic paraphrase detection and AI-generated-text detection are outside its current capabilities.
