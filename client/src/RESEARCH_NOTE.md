@"
# Research Note: Risk-Based Asset Management (RBAM) & Capital Planning Engine

## 1. Domain Standards Studied
- **CIGRE Technical Brochure 761 (Condition Assessment of Power Transformer Components):** Used to model asset degradation via an Asset Health Index (AHI) rather than relying solely on chronological age.
- **IEEE C57.104 (Guide for the Interpretation of Gases Generated in Mineral Oil-Immersed Transformers):** Used to incorporate Dissolved Gas Analysis (DGA) fault indicators and condition deficits into equipment risk scoring.

## 2. Architectural & Scoring Design
- **Explainable 0–100 Priority Scoring:** Evaluates transformers, circuit breakers, and disconnect switches across four weighted criteria: Condition Deficit, Effective Age Ratio, Load Criticality Tier (hospitals, industrial feeders, population impact), and Maintenance Backlog.
- **Human-Readable Reasoning Tags:** Automatically generates audit tags (e.g., elevated dissolved gas levels, overdue preventive maintenance) alongside every score so utility engineers can justify capital allocation decisions.
- **Interactive CapEx Optimization:** Dynamically partitions ranked equipment into **FUNDED** and **DEFERRED** queues against an adjustable annual budget slider (`GET /api/plan?budget=...`) to maximize grid risk reduction per dollar spent.
"@ | Out-File -FilePath "RESEARCH_NOTE.md" -Encoding utf8