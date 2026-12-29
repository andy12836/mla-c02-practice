(() => {
  const STATE_KEY = "mla_c02_multi_quiz_state_v2";
  const PREFS_KEY = "mla_c02_ui_prefs_v1";
  const EXAM_DURATION_SEC = 130 * 60;
  const DEFAULT_FONT_PCT = 115;
  const MIN_FONT_PCT = 85;
  const MAX_FONT_PCT = 170;

  const exams = window.MLA_EXAMS || [
    {
      id: "exam0",
      title: "Hands-On 全真模擬考 (65 題)",
      shortTitle: "Hands-On 全真模擬考",
      questions: window.MLA_QUESTIONS || [],
    },
  ];

  function createExamProgress() {
    return {
      currentId: 1,
      answers: {},
      checked: {},
      flagged: {},
      examSubmitted: false,
      timerSec: EXAM_DURATION_SEC,
      timerPaused: true,
      showReport: false,
    };
  }

  const prefs = {
    theme: window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
    fontPct: DEFAULT_FONT_PCT,
    lang: "both",
  };

  const state = {
    activeExamId: exams[0]?.id || "exam0",
    mode: "practice",
    filters: {
      domain: "all",
      status: "all",
      search: "",
    },
    progressByExam: {},
  };

  let timerInterval = null;
  const $ = (id) => document.getElementById(id);

  function getExam() {
    return exams.find((e) => e.id === state.activeExamId) || exams[0];
  }

  function getProgress(examId = state.activeExamId) {
    if (!state.progressByExam[examId]) {
      state.progressByExam[examId] = createExamProgress();
    }
    return state.progressByExam[examId];
  }

  function applyPrefs() {
    document.documentElement.setAttribute("data-theme", prefs.theme);
    const scale = (prefs.fontPct / 100).toFixed(2);
    document.documentElement.style.setProperty("--font-scale", scale);
    $("font-slider").value = prefs.fontPct;
    $("btn-font-reset").textContent = `${prefs.fontPct}%`;
    $("btn-theme").textContent = prefs.theme === "dark" ? "☀️ 淺色" : "🌙 深色";
  }

  function loadAll() {
    try {
      const savedPrefs = JSON.parse(localStorage.getItem(PREFS_KEY) || "null");
      if (savedPrefs && typeof savedPrefs === "object") {
        if (savedPrefs.theme === "dark" || savedPrefs.theme === "light") prefs.theme = savedPrefs.theme;
        if (typeof savedPrefs.fontPct === "number") {
          prefs.fontPct = Math.min(MAX_FONT_PCT, Math.max(MIN_FONT_PCT, savedPrefs.fontPct));
        }
        if (["both", "en", "zh"].includes(savedPrefs.lang)) prefs.lang = savedPrefs.lang;
      }
    } catch (_) {}

    try {
      const saved = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
      if (saved && typeof saved === "object") {
        if (saved.activeExamId && exams.some((e) => e.id === saved.activeExamId)) {
          state.activeExamId = saved.activeExamId;
        }
        if (saved.mode === "practice" || saved.mode === "exam") state.mode = saved.mode;
        if (saved.filters) Object.assign(state.filters, saved.filters);
        if (saved.progressByExam) state.progressByExam = saved.progressByExam;
      }
    } catch (_) {}

    // Migrate v1 progress into exam0 if exam0 has no progress yet
    try {
      const old = JSON.parse(localStorage.getItem("mla_c02_quiz_state_v1") || "null");
      if (old && !state.progressByExam.exam0) {
        state.progressByExam.exam0 = {
          currentId: old.currentId || 1,
          answers: old.answers || {},
          checked: old.checked || {},
          flagged: old.flagged || {},
          examSubmitted: !!old.examSubmitted,
          timerSec: typeof old.timerSec === "number" ? old.timerSec : EXAM_DURATION_SEC,
          timerPaused: true,
          showReport: false,
        };
      }
    } catch (_) {}

    applyPrefs();
  }

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  function setFontPct(nextPct) {
    prefs.fontPct = Math.min(MAX_FONT_PCT, Math.max(MIN_FONT_PCT, Math.round(nextPct / 5) * 5));
    applyPrefs();
    saveState();
  }

  function isCorrectAnswer(q, selected) {
    if (!selected || selected.length === 0) return false;
    return [...selected].sort().join(",") === [...q.correct_answers].sort().join(",");
  }

  function getFilteredQuestions() {
    const exam = getExam();
    const prog = getProgress();
    const kw = state.filters.search.trim().toLowerCase();

    return exam.questions.filter((q) => {
      if (state.filters.domain !== "all" && !q.domain.startsWith(state.filters.domain)) {
        return false;
      }
      const sel = prog.answers[q.id] || [];
      const isChecked = state.mode === "practice" ? !!prog.checked[q.id] : prog.examSubmitted;
      const isRight = isChecked && isCorrectAnswer(q, sel);
      const isWrong = isChecked && sel.length > 0 && !isRight;

      if (state.filters.status === "unanswered" && sel.length > 0) return false;
      if (state.filters.status === "flagged" && !prog.flagged[q.id]) return false;
      if (state.filters.status === "wrong" && !isWrong) return false;
      if (state.filters.status === "correct" && !isRight) return false;

      if (kw) {
        const hay = [
          `question ${q.id}`,
          q.question,
          q.question_zh || "",
          q.explanation || "",
          q.explanation_zh || "",
          q.ai_summary?.key_points || "",
          ...q.options.map((o) => `${o.text} ${o.text_zh || ""}`),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startTimer() {
    stopTimer();
    const prog = getProgress();
    if (state.mode !== "exam" || prog.examSubmitted || prog.timerPaused) return;
    timerInterval = setInterval(() => {
      const curProg = getProgress();
      if (curProg.timerSec > 0) {
        curProg.timerSec -= 1;
        $("timer-display").textContent = formatTime(curProg.timerSec);
        if (curProg.timerSec % 10 === 0) saveState();
      } else {
        stopTimer();
        submitExam();
      }
    }, 1000);
  }

  function populateExamSelector() {
    const sel = $("exam-selector");
    sel.innerHTML = "";
    exams.forEach((ex) => {
      const opt = document.createElement("option");
      opt.value = ex.id;
      opt.textContent = ex.title;
      sel.appendChild(opt);
    });
    sel.value = state.activeExamId;
  }

  function renderTopbar() {
    const exam = getExam();
    const prog = getProgress();

    $("exam-selector").value = exam.id;
    $("current-exam-title").textContent = exam.shortTitle || exam.title;
    $("link-study-guide").href = `study_guide_zh.html?exam=${encodeURIComponent(exam.id)}`;

    $("mode-practice").classList.toggle("active", state.mode === "practice");
    $("mode-exam").classList.toggle("active", state.mode === "exam");

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === prefs.lang);
    });

    const timerEl = $("exam-timer");
    if (state.mode === "exam") {
      timerEl.classList.remove("hidden");
      timerEl.classList.toggle("paused", prog.timerPaused);
      $("timer-display").textContent = formatTime(prog.timerSec);
    } else {
      timerEl.classList.add("hidden");
    }

    $("btn-submit-exam").classList.toggle("hidden", !(state.mode === "exam" && !prog.examSubmitted));
    $("btn-show-report").classList.toggle("hidden", !(state.mode === "exam" && prog.examSubmitted));
  }

  function renderStatsAndGrid() {
    const exam = getExam();
    const prog = getProgress();
    const questions = exam.questions;

    let answeredCount = 0;
    let correctCount = 0;
    let wrongCount = 0;

    questions.forEach((q) => {
      const sel = prog.answers[q.id] || [];
      if (sel.length > 0) answeredCount++;
      const showEval = state.mode === "practice" ? !!prog.checked[q.id] : prog.examSubmitted;
      if (showEval && sel.length > 0) {
        if (isCorrectAnswer(q, sel)) correctCount++;
        else wrongCount++;
      }
    });

    $("stat-answered").textContent = `${answeredCount} / ${questions.length}`;
    $("stat-correct").textContent = state.mode === "exam" && !prog.examSubmitted ? "—" : correctCount;
    $("stat-wrong").textContent = state.mode === "exam" && !prog.examSubmitted ? "—" : wrongCount;
    $("progress-bar-fill").style.width = `${(answeredCount / Math.max(1, questions.length)) * 100}%`;

    const filtered = getFilteredQuestions();
    $("filtered-count").textContent = filtered.length;

    const grid = $("question-grid");
    grid.innerHTML = "";

    filtered.forEach((q) => {
      const btn = document.createElement("button");
      btn.className = "q-pill";
      btn.textContent = q.id;
      const sel = prog.answers[q.id] || [];
      const showEval = state.mode === "practice" ? !!prog.checked[q.id] : prog.examSubmitted;

      if (showEval) {
        if (sel.length > 0 && isCorrectAnswer(q, sel)) btn.classList.add("correct");
        else if (sel.length > 0 || prog.examSubmitted) btn.classList.add("wrong");
      } else if (sel.length > 0) {
        btn.classList.add("answered");
      }

      if (q.id === prog.currentId && !prog.showReport) btn.classList.add("current");
      if (prog.flagged[q.id]) btn.classList.add("flagged");

      btn.addEventListener("click", () => {
        prog.showReport = false;
        prog.currentId = q.id;
        saveState();
        renderAll();
        $("sidebar").classList.remove("open");
      });
      grid.appendChild(btn);
    });
  }

  function renderQuestion() {
    const exam = getExam();
    const prog = getProgress();
    const questions = exam.questions;

    if (prog.showReport) {
      $("question-view").classList.add("hidden");
      $("report-view").classList.remove("hidden");
      renderReport();
      return;
    }

    $("report-view").classList.add("hidden");
    $("question-view").classList.remove("hidden");

    const filtered = getFilteredQuestions();
    if (filtered.length === 0) {
      $("empty-state").classList.remove("hidden");
      $("question-card").classList.add("hidden");
      $("explanation-panel").classList.add("hidden");
      return;
    }

    $("empty-state").classList.add("hidden");
    $("question-card").classList.remove("hidden");

    let q = filtered.find((item) => item.id === prog.currentId);
    if (!q) {
      q = filtered[0];
      prog.currentId = q.id;
    }

    const idxInFiltered = filtered.findIndex((item) => item.id === q.id);
    const selected = prog.answers[q.id] || [];
    const isRevealed = state.mode === "practice" ? !!prog.checked[q.id] : prog.examSubmitted;
    const isMulti = q.select_count > 1;

    $("q-number").textContent = `${exam.shortTitle || exam.id} · Q${q.id} / ${questions.length}`;
    $("q-domain").textContent = q.domain;
    const typeEl = $("q-type");
    typeEl.textContent = isMulti ? `複選題 (選 ${q.select_count} 項)` : "單選題";
    typeEl.classList.toggle("multi", isMulti);

    const flagBtn = $("btn-flag");
    const isFlagged = !!prog.flagged[q.id];
    flagBtn.textContent = isFlagged ? "★ 已標記" : "☆ 標記";
    flagBtn.classList.toggle("flagged", isFlagged);

    // Stem
    const stemEl = $("q-stem");
    stemEl.innerHTML = "";
    if (prefs.lang === "en" || prefs.lang === "both") {
      const divEn = document.createElement("div");
      divEn.className = "stem-en";
      divEn.textContent = q.question;
      stemEl.appendChild(divEn);
    }
    if (prefs.lang === "zh" || prefs.lang === "both") {
      const divZh = document.createElement("div");
      divZh.className = prefs.lang === "zh" ? "stem-zh solo" : "stem-zh";
      divZh.textContent = q.question_zh || "";
      stemEl.appendChild(divZh);
    }

    // Options
    const listEl = $("q-options");
    listEl.innerHTML = "";
    q.options.forEach((opt) => {
      const li = document.createElement("li");
      li.className = "option-item" + (isMulti ? " multi" : "");
      const isSel = selected.includes(opt.letter);

      if (isRevealed) {
        if (opt.is_correct) li.classList.add("correct-reveal");
        else if (isSel) li.classList.add("wrong-reveal");
      } else if (isSel) {
        li.classList.add("selected");
      }

      const row = document.createElement("div");
      row.className = "option-row";

      const check = document.createElement("span");
      check.className = "option-check";
      check.textContent = opt.letter;

      const body = document.createElement("div");
      body.className = "option-body";

      if (prefs.lang === "en" || prefs.lang === "both") {
        const en = document.createElement("div");
        en.className = "opt-en";
        en.textContent = opt.text;
        body.appendChild(en);
      }
      if (prefs.lang === "zh" || prefs.lang === "both") {
        const zh = document.createElement("div");
        zh.className = prefs.lang === "zh" ? "opt-zh solo" : "opt-zh";
        zh.textContent = opt.text_zh || "";
        body.appendChild(zh);
      }

      row.appendChild(check);
      row.appendChild(body);

      if (isRevealed) {
        if (opt.is_correct) {
          const tag = document.createElement("span");
          tag.className = "opt-tag correct";
          tag.textContent = isSel ? "✓ 正確 (已選)" : "✓ 正確答案";
          row.appendChild(tag);
        } else if (isSel) {
          const tag = document.createElement("span");
          tag.className = "opt-tag wrong";
          tag.textContent = "✗ 誤選";
          row.appendChild(tag);
        }
      }

      li.appendChild(row);

      if (isRevealed && (opt.feedback || opt.feedback_zh)) {
        const fb = document.createElement("div");
        fb.className = "option-feedback";
        if (prefs.lang === "en" || prefs.lang === "both") {
          const fbEn = document.createElement("div");
          fbEn.textContent = opt.feedback;
          fb.appendChild(fbEn);
        }
        if (prefs.lang === "zh" || prefs.lang === "both") {
          const fbZh = document.createElement("div");
          fbZh.className = "fb-zh";
          fbZh.textContent = opt.feedback_zh || "";
          fb.appendChild(fbZh);
        }
        li.appendChild(fb);
      }

      li.addEventListener("click", () => {
        if (state.mode === "exam" && prog.examSubmitted) return;
        if (state.mode === "practice" && prog.checked[q.id]) return;

        let nextSel = [...(prog.answers[q.id] || [])];
        if (isMulti) {
          if (nextSel.includes(opt.letter)) nextSel = nextSel.filter((l) => l !== opt.letter);
          else nextSel.push(opt.letter);
        } else {
          nextSel = [opt.letter];
        }
        prog.answers[q.id] = nextSel;
        saveState();
        renderAll();
      });

      listEl.appendChild(li);
    });

    // Controls
    $("btn-prev").disabled = idxInFiltered <= 0;
    $("btn-next").disabled = idxInFiltered >= filtered.length - 1;

    const checkBtn = $("btn-check");
    const revealBtn = $("btn-reveal");

    if (state.mode === "practice") {
      if (isRevealed) {
        checkBtn.textContent = "重新作答此題";
        checkBtn.className = "btn btn-outline";
        revealBtn.classList.add("hidden");
      } else {
        checkBtn.textContent = "檢查答案";
        checkBtn.className = "btn btn-primary";
        revealBtn.classList.remove("hidden");
      }
      checkBtn.classList.remove("hidden");
    } else {
      checkBtn.classList.add("hidden");
      revealBtn.classList.add("hidden");
    }

    // Explanation + AI Summary Panel
    const expPanel = $("explanation-panel");
    if (!isRevealed) {
      expPanel.classList.add("hidden");
      return;
    }

    expPanel.classList.remove("hidden");
    const banner = $("result-banner");
    const correctStr = q.correct_answers.join(", ");
    const userStr = selected.length > 0 ? [...selected].sort().join(", ") : "未作答";

    if (selected.length === 0) {
      banner.className = "result-banner info";
      banner.innerHTML = `<span>ℹ️ 已顯示解答</span><span>正確答案：${correctStr}</span>`;
    } else if (isCorrectAnswer(q, selected)) {
      banner.className = "result-banner pass";
      banner.innerHTML = `<span>✅ 答對了！</span><span>你的答案：${userStr} ｜ 正確答案：${correctStr}</span>`;
    } else {
      banner.className = "result-banner fail";
      banner.innerHTML = `<span>❌ 答錯了</span><span>你的答案：${userStr} ｜ 正確答案：${correctStr}</span>`;
    }

    const expContent = $("exp-content");
    expContent.innerHTML = "";
    if (prefs.lang === "en" || prefs.lang === "both") {
      const eEn = document.createElement("div");
      eEn.className = "exp-en";
      eEn.textContent = q.explanation;
      expContent.appendChild(eEn);
    }
    if (prefs.lang === "zh" || prefs.lang === "both") {
      const eZh = document.createElement("div");
      eZh.className = "exp-zh";
      eZh.textContent = q.explanation_zh || "";
      expContent.appendChild(eZh);
    }

    $("ai-keypoints-text").textContent = q.ai_summary?.key_points || "";
    const aiList = $("ai-options-list");
    aiList.innerHTML = "";
    (q.ai_summary?.options_purpose || []).forEach((item) => {
      const li = document.createElement("li");
      const isCorr = q.correct_answers.includes(item.letter);
      li.innerHTML = `<span class="ai-opt-letter">${item.letter}.</span>${
        isCorr ? '<span class="ai-opt-correct">[正解]</span>' : ""
      }`;
      li.appendChild(document.createTextNode(item.purpose));
      aiList.appendChild(li);
    });
  }

  function renderReport() {
    const exam = getExam();
    const prog = getProgress();
    const questions = exam.questions;

    let totalCorrect = 0;
    const domainStats = {};

    questions.forEach((q) => {
      if (!domainStats[q.domain]) domainStats[q.domain] = { total: 0, correct: 0 };
      domainStats[q.domain].total++;
      if (isCorrectAnswer(q, prog.answers[q.id])) {
        totalCorrect++;
        domainStats[q.domain].correct++;
      }
    });

    const pct = Math.round((totalCorrect / Math.max(1, questions.length)) * 100);
    const passed = pct >= 72;

    const domainRowsHtml = Object.entries(domainStats)
      .map(([dom, st]) => {
        const dpct = Math.round((st.correct / st.total) * 100);
        return `
          <div class="domain-row">
            <div class="domain-row-top">
              <span>${dom}</span>
              <span>${st.correct} / ${st.total} (${dpct}%)</span>
            </div>
            <div class="domain-bar-bg">
              <div class="domain-bar-fill" style="width:${dpct}%"></div>
            </div>
          </div>`;
      })
      .join("");

    $("report-view").innerHTML = `
      <div class="report-header">
        <span class="badge ${passed ? "badge-domain" : "badge-type"}">${exam.title} · ${passed ? "🎉 通過模擬門檻 (≥ 72%)" : "💪 尚未達標 (門檻 72%)"}</span>
        <div class="score-big ${passed ? "pass" : "fail"}">${pct}%</div>
        <p>總答對題數：<strong>${totalCorrect} / ${questions.length}</strong> 題</p>
      </div>
      <h3>各領域表現分析</h3>
      <div class="domain-bars">${domainRowsHtml}</div>
      <div class="report-actions">
        <button id="btn-review-wrong" class="btn btn-primary">🔍 只檢討錯題</button>
        <button id="btn-review-all" class="btn btn-outline">📋 檢視全部題目與解析</button>
        <button id="btn-retake-exam" class="btn btn-danger-outline">🔄 重新開始本卷模擬考</button>
      </div>
    `;

    $("btn-review-wrong").addEventListener("click", () => {
      prog.showReport = false;
      state.filters.domain = "all";
      state.filters.status = "wrong";
      state.filters.search = "";
      $("domain-filter").value = "all";
      $("status-filter").value = "wrong";
      $("search-input").value = "";
      saveState();
      renderAll();
    });

    $("btn-review-all").addEventListener("click", () => {
      prog.showReport = false;
      state.filters.status = "all";
      $("status-filter").value = "all";
      saveState();
      renderAll();
    });

    $("btn-retake-exam").addEventListener("click", () => {
      if (!confirm("確定要清空本卷作答並重新開始 130 分鐘模擬考嗎？")) return;
      state.progressByExam[state.activeExamId] = createExamProgress();
      state.progressByExam[state.activeExamId].timerPaused = false;
      saveState();
      startTimer();
      renderAll();
    });
  }

  function submitExam() {
    const prog = getProgress();
    prog.examSubmitted = true;
    prog.timerPaused = true;
    prog.showReport = true;
    stopTimer();
    saveState();
    renderAll();
  }

  function renderAll() {
    renderTopbar();
    renderStatsAndGrid();
    renderQuestion();
  }

  function navigate(delta) {
    const prog = getProgress();
    const filtered = getFilteredQuestions();
    const idx = filtered.findIndex((q) => q.id === prog.currentId);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < filtered.length) {
      prog.currentId = filtered[nextIdx].id;
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function initEvents() {
    $("btn-sidebar-toggle").addEventListener("click", () => {
      $("sidebar").classList.toggle("open");
    });

    $("exam-selector").addEventListener("change", (e) => {
      stopTimer();
      state.activeExamId = e.target.value;
      const prog = getProgress();
      if (state.mode === "exam" && !prog.examSubmitted && !prog.timerPaused) startTimer();
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    $("mode-practice").addEventListener("click", () => {
      state.mode = "practice";
      getProgress().showReport = false;
      stopTimer();
      saveState();
      renderAll();
    });

    $("mode-exam").addEventListener("click", () => {
      state.mode = "exam";
      const prog = getProgress();
      if (!prog.examSubmitted) {
        prog.timerPaused = false;
        startTimer();
      }
      saveState();
      renderAll();
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        prefs.lang = btn.dataset.lang;
        saveState();
        renderAll();
      });
    });

    // Font size controls
    $("btn-font-dec").addEventListener("click", () => setFontPct(prefs.fontPct - 10));
    $("btn-font-inc").addEventListener("click", () => setFontPct(prefs.fontPct + 10));
    $("btn-font-reset").addEventListener("click", () => setFontPct(DEFAULT_FONT_PCT));
    $("font-slider").addEventListener("input", (e) => setFontPct(Number(e.target.value)));

    // Dark mode toggle
    $("btn-theme").addEventListener("click", () => {
      prefs.theme = prefs.theme === "dark" ? "light" : "dark";
      applyPrefs();
      saveState();
    });

    $("exam-timer").addEventListener("click", () => {
      const prog = getProgress();
      if (prog.examSubmitted) return;
      prog.timerPaused = !prog.timerPaused;
      if (prog.timerPaused) stopTimer();
      else startTimer();
      saveState();
      renderTopbar();
    });

    $("search-input").addEventListener("input", (e) => {
      state.filters.search = e.target.value;
      renderAll();
    });

    $("domain-filter").addEventListener("change", (e) => {
      state.filters.domain = e.target.value;
      saveState();
      renderAll();
    });

    $("status-filter").addEventListener("change", (e) => {
      state.filters.status = e.target.value;
      saveState();
      renderAll();
    });

    $("btn-clear-filters").addEventListener("click", () => {
      state.filters = { domain: "all", status: "all", search: "" };
      $("domain-filter").value = "all";
      $("status-filter").value = "all";
      $("search-input").value = "";
      saveState();
      renderAll();
    });

    $("btn-flag").addEventListener("click", () => {
      const prog = getProgress();
      prog.flagged[prog.currentId] = !prog.flagged[prog.currentId];
      saveState();
      renderAll();
    });

    $("btn-prev").addEventListener("click", () => navigate(-1));
    $("btn-next").addEventListener("click", () => navigate(1));

    $("btn-check").addEventListener("click", () => {
      const prog = getProgress();
      if (prog.checked[prog.currentId]) {
        delete prog.checked[prog.currentId];
        delete prog.answers[prog.currentId];
      } else {
        const sel = prog.answers[prog.currentId] || [];
        if (sel.length === 0) {
          alert("請先選擇答案，或點擊「顯示解析」直接查看解答。");
          return;
        }
        prog.checked[prog.currentId] = true;
      }
      saveState();
      renderAll();
    });

    $("btn-reveal").addEventListener("click", () => {
      const prog = getProgress();
      prog.checked[prog.currentId] = true;
      saveState();
      renderAll();
    });

    $("btn-submit-exam").addEventListener("click", () => {
      const exam = getExam();
      const prog = getProgress();
      const answered = Object.values(prog.answers).filter((a) => a && a.length > 0).length;
      const msg =
        answered < exam.questions.length
          ? `本卷目前作答了 ${answered} / ${exam.questions.length} 題，還有 ${exam.questions.length - answered} 題未作答。確定要交卷嗎？`
          : "確定要交卷並查看成績報告嗎？";
      if (!confirm(msg)) return;
      submitExam();
    });

    $("btn-show-report").addEventListener("click", () => {
      getProgress().showReport = true;
      renderAll();
    });

    $("btn-reset").addEventListener("click", () => {
      const exam = getExam();
      if (!confirm(`確定要重設「${exam.shortTitle || exam.title}」的所有作答紀錄與標記嗎？`)) return;
      state.progressByExam[state.activeExamId] = createExamProgress();
      stopTimer();
      saveState();
      renderAll();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
      const prog = getProgress();
      if (e.key === "ArrowLeft") navigate(-1);
      else if (e.key === "ArrowRight") navigate(1);
      else if (e.key === "f" || e.key === "F") {
        prog.flagged[prog.currentId] = !prog.flagged[prog.currentId];
        saveState();
        renderAll();
      } else if (e.key === "=" || e.key === "+") {
        setFontPct(prefs.fontPct + 10);
      } else if (e.key === "-") {
        setFontPct(prefs.fontPct - 10);
      } else if (e.key === "Enter" && state.mode === "practice" && !prog.showReport) {
        if (!prog.checked[prog.currentId] && (prog.answers[prog.currentId] || []).length > 0) {
          prog.checked[prog.currentId] = true;
          saveState();
          renderAll();
        }
      }
    });
  }

  // Boot
  loadAll();
  populateExamSelector();
  $("domain-filter").value = state.filters.domain;
  $("status-filter").value = state.filters.status;
  $("search-input").value = state.filters.search;
  initEvents();
  const curProg = getProgress();
  if (state.mode === "exam" && !curProg.examSubmitted && !curProg.timerPaused) {
    startTimer();
  }
  renderAll();
})();
