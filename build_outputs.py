#!/usr/bin/env python3
import html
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


def normalize_domain(raw):
    for prefix, full in DOMAIN_NORMALIZE.items():
        if raw.startswith(prefix):
            return full
    return raw


def load_and_merge():
    with open(os.path.join(DATA_DIR, "questions_en.json"), "r", encoding="utf-8") as f:
        en_list = json.load(f)

    zh_by_id = {}
    for b in range(1, 6):
        path = os.path.join(DATA_DIR, f"batch_{b}_zh.json")
        with open(path, "r", encoding="utf-8") as f:
            batch = json.load(f)
        for item in batch:
            zh_by_id[item["id"]] = item

    assert len(zh_by_id) == len(en_list) == 65, f"Expected 65 items, got en={len(en_list)}, zh={len(zh_by_id)}"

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

    return merged


def write_questions_js(questions):
    out_path = os.path.join(BASE_DIR, "questions_data.js")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("// Auto-generated MLA-C02 Practice Exam Bilingual Dataset (65 Questions)\n")
        f.write("window.MLA_QUESTIONS = ")
        json.dump(questions, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print(f"Wrote {out_path}")


def write_markdown_guide(questions):
    out_path = os.path.join(BASE_DIR, "MLA-C02_中文解析與AI簡述.md")
    lines = [
        "# AWS Certified Machine Learning Engineer Associate (MLA-C02) 模擬考題中文解析與 AI 簡述",
        "",
        "> 本文件收錄 MLA-C02 全真模擬考 65 題之完整繁體中文翻譯、正確答案、官方解析翻譯，以及每題專屬的 **AI 簡述（題目重點與各選項用途）**。",
        "",
        "## 領域分布總覽",
        "",
        "| 領域 (Content Domain) | 題數 |",
        "| --- | ---: |",
        "| Domain 1: Data Preparation for ML and AI（資料準備） | 18 |",
        "| Domain 2: ML Model and Foundation Model (FM) Development（模型與基礎模型開發） | 16 |",
        "| Domain 3: Deployment and Orchestration of ML and AI Workflows（部署與工作流程編排） | 16 |",
        "| Domain 4: Operating, Monitoring, and Securing ML and AI Solutions（維運、監控與安全） | 15 |",
        "| **總計** | **65** |",
        "",
        "---",
        "",
    ]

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
        lines.append(f"### 正確答案與中文解析")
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


def write_html_guide(questions):
    out_path = os.path.join(BASE_DIR, "study_guide_zh.html")
    cards_html = []
    for q in questions:
        qtype_zh = f"複選題 (選 {q['select_count']} 項)" if q["select_count"] > 1 else "單選題"
        ans_str = ", ".join(q["correct_answers"])

        opts_html = []
        for o in q["options"]:
            cls = "opt correct" if o["is_correct"] else "opt"
            badge = '<span class="ans-badge">✓ 正確答案</span>' if o["is_correct"] else ""
            opts_html.append(
                f"""<li class="{cls}">
                  <div class="opt-head"><span class="opt-letter">{o['letter']}.</span><span class="opt-zh">{html.escape(o['text_zh'])}</span>{badge}</div>
                  <div class="opt-en">{html.escape(o['text'])}</div>
                  <div class="opt-fb"><strong>回饋：</strong>{html.escape(o['feedback_zh'])}</div>
                </li>"""
            )

        ai_opts_html = []
        for op in q["ai_summary"]["options_purpose"]:
            corr = '<span class="ai-corr">[正解]</span> ' if op["letter"] in q["correct_answers"] else ""
            ai_opts_html.append(
                f"<li><strong>{op['letter']}.</strong> {corr}{html.escape(op['purpose'])}</li>"
            )

        cards_html.append(
            f"""<article class="card" id="q-{q['id']}" data-domain="{html.escape(q['domain'])}">
              <div class="card-header">
                <h2>第 {q['id']} 題</h2>
                <div class="badges">
                  <span class="badge domain">{html.escape(q['domain'])}</span>
                  <span class="badge type">{qtype_zh}</span>
                  <span class="badge ans">正解：{ans_str}</span>
                </div>
              </div>
              <div class="q-zh">{html.escape(q['question_zh'])}</div>
              <details class="en-orig"><summary>展開英文原題</summary><div class="q-en">{html.escape(q['question'])}</div></details>
              <ul class="opts">{"".join(opts_html)}</ul>
              <div class="exp-box">
                <h3>📘 中文解析</h3>
                <p>{html.escape(q['explanation_zh'])}</p>
              </div>
              <div class="ai-box">
                <h3>✨ AI 簡述：題目重點與各選項用途</h3>
                <p class="ai-kp"><strong>🎯 題目重點：</strong>{html.escape(q['ai_summary']['key_points'])}</p>
                <div class="ai-op-title"><strong>🔍 各選項用途：</strong></div>
                <ul class="ai-op-list">{"".join(ai_opts_html)}</ul>
              </div>
            </article>"""
        )

    page = f"""<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MLA-C02 完整中文解析與 AI 簡述講義 (65 題)</title>
  <style>
    :root {{
      --bg: #f3f4f6; --surface: #fff; --border: #e5e7eb; --text: #111827; --muted: #6b7280;
      --primary: #2563eb; --green: #15803d; --green-bg: #f0fdf4; --green-bd: #86efac;
      --ai-bg: linear-gradient(135deg, #f5f3ff 0%, #eff6ff 100%); --ai-bd: #c4b5fd; --ai-accent: #6d28d9;
    }}
    * {{ box-sizing: border-box; }}
    body {{ margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans TC", "PingFang TC", sans-serif; background: var(--bg); color: var(--text); line-height: 1.7; }}
    .topbar {{ position: sticky; top: 0; z-index: 20; background: #232f3e; color: #fff; padding: 12px 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }}
    .topbar h1 {{ margin: 0; font-size: 1.05rem; }}
    .topbar-controls {{ display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }}
    .topbar input, .topbar select {{ padding: 6px 10px; border-radius: 6px; border: 1px solid #475569; background: #0f172a; color: #fff; font-size: 0.85rem; }}
    .btn {{ padding: 6px 12px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.3); background: transparent; color: #fff; text-decoration: none; font-size: 0.85rem; font-weight: 600; cursor: pointer; }}
    .btn-orange {{ background: #ff9900; color: #111827; border-color: #ff9900; }}
    .container {{ max-width: 960px; margin: 24px auto; padding: 0 18px 60px; }}
    .card {{ background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 24px 26px; margin-bottom: 22px; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }}
    .card-header {{ display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; border-bottom: 1px solid var(--border); padding-bottom: 10px; margin-bottom: 14px; }}
    .card-header h2 {{ margin: 0; font-size: 1.15rem; color: var(--primary); }}
    .badges {{ display: flex; gap: 6px; flex-wrap: wrap; }}
    .badge {{ font-size: 0.75rem; font-weight: 600; padding: 3px 10px; border-radius: 999px; }}
    .badge.domain {{ background: #eff6ff; color: #1d4ed8; }}
    .badge.type {{ background: #f3f4f6; color: #4b5563; }}
    .badge.ans {{ background: #dcfce7; color: #15803d; }}
    .q-zh {{ font-size: 1.04rem; font-weight: 500; white-space: pre-line; margin-bottom: 10px; }}
    .en-orig {{ font-size: 0.88rem; color: var(--muted); margin-bottom: 14px; }}
    .en-orig summary {{ cursor: pointer; font-weight: 600; }}
    .q-en {{ margin-top: 6px; padding: 10px 12px; background: #f9fafb; border-radius: 8px; white-space: pre-line; }}
    .opts {{ list-style: none; padding: 0; margin: 14px 0 18px; display: flex; flex-direction: column; gap: 10px; }}
    .opt {{ border: 1px solid var(--border); border-radius: 8px; padding: 10px 14px; background: #f9fafb; }}
    .opt.correct {{ background: var(--green-bg); border-color: var(--green-bd); }}
    .opt-head {{ display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; }}
    .opt-letter {{ font-weight: 800; }}
    .opt-zh {{ font-weight: 500; flex: 1; }}
    .ans-badge {{ background: var(--green); color: #fff; font-size: 0.72rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; }}
    .opt-en {{ font-size: 0.85rem; color: var(--muted); margin-top: 3px; }}
    .opt-fb {{ font-size: 0.87rem; color: #374151; margin-top: 6px; padding-top: 6px; border-top: 1px dashed #d1d5db; }}
    .exp-box {{ background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 10px; padding: 14px 16px; margin-bottom: 16px; }}
    .exp-box h3 {{ margin: 0 0 8px; font-size: 0.98rem; color: #1e40af; }}
    .exp-box p {{ margin: 0; white-space: pre-line; font-size: 0.94rem; }}
    .ai-box {{ background: var(--ai-bg); border: 1.5px solid var(--ai-bd); border-radius: 10px; padding: 16px 18px; }}
    .ai-box h3 {{ margin: 0 0 10px; font-size: 0.98rem; color: var(--ai-accent); }}
    .ai-kp {{ margin: 0 0 10px; font-size: 0.94rem; }}
    .ai-op-title {{ font-size: 0.92rem; margin-bottom: 6px; }}
    .ai-op-list {{ margin: 0; padding-left: 18px; font-size: 0.91rem; display: flex; flex-direction: column; gap: 5px; }}
    .ai-corr {{ color: var(--green); font-weight: 700; font-size: 0.82rem; }}
    @media print {{
      .topbar {{ display: none; }}
      body {{ background: #fff; }}
      .card {{ box-shadow: none; break-inside: avoid; }}
    }}
  </style>
</head>
<body>
  <header class="topbar">
    <h1>📖 MLA-C02 完整中文解析與 AI 簡述講義 (65 題)</h1>
    <div class="topbar-controls">
      <input type="search" id="search" placeholder="搜尋關鍵字..." />
      <select id="domain">
        <option value="all">全部領域 (65)</option>
        <option value="Domain 1">Domain 1: 資料準備 (18)</option>
        <option value="Domain 2">Domain 2: 模型與 FM 開發 (16)</option>
        <option value="Domain 3">Domain 3: 部署與編排 (16)</option>
        <option value="Domain 4">Domain 4: 維運、監控與安全 (15)</option>
      </select>
      <button class="btn" onclick="window.print()">🖨 列印 / 存成 PDF</button>
      <a class="btn btn-orange" href="index.html">🎯 返回互動問答網頁</a>
    </div>
  </header>
  <main class="container" id="cards">
    {"".join(cards_html)}
  </main>
  <script>
    const searchEl = document.getElementById('search');
    const domainEl = document.getElementById('domain');
    const cards = Array.from(document.querySelectorAll('.card'));
    function filter() {{
      const kw = searchEl.value.trim().toLowerCase();
      const dom = domainEl.value;
      cards.forEach(c => {{
        const domOk = dom === 'all' || c.dataset.domain.startsWith(dom);
        const kwOk = !kw || c.textContent.toLowerCase().includes(kw);
        c.style.display = (domOk && kwOk) ? '' : 'none';
      }});
    }}
    searchEl.addEventListener('input', filter);
    domainEl.addEventListener('change', filter);
  </script>
</body>
</html>
"""
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(page)
    print(f"Wrote {out_path}")


if __name__ == "__main__":
    merged = load_and_merge()
    write_questions_js(merged)
    write_markdown_guide(merged)
    write_html_guide(merged)
    print("All outputs built successfully!")
