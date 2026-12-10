---
title: "Sourcewise — Document Similarity Checker"
description: "I built Sourcewise for my own writing workflow, to check for matching text and verify my sources. It highlights similar passages and exports evidence reports."
order: 2
video: "/project-videos/sourcewise.mp4"
poster: "/project-videos/sourcewise.jpg"
status: "Public demo · No sign-in required"
tags:
  - Python
  - JavaScript
  - REST APIs
  - Netlify
  - Render
github: "https://github.com/prateekchaurasia11-lab/sourcewise"
liveUrl: "https://sourcewise-prateekworks11.netlify.app"
linkNote: "Open the demo without signing in. Academic-only checks need no provider key; general web discovery uses your own optional Tavily key. Hosted scan limits apply."
---

### Why I built it

I needed a way to check my own writing for matching text and trace it back to its sources, so I built Sourcewise around that workflow.

### What it does

- Accepts PDF, DOCX, TXT, and pasted text for document similarity checking.
- Discovers candidate sources across the web and academic services, then verifies matching text against retrieved evidence.
- Normalizes text, deduplicates overlapping matches, and excludes quotations and bibliography sections from the relevant results.
- Streams scan progress and presents highlighted passages, source coverage, and downloadable HTML and JSON reports.

### Recent progress

The public frontend is deployed on Netlify and the Python backend runs on Render with restricted CORS, bounded anonymous scans, and request limits. The GitHub repository is public. Functional verification covers document handling, matching, reporting, and hosted access controls.

### Continuing work

An independent held-out evaluation is still pending. The current matcher checks text overlap; semantic paraphrase detection and AI-generated-text detection are outside its current capabilities.
