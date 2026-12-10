---
title: "Website Error Reporter"
description: "A website monitoring dashboard with scheduled HTTP checks, response-time history, outage and recovery tracking, and CSV reports."
order: 2
status: "Deployed · Owner sign-in required"
tags:
  - React
  - Node.js
  - Express
  - PostgreSQL
  - SQLite
  - Render
github: "https://github.com/prateekchaurasia11-lab/website-error-reporter"
githubPrivate: true
liveUrl: "https://website-error-reporter-9aoz.onrender.com"
linkNote: "The deployed dashboard requires owner sign-in. The GitHub repository is private."
---

### What it does

- Runs scheduled HTTP checks and records availability, status codes, and response times.
- Provides a React dashboard for monitor management, pause and resume controls, check history, and incident review.
- Tracks outage and recovery events with in-app alerts and CSV export.
- Uses a Node.js and Express API with PostgreSQL support and SQLite for local development.

### Recent progress

Deployed on Render with PostgreSQL readiness checks and a working health endpoint. Browser checks cover the dashboard workflows alongside backend verification.

### Current scope

Alerts are shown in the app. Email and SMS notifications, automatic repairs, and multi-user accounts are future work. Monitoring runs while the hosting service is awake.
