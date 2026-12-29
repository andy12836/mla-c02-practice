#!/usr/bin/env python3
import json
import os

BASE_DIR = "/home/ubuntu/Desktop/mla-c02 practice"
DATA_DIR = os.path.join(BASE_DIR, "data")

DOMAIN_NORMALIZE = {
    "Content Domain 1": "Domain 1: Data Preparation for ML and AI",
    "Domain 1": "Domain 1: Data Preparation for ML and AI",
    "Content Domain 2": "Domain 2: ML Model and Foundation Model (FM) Development",
    "Domain 2": "Domain 2: ML Model and Foundation Model (FM) Development",
    "Content Domain 3": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "Domain 3": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "Content Domain 4": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "Domain 4": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
}

EXAM_SPECS = [
    {
        "id": "exam0",
        "title": "Hands-On 全真模擬考 (65 題)",
        "shortTitle": "Hands-On 全真模擬考",
        "en_file": "questions_en.json",
        "zh_prefix": "batch_",
        "md_file": "MLA-C02_中文解析與AI簡述.md",
    },
    {
        "id": "exam1",
        "title": "Practice Exam 1 (65 題)",
        "shortTitle": "Practice Exam 1",
        "en_file": "exam1_en.json",
        "zh_prefix": "exam1_batch_",
        "md_file": "MLA-C02_Practice_Exam_1_中文解析與AI簡述.md",
    },
    {
        "id": "exam2",
        "title": "Practice Exam 2 (65 題)",
        "shortTitle": "Practice Exam 2",
        "en_file": "exam2_en.json",
        "zh_prefix": "exam2_batch_",
        "md_file": "MLA-C02_Practice_Exam_2_中文解析與AI簡述.md",
    },
    {
        "id": "exam3",
        "title": "Practice Exam 3 (65 題)",
        "shortTitle": "Practice Exam 3",
        "en_file": "exam3_en.json",
        "zh_prefix": "exam3_batch_",
        "md_file": "MLA-C02_Practice_Exam_3_中文解析與AI簡述.md",
    },
]


def normalize_domain(raw):
    for prefix, full in DOMAIN_NORMALIZE.items():
        if raw.startswith(prefix):
            return full
    return raw


def load_exam(spec):
    with open(os.path.join(DATA_DIR, spec["en_file"]), "r", encoding="utf-8") as f:
        en_list = json.load(f)

    zh_by_id = {}
    for b in range(1, 6):
        path = os.path.join(DATA_DIR, f"{spec['zh_prefix']}{b}_zh.json")
        with open(path, "r", encoding="utf-8") as f:
            batch = json.load(f)
        for item in batch:
            zh_by_id[item["id"]] = item

    assert len(zh_by_id) == len(en_list) == 65, (
        f"{spec['id']}: Expected 65 items, got en={len(en_list)}, zh={len(zh_by_id)}"
    )

    merged = []
    for q in en_list:
        qid = q["id"]
        zh = zh_by_id[qid]
        opts_zh_map = {o["letter"]: o for o in zh["options_zh"]}

        merged_opts = []
        for o in q["options"]:
            oz = opts_zh_map[o["letter"]]
            merged_opts.append({
                "letter": o["letter"],
                "text": o["text"],
                "text_zh": oz["text_zh"],
                "is_correct": o["is_correct"],
                "feedback": o["feedback"],
                "feedback_zh": oz["feedback_zh"],
            })

        merged.append({
            "id": qid,
            "domain": normalize_domain(q["domain"]),
            "type": q["type"],
            "select_count": q["select_count"],
            "question": q["question"],
            "question_zh": zh["question_zh"],
            "options": merged_opts,
            "correct_answers": q["correct_answers"],
            "explanation": q["explanation"],
            "explanation_zh": zh["explanation_zh"],
            "ai_summary": zh["ai_summary"],
        })

    return {
        "id": spec["id"],
        "title": spec["title"],
        "shortTitle": spec["shortTitle"],
        "questions": merged,
    }


def write_questions_js(exams):
    out_path = os.path.join(BASE_DIR, "questions_data.js")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("// Auto-generated MLA-C02 Practice Exam Bilingual Dataset (4 Exams, 260 Questions)\n")
        f.write("window.MLA_EXAMS = ")
        json.dump(exams, f, ensure_ascii=False)
        f.write(";\n")
        f.write("window.MLA_QUESTIONS = window.MLA_EXAMS[0].questions;\n")
    print(f"Wrote {out_path}")


def write_markdown_guide(exam, md_filename):
    out_path = os.path.join(BASE_DIR, md_filename)
    questions = exam["questions"]

    counts = {}
    for q in questions:
        counts[q["domain"]] = counts.get(q["domain"], 0) + 1

    lines = [
        f"# AWS Certified Machine Learning Engineer Associate (MLA-C02) — {exam['shortTitle']} 中文解析與 AI 簡述",
        "",
        f"> 本文件收錄 **{exam['title']}** 之完整繁體中文翻譯、正確答案、官方解析翻譯，以及每題專屬的 **AI 簡述（題目重點與各選項用途）**。",
        "",
        "## 領域分布總覽",
        "",
        "| 領域 (Content Domain) | 題數 |",
        "| --- | ---: |",
    ]
    for dom in sorted(counts.keys()):
        lines.append(f"| {dom} | {counts[dom]} |")
    lines.extend([
        f"| **總計** | **{len(questions)}** |",
        "",
        "---",
        "",
    ])

    for q in questions:
        qtype_zh = f"複選題（選 {q['select_count']} 項）" if q["select_count"] > 1 else "單選題"
        ans_str = ", ".join(q["correct_answers"])

        lines.append(f"## 第 {q['id']} 題｜{qtype_zh}")
        lines.append(f"**領域**：`{q['domain']}`")
        lines.append("")
        lines.append("### 題目（中文翻譯）")
        lines.append(q["question_zh"])
        lines.append("")
        lines.append("<details>")
        lines.append("<summary>查看英文原題</summary>")
        lines.append("")
        lines.append(q["question"])
        lines.append("")
        lines.append("</details>")
        lines.append("")
        lines.append("### 選項")
        for o in q["options"]:
            mark = " ✅ **[正確答案]**" if o["is_correct"] else ""
            lines.append(f"- **{o['letter']}.** {o['text_zh']}{mark}")
        lines.append("")
        lines.append("### 正確答案與中文解析")
        lines.append(f"**正確答案**：`{ans_str}`")
        lines.append("")
        lines.append(q["explanation_zh"])
        lines.append("")
        lines.append("**各選項官方回饋（中文）**：")
        for o in q["options"]:
            lines.append(f"- **{o['letter']}.** {o['feedback_zh']}")
        lines.append("")
        lines.append("### ✨ AI 簡述（題目重點與各選項用途）")
        lines.append(f"- **🎯 題目重點**：{q['ai_summary']['key_points']}")
        lines.append("- **🔍 各選項用途**：")
        for op in q["ai_summary"]["options_purpose"]:
            tag = "（✅ 正解）" if op["letter"] in q["correct_answers"] else ""
            lines.append(f"  - **{op['letter']}.{tag}** {op['purpose']}")
        lines.append("")
        lines.append("---")
        lines.append("")

    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    print(f"Wrote {out_path}")


def write_html_guide():
    out_path = os.path.join(BASE_DIR, "study_guide_zh.html")
    page = """<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MLA-C02 完整中文解析與 AI 簡述講義 (4 回共 260 題)</title>
  <style>
    :root {
      --font-scale: 1.15;
      --bg: #f3f4f6;
      --surface: #ffffff;
      --surface-alt: #f9fafb;
      --border: #e5e7eb;
      --text: #111827;
      --muted: #4b5563;
      --primary: #2563eb;
      --primary-soft: #eff6ff;
      --primary-bd: #bfdbfe;
      --green: #15803d;
      --green-bg: #f0fdf4;
      --green-bd: #86efac;
      --ai-bg: linear-gradient(135deg, #f5f3ff 0%, #eff6ff 100%);
      --ai-bd: #c4b5fd;
      --ai-accent: #6d28d9;
      --topbar: #1e293b;
    }
    [data-theme="dark"] {
      --bg: #0b1120;
      --surface: #162032;
      --surface-alt: #0f172a;
      --border: #2c3b52;
      --text: #f1f5f9;
      --muted: #94a3b8;
      --primary: #60a5fa;
      --primary-soft: #172554;
      --primary-bd: #1d4ed8;
      --green: #4ade80;
      --green-bg: #052e16;
      --green-bd: #166534;
      --ai-bg: linear-gradient(135deg, #1e1b4b 0%, #172554 100%);
      --ai-bd: #5b21b6;
      --ai-accent: #c4b5fd;
      --topbar: #090e1a;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.72;
      transition: background-color 0.2s, color 0.2s;
    }
    .topbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: var(--topbar);
      color: #fff;
      padding: 10px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.22);
    }
    .topbar h1 { margin: 0; font-size: 1rem; white-space: nowrap; }
    .topbar-controls { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
    .topbar input[type="search"], .topbar select {
      padding: 6px 10px;
      border-radius: 7px;
      border: 1px solid rgba(255,255,255,0.25);
      background: rgba(255,255,255,0.12);
      color: #fff;
      font-size: 0.85rem;
    }
    .topbar select option { background: #1e293b; color: #f8fafc; }
    .topbar input::placeholder { color: #cbd5e1; }
    .font-control {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(255,255,255,0.2);
      padding: 3px 8px;
      border-radius: 7px;
    }
    .font-btn {
      background: rgba(255,255,255,0.14);
      border: none;
      color: #fff;
      font-weight: 700;
      font-size: 0.8rem;
      padding: 3px 7px;
      border-radius: 5px;
      cursor: pointer;
    }
    .font-btn:hover { background: #ff9900; color: #111827; }
    .font-slider { width: 72px; accent-color: #ff9900; cursor: pointer; }
    .font-pct {
      background: transparent;
      border: none;
      color: #e2e8f0;
      font-family: ui-monospace, monospace;
      font-size: 0.78rem;
      font-weight: 700;
      min-width: 38px;
      cursor: pointer;
    }
    .btn {
      padding: 6px 12px;
      border-radius: 7px;
      border: 1px solid rgba(255,255,255,0.3);
      background: transparent;
      color: #fff;
      text-decoration: none;
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }
    .btn:hover { background: rgba(255,255,255,0.14); }
    .btn-orange { background: #ff9900; color: #111827; border-color: #ff9900; }
    .btn-orange:hover { filter: brightness(0.95); background: #ff9900; }
    .summary-bar {
      max-width: 1020px;
      margin: 18px auto 0;
      padding: 0 20px;
      font-size: 0.92rem;
      color: var(--muted);
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
    .container {
      max-width: 1020px;
      margin: 14px auto 60px;
      padding: 0 20px;
      font-size: calc(16px * var(--font-scale));
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px 28px;
      margin-bottom: 22px;
      box-shadow: 0 1px 4px rgba(0,0,0,0.08);
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 10px;
      margin-bottom: 14px;
    }
    .card-header h2 { margin: 0; font-size: 1.12em; color: var(--primary); }
    .badges { display: flex; gap: 6px; flex-wrap: wrap; }
    .badge { font-size: 0.72em; font-weight: 600; padding: 3px 10px; border-radius: 999px; }
    .badge.domain { background: var(--primary-soft); color: var(--primary); }
    .badge.type { background: var(--surface-alt); border: 1px solid var(--border); color: var(--muted); }
    .badge.ans { background: var(--green-bg); border: 1px solid var(--green-bd); color: var(--green); }
    .q-zh { font-size: 1.04em; font-weight: 500; white-space: pre-line; margin-bottom: 12px; }
    .en-orig { font-size: 0.88em; color: var(--muted); margin-bottom: 14px; }
    .en-orig summary { cursor: pointer; font-weight: 600; }
    .q-en { margin-top: 6px; padding: 12px 14px; background: var(--surface-alt); border: 1px solid var(--border); border-radius: 8px; white-space: pre-line; color: var(--text); }
    .opts { list-style: none; padding: 0; margin: 14px 0 18px; display: flex; flex-direction: column; gap: 10px; }
    .opt { border: 1px solid var(--border); border-radius: 9px; padding: 12px 15px; background: var(--surface-alt); }
    .opt.correct { background: var(--green-bg); border-color: var(--green-bd); }
    .opt-head { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; }
    .opt-letter { font-weight: 800; }
    .opt-zh { font-weight: 500; flex: 1; }
    .ans-badge { background: var(--green); color: #fff; font-size: 0.7em; font-weight: 700; padding: 2px 8px; border-radius: 999px; }
    [data-theme="dark"] .ans-badge { color: #052e16; }
    .opt-en { font-size: 0.86em; color: var(--muted); margin-top: 4px; }
    .opt-fb { font-size: 0.88em; color: var(--text); margin-top: 8px; padding-top: 8px; border-top: 1px dashed var(--border); }
    .exp-box { background: var(--primary-soft); border: 1px solid var(--primary-bd); border-radius: 10px; padding: 16px 18px; margin-bottom: 16px; }
    .exp-box h3 { margin: 0 0 8px; font-size: 0.98em; color: var(--primary); }
    .exp-box p { margin: 0; white-space: pre-line; font-size: 0.94em; }
    .ai-box { background: var(--ai-bg); border: 1.5px solid var(--ai-bd); border-radius: 10px; padding: 18px 20px; }
    .ai-box h3 { margin: 0 0 10px; font-size: 0.98em; color: var(--ai-accent); }
    .ai-kp { margin: 0 0 12px; font-size: 0.94em; }
    .ai-op-title { font-size: 0.92em; margin-bottom: 6px; }
    .ai-op-list { margin: 0; padding-left: 20px; font-size: 0.91em; display: flex; flex-direction: column; gap: 6px; }
    .ai-corr { color: var(--green); font-weight: 700; font-size: 0.84em; }
    @media print {
      .topbar, .summary-bar { display: none; }
      body { background: #fff; color: #000; }
      .card { box-shadow: none; break-inside: avoid; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <h1>📖 MLA-C02 中文解析與 AI 簡述講義</h1>
    <div class="topbar-controls">
      <select id="exam-select" aria-label="選擇試卷"></select>
      <select id="domain-select" aria-label="篩選領域">
        <option value="all">全部領域</option>
        <option value="Domain 1">Domain 1: 資料準備</option>
        <option value="Domain 2">Domain 2: 模型與 FM 開發</option>
        <option value="Domain 3">Domain 3: 部署與編排</option>
        <option value="Domain 4">Domain 4: 維運、監控與安全</option>
      </select>
      <input type="search" id="search-input" placeholder="搜尋關鍵字 (中/英)..." />
      <div class="font-control" role="group" aria-label="調整字體大小">
        <button id="btn-font-dec" class="font-btn" title="縮小字體">A-</button>
        <input type="range" id="font-slider" class="font-slider" min="85" max="170" step="5" value="115" aria-label="字體大小滑桿" />
        <button id="btn-font-inc" class="font-btn" title="放大字體">A+</button>
        <button id="btn-font-reset" class="font-pct" title="重設為預設大小 (115%)">115%</button>
      </div>
      <button id="btn-theme" class="btn">🌙 深色</button>
      <button class="btn" onclick="window.print()">🖨 列印 / PDF</button>
      <a class="btn btn-orange" href="index.html">🎯 互動問答網頁</a>
    </div>
  </header>

  <div class="summary-bar">
    <span id="status-text">載入中...</span>
    <span>支援即時搜尋、深色模式與字體大小調整</span>
  </div>

  <main class="container" id="cards"></main>

  <script src="questions_data.js"></script>
  <script>
    (() => {
      const PREFS_KEY = "mla_c02_ui_prefs_v1";
      const DEFAULT_FONT_PCT = 115;
      const exams = window.MLA_EXAMS || [];
      const $ = (id) => document.getElementById(id);

      const prefs = {
        theme: window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
        fontPct: DEFAULT_FONT_PCT,
        lang: "both",
      };

      function loadPrefs() {
        try {
          const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || "null");
          if (saved) {
            if (saved.theme === "dark" || saved.theme === "light") prefs.theme = saved.theme;
            if (typeof saved.fontPct === "number") prefs.fontPct = Math.min(170, Math.max(85, saved.fontPct));
            if (saved.lang) prefs.lang = saved.lang;
          }
        } catch (_) {}
        applyPrefs();
      }

      function savePrefs() {
        try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (_) {}
      }

      function applyPrefs() {
        document.documentElement.setAttribute("data-theme", prefs.theme);
        document.documentElement.style.setProperty("--font-scale", (prefs.fontPct / 100).toFixed(2));
        $("font-slider").value = prefs.fontPct;
        $("btn-font-reset").textContent = prefs.fontPct + "%";
        $("btn-theme").textContent = prefs.theme === "dark" ? "☀️ 淺色" : "🌙 深色";
      }

      function setFontPct(next) {
        prefs.fontPct = Math.min(170, Math.max(85, Math.round(next / 5) * 5));
        applyPrefs();
        savePrefs();
      }

      function esc(str) {
        return String(str || "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      // Populate exam dropdown
      const examSel = $("exam-select");
      exams.forEach((ex) => {
        const opt = document.createElement("option");
        opt.value = ex.id;
        opt.textContent = ex.title;
        examSel.appendChild(opt);
      });
      const allOpt = document.createElement("option");
      allOpt.value = "all";
      allOpt.textContent = `全部 4 回 (${exams.reduce((s, e) => s + e.questions.length, 0)} 題)`;
      examSel.appendChild(allOpt);

      const urlExam = new URLSearchParams(window.location.search).get("exam");
      if (urlExam && (urlExam === "all" || exams.some((e) => e.id === urlExam))) {
        examSel.value = urlExam;
      }

      function render() {
        const exId = examSel.value;
        const dom = $("domain-select").value;
        const kw = $("search-input").value.trim().toLowerCase();

        const targetExams = exId === "all" ? exams : exams.filter((e) => e.id === exId);
        const list = [];
        targetExams.forEach((ex) => {
          ex.questions.forEach((q) => {
            if (dom !== "all" && !q.domain.startsWith(dom)) return;
            if (kw) {
              const hay = [
                ex.shortTitle, `q${q.id}`, q.question, q.question_zh, q.explanation_zh,
                q.ai_summary?.key_points,
                ...q.options.map((o) => o.text + " " + o.text_zh),
              ].join(" ").toLowerCase();
              if (!hay.includes(kw)) return;
            }
            list.push({ examTitle: ex.shortTitle, q });
          });
        });

        $("status-text").textContent = `目前顯示：${list.length} 題`;

        const html = list.map(({ examTitle, q }) => {
          const qtype = q.select_count > 1 ? `複選題 (選 ${q.select_count} 項)` : "單選題";
          const ansStr = q.correct_answers.join(", ");
          const optsHtml = q.options.map((o) => `
            <li class="opt ${o.is_correct ? "correct" : ""}">
              <div class="opt-head">
                <span class="opt-letter">${esc(o.letter)}.</span>
                <span class="opt-zh">${esc(o.text_zh)}</span>
                ${o.is_correct ? '<span class="ans-badge">✓ 正確答案</span>' : ""}
              </div>
              <div class="opt-en">${esc(o.text)}</div>
              <div class="opt-fb"><strong>回饋：</strong>${esc(o.feedback_zh)}</div>
            </li>`).join("");

          const aiOpts = (q.ai_summary?.options_purpose || []).map((op) => {
            const corr = q.correct_answers.includes(op.letter) ? '<span class="ai-corr">[正解]</span> ' : "";
            return `<li><strong>${esc(op.letter)}.</strong> ${corr}${esc(op.purpose)}</li>`;
          }).join("");

          return `
            <article class="card">
              <div class="card-header">
                <h2>${esc(examTitle)} · 第 ${q.id} 題</h2>
                <div class="badges">
                  <span class="badge domain">${esc(q.domain)}</span>
                  <span class="badge type">${qtype}</span>
                  <span class="badge ans">正解：${esc(ansStr)}</span>
                </div>
              </div>
              <div class="q-zh">${esc(q.question_zh)}</div>
              <details class="en-orig"><summary>展開英文原題</summary><div class="q-en">${esc(q.question)}</div></details>
              <ul class="opts">${optsHtml}</ul>
              <div class="exp-box">
                <h3>📘 中文解析</h3>
                <p>${esc(q.explanation_zh)}</p>
              </div>
              <div class="ai-box">
                <h3>✨ AI 簡述：題目重點與各選項用途</h3>
                <p class="ai-kp"><strong>🎯 題目重點：</strong>${esc(q.ai_summary?.key_points)}</p>
                <div class="ai-op-title"><strong>🔍 各選項用途：</strong></div>
                <ul class="ai-op-list">${aiOpts}</ul>
              </div>
            </article>`;
        }).join("");

        $("cards").innerHTML = html || '<div class="card" style="text-align:center">沒有符合條件的題目。</div>';
      }

      $("btn-font-dec").addEventListener("click", () => setFontPct(prefs.fontPct - 10));
      $("btn-font-inc").addEventListener("click", () => setFontPct(prefs.fontPct + 10));
      $("btn-font-reset").addEventListener("click", () => setFontPct(DEFAULT_FONT_PCT));
      $("font-slider").addEventListener("input", (e) => setFontPct(Number(e.target.value)));
      $("btn-theme").addEventListener("click", () => {
        prefs.theme = prefs.theme === "dark" ? "light" : "dark";
        applyPrefs();
        savePrefs();
      });

      examSel.addEventListener("change", render);
      $("domain-select").addEventListener("change", render);
      $("search-input").addEventListener("input", render);

      loadPrefs();
      render();
    })();
  </script>
</body>
</html>
"""
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(page)
    print(f"Wrote {out_path}")


if __name__ == "__main__":
    exams = [load_exam(spec) for spec in EXAM_SPECS]
    write_questions_js(exams)
    for spec, exam in zip(EXAM_SPECS, exams):
        write_markdown_guide(exam, spec["md_file"])
    write_html_guide()
    print(f"All outputs built successfully! Total exams: {len(exams)}, total questions: {sum(len(e['questions']) for e in exams)}")
