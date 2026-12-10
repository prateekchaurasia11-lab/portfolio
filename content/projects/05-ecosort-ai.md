---
title: "EcoSort AI — Waste Classification & Detection"
description: "A computer vision prototype for six waste categories, combining single-item classification with multi-object detection. In development and not deployed."
order: 1
video: "/project-videos/ecosort-ai.mp4"
poster: "/project-videos/ecosort-ai.jpg"
status: "In progress · Not deployed"
tags:
  - Python
  - TensorFlow / Keras
  - PyTorch
  - YOLO
  - Streamlit
progress:
  - "Implemented: single-item classification with MobileNetV2 and six material classes."
  - "Trained: a YOLO detection model; added annotated images, material counts, disposal guidance, and exports."
  - "In progress: validation error analysis, dataset quality checks, and E2/E6 app integration."
  - "Next: independent real-photo evaluation, integration verification, and deployment preparation."
---

### Current progress

The classification demo supports image uploads, input validation, model integrity checks, and Streamlit results. The detector workflow adds bounding boxes, a per-object results table, category counts, disposal guidance, and downloadable JSON and annotated images.

A detector training run completed in November 2026. Evaluation tools now support per-class analysis, small-object recall, false-positive and false-negative review, and threshold comparisons. Work is continuing on dataset balance, difficult examples, and joining the classification and detection flows into one application.

### What remains

Independent real-world photo evaluation and end-to-end integration verification are still pending. Confidence calibration and unknown-object rejection need further validation. This remains a development prototype; no deployment or headline accuracy claim is available yet.
