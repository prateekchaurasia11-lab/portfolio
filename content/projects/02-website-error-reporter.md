---
title: "Website Error Reporter"
description: "A website monitoring dashboard with scheduled HTTP checks, response-time history, outage and recovery tracking, and CSV reports."
order: 3
video: "/project-videos/website-error-reporter.mp4"
poster: "/project-videos/website-error-reporter.jpg"
status: "Public demo · No sign-in required"
tags:
  - React
  - Node.js
  - Express
  - PostgreSQL
  - SQLite
  - Render
github: "https://github.com/prateekchaurasia11-lab/website-error-reporter"
liveUrl: "https://website-error-reporter-prateek.netlify.app"
linkNote: "Explore live demo monitors, history, reports, and an unsaved website check without signing in. Saved changes remain owner-only. The GitHub repository is public."
---

### What it does

- Runs scheduled HTTP checks and records availability, status codes, and response times.
- Provides a React dashboard for monitor management, pause and resume controls, check history, and incident review.
- Tracks outage and recovery events with in-app alerts and CSV export.
- Uses a Node.js and Express API with PostgreSQL support and SQLite for local development.

### Recent progress

The public frontend runs on Netlify and connects to the existing Render API and PostgreSQL database. Public demo monitors show the portfolio and Sourcewise; other owner records stay private. Browser checks cover public access and owner-only controls alongside backend verification.

### Current scope

Alerts are shown in the app. Email and SMS notifications, automatic repairs, and multi-user accounts are future work. Monitoring runs while the hosting service is awake.
