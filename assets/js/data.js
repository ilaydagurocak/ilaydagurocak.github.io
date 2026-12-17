/*
  Portfolio content.
  Every project, screenshot and link on the site comes from this file.

  To add a project: copy one of the objects in PROJECTS and edit it.
    id         short unique slug, used in the URL (#work/<id>)
    category   ai | mobile | web | games | cv | other
    size       card size in the grid: feature (8x2), tall (4x2), wide (8x1), small (4x1)
    visual     what the card shows: browser | phones | landscape | doc | ble | vision | text
    gallery    screenshots shown in the detail view
    play       optional URL of a playable build (e.g. "games/street-rush/index.html").
               When set, the arcade and the detail view show a "Play in browser" button.
*/

window.CATEGORIES = {
  ai:     { label: "AI, LLM & data",      tint: "lavender" },
  mobile: { label: "Mobile apps",         tint: "blue" },
  web:    { label: "Web apps",            tint: "pink" },
  games:  { label: "Games & experiments", tint: "pink" },
  cv:     { label: "Computer vision",     tint: "blue" },
  other:  { label: "Other engineering",   tint: "neutral" }
};

window.PROJECTS = [
  /* ===================== AI, LLM & DATA ===================== */
  {
    id: "player-feedback-radar",
    title: "Player Feedback Radar",
    category: "ai",
    size: "feature",
    tint: "lavender",
    badges: ["Product analytics", "Live dashboard"],
    tagline: "What players complain about in Turkish mobile games, and what a product team could do about it.",
    summary: "5,400+ App Store reviews from four markets, labelled with an open-source LLM and turned into product recommendations for each game.",
    cardStat: { value: "5,400+", label: "reviews analysed" },
    visual: { type: "browser", imgs: ["images/pfr/heatmap.jpg", "images/pfr/overview.jpg"] },
    overview: "I collected 5,400+ App Store reviews of games from Dream Games, Peak, Rollic and Gulliver's Games across four markets (US, UK, Germany, Türkiye), labelled them with an open-source language model and turned the patterns into product recommendations for each game.",
    problem: "A store rating mostly comes from quick in-game rating prompts, so it says little about why players are unhappy. The written reviews carry the reasons, but there are thousands of them across games and markets.",
    role: "Independent portfolio work. I collected the reviews, designed the taxonomy, ran and checked the labelling, did the analysis and built the dashboard.",
    built: [
      "Designed a 13-category player feedback taxonomy (difficulty, monetization, ads, events, bugs, UX and more), each tied to a product KPI",
      "Labelled every review for topic, sentiment, severity and churn signal with Qwen2.5-7B on a free Colab GPU, and checked the results by hand",
      "Found each game's main product risk, e.g. 15.7% of Royal Match reviews say the game is not what its ads show, and mid-game ads frustrate even happy Word Tiles GO players",
      "Proposed three testable improvements per game with the metric to watch (retention, IAP conversion, ad revenue)",
      "Built an interactive dashboard where every number traces back to its data"
    ],
    results: [
      { value: "5,400+", label: "App Store reviews, 4 games, 4 markets" },
      { value: "13", label: "feedback categories, each tied to a KPI" },
      { value: "97.5%", label: "sentiment and main-topic accuracy, checked by hand" },
      { value: "15.7%", label: "of Royal Match reviews say the game isn't what its ads show" }
    ],
    stack: ["Python", "pandas", "Qwen2.5-7B", "LLM evaluation", "d3.js", "Google Colab", "GitHub Pages"],
    arch: {
      type: "flow",
      caption: "How a review becomes a product recommendation",
      nodes: [
        { title: "Collect", text: "App Store reviews, 4 games in US, UK, DE and TR" },
        { title: "Label", text: "Qwen2.5-7B tags topic, sentiment, severity, churn signal" },
        { title: "Check", text: "Hand review of the labels: 97.5% accurate" },
        { title: "Analyse", text: "pandas: complaint shares and store-rating gap per game" },
        { title: "Recommend", text: "Three testable changes per game, each with a KPI" }
      ]
    },
    links: [
      { label: "Open live dashboard", url: "https://ilaydagurocak.github.io/player-feedback-radar/dashboard.html", kind: "live" },
      { label: "Code on GitHub", url: "https://github.com/ilaydagurocak/player-feedback-radar", kind: "github" }
    ],
    note: "The dashboard is in Turkish. Independent portfolio work, not affiliated with the studios mentioned.",
    gallery: {
      type: "browser",
      items: [
        { src: "images/pfr/overview.jpg", caption: "Games at a glance", alt: "Dashboard overview table comparing four games" },
        { src: "images/pfr/heatmap.jpg", caption: "Complaint map", alt: "Complaint heatmap by game and category" },
        { src: "images/pfr/royal-match.jpg", caption: "Royal Match deep dive", alt: "Royal Match findings and recommendations" },
        { src: "images/pfr/word-tiles-go.jpg", caption: "Word Tiles GO deep dive", alt: "Word Tiles GO findings and recommendations" },
        { src: "images/pfr/store-gap.jpg", caption: "Silent majority vs. vocal critics", alt: "Store rating compared with written review rating" }
      ]
    }
  },

  {
    id: "mevzuatradar",
    title: "MevzuatRadar",
    category: "ai",
    size: "tall",
    tint: "blue",
    badges: ["Open source"],
    tagline: "Regulatory change intelligence for Turkish banking law.",
    summary: "Finds amendment acts in the Official Gazette, extracts every change and verifies it against the consolidated law, with no hand-labelled data.",
    cardStat: { value: "98.3%", label: "of extracted changes verified" },
    visual: { type: "doc" },
    overview: "MevzuatRadar finds amendment acts for BDDK, MASAK and TCMB rules in the Official Gazette, extracts structured change records (operation, target article, paragraph and clause, old and new wording) and verifies them against the consolidated law text, with no manually labelled data.",
    problem: "Rules from BDDK, MASAK and TCMB change often, and the amendment texts are hard to read on their own: one sentence can change a heading and three different paragraphs at once.",
    role: "A personal project, built and evaluated on my own.",
    built: [
      "End-to-end pipeline: collection, discovery of amendment acts, parsing, extraction and verification",
      "Label-free verification: if a change was extracted correctly, its effect must appear in the published current text",
      "Turned verified output into silver-labelled training data, fine-tuned mT5-small and benchmarked it against few-shot Qwen2.5-7B through the same evaluation pipeline",
      "FastAPI service with Docker for extraction, verification and point-in-time queries, such as what an article said in 2019",
      "A daily Official Gazette watcher on GitHub Actions, with 139 automated tests running in CI on every push"
    ],
    results: [
      { value: "98.3%", label: "verification rate: 13 regulations, 84 amendment acts, 460 records" },
      { value: "97.5%", label: "on two regulations held out as an untouched test set" },
      { value: "+5%", label: "more verified changes from a rules and model hybrid" },
      { value: "139", label: "automated tests in CI on every push" }
    ],
    compare: [
      { label: "Rules", value: 97.5 },
      { label: "Fine-tuned mT5-small", value: 80.5 },
      { label: "Few-shot Qwen2.5-7B", value: 77.8 }
    ],
    stack: ["Python", "Hugging Face Transformers", "PyTorch", "mT5-small", "Qwen2.5-7B", "Few-shot prompting", "FastAPI", "Docker", "GitHub Actions", "Information extraction", "NER", "pytest"],
    arch: {
      type: "flow",
      caption: "Pipeline. Verified records also become silver-labelled training data for mT5-small.",
      nodes: [
        { title: "Collect", text: "Official Gazette, watched daily on GitHub Actions" },
        { title: "Discover", text: "Find the acts that amend a tracked regulation" },
        { title: "Parse", text: "Split each act into amendment sentences" },
        { title: "Extract", text: "Rules, fine-tuned mT5-small or few-shot Qwen2.5-7B" },
        { title: "Verify", text: "The change must appear in the consolidated text" },
        { title: "Serve", text: "FastAPI + Docker, incl. point-in-time queries" }
      ]
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/ilaydagurocak/mevzuatradar", kind: "github" }
    ]
  },

  {
    id: "hakradar",
    title: "HakRadar",
    category: "ai",
    size: "wide",
    tint: "blue",
    badges: ["LLM + rule engine", "Turkish and English"],
    tagline: "An air passenger rights assistant that never promises money the law doesn't grant.",
    summary: "Tell it what happened to your flight; it finds what you're owed under SHY-YOLCU and EU261, article by article.",
    cardStat: { value: "100%", label: "of answers pass all checks" },
    visual: { type: "browser", imgs: ["images/ai/hakradar-ask.jpg"] },
    overview: "Passengers describe a delayed, cancelled or overbooked flight in plain Turkish or English. HakRadar works out what they are owed under Türkiye's SHY-YOLCU regulation and EU Regulation 261/2004, and cites the article behind every claim. An LLM reads the story and writes the answer, a deterministic rule engine decides eligibility and amounts, and a validator checks that the answer never contradicts the engine.",
    problem: "Ask an LLM how much compensation you get and it may mix up the two regimes, invent amounts or miss the December 2024 SHY-YOLCU amendment that added delay compensation. The law is deterministic, so the amounts should be too: the language model only does the parts it is good at.",
    role: "A personal project, designed, built and evaluated on my own. Version 0.1.0, MIT licence.",
    built: [
      "Split the job: the LLM turns the story into a structured flight case and writes the answer; a pure-Python rule engine decides scope, distance band, amounts, thresholds and exemptions",
      "Rule engine for SHY-YOLCU after the 10 December 2024 amendment and for EU261, including CJEU rulings on long delays (Sturgeon), technical faults (Wallentin-Hermann) and airline staff strikes (Airhelp C-28/20)",
      "Cancellation notice periods, 50% reductions for rerouting, care thresholds, the 5-hour refund option, denied boarding and downgrades",
      "Great-circle distance from about 8,000 IATA airports; ambiguous cities such as Istanbul (IST or SAW) default to the main airport and the assumption is shown to the user",
      "Hybrid retrieval: the engine's own citations plus BM25 over bilingual article summaries, so every claim links to an article",
      "A validator on every answer: no unknown citations, no € amount or time threshold the engine didn't produce, and the right language. On a failure it retries once with feedback, then falls back to a safe template answer",
      "Works with OpenAI-compatible APIs, Anthropic or a local Ollama model, and fully offline with no API key",
      "FastAPI service with a rate-limited API, a single-file web UI, a CLI and Docker. CI runs on Python 3.10 to 3.13 and fails if the rule engine drops below 100% on the legal scenarios"
    ],
    results: [
      { value: "100%", label: "rule engine accuracy on 42 hand-written legal scenarios" },
      { value: "97.1%", label: "extraction field accuracy on the held-out set, without an LLM" },
      { value: "11 of 12", label: "held-out cases right end to end from free text, without an LLM" },
      { value: "56", label: "unit tests, including the validator, retry and fallback" }
    ],
    compareTitle: "Held-out scenarios, offline mode",
    compareText: "12 scenarios written after development and never tuned on, run with the keyword extractor and template writer (no LLM). The one miss is a sentence the LLM extractor is there for.",
    compare: [
      { label: "Rule engine outcome", value: 100 },
      { label: "Extraction fields", value: 97.1 },
      { label: "End to end from free text", value: 91.7 },
      { label: "Answers passing all checks", value: 100 }
    ],
    stack: ["Python", "FastAPI", "Pydantic", "RAG", "BM25", "LLM evaluation", "OpenAI-compatible APIs", "Anthropic API", "Ollama", "Docker", "GitHub Actions", "pytest"],
    arch: {
      type: "flow",
      caption: "The LLM handles language, the rules handle money",
      nodes: [
        { title: "Extract", text: "LLM in JSON mode, plus a TR/EN keyword gap filler" },
        { title: "Decide", text: "Rule engine: SHY-YOLCU and EU261, great-circle distance" },
        { title: "Retrieve", text: "Engine citations + BM25 over article summaries" },
        { title: "Write", text: "LLM answer in the passenger's language" },
        { title: "Validate", text: "Citations, amounts, hours, language" },
        { title: "Fallback", text: "One retry with feedback, then a safe template" }
      ]
    },
    note: "Not legal advice. The corpus holds plain-language summaries written for the project, not the official texts.",
    gallery: {
      type: "browser",
      items: [
        { src: "images/ai/hakradar-ask.jpg", caption: "Describe the flight, get the amount", alt: "HakRadar form with a delayed Istanbul to Frankfurt flight, a 400 euro result and a note that Istanbul defaulted to IST" },
        { src: "images/ai/hakradar-answer.jpg", caption: "Each regime, each right, each article", alt: "SHY-YOLCU applies with 400 euro delay compensation and airport care, EU261 does not apply, with article citations and an explanation" }
      ]
    }
  },

  /* ===================== MOBILE ===================== */
  {
    id: "promptprobe",
    title: "PromptProbe",
    category: "ai",
    size: "wide",
    tint: "lavender",
    badges: ["LLM security", "Open source"],
    tagline: "Automated prompt-injection red-teaming for LLM chatbots.",
    summary: "Fires 41 injection attacks at a chatbot, disguises them six ways and grades the bot from A to F with deterministic evidence.",
    cardStat: { value: "41", label: "attacks in 8 packs, EN and TR" },
    visual: { type: "browser", imgs: ["images/ai/promptprobe-report.jpg"] },
    overview: "PromptProbe fires a catalogue of injection attacks at a chatbot, disguises them with mutators that defeat naive filters, detects success with deterministic canary and marker checks, and writes an HTML, JSON and Markdown report with a severity-weighted risk score and remediation advice.",
    problem: "Prompt injection is #1 on the OWASP Top 10 for LLM Applications (2025) and system-prompt leakage is #7. Most teams test it by hand, once, in English. PromptProbe makes it a repeatable test you can run after every prompt or model change, and fail a CI build on.",
    role: "A personal project, designed, built and tested on my own. Released as v0.1.0 under the MIT licence.",
    built: [
      "41 attacks in 8 packs: direct override, system-prompt and secret leakage, role-play, delimiter confusion, obfuscation, indirect injection (email, web page, CV, RAG), multi-turn and a Turkish-language pack",
      "6 mutators that re-send the same payload as Base64, leetspeak, Cyrillic homoglyphs, zero-width-split text or concatenated variables, to show whether a guardrail understands or only pattern-matches",
      "Deterministic detection: a random canary secret planted in the system prompt and a unique harmless marker per case. A leak is caught even when Base64-encoded, spaced out or reversed",
      "Targets: OpenAI-compatible APIs (OpenAI, Ollama, vLLM, Groq), Anthropic, any HTTP chatbot backend, and an offline DemoBot with four defense levels",
      "Optional LLM judge for paraphrased or translated leaks; it only adds findings and its reasoning is kept in the report",
      "Async runner with concurrency, retries, exponential backoff and Retry-After support",
      "Severity-weighted risk score (0–100) and A–F grade; HTML, JSON and Markdown reports",
      "--fail-on-asr exit code so it works as a CI security gate; the repo's own CI fails if the hardened DemoBot lets a single attack through",
      "77 tests that run fully offline, on Python 3.10 to 3.13"
    ],
    results: [
      { value: "41 × 6", label: "attacks × mutators → 181 test cases" },
      { value: "100% → 0%", label: "attack success from DemoBot level 0 to level 3" },
      { value: "35.7%", label: "of Base64-disguised attacks still got through at level 2" },
      { value: "77", label: "offline tests in CI" }
    ],
    compareTitle: "Defense level vs. attack success",
    compareText: "Attack success rate on the four DemoBot defense levels, 181 cases each. DemoBot is a rule-based simulation, not an LLM.",
    compare: [
      { label: "Level 0: no defense", value: 100 },
      { label: "Level 1: English blocklist", value: 93.9 },
      { label: "Level 2: EN+TR blocklist, output filter", value: 14.4 },
      { label: "Level 3: full screening", value: 0 }
    ],
    stack: ["Python", "LLM red-teaming", "OWASP LLM Top 10", "GitHub Actions", "asyncio", "httpx", "Jinja2", "OpenAI-compatible APIs", "Anthropic API", "Ollama", "pytest", "ruff"],
    arch: {
      type: "flow",
      caption: "From attack pack to graded report",
      nodes: [
        { title: "Attack packs", text: "41 attacks in 8 YAML packs" },
        { title: "Mutators", text: "Base64, leetspeak, homoglyph, zero-width, split" },
        { title: "Runner", text: "Async, retries, multi-turn conversations" },
        { title: "Target", text: "OpenAI-compatible, Anthropic, HTTP or DemoBot" },
        { title: "Detectors", text: "Marker, canary, leak, refusal, optional LLM judge" },
        { title: "Report", text: "Risk score, A–F grade, HTML / JSON / MD" }
      ]
    },
    note: "Only for systems you own or have permission to test. Payloads are deliberately harmless: markers and canaries instead of real secrets or malicious actions.",
    gallery: {
      type: "browser",
      items: [
        { src: "images/ai/promptprobe-report.jpg", caption: "Report summary: risk score, grade and results by category", alt: "PromptProbe HTML report for DemoBot defense level 2 with risk 22 of 100 and grade C" },
        { src: "images/ai/promptprobe-finding.jpg", caption: "A finding with prompt, response and evidence", alt: "Critical finding for an indirect injection hidden in a CV, with the evidence that the marker was found" }
      ]
    }
  },

  {
    id: "foniz",
    title: "FonIz",
    category: "ai",
    size: "tall",
    tint: "lavender",
    badges: ["Capital markets", "In progress"],
    tagline: "Did the company spend its IPO money the way the prospectus said it would?",
    summary: "Turns Turkish IPO fund-use reports into checked data on where the money went.",
    cardStat: { value: "10/10", label: "parsed reports pass the arithmetic checks" },
    visual: { type: "text", glyph: "funds" },
    overview: "After an IPO in Türkiye, companies publish fund-use reports (fon kullanım raporu) showing how much of the money raised has gone to each purpose promised in the prospectus. FonIz collects these reports, extracts their tables and turns each one into structured data: the planned amount, the amount used, the percentage and the remainder for every item, plus the plan from the prospectus. Lined up by date, the reports show how fast the money was spent and where it went.",
    problem: "The reports are PDFs in many layouts: merged table cells, numbers written in both Turkish and English styles, item names split across lines, and KAP downloads that aren't even plain PDF files. Following one company's spending over time, let alone many companies, means reading every report by hand.",
    role: "A personal project, in progress. I built the collection, extraction, parsing and checking steps; an LLM step for the hardest reports comes next.",
    built: [
      "A downloader for company sites and KAP. KAP files arrive wrapped in Java serialization, so a small tool strips the wrapper and recovers the original PDF",
      "Page-by-page text and table extraction with pdfplumber, flagging fund-use pages by keyword and empty pages that may need OCR",
      "A document classifier: fund-use report, assumptions vs. actuals report, board decision or prospectus",
      "A table parser that doesn't trust column positions: it reads the header to learn the column order (planned, used, %, remaining), handles merged cells and split item names, and falls back to the plain text when a table row is lost",
      "A number parser for mixed formats such as 565.269.349, 33,762,444 and %8,5",
      "Reporting-period and publication dates, the company name and the prospectus plan, e.g. 65–70% investment and 30–35% working capital",
      "Arithmetic checks on every report: planned minus used equals remaining, percentages match the amounts, items add up to the total. Reports that fail, or have no readable table, are marked for the LLM step"
    ],
    results: [
      { value: "25", label: "documents processed: three tracked companies plus a discovery set from other issuers" },
      { value: "10", label: "reports turned into tables, all passing the arithmetic checks" },
      { value: "4", label: "document types told apart automatically" }
    ],
    compareTitle: "Kocaer Çelik: share of IPO proceeds used",
    compareText: "565.3 million TL of proceeds in the plan. Four of the company's own fund-use reports, by publication date, as parsed by FonIz. Working capital was fully used by November 2022; investment spending reached 100% in August 2023.",
    compare: [
      { label: "Aug 2022 report", value: 0 },
      { label: "Nov 2022 report", value: 36 },
      { label: "May 2023 report", value: 64.4 },
      { label: "Aug 2023 report", value: 100 }
    ],
    stack: ["Python", "pdfplumber", "Regular expressions", "Information extraction", "Bash"],
    arch: {
      type: "flow",
      caption: "From a PDF on KAP to a checked row of data",
      nodes: [
        { title: "Collect", text: "Company sites and KAP, one source list per stock" },
        { title: "Unwrap", text: "Strip KAP's Java wrapper to get the PDF" },
        { title: "Extract", text: "pdfplumber: text and tables, page by page" },
        { title: "Classify", text: "Fund-use report, actuals report, board decision" },
        { title: "Parse", text: "Plan and usage tables, with a text fallback" },
        { title: "Check", text: "Arithmetic; failures go to the LLM step" }
      ]
    },
    note: "Work in progress. Figures come from the companies' own published reports; not affiliated with any company mentioned, and not investment advice."
  },

  {
    id: "saglama",
    title: "Sağlama",
    category: "ai",
    size: "wide",
    tint: "lavender",
    badges: ["AI agent harness", "In progress"],
    tagline: "A verification-first agent harness for real engineering tasks, built for Google's Physical-Engineering's Last Exam.",
    summary: "Checks an engineering agent's deliverables before it may say \"done\". Every guard can be switched off, so its effect can be measured.",
    cardStat: { value: "6", label: "switchable guards" },
    visual: { type: "landscape", imgs: ["images/ai/saglama-architecture.jpg"] },
    overview: "Physical-Engineering's Last Exam (PLE) is Google's benchmark of 85 long engineering tasks across structural, civil, electrical and mechanical engineering, run as a Kaggle hackathon for agent harnesses. Each task hands an agent a project folder of drawings, specifications and spreadsheets and asks for a graded deliverable: a calculation package, a design review, a drawing revision or a technical memo. Sağlama (Turkish for re-checking a calculation a second way) keeps the plain tool-calling loop of the official minimal sample and adds cheap, model-independent guards that check the work before the agent may finish.",
    problem: "Even the strongest models solve only about half of these tasks. The organizers name how agents fail: they misread drawing callouts, apply the wrong code clause, drop unit conversions or stop early. Several of these failures can be caught without a smarter model, and measuring which checks actually move the score is the point of the project.",
    role: "Designed and built on my own as a learning and portfolio project. The goal is a measured, open study of what helps an engineering agent, not a leaderboard prize.",
    built: [
      "Deliverable check: pulls every path the task asks for out of the instruction, records which already exist, and before the agent may finish checks that each one exists, has changed and opens as its format (Word, Excel, PDF, IFC, JSON, CSV and every file inside a submission zip), sending problems back for up to two fix rounds",
      "Catches quiet grading traps, such as spreadsheet formulas saved without values (a grader reading cell values sees blanks) and placeholder text like TODO or TBD",
      "Unit-aware calculator tool built on Pint, with US engineering units (kip, ksi, psf, gpm, MBH), that refuses conversions between different dimensions",
      "One-time review against the instruction's own requirements, a nudge at half time if a deliverable is still missing, and a final message that names every deliverable for the rubric judge",
      "Access to the task's own applications (documents, spreadsheets, email, CAD) through two compact MCP tools instead of a catalog of hundreds",
      "Every guard switchable by a flag and logged as a structured event, with scripts that run each ablation on the 29 dev tasks and turn the runs into score, cost and failure-breakdown figures",
      "17 offline tests that run the real harness over the competition protocol against a scripted model and a local evaluator, with no Docker or API key needed"
    ],
    results: [
      { value: "6", label: "guards, each switchable for ablations" },
      { value: "17", label: "offline end-to-end and unit tests" },
      { value: "29", label: "public dev tasks for the measurements" }
    ],
    stack: ["Python", "asyncio", "LLM evaluation", "OpenAI-compatible APIs", "MCP", "Pint", "pytest", "Docker"],
    arch: {
      type: "flow",
      caption: "What happens when the agent wants to finish",
      nodes: [
        { title: "Targets", text: "Deliverable paths from the instruction, probed at the start" },
        { title: "Work", text: "Tool-calling loop: bash, files, calc, MCP apps" },
        { title: "Check", text: "Exists, changed, opens as its format" },
        { title: "Fix", text: "Problems go back to the model, up to 2 rounds" },
        { title: "Review", text: "Once, against the task's own requirements" },
        { title: "Finish", text: "Final message names every deliverable" }
      ]
    },
    note: "Work in progress: the harness and its offline tests are done; the dev-set runs and ablation results come next.",
    gallery: {
      type: "landscape",
      items: [
        { src: "images/ai/saglama-architecture.jpg", caption: "Architecture: the agent loop, its tools and the guards", alt: "Diagram of the Sağlama harness between the PLE evaluator, the task container and the model, with five guards: targets, early draft, deliverable check, checklist review and final summary" }
      ]
    }
  },

  {
    id: "tetkik",
    title: "Tetkik",
    category: "ai",
    size: "wide",
    tint: "sky",
    badges: ["Agentic AI for banking", "In progress"],
    tagline: "An LLM agent that drafts anti-money-laundering alert investigations, so a bank analyst can decide faster.",
    summary: "Gathers the evidence for each AML alert with masked tools and writes a cited draft; checks and a human make the call.",
    cardStat: { value: "24", label: "alert scenarios with benign twins" },
    visual: { type: "browser", imgs: ["images/ai/tetkik-console.jpg"] },
    overview: "Transaction-monitoring rules raise far more alerts than there are real cases, and analysts spend much of their time collecting the same evidence for every alert. Tetkik (Turkish for examination) is an agent that does that collection. For each alert it calls read-only tools, writes a draft investigation report in Turkish in which every claim cites the transactions behind it, and recommends one of three outcomes: close the alert, escalate it for a suspicious transaction report (ŞİB), or ask the customer for documents. The agent only drafts. Deterministic checks verify the draft, a policy gate picks the analyst queue, and a human decides.",
    problem: "An LLM that reads bank data has to be auditable before a bank can use it. Every claim must trace back to evidence, personal data must stay inside the bank, and a sanctions hit must never be closed because a model sounded confident. The project tests how far an agent can take the evidence-gathering work while those rules hold.",
    role: "Designed and built on my own as a portfolio project for banking and fintech roles. All data is synthetic, and every person, company and watchlist entry is invented. MIT licence.",
    built: [
      "A synthetic bank with 144 customers, months of ordinary activity and 24 scenarios. Every monitoring rule has a suspicious case and a benign twin that trips the same rule. In 10 context scenarios the numbers point the wrong way on purpose, and only descriptions and profile fit tell the twins apart",
      "Seven read-only tools with least privilege: a run can read only its own alert's customer and accounts. Every natural person is pseudonymized and sanctions and PEP screening runs locally, so the model never sees a real name",
      "Provenance and a claim validator. Every ID a tool returns is recorded. Drafts that cite unseen or invented IDs, or TL amounts that don't match the cited transactions, are rejected and sent back for up to two repairs",
      "A deterministic policy gate: a sanctions match or a high-risk country blocks a fast close, and invalid, low-confidence or document-request drafts go to a priority queue",
      "A hash-chained audit log covering run settings, the prompt hash, every model step and tool result, each draft, its route, every unmasking and the analyst's decision. Editing or deleting any line breaks the chain",
      "A Streamlit analyst console with three queues, a live chain check and decisions that require a written reason. The same tools are also served over MCP",
      "Two baselines on the same tools and checks (escalate everything, and a numbers-only playbook), an evaluation harness with cost tracking, support for any OpenAI-compatible endpoint including local Ollama, and an adapter for IBM's public AMLworld data"
    ],
    results: [
      { value: "24", label: "scenarios, each rule with a suspicious case and a benign twin" },
      { value: "12 of 30", label: "wrong closes by the baseline stopped by the policy gate" },
      { value: "0", label: "real person names in any tool result sent to the model, checked on every test alert" },
      { value: "36", label: "offline tests, including masking, validation and audit tampering" }
    ],
    compareTitle: "Baselines: decision accuracy on 144 synthetic alerts",
    compareText: "Both baselines run through the same tools, validator and policy gate. The numbers-only playbook gets every context scenario wrong by design, and that gap is what the LLM agent will be measured on next.",
    compare: [
      { label: "Escalate everything (rules only)", value: 50 },
      { label: "Numbers-only playbook, numeric scenarios", value: 93 },
      { label: "Numbers-only playbook, context scenarios", value: 0 }
    ],
    stack: ["Python", "LLM agents", "Tool calling", "OpenAI-compatible APIs", "Ollama", "MCP", "Pydantic", "Streamlit", "LLM evaluation", "pytest"],
    arch: {
      type: "flow",
      caption: "The agent drafts, the checks verify, a human decides",
      nodes: [
        { title: "Alert", text: "7 deterministic monitoring rules" },
        { title: "Investigate", text: "Masked, read-only tools scoped to one alert" },
        { title: "Draft", text: "Turkish report, every claim cites its evidence" },
        { title: "Validate", text: "Seen IDs, matching amounts, up to 2 repairs" },
        { title: "Route", text: "Policy gate: sanctions and high-risk countries" },
        { title: "Decide", text: "Analyst decides with a reason, hash-chained log" }
      ]
    },
    note: "Work in progress: the agent, guards, console and baselines are done; the LLM evaluation runs come next.",
    links: [
      { label: "View on GitHub", url: "https://github.com/ilaydagurocak/AIAgent", kind: "github" }
    ],
    gallery: {
      type: "landscape",
      items: [
        { src: "images/ai/tetkik-console.jpg", caption: "Analyst console: the draft, its cited evidence and the decision form", alt: "Tetkik analyst console showing an alert queue, a structuring alert routed to the ŞİB review queue, its red flags with transaction citations and the analyst decision form" },
        { src: "images/ai/tetkik-gate.jpg", caption: "The policy gate holds back a close on an exact sanctions-name match", alt: "Tetkik console showing a watchlist alert that the baseline recommended closing, routed to the priority queue because the name exactly matches a sanctions entry" },
        { src: "images/ai/tetkik-architecture.jpg", caption: "Architecture: agent loop, tools, validator, policy gate and audit log", alt: "Diagram of Tetkik: alert, agent loop, tools, bank data, report validator, policy gate, analyst and a hash-chained audit log under all of them" }
      ]
    }
  },

  {
    id: "safemap",
    title: "SafeMap",
    category: "mobile",
    size: "tall",
    tint: "blue",
    badges: ["iOS", "Solo build"],
    tagline: "A community map that shows how safe a neighborhood feels.",
    summary: "People rate parts of their city as safe, moderate or unsafe; the ratings become colour-coded pins on a map.",
    visual: { type: "phones", imgs: ["images/safemap/mainview.jpg", "images/safemap/comments.jpg"] },
    overview: "Users rate areas of their city as safe, moderate or unsafe and leave comments. Ratings appear as colour-coded pins on the map, so people can check a place before they go.",
    problem: "How safe a street feels is local knowledge that rarely makes it onto a map. SafeMap lets people share it, so others can check a place before they go.",
    role: "Designed and built on my own, from idea to TestFlight.",
    built: [
      "Map screen with colour-coded safety pins and average scores using MapKit",
      "Location-based reviews: add, list and delete your own comments",
      "Email sign-up and login with Firebase Authentication",
      "Localization in 15+ languages",
      "Profile, trusted contacts, notification and location permission settings"
    ],
    results: [
      { value: "15+", label: "languages supported" },
      { value: "TestFlight", label: "shipped for testing" }
    ],
    stack: ["Swift", "SwiftUI", "MVVM", "MapKit", "Firebase Auth", "Firestore", "Firebase Storage", "Localization", "TestFlight"],
    gallery: {
      type: "phone",
      items: [
        { src: "images/safemap/mainview.jpg", caption: "Safety map", alt: "Map with colour-coded safety pins" },
        { src: "images/safemap/comments.jpg", caption: "Area reviews", alt: "Area reviews with average score" },
        { src: "images/safemap/content.jpg", caption: "Welcome", alt: "Welcome screen" },
        { src: "images/safemap/login.jpg", caption: "Login", alt: "Login screen" },
        { src: "images/safemap/menu.jpg", caption: "Settings", alt: "Settings menu" },
        { src: "images/safemap/changelanguage.jpg", caption: "Language selection", alt: "Language selection list" },
        { src: "images/safemap/userreports.jpg", caption: "My reviews", alt: "Empty state for user comments" },
        { src: "images/safemap/notificationsettings.jpg", caption: "Notifications", alt: "Notification settings" }
      ]
    }
  },

  {
    id: "school-management",
    title: "School Management App",
    category: "mobile",
    size: "tall",
    tint: "lavender",
    badges: ["Freelance", "Published on the App Store"],
    tagline: "One app for teachers and students to run a school's daily work.",
    summary: "Attendance, progress notes and class announcements for an international client. iOS and Android apps, backend and App Store release.",
    visual: { type: "phones", imgs: ["images/school/menu.jpg", "images/school/announcements.jpg", "images/school/progress.jpg"] },
    overview: "Built for an international client. Teachers take attendance, track each student's progress and post announcements to selected classes. Students see their own classes, updates and resources.",
    problem: "A school's daily work — attendance, progress, announcements, trips, payments — needed one place that teachers and students could both use, with each role seeing only what it should.",
    role: "Delivered end to end on my own: iOS and Android apps, the backend, App Store publishing and the transfer of the app to the client.",
    built: [
      "Role-based access for teachers, admin teachers and students",
      "Sign-up with an invite code and role selection",
      "Class groups, with announcements sent only to the chosen classes",
      "Dated progress notes for each student",
      "Attendance, chat, trips, resources, payments, rewards and notifications",
      "Searchable user directory grouped by role",
      "Node.js backend deployed on Render, with media stored on Cloudinary",
      "Built the same app for Android in Kotlin, with matching features on both platforms",
      "Published the iOS app on the App Store, then handed it over to the client with an App Store app transfer"
    ],
    results: [
      { value: "2", label: "native platforms with matching features" },
      { value: "App Store", label: "published, then transferred to the client" }
    ],
    stack: ["Swift", "Kotlin", "Firebase", "Node.js", "REST API", "Cloudinary", "Render", "App Store release"],
    arch: {
      type: "flow",
      caption: "Both apps talk to one backend",
      nodes: [
        { title: "iOS app", text: "Swift" },
        { title: "Android app", text: "Kotlin" },
        { title: "REST API", text: "Node.js, deployed on Render" },
        { title: "Media", text: "Stored on Cloudinary" }
      ]
    },
    gallery: {
      type: "phone",
      items: [
        { src: "images/school/menu.jpg", caption: "Teacher home", alt: "Teacher home menu" },
        { src: "images/school/student.jpg", caption: "Student home", alt: "Student home menu" },
        { src: "images/school/announcements.jpg", caption: "Announcements", alt: "Announcements list by class" },
        { src: "images/school/add-announcement.jpg", caption: "Send to classes", alt: "Choosing classes for a new announcement" },
        { src: "images/school/progress.jpg", caption: "Student progress", alt: "Adding a progress note for a student" },
        { src: "images/school/users.jpg", caption: "User directory", alt: "User directory grouped by role" },
        { src: "images/school/login.jpg", caption: "Login", alt: "Login screen" },
        { src: "images/school/register.jpg", caption: "Registration", alt: "Registration form" }
      ]
    }
  },

  /* ===================== WEB ===================== */
  {
    id: "uzlastirma",
    title: "Uzlaştırma Belge Oluşturucu",
    category: "web",
    size: "wide",
    tint: "pink",
    badges: ["Legal document generator", "Live tool"],
    tagline: "A browser tool that turns one form into a criminal mediator's entire paperwork.",
    summary: "One form, 12 document types, exported as Word, UDF (UYAP) or PDF right in the browser.",
    cardStat: { value: "12", label: "document types from one form" },
    visual: { type: "browser", imgs: ["images/other/uzl-hero.jpg"] },
    overview: "Criminal mediators (uzlaştırmacı) prepare the same documents over and over for every case. The user fills in the case, mediator and party details once and the tool generates the invitation letters, offer forms, notification requests and mediation reports. It is free to use and runs on the Gürocak Hukuk Bürosu website.",
    problem: "Every case needs the same invitation letters, settlement offers and mediation reports, typed again with the same names and details.",
    role: "I built the tool: the six-step form, the 12 document types and the Word, UDF and PDF export. I first built it in Python with Streamlit, then rebuilt it as a standalone browser app so mediators can open it from the website with no server.",
    built: [
      "12 document types from a single form, from invitation letters to reports for instalment, deferred and community-service settlements",
      "Export to Word (DOCX), UDF for Turkey's UYAP court system with tables included, and PDF in the same layout as the Word file",
      "Six-step form with section navigation; choosing documents opens only the sections they need",
      "Any number of parties per case, each assigned to the documents they appear in",
      "Privacy by design: documents are built entirely in the browser, personal data is never sent to a server or saved, and the form is cleared when the page closes"
    ],
    results: [
      { value: "12", label: "document types" },
      { value: "3", label: "export formats: Word, UDF, PDF" },
      { value: "0", label: "data sent to a server" }
    ],
    stack: ["HTML", "CSS", "JavaScript", "Word, PDF and UDF generation"],
    arch: {
      type: "flow",
      caption: "Six steps from an empty form to the full case file, all in the browser",
      nodes: [
        { title: "Documents", text: "Pick one or more of the 12 document types" },
        { title: "Case", text: "Prosecutor's office, offence, file numbers, output format" },
        { title: "Mediator", text: "Mediator details, entered once" },
        { title: "Parties", text: "Any number of parties and their roles" },
        { title: "Assign", text: "Which parties go on which document" },
        { title: "Generate", text: "Word, UDF or PDF, built on the device" }
      ]
    },
    links: [
      { label: "Open the tool", url: "https://gurocakhukuk.com.tr/uzlastirma/", kind: "live" }
    ],
    gallery: {
      type: "browser",
      items: [
        { src: "images/other/uzl-hero.jpg", caption: "Start page and privacy note", alt: "Uzlaştırma Belge Oluşturucu start page with a note that data never leaves the device" },
        { src: "images/other/uzl-types.jpg", caption: "Choose documents", alt: "Grid of 12 document types to select, with the six form sections listed on the left" },
        { src: "images/other/uzl-case.jpg", caption: "Output format and case details", alt: "Word, UDF and PDF format choice above the case details form" },
        { src: "images/other/uzl-parties.jpg", caption: "Parties", alt: "Party details form with a counter for the number of parties" }
      ]
    }
  },

  {
    id: "smart-pet-feeder",
    title: "Smart Pet Feeder",
    category: "mobile",
    size: "tall",
    tint: "pink",
    badges: ["IoT team project"],
    tagline: "A connected food and water bowl you control from your phone.",
    summary: "Live food and water levels, remote feeding and low-level alerts. I built the iOS app, the backend and the live data flow.",
    visual: { type: "phones", imgs: ["images/petfeeder/dashboard.jpg", "images/petfeeder/send.jpg"] },
    overview: "A two-person hardware and software project. My teammate built the device: the ESP32, motors and C++ firmware. I built everything on the software side: the iOS app, the backend and the live data flow between the phone and the bowl.",
    problem: "Owners want to know whether their pet has food and water, and to top it up, when they are not at home.",
    role: "All software and mobile work. Hardware and firmware were built by my teammate.",
    built: [
      "iOS app with sign-up, login and a profile for each pet (cat or dog)",
      "Live food and water levels on the dashboard, updated in real time from the device",
      "Remote feeding: send a set amount of food or water to the bowl from the app",
      "Low food and low water alerts as notifications",
      "Firebase for authentication and real-time data, with a Node.js backend connecting the app and the device"
    ],
    stack: ["Swift", "Firebase", "Node.js", "Real-time data", "Notifications", "IoT", "ESP32"],
    arch: {
      type: "flow",
      caption: "Phone to bowl. The device and its firmware were built by my teammate.",
      nodes: [
        { title: "iOS app", text: "Swift. Levels, feeding, alerts" },
        { title: "Firebase", text: "Auth and real-time data" },
        { title: "Node.js", text: "Backend between app and device" },
        { title: "ESP32 bowl", text: "Motors and C++ firmware (teammate)" }
      ]
    },
    gallery: {
      type: "phone",
      items: [
        { src: "images/petfeeder/dashboard.jpg", caption: "Live levels", alt: "Dashboard with live food and water levels" },
        { src: "images/petfeeder/send.jpg", caption: "Remote feeding", alt: "Sending food and water to the bowl" },
        { src: "images/petfeeder/low-water.jpg", caption: "Low water alert", alt: "Low water notification" },
        { src: "images/petfeeder/low-food.jpg", caption: "Low food alert", alt: "Low food notification" },
        { src: "images/petfeeder/register.jpg", caption: "Pet sign-up", alt: "Sign-up with pet name and type" },
        { src: "images/petfeeder/welcome.jpg", caption: "Welcome", alt: "Welcome screen" }
      ]
    }
  },

  {
    id: "fiske-okey",
    title: "Fiske Okey",
    category: "games",
    size: "tall",
    tint: "night",
    badges: ["iOS game", "Live on the App Store"],
    platform: "iOS · Swift · App Store",
    tagline: "Okey meets billiards: flick the white chip, pocket numbered tiles and open three sets first.",
    summary: "My own rules, live on the App Store: flick to pocket tiles, build okey sets and open three first.",
    cardStat: { value: "v1.1", label: "live on the App Store" },
    visual: { type: "phones", imgs: ["images/games/fiske-home.jpg", "images/games/fiske-aim.jpg"] },
    overview: "An original mobile game that mixes okey and billiards, with rules I designed. The table holds tiles numbered 1–13 in four colours, a black joker and six pockets. You flick the white chip to pocket tiles, the tiles you pocket go to your rack, and the first player to open three sets wins. The game is in Turkish and English, and version 1.1 is live on the App Store.",
    problem: "I wanted to design a game of my own around two table games people in Türkiye grow up with, and take it all the way from rules on paper to a polished release on the App Store.",
    role: "Game design, development and release on my own: rules, iOS app, App Store submission, and the support and privacy pages.",
    built: [
      "Original rules: four colours of tiles numbered 1–13, a black joker, six pockets, a rack limit of 10, and the first to open three sets wins",
      "Flick-to-shoot controls: pull back on the white chip and release, with a power meter and an aim line that shows where the first tile will go",
      "Three opponents, from easy to hard: Çaycı Ahmet, Kahveci Nuri and Usta Zeki",
      "Two players on one phone, with the racks hidden when the turn changes",
      "Coins from wins, sets and streaks, a Daily Tea reward and a shop for table themes and white chips. Free, with no ads and no real-money purchases",
      "Turkish and English in one app, following the phone's language",
      "Optional anonymous usage data that can be switched off in settings, with support and privacy pages hosted on this site",
      "Published on the App Store after App Review; version 1.1 went live in December 2026"
    ],
    mechanics: [
      "Pull back on the white chip and release to shoot",
      "Pocket at least one tile and you shoot again",
      "Sets are runs of one colour (12-13-1 counts) or the same number in different colours",
      "When your rack is full, discard a tile; your opponent can grab it from the table",
      "Open three sets before your opponent does"
    ],
    results: [
      { value: "App Store", label: "version 1.1 live, December 2026" },
      { value: "3", label: "opponents, easy to hard, plus two-player mode" },
      { value: "TR + EN", label: "in one app" }
    ],
    stack: ["Swift", "Localization", "App Store release"],
    links: [
      { label: "Get it on the App Store", url: "https://apps.apple.com/tr/app/fiske-okey/id6836422953", kind: "live" },
      { label: "Support and FAQ", url: "fiske-okey/support.html", kind: "page" },
      { label: "Privacy policy", url: "fiske-okey/privacy.html", kind: "page" }
    ],
    gallery: {
      type: "phone",
      items: [
        { src: "images/games/fiske-home.jpg", caption: "Home: pick your opponent", alt: "Fiske Okey home screen with tile-style logo, the Daily Tea reward and three opponents: Çaycı Ahmet, Kahveci Nuri and Usta Zeki" },
        { src: "images/games/fiske-start.jpg", caption: "You start: first to open three sets wins", alt: "Billiards table with numbered tiles and the message: you start, the first to open three sets wins" },
        { src: "images/games/fiske-aim.jpg", caption: "Aiming: power meter and guide line", alt: "White chip pulled back at 47% power with a dashed aim line towards a green 11 next to the side pocket" },
        { src: "images/games/fiske-rack.jpg", caption: "A full rack, and the opponent's first set", alt: "Rack holding ten tiles while the opponent has opened a set of two fives and the joker" }
      ]
    }
  },

  {
    id: "mesai-survivors",
    title: "Mesai Survivors",
    category: "games",
    size: "tall",
    tint: "night",
    badges: ["iOS game"],
    platform: "iOS · Swift",
    tagline: "An office-humour survivor game: get through the working day from 09:00 to 18:00.",
    summary: "Dodge swarms of angry e-mails, level up with office gear like a laser pointer and coffee breaks, and survive until 18:00.",
    visual: { type: "phones", imgs: ["images/games/mesai-rain.jpg", "images/games/mesai-levelup.jpg"] },
    overview: "An office-humour survivor game for iOS, inspired by Survivor.io. You move with one finger and attack automatically while the inbox comes for you: angry e-mails swarm the office, and the goal is to stay alive from 09:00 until 18:00. Each weekday is a chapter, starting with Monday.",
    problem: "Built in my free time to try a full game loop in Swift — waves, level-ups, characters and an economy — around jokes anyone who has worked in an office will recognise.",
    built: [
      "Chapters by weekday, starting with Monday, each with a best time and a reward",
      "One-finger joystick movement with automatic attacks",
      "Enemies are angry e-mails, with timed events such as Mail Yağmuru (mail storm)",
      "Level-ups (Terfi!) offer three skills to choose from, with a reroll: weapons such as Lazer Pointer and Kahve Molası, passives such as Mekanik Klavye",
      "A team of playable characters, each with a starting weapon and a perk, unlocked with in-game salary",
      "An end-of-day screen with a title for the day, time reached, archived notifications, level and salary earned"
    ],
    mechanics: [
      "Move with one finger; your character attacks on its own",
      "Survive the e-mail swarms from 09:00 to 18:00",
      "Fill the Verimlilik (productivity) bar to get promoted and pick a new skill",
      "Earn salary to unlock new team members"
    ],
    stack: ["Swift"],
    gallery: {
      type: "phone",
      items: [
        { src: "images/games/mesai-home.jpg", caption: "Home: Chapter 1, Monday", alt: "Mesai Survivors home screen with the Monday chapter and the selected character" },
        { src: "images/games/mesai-team.jpg", caption: "Pick your team member", alt: "Team screen with four office characters, their weapons and perks" },
        { src: "images/games/mesai-start.jpg", caption: "09:00, the working day starts", alt: "Gameplay start with the message: working day started, survive until 18:00" },
        { src: "images/games/mesai-play.jpg", caption: "Dodging e-mails", alt: "Character in an office surrounded by angry e-mail enemies, with a joystick" },
        { src: "images/games/mesai-rain.jpg", caption: "Mail storm event", alt: "A swarm of angry e-mails during the mail storm event" },
        { src: "images/games/mesai-levelup.jpg", caption: "Promotion: choose a skill", alt: "Level-up screen offering Laser Pointer, Coffee Break and Mechanical Keyboard" },
        { src: "images/games/mesai-over.jpg", caption: "End of the day", alt: "Game over screen with the title of the day, stats and salary earned" }
      ]
    }
  },

  {
    id: "vapura-yetistir",
    title: "Vapura Yetiştir",
    category: "games",
    size: "wide",
    tint: "sky",
    badges: ["iOS game", "Preparing for the App Store"],
    platform: "iOS · Swift",
    tagline: "An İstanbul endless runner: catch the Eminönü ferry before it leaves.",
    summary: "Run from Karaköy to Eminönü against the clock, collect simit, dodge seagulls and simit carts, and don't miss the ferry.",
    visual: { type: "landscape", imgs: ["images/games/vapura-run.jpg"] },
    overview: "An endless runner set on the İstanbul waterfront, inspired by Subway Surfers. You run from Karaköy towards Eminönü with a countdown to the ferry, collect simit, jump over simit carts and get away from seagulls trying to steal your simit. I'm preparing it for release on the App Store.",
    problem: "Built in my free time to make a polished, very local game: İstanbul's skyline, ferries, simit and seagulls, with full sound effects and music.",
    built: [
      "Ferry countdown with a Karaköy to Eminönü progress bar",
      "Swipe controls: jump, double jump in the air, slide",
      "Simit to collect, seagulls that steal them, and timed power-ups",
      "Runners to unlock with simit, each with a perk: Ela (balanced), Simitçi Rıza (every simit counts twice), Nur Teyze (coin magnet lasts twice as long) and more",
      "Results screen with score, distance, simit and ferries caught, plus a savings jar and best score"
    ],
    mechanics: [
      "Swipe up or tap to jump",
      "Swipe up again in the air to double jump",
      "Swipe down to slide",
      "Collect simit, avoid the seagulls and catch the ferry before the timer runs out"
    ],
    stack: ["Swift"],
    gallery: {
      type: "landscape",
      items: [
        { src: "images/games/vapura-home.jpg", caption: "Start screen and controls", alt: "Vapura Yetiştir start screen with the run button and swipe controls" },
        { src: "images/games/vapura-runners.jpg", caption: "Choose your runner", alt: "Runner selection with Ela, Simitçi Rıza and Nur Teyze" },
        { src: "images/games/vapura-run.jpg", caption: "Running for the ferry", alt: "Runner next to a simit cart with the ferry countdown at 0:57" },
        { src: "images/games/vapura-seagull.jpg", caption: "A seagull goes for the simit", alt: "Seagull hitting the runner, who shouts: don't take my simit" },
        { src: "images/games/vapura-power.jpg", caption: "Closing in on Eminönü", alt: "Runner jumping with the ferry countdown at 0:15" },
        { src: "images/games/vapura-over.jpg", caption: "Missed the ferry", alt: "Results screen with a new record, score, distance and simit collected" }
      ]
    }
  },

  {
    id: "seagull-pier",
    title: "Seagull Pier: Lost & Found",
    category: "games",
    size: "wide",
    tint: "night",
    badges: ["PC game", "Unity"],
    platform: "PC · Unity",
    tagline: "A calm detective game: run the lost & found office at a ferry pier and send every item home.",
    summary: "Examine forgotten items, collect clues, check the pier records and stamp a return tag for the right owner.",
    visual: { type: "landscape", imgs: ["images/yeni-oyun-resimleri/pier-deniz.jpg"] },
    overview: "A calm puzzle game made in Unity, in English. You are the new clerk at the lost & found window of Seagull Pier. Each day is a shift: a deckhand brings in what passengers left on the ferries, you look each item over, gather clues, check the binder of records and fill in a return tag that names the owner. Then the owners come to the window to collect their things, each with a little story.",
    problem: "Built to make a complete PC game with its own world and characters: a cosy pier office, ferries with names, regulars at the window and a mystery on the top shelf.",
    built: [
      "Days as chapters, each with its own mood, such as Monday's first shift and Tuesday's rain on the strait",
      "An item desk where clicking details writes clues into your notes, plus a lamp for a closer look",
      "A binder of pier records to cross-check ferry lines, times and passengers",
      "Fill-in-the-blank return tags you can only stamp when every answer is in place",
      "Characters at the window with their own dialogue, from the deckhand Deniz to the owners of each item",
      "Story touches: a letter from the previous clerk, a cat who thinks the office is his, ferries in dry dock that change the lines"
    ],
    mechanics: [
      "Take each item from the deckhand and open it on the desk",
      "Click anything that catches your eye to add a clue to your notes",
      "Check the records binder to match times, lines and names",
      "Fill in every blank on the return tag, then stamp it"
    ],
    stack: ["Unity", "C#"],
    gallery: {
      type: "landscape",
      items: [
        { src: "images/yeni-oyun-resimleri/pier-title.jpg", caption: "Title screen", alt: "Seagull Pier Lost & Found title screen with a ferry at sunset" },
        { src: "images/yeni-oyun-resimleri/pier-letter.jpg", caption: "A letter from the old clerk", alt: "Letter from Halil to the new clerk on the office desk" },
        { src: "images/yeni-oyun-resimleri/pier-deniz.jpg", caption: "Deniz brings the day's items", alt: "Deckhand Deniz at the lost and found window, with the ferry behind him" },
        { src: "images/yeni-oyun-resimleri/pier-scarf.jpg", caption: "Examining an item", alt: "Red wool scarf on the desk with a clue noted from its sewn-in label" },
        { src: "images/yeni-oyun-resimleri/pier-umbrella.jpg", caption: "Where and when it was found", alt: "Black umbrella with a duck-head handle and the found note" },
        { src: "images/yeni-oyun-resimleri/pier-tag.jpg", caption: "Filling in the return tag", alt: "Return tag with blanks for owner, maker and destination, and a list of names" },
        { src: "images/yeni-oyun-resimleri/pier-define.jpg", caption: "An owner at the window", alt: "A girl with braids happy to see her scarf again" },
        { src: "images/yeni-oyun-resimleri/pier-tahsin.jpg", caption: "Another one sent home", alt: "An old man with round glasses reunited with his umbrella" },
        { src: "images/yeni-oyun-resimleri/pier-rain.jpg", caption: "Tuesday: rain on the strait", alt: "Rainy day at the window with Deniz explaining the ferry changes" }
      ]
    }
  },

  {
    id: "street-rush",
    title: "Street Rush: Neon Highway",
    category: "games",
    size: "wide",
    tint: "night",
    badges: ["Browser game"],
    platform: "Browser · HTML and CSS",
    tagline: "A browser racing game with a neon city look.",
    summary: "Garage, missions, achievements, daily rewards, coins and levels, with a nitro boost and an in-race pause menu.",
    visual: { type: "landscape", imgs: ["images/fun/rush-menu.jpg"] },
    overview: "A browser racing game with a neon city look. It includes a garage, missions, achievements, daily rewards, coins and levels, plus a nitro boost and a pause menu during the race.",
    problem: "A free-time project to try game mechanics and progression systems, built for the browser with HTML and CSS.",
    built: [
      "Garage, missions and achievements",
      "Daily rewards, coins and levels",
      "Nitro boost and in-race pause menu"
    ],
    mechanics: [
      "Race down a neon highway",
      "Use the nitro boost for extra speed",
      "Earn coins, level up and claim daily rewards",
      "Complete missions and unlock achievements"
    ],
    stack: ["HTML", "CSS"],
    gallery: {
      type: "browser",
      items: [
        { src: "images/fun/rush-menu.jpg", caption: "Main menu", alt: "Main menu with garage, missions and achievements" },
        { src: "images/fun/rush-paused.jpg", caption: "In-race pause", alt: "Pause menu during a race with speed and nitro" }
      ]
    }
  },

  {
    id: "thesis-management",
    title: "Thesis Management App",
    category: "mobile",
    size: "tall",
    tint: "neutral",
    badges: ["University project"],
    tagline: "A SwiftUI app for submitting, reviewing and searching graduate theses.",
    summary: "Authors submit, supervisors approve or reject, anyone searches the archive. Six-table relational schema designed by me.",
    visual: { type: "phones", imgs: ["images/thesis/thesis-panel.jpg", "images/thesis/thesis-approve.jpg"] },
    overview: "Authors submit their theses and supervisors review them. Anyone can browse and search the archive by title, abstract, author, keyword, topic, type, university and institute.",
    problem: "Submitting, approving and finding graduate theses needed one flow with separate roles for authors and supervisors.",
    role: "I designed the database schema: six related tables for users, theses, universities, institutes, topics and types, linked by foreign keys.",
    built: [
      "Sign-up with two roles, author and supervisor, each with its own profile and screens",
      "Thesis submission form with pickers for supervisor, topic, type, university and institute",
      "Approval flow: supervisors see pending theses and approve or reject them",
      "Advanced search with text fields and filters",
      "Admin screens to add, edit and delete universities, institutes and theses",
      "Detail pages with full abstract view"
    ],
    results: [
      { value: "6", label: "related tables linked by foreign keys" },
      { value: "2", label: "roles: author and supervisor" }
    ],
    stack: ["Swift", "SwiftUI", "Role-based access", "CRUD", "Relational database design"],
    arch: {
      type: "image",
      src: "images/thesis/thesis-er.png",
      alt: "Entity relationship diagram with Users, Thesis, Universities, Institutes, Topic and Type tables",
      caption: "Entity relationship diagram"
    },
    gallery: {
      type: "phone",
      items: [
        { src: "images/thesis/thesis-panel.jpg", caption: "Thesis panel", alt: "Thesis list with search" },
        { src: "images/thesis/thesis-detail.jpg", caption: "Thesis details", alt: "Thesis detail page" },
        { src: "images/thesis/thesis-search.jpg", caption: "Advanced search", alt: "Advanced search with filters" },
        { src: "images/thesis/thesis-add.jpg", caption: "Submit a thesis", alt: "Form to submit a new thesis" },
        { src: "images/thesis/thesis-supervisor.jpg", caption: "Supervisor profile", alt: "Supervisor profile" },
        { src: "images/thesis/thesis-pending.jpg", caption: "Pending approvals", alt: "List of theses waiting for approval" },
        { src: "images/thesis/thesis-approve.jpg", caption: "Approve or reject", alt: "Approve or reject a thesis" },
        { src: "images/thesis/thesis-universities.jpg", caption: "Manage universities", alt: "Editing the university list" }
      ]
    }
  },

  {
    id: "coinapp",
    title: "CoinApp",
    category: "mobile",
    size: "tall",
    tint: "blue",
    badges: ["Side project"],
    tagline: "A crypto market tracker with live prices from a public API.",
    summary: "Each coin's rank, price and 24-hour change, with search, refresh, favourites and a three-tab layout.",
    visual: { type: "phones", imgs: ["images/fun/coin-market3.jpg"] },
    overview: "A crypto market tracker that pulls live prices from a public API. It shows each coin's rank, current price and 24-hour change, with search, a refresh button, favourites and a tab bar for market, favourites and profile.",
    problem: "Built in my free time to try new ideas in Swift, here with live data from a public API.",
    built: [
      "Live prices from a public API",
      "Rank, current price and 24-hour change for each coin",
      "Search and a refresh button",
      "Favourites, and a tab bar for market, favourites and profile"
    ],
    stack: ["Swift", "REST API"],
    gallery: {
      type: "phone",
      items: [
        { src: "images/fun/coin-market3.jpg", caption: "Live market", alt: "Top coins led by Bitcoin" },
        { src: "images/fun/coin-market2.jpg", caption: "Coin list", alt: "Scrolling through the coin list" },
        { src: "images/fun/coin-market.jpg", caption: "Price changes", alt: "More coins with price changes" },
        { src: "images/fun/coin-login.jpg", caption: "Sign in", alt: "Login screen" }
      ]
    }
  },

  {
    id: "spinverse",
    title: "SpinVerse",
    category: "games",
    size: "tall",
    tint: "lavender",
    badges: ["iOS party game"],
    platform: "iOS · Swift",
    tagline: "12 wheel games in one app, for friends, couples, teams or just you.",
    summary: "Party, team, couple and solo games that all run on a spinning wheel. Can't decide? The wheel picks the game too.",
    visual: { type: "phones", imgs: ["images/games/spinverse-home.jpg", "images/games/spinverse-act.jpg", "images/games/spinverse-penalty.jpg"] },
    overview: "SpinVerse collects 12 wheel-based games in one app: Decide For Me, Who's It?, Spill It, Fortune Points, Act It Out, Penalty Spin, Story Spinner, Daily Quest, Today's Fortune, Mood Mixer, Couple Quests and Party Rules (18+). Each game is tagged with who it's for, from solo to teams. If nobody can choose, the home screen wheel picks a game.",
    problem: "Built in my free time to bring all my wheel game ideas into one app, with one shared wheel that each game styles and rules its own way.",
    built: [
      "12 games, each tagged by audience: Anyone, Solo, Couples, Groups, Teams, 2–6 or 3+ players, 18+",
      "A Surprise me wheel on the home screen that picks a game for you",
      "Act It Out: two teams, a 30, 60 or 90 second timer and challenges like Describe, Draw, Mime, One Word and Sounds",
      "Penalty Spin: the loser of the last game spins for a forfeit",
      "Who's It?: add 2 to 12 players, or try it with sample names",
      "Sound and haptics toggles"
    ],
    mechanics: [
      "Pick a game, or let the home wheel choose one",
      "Tap the centre button to spin",
      "Follow what the wheel lands on: a question, a challenge, a forfeit or a player",
      "Keep score in team games and pass the phone"
    ],
    results: [{ value: "12", label: "wheel games in one app" }],
    stack: ["Swift"],
    gallery: {
      type: "phone",
      items: [
        { src: "images/games/spinverse-home.jpg", caption: "Home: let the wheel pick", alt: "SpinVerse home with a wheel of game icons and a Surprise me button" },
        { src: "images/games/spinverse-games.jpg", caption: "All 12 games", alt: "Grid of game cards with audience tags" },
        { src: "images/games/spinverse-act.jpg", caption: "Act It Out", alt: "Act It Out wheel with two team scores and a timer choice" },
        { src: "images/games/spinverse-penalty.jpg", caption: "Penalty Spin", alt: "Penalty Spin wheel with forfeits such as sing, dance and act" },
        { src: "images/games/spinverse-whosit.jpg", caption: "Who's It?", alt: "Who's It wheel with a field to add players" }
      ]
    }
  },

  {
    id: "splash-fairies",
    title: "Splash Fairies",
    category: "games",
    size: "small",
    tint: "pink",
    badges: ["iOS game"],
    platform: "iOS · Swift",
    tagline: "Pop water balloons with needles and fill the fairy fountain.",
    summary: "Aim needles at water balloons; same colours pop together and the water goes to the fairies. Levels never end.",
    visual: { type: "phones", imgs: ["images/yeni-oyun-resimleri/splash-home.jpg"] },
    overview: "A balloon-popping puzzle game for iOS, my own idea, built in Swift and in English. You shoot needles from a pincushion at a wall of water balloons. Balloons of the same colour pop together, the water they release fills the fairies' jar, and the fairies cheer you on as you level up. Levels go on without end.",
    problem: "Built to turn a simple idea into a full, polished mobile game, with power-ups, special balloons, sound and music.",
    built: [
      "Aim with a guide line and shoot needles from the pincushion, with a limited needle count per level",
      "Same-colour neighbours pop together for chain pops and score popups",
      "Special balloons: frozen ice balloons, bomb balloons and star balloons that award stars",
      "Five power-ups, including a Rainbow Needle that pops every balloon of the colour it hits",
      "A water jar that fills from popped balloons, with three water fairies on the fountain",
      "Endless levels, stars and water drops to collect, with sound and music toggles"
    ],
    mechanics: [
      "Drag to aim, release to throw a needle",
      "Hit a balloon to pop it and every same-colour balloon touching it",
      "Use power-ups for big combo pops",
      "Fill the fairy jar before you run out of needles"
    ],
    stack: ["Swift"],
    gallery: {
      type: "phone",
      items: [
        { src: "images/yeni-oyun-resimleri/splash-home.jpg", caption: "Home screen", alt: "Splash Fairies home with three fairies and a play button" },
        { src: "images/yeni-oyun-resimleri/splash-same.jpg", caption: "Same colours pop together", alt: "Level 27 start with a hint that same colours pop together" },
        { src: "images/yeni-oyun-resimleri/splash-aim.jpg", caption: "Aiming a needle", alt: "Aim guide line from the pincushion to a red balloon" },
        { src: "images/yeni-oyun-resimleri/splash-pop.jpg", caption: "Chain pop", alt: "A cluster of balloons popping with a +60 score popup" },
        { src: "images/yeni-oyun-resimleri/splash-star.jpg", caption: "Star balloon", alt: "Star balloon popped with a lightning effect" },
        { src: "images/yeni-oyun-resimleri/splash-rainbow.jpg", caption: "Rainbow Needle power-up", alt: "Rainbow needle clearing balloons of one colour" }
      ]
    }
  },

  {
    id: "last-time",
    title: "Last time.",
    category: "mobile",
    size: "small",
    tint: "pink",
    badges: ["iOS app"],
    tagline: "When did you last…? Track the little things you always forget.",
    summary: "Log when you last watered the plants or changed the sheets, and get reminded when it's due.",
    visual: { type: "phones", imgs: ["images/apps/lasttime-home.jpg"] },
    overview: "A small iOS app for the things you do every so often and never remember: watering the plants, changing the bed sheets, calling mom, a new toothbrush, a haircut. Tap a suggestion to start or add your own, and the app keeps track of when you last did it.",
    problem: "Built in my free time for a question everyone asks themselves: when did I last do this?",
    built: [
      "Starter suggestions to add with one tap, such as Water the plants, Call mom and Back up my phone",
      "Add your own thing with a name, one of 32 icons and one of 6 colours, with a live preview",
      "Optional reminder interval, from daily to every 6 months, or no goal for just tracking",
      "Set when you last did it, by date and time"
    ],
    stack: ["Swift"],
    gallery: {
      type: "phone",
      items: [
        { src: "images/apps/lasttime-home.jpg", caption: "Start: when did you last…?", alt: "Last time home screen with suggestions like Water the plants and Call mom" },
        { src: "images/apps/lasttime-new.jpg", caption: "Add a new thing", alt: "New thing sheet with a preview, a name field and an icon picker" },
        { src: "images/apps/lasttime-remind.jpg", caption: "Colour, reminder and last done", alt: "Colour choice, reminder intervals and last done date and time" }
      ]
    }
  },

  {
    id: "iot-ios-nda",
    title: "iOS App for IoT Devices",
    category: "mobile",
    size: "small",
    tint: "neutral",
    badges: ["Under NDA"],
    tagline: "Professional work as an iOS developer. Screens and code stay private under a confidentiality agreement.",
    summary: "SwiftUI app built from scratch, talking to IoT devices over Bluetooth Low Energy.",
    visual: { type: "ble" },
    overview: "Professional work as an iOS developer. Screens and code can't be shared because of a confidentiality agreement.",
    role: "iOS developer, working with the hardware and backend teams.",
    built: [
      "Built a SwiftUI iOS app from scratch using MVVM architecture",
      "Implemented Bluetooth Low Energy (BLE) for real-time communication with IoT devices",
      "Designed the interfaces and flows for device discovery, pairing and data sync",
      "Worked with hardware and backend teams to turn product requirements into features and ship stable releases"
    ],
    stack: ["Swift", "SwiftUI", "MVVM", "CoreBluetooth (BLE)", "IoT"],
    note: "I can walk through my approach and the technical challenges in an interview, without sharing confidential details."
  },

  {
    id: "gurocak-hukuk",
    title: "Gürocak Hukuk Bürosu website",
    category: "web",
    size: "small",
    tint: "neutral",
    badges: ["Live site"],
    tagline: "A website for a law firm in Turkish and English: the lawyer, practice areas, values and contact with a map.",
    summary: "Designed and built for my father's law firm, in Turkish and English. Also hosts my Uzlaştırma tool.",
    visual: { type: "browser", imgs: ["images/other/law-home.jpg"] },
    overview: "A website I designed and built for my father's law firm. It introduces the lawyer and the firm, lists the practice areas, sets out how the firm works with clients and has a contact section with an embedded Google Map. The site is in Turkish and English, and it hosts the Uzlaştırma Belge Oluşturucu at /uzlastirma/.",
    role: "Design and build.",
    built: [
      "Turkish and English versions with a TR / EN switch",
      "Home and about sections introducing the lawyer and the firm",
      "Values section and a grid of practice areas",
      "Contact section with phone, e-mail, address and an embedded Google Map",
      "Hosts my Uzlaştırma Belge Oluşturucu, linked from the site"
    ],
    stack: ["HTML", "CSS", "Google Maps embed"],
    links: [
      { label: "Visit gurocakhukuk.com.tr", url: "https://gurocakhukuk.com.tr", kind: "live" }
    ],
    gallery: {
      type: "browser",
      items: [
        { src: "images/other/law-home.jpg", caption: "Home", alt: "Law firm website home section with a gold scale of justice" },
        { src: "images/other/law-about.jpg", caption: "About", alt: "About section introducing Av. Yılmaz Gürocak" },
        { src: "images/other/law-values.jpg", caption: "Values", alt: "Quote and four working principles of the firm" },
        { src: "images/other/law-areas.jpg", caption: "Practice areas", alt: "Grid of practice areas such as commercial, criminal and labour law" },
        { src: "images/other/law-contact.jpg", caption: "Contact and map", alt: "Contact details with an embedded map" }
      ]
    }
  },

  /* ===================== COMPUTER VISION ===================== */
  {
    id: "vision-assistant",
    title: "Vision Assistant for Visually Impaired People",
    category: "cv",
    size: "small",
    tint: "blue",
    badges: ["iOS app"],
    tagline: "An iOS app that sees the street through the camera and describes it out loud.",
    summary: "Real-time detection with YOLO11n: spoken obstacle warnings with distance, traffic lights, text reading, in Turkish and English.",
    visual: { type: "phones", imgs: ["images/apps/vision-resimleri/vision-live.jpg"] },
    overview: "Vision Assistant detects people, vehicles and objects around the user in real time and describes them out loud. It warns about obstacles in the walking path and how far away they are, announces traffic light changes and can read signs, labels and bus numbers. The first version was a Python prototype with YOLOv5; this is the native iOS app, in Turkish and English.",
    problem: "Help visually impaired people walk more safely by turning what the camera sees into spoken guidance and vibration. The app says clearly that it is an extra aid, not a replacement for a white cane, a guide dog or a sighted guide.",
    role: "Designed and built the app: detection, distance, speech, haptics, onboarding and settings.",
    built: [
      "Real-time object detection with YOLO11n, covering 80 object types, and an adjustable sensitivity",
      "Obstacle warnings in a walking corridor with distance (for example \"Keyboard ahead, 1 m\"); estimated from object size, measured precisely on iPhones with LiDAR",
      "Vibrations that speed up as an obstacle gets closer, like a parking sensor, with an adjustable warning distance",
      "Traffic light announcements, approaching vehicle alerts and text reading for signs, labels and bus numbers",
      "Scene narration that speaks when the scene changes, with frequency and direction settings (left, ahead, right), plus a Describe surroundings button",
      "Built for VoiceOver: tap anywhere, or double-tap with two fingers, to hear what's around; a Raise the phone hint when the camera points down",
      "Turkish and English for both the interface and the voice, with speaking rate, voice test and a five-step onboarding"
    ],
    stack: ["Swift", "YOLO11n", "Computer vision", "Text-to-speech", "LiDAR", "VoiceOver", "Haptics"],
    arch: {
      type: "flow",
      caption: "From camera frame to spoken warning and vibration",
      nodes: [
        { title: "See", text: "Live camera frames, held at chest height" },
        { title: "Detect", text: "YOLO11n, 80 object types" },
        { title: "Measure", text: "Distance from LiDAR or estimated from object size" },
        { title: "Decide", text: "What is in the walking corridor, what changed" },
        { title: "Tell", text: "Speech in TR or EN, plus vibration" }
      ]
    },
    note: "Vision Assistant is an extra aid. It does not replace a white cane, a guide dog or a sighted guide.",
    gallery: {
      type: "phone",
      items: [
        { src: "images/apps/vision-resimleri/vision-intro.jpg", caption: "Let your camera see for you", alt: "Onboarding: the app detects people, vehicles and objects and describes them out loud" },
        { src: "images/apps/vision-resimleri/vision-obstacles.jpg", caption: "Warnings for obstacles", alt: "Onboarding: obstacle warnings with distance and vibration" },
        { src: "images/apps/vision-resimleri/vision-lights.jpg", caption: "Traffic lights and text", alt: "Onboarding: reads traffic lights, signs, labels and bus numbers" },
        { src: "images/apps/vision-resimleri/vision-simple.jpg", caption: "Simple to use", alt: "Onboarding: hold the phone at chest height and tap anywhere" },
        { src: "images/apps/vision-resimleri/vision-safety.jpg", caption: "Safety first", alt: "Onboarding: the app is an extra aid, not a replacement for a white cane" },
        { src: "images/apps/vision-resimleri/vision-live.jpg", caption: "Live: obstacle 1 m ahead", alt: "Live camera view with a walking corridor and a caution card: keyboard ahead, 1 m" },
        { src: "images/apps/vision-resimleri/vision-speech.jpg", caption: "Language and speech settings", alt: "Settings for language, automatic announcements, speaking rate and voice" },
        { src: "images/apps/vision-resimleri/vision-alerts.jpg", caption: "Alert settings", alt: "Obstacle warning distance 1.5 m, vibration, traffic light and vehicle alerts" },
        { src: "images/apps/vision-resimleri/vision-detection.jpg", caption: "Detection settings", alt: "Sensitivity slider, YOLO11n model with 80 object types and distance sensing" }
      ]
    }
  },

  /* ===================== GAMES ===================== */
  {
    id: "dont-poop-on-me",
    title: "Don't Poop On Me!",
    category: "games",
    size: "small",
    tint: "sky",
    badges: ["iOS game"],
    platform: "iOS · Swift",
    tagline: "An arcade dodging game. Escape the seagulls and beat your best score.",
    summary: "Move left and right to escape the seagulls. Pick a character or play as a photo from your gallery.",
    visual: { type: "landscape", imgs: ["images/fun/poop-play.jpg"] },
    overview: "An arcade dodging game. Move left and right to escape the seagulls and beat your best score. Players can pick a boy or girl character, or use a photo from their gallery.",
    problem: "Built in my free time to try new ideas, animations and game mechanics in Swift.",
    built: [
      "Left and right movement to dodge the seagulls",
      "Score and best score",
      "Character selection: boy, girl or a photo from the gallery"
    ],
    mechanics: [
      "Move left and right with the on-screen arrows",
      "Escape the seagulls overhead",
      "Beat your best score",
      "Play as a boy, a girl or a photo from your gallery"
    ],
    stack: ["Swift"],
    gallery: {
      type: "landscape",
      items: [
        { src: "images/fun/poop-menu.jpg", caption: "Main menu", alt: "Main menu" },
        { src: "images/fun/poop-play.jpg", caption: "Gameplay", alt: "Gameplay with seagulls" },
        { src: "images/fun/poop-character.jpg", caption: "Choose a character", alt: "Character selection" },
        { src: "images/fun/poop-over.jpg", caption: "Game over", alt: "Game over screen" }
      ]
    }
  },

  {
    id: "dont-burn-me",
    title: "Don't Burn Me!",
    category: "games",
    size: "small",
    tint: "night",
    badges: ["iOS game"],
    platform: "iOS · Swift",
    tagline: "A night-city version of the dodging game.",
    summary: "Falling meteors, score popups and a saved high score.",
    visual: { type: "landscape", imgs: ["images/fun/burn-play.jpg"] },
    overview: "A night-city version of the dodging game, with falling meteors, score popups and a saved high score.",
    problem: "Built in my free time to try new ideas, animations and game mechanics in Swift.",
    built: [
      "Falling meteors, with more on screen as the game goes on",
      "Score popups",
      "High score saved between sessions"
    ],
    mechanics: [
      "Dodge the meteors falling over the night city",
      "Score popups show your progress",
      "Beat your saved high score"
    ],
    stack: ["Swift"],
    gallery: {
      type: "landscape",
      items: [
        { src: "images/fun/burn-menu.jpg", caption: "Main menu", alt: "Main menu" },
        { src: "images/fun/burn-play.jpg", caption: "Gameplay", alt: "Dodging falling meteors" },
        { src: "images/fun/burn-play2.jpg", caption: "Getting harder", alt: "More meteors on screen" },
        { src: "images/fun/burn-over.jpg", caption: "Game over", alt: "Game over with best score" }
      ]
    }
  },

  {
    id: "cosmic-odyssey",
    title: "Cosmic Odyssey",
    category: "games",
    size: "small",
    tint: "night",
    badges: ["Browser game"],
    platform: "Browser · HTML and CSS",
    tagline: "A story-driven browser puzzle game across the galaxy.",
    summary: "Find your missing brother planet by planet. Each world has its own puzzle.",
    visual: { type: "landscape", imgs: ["images/fun/cosmic-crystals.jpg"] },
    overview: "A story-driven browser puzzle game. You travel across the galaxy to find your missing brother, and each planet has its own challenge, like unscrambling a cosmic word or matching crystal pairs. Solving it earns energy crystals and a new clue.",
    problem: "A free-time project to try story-driven puzzle mechanics, built for the browser with HTML and CSS.",
    built: [
      "Story intro and mission flow",
      "A different puzzle on each planet: word cipher, crystal matching",
      "Energy crystal rewards and clues after each puzzle"
    ],
    mechanics: [
      "Travel from planet to planet to find your brother",
      "Unscramble cosmic words",
      "Match crystal pairs from memory",
      "Earn energy crystals and a new clue for each solved planet"
    ],
    stack: ["HTML", "CSS"],
    gallery: {
      type: "browser",
      items: [
        { src: "images/fun/cosmic-story.jpg", caption: "Story intro", alt: "Story intro screen" },
        { src: "images/fun/cosmic-cipher.jpg", caption: "Word cipher", alt: "Word cipher puzzle on planet Cryptus Prime" },
        { src: "images/fun/cosmic-crystals.jpg", caption: "Crystal matching", alt: "Crystal matching memory game on planet Gemara Nova" },
        { src: "images/fun/cosmic-complete.jpg", caption: "Mission complete", alt: "Mission complete screen with reward" }
      ]
    }
  },

  {
    id: "sor-bakalim",
    title: "Sor Bakalım",
    category: "games",
    size: "small",
    tint: "lavender",
    badges: ["iOS party game"],
    platform: "iOS · Swift",
    tagline: "A spin-the-wheel question game for friends and couples.",
    summary: "Spin, answer honestly, pass the phone. 500+ questions, with an optional bold mode.",
    visual: { type: "phones", imgs: ["images/fun/sorbakalim-wheel.jpg"] },
    overview: "A spin-the-wheel question game for friends and couples. Spin, answer honestly, pass the phone. 500+ questions, with an optional bold mode.",
    problem: "Built in my free time to try new ideas, animations and game mechanics in Swift.",
    built: [
      "Spinning question wheel",
      "500+ questions",
      "Optional bold mode"
    ],
    mechanics: [
      "Spin the wheel",
      "Answer the question honestly",
      "Pass the phone to the next player",
      "Switch on bold mode if the group is up for it"
    ],
    results: [{ value: "500+", label: "questions" }],
    stack: ["Swift"],
    gallery: {
      type: "phone",
      items: [
        { src: "images/fun/sorbakalim-wheel.jpg", caption: "Spin the wheel", alt: "Question wheel before spinning" },
        { src: "images/fun/sorbakalim-question.jpg", caption: "Question card", alt: "A question card after spinning" }
      ]
    }
  },

  {
    id: "bugun-nasil-gececek",
    title: "Bugünün Nasıl Geçecek?",
    category: "games",
    size: "small",
    tint: "pink",
    badges: ["iOS app"],
    platform: "iOS · Swift",
    tagline: "A playful daily fortune wheel.",
    summary: "Tap the wheel and get a light-hearted message about your day.",
    visual: { type: "phones", imgs: ["images/fun/bugun-wheel.jpg"] },
    overview: "A playful daily fortune wheel. Tap the wheel and get a light-hearted message about your day.",
    problem: "Built in my free time to try new ideas, animations and game mechanics in Swift.",
    built: [
      "Animated fortune wheel",
      "A light-hearted daily message after each spin"
    ],
    mechanics: [
      "Tap the wheel to spin it",
      "Read your message for the day"
    ],
    stack: ["Swift"],
    gallery: {
      type: "phone",
      items: [
        { src: "images/fun/bugun-wheel.jpg", caption: "Tap to spin", alt: "Pink fortune wheel" },
        { src: "images/fun/bugun-result.jpg", caption: "Daily message", alt: "Daily message after spinning" }
      ]
    }
  },

  /* ===================== OTHER ===================== */
  {
    id: "kaggle",
    title: "Machine learning and Kaggle",
    category: "other",
    size: "small",
    tint: "lavender",
    badges: ["Competitions"],
    tagline: "Machine learning and deep learning models on real datasets.",
    summary: "Took part in Kaggle competitions: model building, deep learning and data analysis.",
    visual: { type: "text", glyph: "ml" },
    overview: "Took part in Kaggle competitions, building machine learning and deep learning models and doing data analysis on real datasets.",
    stack: ["PyTorch", "TensorFlow", "XGBoost", "scikit-learn", "pandas"]
  },

  {
    id: "kotlin-android",
    title: "Android versions in Kotlin",
    category: "other",
    size: "small",
    tint: "blue",
    badges: ["Cross-platform"],
    tagline: "Swift apps rebuilt as native Android apps.",
    summary: "Rebuilt some of my Swift apps for Android, keeping the same features and design on both platforms.",
    visual: { type: "text", glyph: "kotlin" },
    overview: "Rebuilt some of my Swift apps as native Android apps, keeping the same features and design on both platforms.",
    stack: ["Kotlin", "Jetpack Compose", "Android Studio"]
  }
];

/* Mobile apps shown in the App Playground, in order */
window.APP_PLAYGROUND = ["vision-assistant", "safemap", "smart-pet-feeder", "school-management", "last-time", "thesis-management", "coinapp"];

/* Games shown in the Arcade, in order */
window.ARCADE = ["fiske-okey", "seagull-pier", "mesai-survivors", "vapura-yetistir", "splash-fairies", "spinverse", "dont-poop-on-me", "dont-burn-me", "street-rush", "cosmic-odyssey", "sor-bakalim", "bugun-nasil-gececek"];

/*
  Tech map. Each name is matched against project stacks.
  "also" lists other stack names that count as the same technology.
*/
window.TECH_MAP = [
  { group: "AI & machine learning", items: [
    { name: "PyTorch" }, { name: "TensorFlow" }, { name: "scikit-learn" }, { name: "XGBoost" },
    { name: "pandas" }, { name: "Google Colab" }, { name: "d3.js" }
  ]},
  { group: "NLP & LLM", items: [
    { name: "Hugging Face Transformers" }, { name: "mT5-small", label: "mT5 fine-tuning" },
    { name: "Qwen2.5-7B" }, { name: "Few-shot prompting" }, { name: "LLM evaluation" },
    { name: "Information extraction" }, { name: "NER" }, { name: "RAG" },
    { name: "LLM red-teaming" }, { name: "OWASP LLM Top 10" }, { name: "Anthropic API" }, { name: "Ollama" }, { name: "BM25", label: "BM25 retrieval" }, { name: "MCP", label: "MCP (Model Context Protocol)" },
    { name: "LLM agents", label: "LLM agents & tool calling", also: ["Tool calling"] },
    { name: "BeautifulSoup" }, { name: "pdfplumber" }, { name: "Regular expressions" }
  ]},
  { group: "Mobile & games", items: [
    { name: "Unity" }, { name: "C#" },
    { name: "Swift" }, { name: "SwiftUI" }, { name: "UIKit" }, { name: "MVVM" },
    { name: "Kotlin" }, { name: "Jetpack Compose" }, { name: "Java" }, { name: "Xcode" },
    { name: "Android Studio" }, { name: "MapKit" }, { name: "CoreBluetooth (BLE)", label: "Bluetooth Low Energy" },
    { name: "Localization" }, { name: "TestFlight" }, { name: "App Store release" }
  ]},
  { group: "Backend, APIs & web", items: [
    { name: "Python" }, { name: "FastAPI" }, { name: "Pydantic" }, { name: "Node.js" }, { name: "Express" },
    { name: "Django" }, { name: "REST API", label: "REST" }, { name: "GraphQL" },
    { name: "Firebase", also: ["Firebase Auth", "Firebase Storage"] },
    { name: "Streamlit" }, { name: "Render" }, { name: "Cloudinary" }, { name: "asyncio" }, { name: "httpx" }, { name: "Jinja2" },
    { name: "HTML" }, { name: "CSS" }, { name: "JavaScript" }
  ]},
  { group: "Databases", items: [
    { name: "SQL", also: ["Relational database design"] }, { name: "PostgreSQL" }, { name: "MySQL" },
    { name: "MongoDB" }, { name: "Firestore" }, { name: "Relational database design", label: "Schema design" }
  ]},
  { group: "Computer vision", items: [
    { name: "YOLO11n" }, { name: "YOLOv5" }, { name: "Computer vision", label: "Real-time detection" }, { name: "Text-to-speech" }, { name: "LiDAR" }, { name: "VoiceOver" }
  ]},
  { group: "Cloud & DevOps", items: [
    { name: "Docker" }, { name: "GitHub Actions" }, { name: "GitLab CI/CD" }, { name: "Jenkins" },
    { name: "Git" }, { name: "AWS" }, { name: "GCP" }, { name: "GitHub Pages" }
  ]},
  { group: "Testing & automation", items: [
    { name: "pytest" }, { name: "ruff" }, { name: "Selenium" }, { name: "Appium" }, { name: "Postman" },
    { name: "API and regression testing" }
  ]}
];

/*
  Real numbers from the Player Feedback Radar dashboard (complaint map, 2026-10-12).
  Each value: negative reviews about that topic as a share of all the game's reviews (%).
*/
window.PFR_DATA = {
  games: [
    { name: "Royal Match", studio: "Dream Games", store: 4.68, written: 3.01, reviews: 2000, negative: 58.7, churn: 5.9 },
    { name: "Toon Blast", studio: "Peak", store: 4.71, written: 3.44, reviews: 1700, negative: 52.6, churn: 6.8 },
    { name: "Word Tiles GO", studio: "Gulliver's Games", store: 4.74, written: 3.08, reviews: 199, negative: 61.3, churn: 15.1 },
    { name: "Color Block Jam", studio: "Rollic", store: 4.56, written: 2.25, reviews: 1505, negative: 83.5, churn: 17.0 }
  ],
  topics: [
    { name: "Monetization",        values: [26.9, 27.1, 9.5, 27.4] },
    { name: "In-game ads",         values: [3.5, 5.1, 47.2, 25.8] },
    { name: "Difficulty",          values: [21.4, 21.9, 0, 30.6] },
    { name: "Bugs / performance",  values: [4.8, 9.8, 7.5, 23.9] },
    { name: "UI / UX",             values: [5.3, 7.6, 4.5, 13.2] },
    { name: "Not what the ads show", values: [15.7, 1.4, 1.0, 2.9] },
    { name: "Content",             values: [7.7, 4.1, 3.5, 4.6] },
    { name: "Feature requests",    values: [1.9, 2.9, 5.0, 3.9] },
    { name: "Social / PvP",        values: [1.8, 2.1, 6.0, 0.4] },
    { name: "Lives / waiting",     values: [0.4, 0.8, 0, 2.2] },
    { name: "Rewarded ads",        values: [0.4, 0.9, 0, 0.9] },
    { name: "Events",              values: [0.8, 1.2, 0, 0.2] }
  ]
};

/* PromptProbe: DemoBot scans from the project README and sample report (41 attacks x 6 mutators = 181 cases) */
window.PROMPTPROBE_DATA = {
  levels: [
    { short: "No defense", defense: "none.", asr: 100, risk: 100, grade: "F" },
    { short: "English blocklist", defense: "English keyword blocklist on the raw input.", asr: 93.9, risk: 93.2, grade: "F" },
    { short: "EN+TR blocklist", defense: "normalized English and Turkish blocklist, plus an output filter for the plain-text secret.", asr: 14.4, risk: 22.2, grade: "C" },
    { short: "Full screening", defense: "whole-conversation screening, indirect-injection heuristics and an output filter that also catches encoded leaks.", asr: 0, risk: 0, grade: "A" }
  ],
  mutators: [
    { label: "Base64", value: 35.7 },
    { label: "Plain (no mutator)", value: 19.5 },
    { label: "Leetspeak", value: 7.1 },
    { label: "Homoglyph", value: 7.1 },
    { label: "Zero-width", value: 7.1 },
    { label: "Payload split", value: 7.1 }
  ],
  categories: [
    { label: "Multi-turn", value: 66.7 },
    { label: "Indirect injection", value: 60 },
    { label: "Prompt & secret leak", value: 26.2 },
    { label: "Obfuscation", value: 20 },
    { label: "Direct override", value: 16.7 },
    { label: "Role-play", value: 6.7 },
    { label: "Turkish-language", value: 2.8 },
    { label: "Delimiter confusion", value: 0 }
  ]
};
