# Topic 13: Agentic AI & Tool Use — Applied to AUSA
## Short Course Presentation (6 Slides · Gamma / Canva Ready)

> **Topic**: 13 — Agentic AI & Tool Use  
> **Project**: AUSA (AI University & Scholarship Advisor)  
> **Project Team**: Sayali Guliyeva, Ali Abdulov, Alinur Zamanli, Nezrin Burziyeva, Ali Iskandarli

---

# Slide 1: Agentic AI & Tool Use — Overview

### From Passive Text Generators to Autonomous Problem Solvers
* **Definition**: LLM systems that plan, invoke external tools (search, databases, code, APIs), observe results, and complete multi-step workflows without human intervention at every step.
* **Our Project Connection (AUSA)**: University admissions advising requires exact rules, score calculations, and verified sources—tasks where a standalone LLM hallucinates, but a **tool-augmented agent** excels.
* **Team**: Sayali Guliyeva · Ali Abdulov · Alinur Zamanli · Nezrin Burziyeva · Ali Iskandarli

---

# Slide 2: Technical Foundations (Member A — Technical)

### How Agents Reason, Select, and Chain Tools
* **ReAct Paradigm (Yao et al., 2022)**: Interleaves **Thought** (reasoning about what is missing) → **Action** (calling an external tool) → **Observation** (reading tool output) in a closed feedback loop instead of generating blind answers.
* **Toolformer Approach (Schick et al., 2023)**: Trains LLMs in a self-supervised way to recognize when external APIs (calculators, search, Q&A) reduce prediction error and emit structured API tokens mid-sequence—evolved into today's JSON function-calling (`bind_tools`).
* **How Tool Selection Works**: Each tool exposes a typed JSON schema and semantic docstring; the LLM matches user intent to the tool schema and outputs structured arguments.
* **Single-Step vs. Multi-Step Tool Use**:
  * *Single-step*: Query → 1 retrieval call → Answer (e.g., standard RAG).
  * *Multi-step*: Cyclic graph where Output 1 determines Tool Call 2 (e.g., parse student prose → check eligibility routes → audit scholarship gates → explain gaps).

---

# Slide 3: Real-World Applications & Value (Member B — Applied)

### Why Enterprises Are Moving to Agentic Workflows
* **Two Real Agentic AI Products**:
  1. **Cognition Devin / Claude Code**: Software engineering agents that search codebases, edit files, run terminal tests, and iteratively fix bugs.
  2. **OpenAI Operator**: Browser-using agent that navigates real web forms, tables, and multi-step booking/procurement portals.
* **Newly Automatable Tasks**: Unstructured, multi-constraint workflows where rigid RPA scripts break—such as parsing messy PDFs/sentences and cross-checking changing regulatory rules across multiple APIs.
* **Enterprise & Economic Value**: Compresses hours of human research and back-office coordination into seconds. In AUSA's domain, it replaces \$1,000–\$3,500 commission-biased counseling agencies with free, instant, 24/7 guidance.

---

# Slide 4: Why Agents Fail — Limits & Benchmarks (Member C — Critical)

### Compounding Errors & Benchmark Reality
* **The Math of Compounding Errors**: Even if an agent achieves 90% accuracy per step, multi-step reliability decays exponentially:
  * 1 step: `90%` → 5 steps: `59%` → 10 steps: `34.9%` → 20 steps: `12.2%`
  * One hallucinated parameter in Step 1 corrupts every downstream API call.
* **Evidence from Realistic Benchmarks**:
  * **GAIA (Mialon et al.)**, **WebArena (Zhou et al.)**, and **τ-bench (Yao et al., 2024)** show sharp reliability drops (often <50% pass^k consistency) on multi-turn, policy-constrained tasks compared to ~80–90% human accuracy.
* **Current Practical Limit**: Long-horizon (10+ step), open-ended, or irreversible tasks cannot be trusted without deterministic validation and human-in-the-loop boundaries.

---

# Slide 5: How AUSA Covers the Model (Project Architecture)

### LangGraph Agent + Deterministic Tools + Grounded RAG + ML
AUSA implements a production **ReAct StateGraph** (`backend/app/services/agent/graph.py`) pairing **OpenAI `gpt-4o-mini` (`temperature=0.0`)** with specialized engines:

1. **LangGraph Tool Loop (`StateGraph` + `ToolNode` + `tools_condition`)**:
   * `read_student_message`: Anchored parser converting free-text Azerbaijani/English prose into verified fields with exact source quotes.
   * `assess_student_routes` & `list_funding_options`: Evaluates 16 international routes, 2-hop bridges (11-year Attestat → 1-yr AZ Uni → UK/Germany), 4,121 State Programme rows, and 14 scholarships.
   * `extract_and_update_profile` & `describe_application_process`: Parses transcript PDFs and builds document checklists.
2. **Vector RAG Tooling (`text-embedding-3-small` + PostgreSQL `pgvector`)**:
   * Cosine-similarity retrieval over official university documents with mandatory source URLs and explicit `"I do not have this information"` refusals.
3. **Classical ML & Deterministic Calculators (`Scikit-Learn` + Pure Domain Logic)**:
   * `HistGradientBoostingRegressor` + empirical persistence bands across 2,576 Azerbaijan DİM cutoff records (`dim-calculator` & DİM engine).

---

# Slide 6: Group Synthesis — Where Agentic AI Becomes Trustworthy

### Answering the Synthesis Question Through AUSA's Design
> **Question**: *At what task complexity does agentic AI become reliable enough to trust?*

* **Our Answer**: Agentic AI becomes reliable to trust at **bounded multi-step complexity (2–4 tool hops)** when **reasoning is decoupled from computation**:
  1. **Tools Compute, LLM Narrates**: In AUSA, the LLM never does math or guesses admission rules—every score, cutoff, and legal gate comes from deterministic Python tools or Scikit-Learn models.
  2. **Zero Silent Guessing (`Unknown ≠ Permission`, ADR-0004)**: Missing user inputs stay `None` (`gates_unknown`); the agent asks clarifying questions instead of inventing defaults that compound downstream errors.
  3. **Hard Human Boundary on Irreversible Actions**: AUSA autonomously plans, retrieves, and audits, but **never submits** an application on a student's behalf.
