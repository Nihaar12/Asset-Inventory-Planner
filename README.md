# Substation Asset Inventory & Capital Planner (RBAM Engine)

A full-stack Risk-Based Asset Management (RBAM) and capital budget optimization platform for electrical substations, built with React, Node.js, and Express. Designed to modernize utility maintenance by moving away from reactive, age-based replacement toward data-driven, risk-indexed decision making.

---

## Key Features

- **Explainable Multi-Factor Scoring Engine:** Evaluates transformers, breakers, and disconnect switches across Condition Deficit, Effective Age Ratio, Criticality Tier, and Maintenance Backlog (aligned with CIGRE TB 761 and IEEE C57.104 standards).
- **Interactive CapEx Budget Optimizer:** Real-time fiscal budget slider (`GET /api/plan?budget=...`) that dynamically partitions asset replacements into **FUNDED** vs. **DEFERRED** tiers while calculating cumulative grid risk reduction.
- **Closed-Loop Inspection Workflow:** Allows engineers to record routine, corrective, or emergency field inspections, immediately updating equipment health indices and fleet-wide risk rankings.
- **Tech Stack:** React (Vite) frontend dashboard paired with a modular Node.js & Express REST API backend.

---

## Project Structure

```text
substation-asset-planner/
├── client/          # React (Vite) frontend dashboard
├── server/          # Node.js & Express REST API backend
├── RESEARCH_NOTE.md # Domain research documentation on CIGRE TB 761 & IEEE C57.104
└── README.md        # Project documentation
