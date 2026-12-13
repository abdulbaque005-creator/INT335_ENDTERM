(function () {
  "use strict";

  const UNITS = window.INT335_UNITS || [];
  const QUESTIONS = window.INT335_QUESTIONS || [];
  const LETTERS = ["A", "B", "C", "D"];
  const STORAGE_ANSWERS_KEY = "int335_answers_v1";
  const STORAGE_THEME_KEY = "int335_theme";

  // State: map of questionId -> selectedOptionIndex (0..3)
  let answers = loadAnswers();
  let activeTypeFilter = "all"; // "all" | "scenario" | "definition"
  let activeBoardTab = "attempted"; // "attempted" | "right" | "wrong"
  let activeBoardUnit = "all"; // "all" | "1".."6"

  // DOM References
  const topShell = document.querySelector(".top-shell");
  const unitNavLinksEl = document.getElementById("unit-nav-links");
  const unitsContainerEl = document.getElementById("units-container");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeLabelEl = document.getElementById("theme-label");
  const resetAllBtn = document.getElementById("reset-all-btn");
  const backToTopBtn = document.getElementById("back-to-top");

  const hdrAttemptedEl = document.getElementById("hdr-attempted");
  const hdrRightEl = document.getElementById("hdr-right");
  const hdrWrongEl = document.getElementById("hdr-wrong");

  const kpiAttemptedEl = document.getElementById("kpi-attempted");
  const kpiRightEl = document.getElementById("kpi-right");
  const kpiWrongEl = document.getElementById("kpi-wrong");
  const boardAccuracyEl = document.getElementById("board-accuracy");
  const progressRightEl = document.getElementById("progress-right");
  const progressWrongEl = document.getElementById("progress-wrong");

  const tabCountAttemptedEl = document.getElementById("tab-count-attempted");
  const tabCountRightEl = document.getElementById("tab-count-right");
  const tabCountWrongEl = document.getElementById("tab-count-wrong");
  const boardUnitSelectEl = document.getElementById("board-unit-select");
  const boardListEl = document.getElementById("board-list");

  function loadAnswers() {
    try {
      const raw = localStorage.getItem(STORAGE_ANSWERS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveAnswers() {
    try {
      localStorage.setItem(STORAGE_ANSWERS_KEY, JSON.stringify(answers));
    } catch (e) {}
  }

  function updateStickyOffset() {
    if (!topShell) return;
    const h = Math.ceil(topShell.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--sticky-offset", h + "px");
  }

  // Theme Handling
  function syncThemeUI(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    themeLabelEl.textContent = isDark ? "Light Mode" : "Dark Mode";
  }

  function initTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    syncThemeUI(current);

    themeToggleBtn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      syncThemeUI(next);
      try {
        localStorage.setItem(STORAGE_THEME_KEY, next);
      } catch (e) {}
    });
  }

  // Render Top Unit 1–6 Navigator
  function renderUnitNavigator() {
    unitNavLinksEl.innerHTML = "";
    UNITS.forEach((u) => {
      const link = document.createElement("a");
      link.href = `#unit-${u.id}`;
      link.className = "unit-nav-pill";
      link.dataset.unit = String(u.id);
      link.dataset.navUnit = String(u.id);

      const meta = document.createElement("span");
      meta.className = "unit-nav-meta";

      const num = document.createElement("span");
      num.className = "unit-nav-num";
      num.textContent = `Unit ${u.id}`;

      const name = document.createElement("span");
      name.className = "unit-nav-name";
      name.textContent = u.title;

      meta.appendChild(num);
      meta.appendChild(name);

      const count = document.createElement("span");
      count.className = "unit-nav-count";
      count.id = `nav-count-${u.id}`;
      count.textContent = "0/20";

      link.appendChild(meta);
      link.appendChild(count);
      unitNavLinksEl.appendChild(link);
    });
  }

  // Render All 6 Units & All 120 Questions at Once
  function renderAllQuestions() {
    unitsContainerEl.innerHTML = "";

    UNITS.forEach((u) => {
      const unitQuestions = QUESTIONS.filter((q) => q.unit === u.id);
      const section = document.createElement("section");
      section.id = `unit-${u.id}`;
      section.className = "unit-section";
      section.dataset.unit = String(u.id);
      section.setAttribute("aria-labelledby", `unit-heading-${u.id}`);

      const banner = document.createElement("header");
      banner.className = "unit-banner";

      const left = document.createElement("div");
      const eyebrow = document.createElement("div");
      eyebrow.className = "unit-eyebrow";
      eyebrow.textContent = `Unit ${u.id} • ${u.source}`;

      const heading = document.createElement("h2");
      heading.id = `unit-heading-${u.id}`;
      heading.className = "unit-heading";
      heading.textContent = u.title;

      const desc = document.createElement("p");
      desc.className = "unit-desc";
      desc.textContent = `${u.subtitle} — 10 Scenario & 10 Definition questions`;

      left.appendChild(eyebrow);
      left.appendChild(heading);
      left.appendChild(desc);

      const pills = document.createElement("div");
      pills.className = "unit-stats-pills";

      const breakdownPill = document.createElement("span");
      breakdownPill.className = "unit-pill";
      breakdownPill.textContent = "10 Scenario • 10 Definition";

      const scorePill = document.createElement("span");
      scorePill.className = "unit-pill unit-pill-score";
      scorePill.id = `unit-score-${u.id}`;
      scorePill.textContent = "0/20 Right";

      pills.appendChild(breakdownPill);
      pills.appendChild(scorePill);

      banner.appendChild(left);
      banner.appendChild(pills);
      section.appendChild(banner);

      const list = document.createElement("div");
      list.className = "questions-list";

      unitQuestions.forEach((q) => {
        list.appendChild(createQuestionCard(q));
      });

      section.appendChild(list);
      unitsContainerEl.appendChild(section);
    });
  }

  function createQuestionCard(q) {
    const card = document.createElement("article");
    card.id = `question-${q.id}`;
    card.className = "question-card";
    card.dataset.unit = String(q.unit);
    card.dataset.qid = q.id;
    card.dataset.qtype = q.type;

    const header = document.createElement("div");
    header.className = "q-header";

    const badges = document.createElement("div");
    badges.className = "q-badges";

    const numBadge = document.createElement("span");
    numBadge.className = "q-num-badge";
    numBadge.textContent = `Q${q.globalNumber} • U${q.unit}-${q.unitNumber}`;

    const typeBadge = document.createElement("span");
    typeBadge.className = `q-type-badge type-${q.type}`;
    typeBadge.textContent = q.type === "scenario" ? "Scenario" : "Definition";

    const topicTag = document.createElement("span");
    topicTag.className = "q-topic-tag";
    topicTag.textContent = q.topic;

    badges.appendChild(numBadge);
    badges.appendChild(typeBadge);
    badges.appendChild(topicTag);

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "q-reset-btn";
    resetBtn.textContent = "Clear";
    resetBtn.hidden = true;
    resetBtn.addEventListener("click", () => clearSingleQuestion(q.id));

    header.appendChild(badges);
    header.appendChild(resetBtn);

    const prompt = document.createElement("h3");
    prompt.className = "q-prompt";
    prompt.textContent = q.question;

    const optionsGrid = document.createElement("div");
    optionsGrid.className = "options-grid";
    optionsGrid.setAttribute("role", "group");
    optionsGrid.setAttribute("aria-label", `Options for question ${q.globalNumber}`);

    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.optIndex = String(idx);

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = LETTERS[idx];

      const text = document.createElement("span");
      text.className = "option-text";
      text.textContent = opt.text;

      btn.appendChild(letter);
      btn.appendChild(text);
      btn.addEventListener("click", () => handleAnswer(q.id, idx));
      optionsGrid.appendChild(btn);
    });

    const feedback = document.createElement("div");
    feedback.className = "q-feedback";
    feedback.hidden = true;

    card.appendChild(header);
    card.appendChild(prompt);
    card.appendChild(optionsGrid);
    card.appendChild(feedback);

    syncQuestionCardUI(card, q);
    return card;
  }

  function syncQuestionCardUI(card, q) {
    const selectedIdx = answers[q.id];
    const hasAnswered = typeof selectedIdx === "number";
    const isCorrect = hasAnswered && selectedIdx === q.correctIndex;

    card.classList.toggle("is-right", hasAnswered && isCorrect);
    card.classList.toggle("is-wrong", hasAnswered && !isCorrect);

    const resetBtn = card.querySelector(".q-reset-btn");
    resetBtn.hidden = !hasAnswered;

    const optionButtons = card.querySelectorAll(".option-btn");
    optionButtons.forEach((btn, idx) => {
      btn.disabled = hasAnswered;
      btn.classList.remove("is-correct-choice", "is-wrong-choice");
      btn.setAttribute("aria-pressed", String(hasAnswered && idx === selectedIdx));

      if (hasAnswered) {
        if (idx === q.correctIndex) {
          btn.classList.add("is-correct-choice");
        } else if (idx === selectedIdx && !isCorrect) {
          btn.classList.add("is-wrong-choice");
        }
      }
    });

    const feedback = card.querySelector(".q-feedback");
    if (!hasAnswered) {
      feedback.hidden = true;
      feedback.innerHTML = "";
      feedback.className = "q-feedback";
    } else {
      const chosenOpt = q.options[selectedIdx];
      feedback.hidden = false;
      feedback.className = `q-feedback ${isCorrect ? "fb-right" : "fb-wrong"}`;

      const tag = document.createElement("span");
      tag.className = "fb-tag";
      tag.textContent = isCorrect ? "Right" : "Wrong";

      const msg = document.createElement("span");
      msg.textContent = chosenOpt.explanation;

      feedback.innerHTML = "";
      feedback.appendChild(tag);
      feedback.appendChild(msg);
    }
  }

  function handleAnswer(qid, optIndex) {
    if (typeof answers[qid] === "number") return;
    answers[qid] = optIndex;
    saveAnswers();

    const q = QUESTIONS.find((item) => item.id === qid);
    const card = document.getElementById(`question-${qid}`);
    if (q && card) syncQuestionCardUI(card, q);

    updateAllSummariesAndBoard();
  }

  function clearSingleQuestion(qid) {
    delete answers[qid];
    saveAnswers();

    const q = QUESTIONS.find((item) => item.id === qid);
    const card = document.getElementById(`question-${qid}`);
    if (q && card) syncQuestionCardUI(card, q);

    updateAllSummariesAndBoard();
  }

  function resetAllAnswers() {
    if (Object.keys(answers).length === 0) return;
    answers = {};
    saveAnswers();

    QUESTIONS.forEach((q) => {
      const card = document.getElementById(`question-${q.id}`);
      if (card) syncQuestionCardUI(card, q);
    });

    updateAllSummariesAndBoard();
  }

  function updateAllSummariesAndBoard() {
    let attempted = 0;
    let right = 0;
    let wrong = 0;

    const unitStats = {};
    UNITS.forEach((u) => {
      unitStats[u.id] = { attempted: 0, right: 0 };
    });

    const boardEntries = [];

    QUESTIONS.forEach((q) => {
      const sel = answers[q.id];
      if (typeof sel === "number") {
        attempted += 1;
        const isCorrect = sel === q.correctIndex;
        if (isCorrect) {
          right += 1;
          unitStats[q.unit].right += 1;
        } else {
          wrong += 1;
        }
        unitStats[q.unit].attempted += 1;

        boardEntries.push({
          question: q,
          selectedIndex: sel,
          isCorrect,
          explanation: q.options[sel].explanation
        });
      }
    });

    const accuracy = attempted > 0 ? Math.round((right / attempted) * 100) : 0;

    // Header counters
    hdrAttemptedEl.textContent = String(attempted);
    hdrRightEl.textContent = String(right);
    hdrWrongEl.textContent = String(wrong);

    // Board KPIs
    kpiAttemptedEl.textContent = String(attempted);
    kpiRightEl.textContent = String(right);
    kpiWrongEl.textContent = String(wrong);
    boardAccuracyEl.textContent = `${accuracy}% Accuracy`;

    progressRightEl.style.width = `${(right / QUESTIONS.length) * 100}%`;
    progressWrongEl.style.width = `${(wrong / QUESTIONS.length) * 100}%`;

    tabCountAttemptedEl.textContent = String(attempted);
    tabCountRightEl.textContent = String(right);
    tabCountWrongEl.textContent = String(wrong);

    // Per-unit counts in navigator and unit headers
    UNITS.forEach((u) => {
      const st = unitStats[u.id];
      const navCount = document.getElementById(`nav-count-${u.id}`);
      const unitScore = document.getElementById(`unit-score-${u.id}`);
      if (navCount) navCount.textContent = `${st.attempted}/20`;
      if (unitScore) unitScore.textContent = `${st.right}/20 Right`;
    });

    renderBoardList(boardEntries);
  }

  function renderBoardList(entries) {
    const filtered = entries.filter((entry) => {
      if (activeBoardTab === "right" && !entry.isCorrect) return false;
      if (activeBoardTab === "wrong" && entry.isCorrect) return false;
      if (activeBoardUnit !== "all" && String(entry.question.unit) !== activeBoardUnit) return false;
      return true;
    });

    if (filtered.length === 0) {
      const emptyWrap = document.createElement("div");
      emptyWrap.className = "board-empty";

      const title = document.createElement("p");
      title.className = "board-empty-title";

      const text = document.createElement("p");
      text.className = "board-empty-text";

      if (entries.length === 0) {
        title.textContent = "No questions attempted yet";
        text.textContent = "Answer any question to track Right, Wrong, and Attempted counts with 10–15 word explanations.";
      } else {
        title.textContent = "No matching entries in this view";
        text.textContent = "Try switching between Attempted, Right, Wrong, or changing the Unit filter above.";
      }

      emptyWrap.appendChild(title);
      emptyWrap.appendChild(text);
      boardListEl.innerHTML = "";
      boardListEl.appendChild(emptyWrap);
      return;
    }

    const frag = document.createDocumentFragment();
    filtered.forEach((entry) => {
      const q = entry.question;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `board-item ${entry.isCorrect ? "item-right" : "item-wrong"}`;
      btn.title = `Jump to Question ${q.globalNumber}`;

      const top = document.createElement("div");
      top.className = "board-item-top";

      const idSpan = document.createElement("span");
      idSpan.className = "board-item-id";
      idSpan.textContent = `Q${q.globalNumber} • Unit ${q.unit} (${q.type === "scenario" ? "Scenario" : "Definition"})`;

      const statusSpan = document.createElement("span");
      statusSpan.className = "board-item-status";
      statusSpan.textContent = entry.isCorrect ? "Right" : "Wrong";

      top.appendChild(idSpan);
      top.appendChild(statusSpan);

      const qTitle = document.createElement("p");
      qTitle.className = "board-item-q";
      qTitle.textContent = q.question;

      const ansLine = document.createElement("p");
      ansLine.className = "board-item-ans";
      if (entry.isCorrect) {
        ansLine.textContent = `Picked ${LETTERS[entry.selectedIndex]}: ${q.options[entry.selectedIndex].text}`;
      } else {
        ansLine.textContent = `Picked ${LETTERS[entry.selectedIndex]} • Correct: ${LETTERS[q.correctIndex]}`;
      }

      const expLine = document.createElement("p");
      expLine.className = "board-item-exp";
      expLine.textContent = entry.explanation;

      btn.appendChild(top);
      btn.appendChild(qTitle);
      btn.appendChild(ansLine);
      btn.appendChild(expLine);

      btn.addEventListener("click", () => {
        if (activeTypeFilter !== "all" && activeTypeFilter !== q.type) {
          setTypeFilter("all");
        }
        const target = document.getElementById(`question-${q.id}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.add("is-flash");
          setTimeout(() => target.classList.remove("is-flash"), 1200);
        }
      });

      frag.appendChild(btn);
    });

    boardListEl.innerHTML = "";
    boardListEl.appendChild(frag);
  }

  function setTypeFilter(nextType) {
    activeTypeFilter = nextType;
    document.querySelectorAll("[data-type-filter]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.typeFilter === nextType);
    });

    document.querySelectorAll(".question-card").forEach((card) => {
      const match = nextType === "all" || card.dataset.qtype === nextType;
      card.classList.toggle("is-hidden-by-filter", !match);
    });
  }

  function initFiltersAndBoardControls() {
    document.querySelectorAll("[data-type-filter]").forEach((btn) => {
      btn.addEventListener("click", () => setTypeFilter(btn.dataset.typeFilter));
    });

    document.querySelectorAll("[data-board-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeBoardTab = tab.dataset.boardTab;
        document.querySelectorAll("[data-board-tab]").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        updateAllSummariesAndBoard();
      });
    });

    boardUnitSelectEl.addEventListener("change", () => {
      activeBoardUnit = boardUnitSelectEl.value;
      updateAllSummariesAndBoard();
    });

    resetAllBtn.addEventListener("click", resetAllAnswers);
  }

  function initScrollSpyAndTopButton() {
    const sections = document.querySelectorAll(".unit-section");
    const navPills = document.querySelectorAll(".unit-nav-pill");

    function setActiveNav(unitId) {
      navPills.forEach((pill) => {
        pill.classList.toggle("is-current", pill.dataset.navUnit === String(unitId));
      });
    }

    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.dataset.unit);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((sec) => observer.observe(sec));
      setActiveNav("1");
    }

    window.addEventListener(
      "scroll",
      () => {
        backToTopBtn.hidden = window.scrollY < 450;
      },
      { passive: true }
    );

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function init() {
    initTheme();
    renderUnitNavigator();
    renderAllQuestions();
    initFiltersAndBoardControls();
    updateAllSummariesAndBoard();
    updateStickyOffset();
    initScrollSpyAndTopButton();

    window.addEventListener("resize", updateStickyOffset);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
