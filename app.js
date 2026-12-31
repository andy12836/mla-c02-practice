(() => {
  const STATE_KEY = "mla_c02_multi_quiz_state_v2";
  const PREFS_KEY = "mla_c02_ui_prefs_v1";
  const REPO_CONFIG_KEY = "mla_c02_repo_config_v1";
  const LOCAL_UPDATED_AT_KEY = "mla_c02_local_updated_at_v1";
  const SYNC_PASSWORD = "mla-c02";
  const DEFAULT_REPO_SLUG = "andy12836/mla-c02-practice";
  const DEFAULT_REPO_BRANCH = "main";
  const DEFAULT_REPO_PATH = "progress.json";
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

  function saveState(updatedAtOverride = null) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
      localStorage.setItem(LOCAL_UPDATED_AT_KEY, updatedAtOverride || new Date().toISOString());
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
    $("btn-range-open-sidebar").classList.toggle("hidden", state.mode !== "practice");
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
    const rangeBtn = $("btn-range-open");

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
      rangeBtn.classList.remove("hidden");
    } else {
      checkBtn.classList.add("hidden");
      revealBtn.classList.add("hidden");
      rangeBtn.classList.add("hidden");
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

  // ---- Cross-Device Progress Sync (GitHub Repo progress.json + JSON Backup) ----
  function loadRepoConfig() {
    try {
      const cfg = JSON.parse(localStorage.getItem(REPO_CONFIG_KEY) || "null");
      if (cfg && typeof cfg === "object") {
        return {
          repoSlug: (cfg.repoSlug || DEFAULT_REPO_SLUG).trim() || DEFAULT_REPO_SLUG,
          token: (cfg.token || "").trim(),
        };
      }
    } catch (_) {}
    return { repoSlug: DEFAULT_REPO_SLUG, token: "" };
  }

  function saveRepoConfig(cfg) {
    try {
      localStorage.setItem(REPO_CONFIG_KEY, JSON.stringify({
        repoSlug: (cfg.repoSlug || DEFAULT_REPO_SLUG).trim() || DEFAULT_REPO_SLUG,
        token: (cfg.token || "").trim(),
      }));
    } catch (_) {}
  }

  function parseRepoSlug(slug) {
    const clean = (slug || DEFAULT_REPO_SLUG).trim().replace(/^https?:\/\/github\.com\//i, "").replace(/\.git$/i, "").replace(/^\/+|\/+$/g, "");
    const parts = clean.split("/");
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      throw new Error("Repository 格式不正確，請使用 owner/repo（例如 andy12836/mla-c02-practice）。");
    }
    return { owner: parts[0], repo: parts[1], slug: `${parts[0]}/${parts[1]}` };
  }

  function encodeBase64Utf8(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    return btoa(binary);
  }

  function decodeBase64Utf8(b64) {
    const binary = atob((b64 || "").replace(/\s+/g, ""));
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  function setSyncStatus(type, msg) {
    const el = $("sync-status");
    el.className = `sync-status ${type}`;
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function clearSyncStatus() {
    const el = $("sync-status");
    el.classList.add("hidden");
    el.textContent = "";
  }

  function verifySyncPassword() {
    const pwd = $("sync-password").value;
    if (pwd !== SYNC_PASSWORD) {
      setSyncStatus("error", "密碼錯誤，請先輸入正確密碼後再進行上傳或下載。");
      $("sync-password").focus();
      return false;
    }
    return true;
  }

  function countTotalAnswered(progressByExam) {
    if (!progressByExam || typeof progressByExam !== "object") return 0;
    let total = 0;
    Object.values(progressByExam).forEach((prog) => {
      if (prog && prog.answers && typeof prog.answers === "object") {
        Object.values(prog.answers).forEach((ans) => {
          if (Array.isArray(ans) && ans.length > 0) total++;
        });
      }
    });
    return total;
  }

  function buildExportPayload() {
    return {
      version: 2,
      app: "mla-c02-practice",
      exportedAt: new Date().toISOString(),
      state,
      prefs,
    };
  }

  function applyImportedPayload(payload) {
    if (!payload || typeof payload !== "object") {
      throw new Error("無效的進度資料格式。");
    }
    const incomingState = payload.state && typeof payload.state === "object" ? payload.state : payload;
    if (!incomingState.progressByExam || typeof incomingState.progressByExam !== "object") {
      throw new Error("檔案中找不到作答進度資料 (progressByExam)。");
    }

    stopTimer();
    if (incomingState.activeExamId && exams.some((e) => e.id === incomingState.activeExamId)) {
      state.activeExamId = incomingState.activeExamId;
    }
    if (incomingState.mode === "practice" || incomingState.mode === "exam") {
      state.mode = incomingState.mode;
    }
    if (incomingState.filters && typeof incomingState.filters === "object") {
      state.filters = {
        domain: incomingState.filters.domain || "all",
        status: incomingState.filters.status || "all",
        search: incomingState.filters.search || "",
      };
    }
    state.progressByExam = incomingState.progressByExam;

    if (payload.prefs && typeof payload.prefs === "object") {
      if (payload.prefs.theme === "dark" || payload.prefs.theme === "light") prefs.theme = payload.prefs.theme;
      if (typeof payload.prefs.fontPct === "number") {
        prefs.fontPct = Math.min(MAX_FONT_PCT, Math.max(MIN_FONT_PCT, payload.prefs.fontPct));
      }
      if (["both", "en", "zh"].includes(payload.prefs.lang)) prefs.lang = payload.prefs.lang;
    }

    applyPrefs();
    saveState(payload.exportedAt || new Date().toISOString());
    $("domain-filter").value = state.filters.domain;
    $("status-filter").value = state.filters.status;
    $("search-input").value = state.filters.search;
    const prog = getProgress();
    if (state.mode === "exam" && !prog.examSubmitted && !prog.timerPaused) startTimer();
    renderAll();
  }

  function openSyncModal() {
    const cfg = loadRepoConfig();
    $("sync-password").value = "";
    $("repo-slug").value = cfg.repoSlug;
    $("repo-token").value = cfg.token;
    clearSyncStatus();
    $("sync-modal").classList.remove("hidden");
    setTimeout(() => $("sync-password").focus(), 30);
  }

  function closeSyncModal() {
    $("sync-modal").classList.add("hidden");
    $("sync-password").value = "";
  }

  function exportProgressToFile() {
    if (!verifySyncPassword()) return;
    const payload = buildExportPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
    const filename = `mla-c02-progress-${stamp}.json`;

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    const total = countTotalAnswered(state.progressByExam);
    setSyncStatus("success", `✅ 已下載進度檔 ${filename}（共 ${total} 題已作答紀錄）。`);
  }

  async function importProgressFromFile(file) {
    if (!file) return;
    if (!verifySyncPassword()) return;
    try {
      const text = await file.text();
      const payload = JSON.parse(text);
      const incomingState = payload.state || payload;
      const total = countTotalAnswered(incomingState.progressByExam);
      const exportedAt = payload.exportedAt ? new Date(payload.exportedAt).toLocaleString() : "未知時間";
      if (!confirm(`確定要匯入此進度檔並覆蓋本機紀錄嗎？\n匯出時間：${exportedAt}\n包含已作答題數：${total} 題`)) {
        return;
      }
      applyImportedPayload(payload);
      setSyncStatus("success", `✅ 已成功匯入進度檔（共 ${total} 題已作答紀錄）。`);
    } catch (err) {
      setSyncStatus("error", `匯入失敗：${err.message || "檔案格式不正確"}`);
    }
  }

  async function fetchRepoProgress(cfg) {
    const { owner, repo } = parseRepoSlug(cfg.repoSlug);
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${DEFAULT_REPO_PATH}?ref=${encodeURIComponent(DEFAULT_REPO_BRANCH)}`;
    const headers = { Accept: "application/vnd.github+json" };
    if (cfg.token) headers.Authorization = `Bearer ${cfg.token}`;

    try {
      const res = await fetch(apiUrl, { headers, cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && data.content) {
          const payload = JSON.parse(decodeBase64Utf8(data.content));
          return { payload, sha: data.sha || "", source: "github-api" };
        }
      }
      if (res.status === 404) {
        return { payload: null, sha: "", source: "github-api" };
      }
    } catch (_) {
      // Fallback to same-origin progress.json below
    }

    const localRes = await fetch(`./${DEFAULT_REPO_PATH}?t=${Date.now()}`, { cache: "no-store" });
    if (!localRes.ok) {
      throw new Error(`無法讀取 Repo 內的 ${DEFAULT_REPO_PATH}（HTTP ${localRes.status}）。`);
    }
    const payload = await localRes.json();
    return { payload, sha: "", source: "pages" };
  }

  async function uploadToRepo() {
    if (!verifySyncPassword()) return;
    const repoSlug = $("repo-slug").value.trim() || DEFAULT_REPO_SLUG;
    const token = $("repo-token").value.trim();
    if (!token) {
      setSyncStatus("error", "請先輸入具備 Contents (Read & Write) 或 repo 權限的 GitHub Personal Access Token。");
      $("repo-token").focus();
      return;
    }

    let parsed;
    try {
      parsed = parseRepoSlug(repoSlug);
    } catch (err) {
      setSyncStatus("error", err.message);
      $("repo-slug").focus();
      return;
    }

    saveRepoConfig({ repoSlug: parsed.slug, token });
    setSyncStatus("info", `⏳ 正在上傳進度至 ${parsed.slug} (${DEFAULT_REPO_PATH})...`);

    try {
      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(parsed.owner)}/${encodeURIComponent(parsed.repo)}/contents/${DEFAULT_REPO_PATH}`;
      const headers = {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
      };

      // Fetch current file SHA if it exists
      let sha = "";
      const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(DEFAULT_REPO_BRANCH)}`, {
        headers,
        cache: "no-store",
      });
      if (getRes.ok) {
        const existing = await getRes.json();
        sha = existing.sha || "";
      } else if (getRes.status !== 404) {
        throw new Error(`讀取 Repo 檔案失敗 (HTTP ${getRes.status})，請確認 Token 權限與 Repo 名稱是否正確。`);
      }

      const payload = buildExportPayload();
      const total = countTotalAnswered(state.progressByExam);
      const body = {
        message: `Update MLA-C02 progress (${total} answered)`,
        content: encodeBase64Utf8(`${JSON.stringify(payload, null, 2)}\n`),
        branch: DEFAULT_REPO_BRANCH,
      };
      if (sha) body.sha = sha;

      const putRes = await fetch(apiUrl, {
        method: "PUT",
        headers: {
          ...headers,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!putRes.ok) {
        const errData = await putRes.json().catch(() => ({}));
        const detail = errData.message ? `：${errData.message}` : "";
        throw new Error(`上傳失敗 (HTTP ${putRes.status})${detail}`);
      }

      localStorage.setItem(LOCAL_UPDATED_AT_KEY, payload.exportedAt);
      setSyncStatus("success", `✅ 已直接更新 ${parsed.slug}/${DEFAULT_REPO_PATH}（共 ${total} 題已作答紀錄，${new Date().toLocaleTimeString()}）。其他裝置開啟網頁將自動載入此進度！`);
    } catch (err) {
      setSyncStatus("error", err.message || "上傳至 GitHub Repo 失敗。");
    }
  }

  async function downloadFromRepo() {
    if (!verifySyncPassword()) return;
    const repoSlug = $("repo-slug").value.trim() || DEFAULT_REPO_SLUG;
    const token = $("repo-token").value.trim();

    let parsed;
    try {
      parsed = parseRepoSlug(repoSlug);
    } catch (err) {
      setSyncStatus("error", err.message);
      $("repo-slug").focus();
      return;
    }

    saveRepoConfig({ repoSlug: parsed.slug, token });
    setSyncStatus("info", `⏳ 正在從 ${parsed.slug}/${DEFAULT_REPO_PATH} 讀取最新進度...`);

    try {
      const { payload } = await fetchRepoProgress({ repoSlug: parsed.slug, token });
      if (!payload) {
        throw new Error(`Repo 中尚未建立 ${DEFAULT_REPO_PATH}，請先從有進度的裝置上傳。`);
      }
      const incomingState = payload.state || payload;
      const total = countTotalAnswered(incomingState.progressByExam);
      const exportedAt = payload.exportedAt ? new Date(payload.exportedAt).toLocaleString() : "未知時間";

      if (!confirm(`確定要套用 Repo 最新進度並覆蓋本機紀錄嗎？\n雲端更新時間：${exportedAt}\n包含已作答題數：${total} 題`)) {
        clearSyncStatus();
        return;
      }

      applyImportedPayload(payload);
      setSyncStatus("success", `✅ 已從 ${parsed.slug}/${DEFAULT_REPO_PATH} 載入進度（共 ${total} 題已作答紀錄）。`);
    } catch (err) {
      setSyncStatus("error", err.message || "從 GitHub Repo 讀取失敗。");
    }
  }

  async function autoSyncFromRepoOnBoot() {
    try {
      const cfg = loadRepoConfig();
      const { payload } = await fetchRepoProgress(cfg);
      if (!payload || !payload.state || !payload.state.progressByExam) return;

      const remoteTotal = countTotalAnswered(payload.state.progressByExam);
      if (remoteTotal === 0) return;

      const localTotal = countTotalAnswered(state.progressByExam);
      const remoteTime = Date.parse(payload.exportedAt || "");
      const localTime = Date.parse(localStorage.getItem(LOCAL_UPDATED_AT_KEY) || "");

      const shouldApply =
        localTotal === 0 ||
        (!Number.isNaN(remoteTime) && (Number.isNaN(localTime) || remoteTime > localTime));

      if (shouldApply) {
        applyImportedPayload(payload);
        const btn = $("btn-sync-open");
        if (btn) {
          const ts = payload.exportedAt ? new Date(payload.exportedAt).toLocaleString() : "";
          btn.title = `已自動從 GitHub Repo 載入最新進度（${remoteTotal} 題，${ts}）`;
        }
      }
    } catch (_) {
      // Silent fallback when offline or file:// protocol
    }
  }

  // ---- Batch Submit Range ----
  let lastRangeWrongIds = [];

  function parseRangeBounds() {
    const exam = getExam();
    const maxQ = exam.questions.length;
    const start = parseInt($("range-start").value, 10);
    const end = parseInt($("range-end").value, 10);
    if (Number.isNaN(start) || Number.isNaN(end) || start < 1 || end > maxQ || start > end) {
      return { valid: false, maxQ, start, end };
    }
    return { valid: true, maxQ, start, end };
  }

  function updateRangePreview() {
    const exam = getExam();
    const prog = getProgress();
    const bounds = parseRangeBounds();
    const previewEl = $("range-preview");

    if (!bounds.valid) {
      previewEl.textContent = `請輸入有效的題號範圍（1 ～ ${bounds.maxQ}，且起始題號不可大於結束題號）。`;
      $("btn-range-submit").disabled = true;
      return;
    }

    $("btn-range-submit").disabled = false;
    const inRange = exam.questions.filter((q) => q.id >= bounds.start && q.id <= bounds.end);
    let answered = 0;
    let uncheckedAnswered = 0;
    let alreadyChecked = 0;
    inRange.forEach((q) => {
      const hasAns = (prog.answers[q.id] || []).length > 0;
      const isChk = !!prog.checked[q.id];
      if (hasAns) answered++;
      if (isChk) alreadyChecked++;
      if (hasAns && !isChk) uncheckedAnswered++;
    });
    const unanswered = inRange.length - answered;

    previewEl.textContent = `範圍 Q${bounds.start}～Q${bounds.end}（共 ${inRange.length} 題）：已作答 ${answered} 題（待提交 ${uncheckedAnswered} 題）、已檢查 ${alreadyChecked} 題、未作答 ${unanswered} 題。`;
  }

  function openRangeModal() {
    const exam = getExam();
    const prog = getProgress();
    const maxQ = exam.questions.length;

    $("range-exam-label").textContent = `目前試卷：${exam.title}（共 ${maxQ} 題）`;
    $("range-start").max = maxQ;
    $("range-end").max = maxQ;

    // Smart default: pre-fill range of answered-but-unchecked questions if any exist
    const pendingIds = exam.questions
      .filter((q) => (prog.answers[q.id] || []).length > 0 && !prog.checked[q.id])
      .map((q) => q.id);

    if (pendingIds.length > 0) {
      $("range-start").value = Math.min(...pendingIds);
      $("range-end").value = Math.max(...pendingIds);
    } else {
      const start = prog.currentId || 1;
      $("range-start").value = start;
      $("range-end").value = Math.min(start + 9, maxQ);
    }

    $("range-include-unanswered").checked = false;
    $("range-result").classList.add("hidden");
    $("btn-range-review-wrong").classList.add("hidden");
    lastRangeWrongIds = [];
    updateRangePreview();
    $("range-modal").classList.remove("hidden");
    $("sidebar").classList.remove("open");
  }

  function closeRangeModal() {
    $("range-modal").classList.add("hidden");
  }

  function submitRange() {
    const exam = getExam();
    const prog = getProgress();
    const bounds = parseRangeBounds();
    if (!bounds.valid) return;

    const includeUnanswered = $("range-include-unanswered").checked;
    const inRange = exam.questions.filter((q) => q.id >= bounds.start && q.id <= bounds.end);
    const targets = inRange.filter((q) => includeUnanswered || (prog.answers[q.id] || []).length > 0);

    const resEl = $("range-result");
    if (targets.length === 0) {
      resEl.textContent = "此範圍內沒有已作答的題目可提交。若想連同未作答題目一起顯示解答，請勾選上方選項。";
      resEl.classList.remove("hidden");
      $("btn-range-review-wrong").classList.add("hidden");
      return;
    }

    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;
    lastRangeWrongIds = [];

    targets.forEach((q) => {
      prog.checked[q.id] = true;
      const sel = prog.answers[q.id] || [];
      if (sel.length === 0) {
        unansweredCount++;
      } else if (isCorrectAnswer(q, sel)) {
        correctCount++;
      } else {
        wrongCount++;
        lastRangeWrongIds.push(q.id);
      }
    });

    saveState();
    renderAll();
    updateRangePreview();

    const gradedCount = correctCount + wrongCount;
    const pct = gradedCount > 0 ? Math.round((correctCount / gradedCount) * 100) : 0;
    resEl.innerHTML =
      `已提交 <strong>Q${bounds.start}～Q${bounds.end}</strong> 共 <strong>${targets.length}</strong> 題：` +
      `答對 <strong>${correctCount}</strong> 題、答錯 <strong>${wrongCount}</strong> 題` +
      (unansweredCount > 0 ? `、未作答（僅顯示解答）${unansweredCount} 題` : "") +
      (gradedCount > 0 ? `（已作答正確率：<strong>${pct}%</strong>）` : "") +
      "。";
    resEl.classList.remove("hidden");
    $("btn-range-review-wrong").classList.toggle("hidden", lastRangeWrongIds.length === 0);
  }

  function initEvents() {
    $("btn-sidebar-toggle").addEventListener("click", () => {
      $("sidebar").classList.toggle("open");
    });

    const mobileToolsBtn = $("btn-mobile-tools");
    if (mobileToolsBtn) {
      mobileToolsBtn.addEventListener("click", () => {
        const topbar = document.querySelector(".topbar");
        const isOpen = topbar.classList.toggle("tools-open");
        mobileToolsBtn.classList.toggle("active", isOpen);
        mobileToolsBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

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

    // Sync modal events
    $("btn-sync-open").addEventListener("click", openSyncModal);
    $("btn-sync-close").addEventListener("click", closeSyncModal);
    $("sync-modal").addEventListener("click", (e) => {
      if (e.target === $("sync-modal")) closeSyncModal();
    });
    $("btn-export-json").addEventListener("click", exportProgressToFile);
    $("btn-import-json").addEventListener("click", () => {
      if (!verifySyncPassword()) return;
      $("import-file-input").value = "";
      $("import-file-input").click();
    });
    $("import-file-input").addEventListener("change", (e) => {
      importProgressFromFile(e.target.files[0]);
    });
    $("btn-repo-save").addEventListener("click", () => {
      saveRepoConfig({
        repoSlug: $("repo-slug").value,
        token: $("repo-token").value,
      });
      setSyncStatus("success", "💾 已儲存 GitHub Repo 設定於本機瀏覽器。");
    });
    $("btn-repo-upload").addEventListener("click", uploadToRepo);
    $("btn-repo-download").addEventListener("click", downloadFromRepo);

    // Range submit modal events
    $("btn-range-open").addEventListener("click", openRangeModal);
    $("btn-range-open-sidebar").addEventListener("click", openRangeModal);
    $("btn-range-close").addEventListener("click", closeRangeModal);
    $("btn-range-cancel").addEventListener("click", closeRangeModal);
    $("range-modal").addEventListener("click", (e) => {
      if (e.target === $("range-modal")) closeRangeModal();
    });
    $("range-start").addEventListener("input", updateRangePreview);
    $("range-end").addEventListener("input", updateRangePreview);
    $("btn-range-submit").addEventListener("click", submitRange);
    $("btn-range-review-wrong").addEventListener("click", () => {
      if (lastRangeWrongIds.length === 0) return;
      const prog = getProgress();
      prog.showReport = false;
      state.filters.domain = "all";
      state.filters.status = "wrong";
      state.filters.search = "";
      $("domain-filter").value = "all";
      $("status-filter").value = "wrong";
      $("search-input").value = "";
      prog.currentId = lastRangeWrongIds[0];
      saveState();
      closeRangeModal();
      renderAll();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("sync-modal").classList.contains("hidden")) closeSyncModal();
        if (!$("range-modal").classList.contains("hidden")) closeRangeModal();
        return;
      }
      if (!$("sync-modal").classList.contains("hidden") || !$("range-modal").classList.contains("hidden")) return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;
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
  autoSyncFromRepoOnBoot();
})();
