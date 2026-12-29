(() => {
  const STORAGE_KEY = "mla_c02_quiz_state_v1";
  const EXAM_DURATION_SEC = 130 * 60; // 130 minutes

  const questions = window.MLA_QUESTIONS || [];

  const state = {
    mode: "practice", // "practice" | "exam"
    lang: "both", // "both" | "en" | "zh"
    theme: "light",
    currentId: 1,
    answers: {}, // { [id]: ["A", ...] }
    checked: {}, // { [id]: true } (in practice mode, or all true after exam submit)
    flagged: {}, // { [id]: true }
    examSubmitted: false,
    timerSec: EXAM_DURATION_SEC,
    timerPaused: true,
    filters: {
      domain: "all",
      status: "all",
      search: "",
    },
    showReport: false,
  };

  let timerInterval = null;

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && typeof saved === "object") {
        Object.assign(state, saved, {
          filters: { ...state.filters, ...(saved.filters || {}) },
        });
      }
    } catch (_) {}
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function isCorrectAnswer(q, selected) {
    if (!selected || selected.length === 0) return false;
    const a = [...selected].sort().join(",");
    const b = [...q.correct_answers].sort().join(",");
    return a === b;
  }

  function getFilteredQuestions() {
    const kw = state.filters.search.trim().toLowerCase();
    return questions.filter((q) => {
      if (state.filters.domain !== "all" && !q.domain.startsWith(state.filters.domain)) {
        return false;
      }
      const sel = state.answers[q.id] || [];
      const isChecked = state.mode === "practice" ? !!state.checked[q.id] : state.examSubmitted;
      const isRight = isChecked && isCorrectAnswer(q, sel);
      const isWrong = isChecked && sel.length > 0 && !isRight;

      if (state.filters.status === "unanswered" && sel.length > 0) return false;
      if (state.filters.status === "flagged" && !state.flagged[q.id]) return false;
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

  function startTimer() {
    stopTimer();
    if (state.mode !== "exam" || state.examSubmitted || state.timerPaused) return;
    timerInterval = setInterval(() => {
      if (state.timerSec > 0) {
        state.timerSec -= 1;
        $("timer-display").textContent = formatTime(state.timerSec);
        if (state.timerSec % 10 === 0) saveState();
      } else {
        stopTimer();
        submitExam();
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function renderTopbar() {
    $("mode-practice").classList.toggle("active", state.mode === "practice");
    $("mode-exam").classList.toggle("active", state.mode === "exam");

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    const timerEl = $("exam-timer");
    if (state.mode === "exam") {
      timerEl.classList.remove("hidden");
      timerEl.classList.toggle("paused", state.timerPaused);
      $("timer-display").textContent = formatTime(state.timerSec);
    } else {
      timerEl.classList.add("hidden");
    }

    $("btn-theme").textContent = state.theme === "dark" ? "☀️" : "🌙";

    $("btn-submit-exam").classList.toggle("hidden", !(state.mode === "exam" && !state.examSubmitted));
    $("btn-show-report").classList.toggle("hidden", !(state.mode === "exam" && state.examSubmitted));
  }

  function renderStatsAndGrid() {
    let answeredCount = 0;
    let correctCount = 0;
    let wrongCount = 0;

    questions.forEach((q) => {
      const sel = state.answers[q.id] || [];
      if (sel.length > 0) answeredCount++;
      const showEval = state.mode === "practice" ? !!state.checked[q.id] : state.examSubmitted;
      if (showEval && sel.length > 0) {
        if (isCorrectAnswer(q, sel)) correctCount++;
        else wrongCount++;
      }
    });

    $("stat-answered").textContent = `${answeredCount} / ${questions.length}`;
    $("stat-correct").textContent = state.mode === "exam" && !state.examSubmitted ? "—" : correctCount;
    $("stat-wrong").textContent = state.mode === "exam" && !state.examSubmitted ? "—" : wrongCount;
    $("progress-bar-fill").style.width = `${(answeredCount / Math.max(1, questions.length)) * 100}%`;

    const filtered = getFilteredQuestions();
    $("filtered-count").textContent = filtered.length;

    const grid = $("question-grid");
    grid.innerHTML = "";

    filtered.forEach((q) => {
      const btn = document.createElement("button");
      btn.className = "q-pill";
      btn.textContent = q.id;
      const sel = state.answers[q.id] || [];
      const showEval = state.mode === "practice" ? !!state.checked[q.id] : state.examSubmitted;

      if (showEval) {
        if (sel.length > 0 && isCorrectAnswer(q, sel)) btn.classList.add("correct");
        else if (sel.length > 0 || state.examSubmitted) btn.classList.add("wrong");
      } else if (sel.length > 0) {
        btn.classList.add("answered");
      }

      if (q.id === state.currentId && !state.showReport) btn.classList.add("current");
      if (state.flagged[q.id]) btn.classList.add("flagged");

      btn.addEventListener("click", () => {
        state.showReport = false;
        state.currentId = q.id;
        saveState();
        renderAll();
        $("sidebar").classList.remove("open");
      });
      grid.appendChild(btn);
    });
  }

  function renderQuestion() {
    if (state.showReport) {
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

    let q = filtered.find((item) => item.id === state.currentId);
    if (!q) {
      q = filtered[0];
      state.currentId = q.id;
    }

    const idxInFiltered = filtered.findIndex((item) => item.id === q.id);
    const selected = state.answers[q.id] || [];
    const isRevealed = state.mode === "practice" ? !!state.checked[q.id] : state.examSubmitted;
    const isMulti = q.select_count > 1;

    $("q-number").textContent = `Question ${q.id} / ${questions.length}`;
    $("q-domain").textContent = q.domain;
    const typeEl = $("q-type");
    typeEl.textContent = isMulti ? `複選題 (選 ${q.select_count} 項)` : "單選題";
    typeEl.classList.toggle("multi", isMulti);

    const flagBtn = $("btn-flag");
    const isFlagged = !!state.flagged[q.id];
    flagBtn.textContent = isFlagged ? "★ 已標記" : "☆ 標記";
    flagBtn.classList.toggle("flagged", isFlagged);

    // Stem
    const stemEl = $("q-stem");
    stemEl.innerHTML = "";
    if (state.lang === "en" || state.lang === "both") {
      const divEn = document.createElement("div");
      divEn.className = "stem-en";
      divEn.textContent = q.question;
      stemEl.appendChild(divEn);
    }
    if (state.lang === "zh" || state.lang === "both") {
      const divZh = document.createElement("div");
      divZh.className = state.lang === "zh" ? "stem-zh solo" : "stem-zh";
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

      if (state.lang === "en" || state.lang === "both") {
        const en = document.createElement("div");
        en.className = "opt-en";
        en.textContent = opt.text;
        body.appendChild(en);
      }
      if (state.lang === "zh" || state.lang === "both") {
        const zh = document.createElement("div");
        zh.className = state.lang === "zh" ? "opt-zh solo" : "opt-zh";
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
        if (state.lang === "en" || state.lang === "both") {
          const fbEn = document.createElement("div");
          fbEn.textContent = opt.feedback;
          fb.appendChild(fbEn);
        }
        if (state.lang === "zh" || state.lang === "both") {
          const fbZh = document.createElement("div");
          fbZh.className = "fb-zh";
          fbZh.textContent = opt.feedback_zh || "";
          fb.appendChild(fbZh);
        }
        li.appendChild(fb);
      }

      li.addEventListener("click", () => {
        if (state.mode === "exam" && state.examSubmitted) return;
        if (state.mode === "practice" && state.checked[q.id]) return;

        let nextSel = [...(state.answers[q.id] || [])];
        if (isMulti) {
          if (nextSel.includes(opt.letter)) {
            nextSel = nextSel.filter((l) => l !== opt.letter);
          } else {
            nextSel.push(opt.letter);
          }
        } else {
          nextSel = [opt.letter];
        }
        state.answers[q.id] = nextSel;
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
    if (state.lang === "en" || state.lang === "both") {
      const eEn = document.createElement("div");
      eEn.className = "exp-en";
      eEn.textContent = q.explanation;
      expContent.appendChild(eEn);
    }
    if (state.lang === "zh" || state.lang === "both") {
      const eZh = document.createElement("div");
      eZh.className = "exp-zh";
      eZh.textContent = q.explanation_zh || "";
      expContent.appendChild(eZh);
    }

    // AI Summary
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
    let totalCorrect = 0;
    const domainStats = {};

    questions.forEach((q) => {
      if (!domainStats[q.domain]) domainStats[q.domain] = { total: 0, correct: 0 };
      domainStats[q.domain].total++;
      if (isCorrectAnswer(q, state.answers[q.id])) {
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
        <span class="badge ${passed ? "badge-domain" : "badge-type"}">${passed ? "🎉 通過模擬門檻 (≥ 72%)" : "💪 尚未達標 (門檻 72%)"}</span>
        <div class="score-big ${passed ? "pass" : "fail"}">${pct}%</div>
        <p>總答對題數：<strong>${totalCorrect} / ${questions.length}</strong> 題</p>
      </div>
      <h3>各領域表現分析</h3>
      <div class="domain-bars">${domainRowsHtml}</div>
      <div class="report-actions">
        <button id="btn-review-wrong" class="btn btn-primary">🔍 只檢討錯題</button>
        <button id="btn-review-all" class="btn btn-outline">📋 檢視全部題目與解析</button>
        <button id="btn-retake-exam" class="btn btn-danger-outline">🔄 重新開始模擬考</button>
      </div>
    `;

    $("btn-review-wrong").addEventListener("click", () => {
      state.showReport = false;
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
      state.showReport = false;
      state.filters.status = "all";
      $("status-filter").value = "all";
      saveState();
      renderAll();
    });

    $("btn-retake-exam").addEventListener("click", () => {
      if (!confirm("確定要清空所有作答並重新開始 130 分鐘模擬考嗎？")) return;
      state.answers = {};
      state.checked = {};
      state.flagged = {};
      state.examSubmitted = false;
      state.timerSec = EXAM_DURATION_SEC;
      state.timerPaused = false;
      state.showReport = false;
      state.currentId = 1;
      saveState();
      startTimer();
      renderAll();
    });
  }

  function submitExam() {
    state.examSubmitted = true;
    state.timerPaused = true;
    state.showReport = true;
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
    const filtered = getFilteredQuestions();
    const idx = filtered.findIndex((q) => q.id === state.currentId);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < filtered.length) {
      state.currentId = filtered[nextIdx].id;
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // Event bindings
  function initEvents() {
    $("btn-sidebar-toggle").addEventListener("click", () => {
      $("sidebar").classList.toggle("open");
    });

    $("mode-practice").addEventListener("click", () => {
      state.mode = "practice";
      state.showReport = false;
      stopTimer();
      saveState();
      renderAll();
    });

    $("mode-exam").addEventListener("click", () => {
      state.mode = "exam";
      if (!state.examSubmitted) {
        state.timerPaused = false;
        startTimer();
      }
      saveState();
      renderAll();
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        saveState();
        renderAll();
      });
    });

    $("exam-timer").addEventListener("click", () => {
      if (state.examSubmitted) return;
      state.timerPaused = !state.timerPaused;
      if (state.timerPaused) stopTimer();
      else startTimer();
      saveState();
      renderTopbar();
    });

    $("btn-theme").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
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
      state.flagged[state.currentId] = !state.flagged[state.currentId];
      saveState();
      renderAll();
    });

    $("btn-prev").addEventListener("click", () => navigate(-1));
    $("btn-next").addEventListener("click", () => navigate(1));

    $("btn-check").addEventListener("click", () => {
      if (state.checked[state.currentId]) {
        delete state.checked[state.currentId];
        delete state.answers[state.currentId];
      } else {
        const sel = state.answers[state.currentId] || [];
        if (sel.length === 0) {
          alert("請先選擇答案，或點擊「顯示解析」直接查看解答。");
          return;
        }
        state.checked[state.currentId] = true;
      }
      saveState();
      renderAll();
    });

    $("btn-reveal").addEventListener("click", () => {
      state.checked[state.currentId] = true;
      saveState();
      renderAll();
    });

    $("btn-submit-exam").addEventListener("click", () => {
      const answered = Object.values(state.answers).filter((a) => a && a.length > 0).length;
      const msg =
        answered < questions.length
          ? `你目前作答了 ${answered} / ${questions.length} 題，還有 ${questions.length - answered} 題未作答。確定要交卷嗎？`
          : "確定要交卷並查看成績報告嗎？";
      if (!confirm(msg)) return;
      submitExam();
    });

    $("btn-show-report").addEventListener("click", () => {
      state.showReport = true;
      renderAll();
    });

    $("btn-reset").addEventListener("click", () => {
      if (!confirm("確定要重設所有作答紀錄與標記嗎？")) return;
      state.answers = {};
      state.checked = {};
      state.flagged = {};
      state.examSubmitted = false;
      state.timerSec = EXAM_DURATION_SEC;
      state.timerPaused = true;
      state.showReport = false;
      stopTimer();
      saveState();
      renderAll();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
      if (e.key === "ArrowLeft") navigate(-1);
      else if (e.key === "ArrowRight") navigate(1);
      else if (e.key === "f" || e.key === "F") {
        state.flagged[state.currentId] = !state.flagged[state.currentId];
        saveState();
        renderAll();
      } else if (e.key === "Enter" && state.mode === "practice" && !state.showReport) {
        if (!state.checked[state.currentId] && (state.answers[state.currentId] || []).length > 0) {
          state.checked[state.currentId] = true;
          saveState();
          renderAll();
        }
      }
    });
  }

  // Boot
  loadState();
  $("domain-filter").value = state.filters.domain;
  $("status-filter").value = state.filters.status;
  $("search-input").value = state.filters.search;
  initEvents();
  if (state.mode === "exam" && !state.examSubmitted && !state.timerPaused) {
    startTimer();
  }
  renderAll();
})();
