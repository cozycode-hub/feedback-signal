export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // ---------- HOME (nice demo UI) ----------
    if (url.pathname === "/") {
      return new Response(
`<!doctype html>
<html>
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>Feedback Signal → Decision</title>
  <style>
    :root{
      --bg:#0b0f1a;
      --muted:#9ca3af;
      --text:#e5e7eb;
      --border:rgba(255,255,255,.10);
      --accent:#60a5fa;
      --good:#34d399;
      --bad:#fb7185;
      --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
    }
    *{box-sizing:border-box}
    body{
      margin:0;
      font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial;
      background:
        radial-gradient(1200px 600px at 20% 0%, rgba(96,165,250,.15), transparent 60%),
        radial-gradient(900px 500px at 80% 10%, rgba(52,211,153,.12), transparent 55%),
        var(--bg);
      color:var(--text);
    }
    .wrap{max-width:1100px;margin:42px auto;padding:0 16px}
    .top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:18px}
    h1{font-size:22px;margin:0 0 6px}
    .sub{color:var(--muted);font-size:13px;line-height:1.4;max-width:760px}
    .badge{
      display:inline-flex;align-items:center;gap:8px;
      border:1px solid var(--border);
      background:rgba(255,255,255,.03);
      padding:8px 10px;border-radius:999px;
      color:var(--muted);font-size:12px;white-space:nowrap;
    }
    .grid{display:grid;grid-template-columns: 1fr;gap:16px}
    @media(min-width: 900px){ .grid{grid-template-columns: 1.05fr .95fr} }
    .card{
      border:1px solid var(--border);
      background:rgba(17,24,39,.82);
      backdrop-filter: blur(8px);
      border-radius:16px;
      padding:16px;
      box-shadow: 0 10px 25px rgba(0,0,0,.25);
    }
    .card h2{font-size:14px;margin:0 0 10px;color:#f3f4f6}
    label{display:block;color:var(--muted);font-size:12px;margin:10px 0 6px}
    select, textarea{
      width:100%;
      padding:11px 12px;
      border-radius:12px;
      border:1px solid var(--border);
      background:rgba(0,0,0,.25);
      color:var(--text);
      outline:none;
    }
    textarea{min-height:120px;resize:vertical}
    .row{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}
    button{
      border:1px solid var(--border);
      background:rgba(255,255,255,.06);
      color:var(--text);
      padding:10px 12px;
      border-radius:12px;
      cursor:pointer;
      font-weight:600;
      transition: transform .04s ease, background .15s ease;
    }
    button:hover{background:rgba(255,255,255,.10)}
    button:active{transform: translateY(1px)}
    .primary{
      background: linear-gradient(135deg, rgba(96,165,250,.9), rgba(59,130,246,.75));
      border-color: rgba(96,165,250,.35);
      color:#08101f;
    }
    .primary:hover{background: linear-gradient(135deg, rgba(96,165,250,1), rgba(59,130,246,.85))}
    .pill{
      display:inline-flex;align-items:center;
      padding:6px 10px;border-radius:999px;
      border:1px solid var(--border);
      background:rgba(255,255,255,.04);
      font-size:12px;color:var(--muted);
      gap:8px;
    }
    .status{margin-left:auto}
    .status.ok{color:var(--good)}
    .status.err{color:var(--bad)}
    .kpi{
      display:grid;grid-template-columns: repeat(3, minmax(0,1fr));
      gap:10px;margin-top:10px
    }
    .mini{
      border:1px solid var(--border);
      background:rgba(0,0,0,.18);
      border-radius:14px;padding:10px;
    }
    .mini .t{color:var(--muted);font-size:11px;margin-bottom:6px}
    .mini .v{font-size:16px;font-weight:700}
    .themes{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
    .themeTag{
      border:1px solid var(--border);
      background:rgba(255,255,255,.05);
      border-radius:999px;
      padding:6px 10px;
      font-size:12px;color:#d1d5db;
    }
    .hint{color:var(--muted);font-size:12px;margin-top:10px}
    .json{
      font-family: var(--mono);
      font-size:12px;
      line-height:1.5;
      background:rgba(0,0,0,.35);
      border:1px solid var(--border);
      border-radius:14px;
      padding:12px;
      overflow:auto;
      min-height: 220px;
      white-space: pre;
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="top">
      <div>
        <h1>Feedback Signal → Decision</h1>
        <div class="sub">
          Mock multi-source feedback intake (Support, Discord, GitHub, Email, X/Twitter) aggregated in D1 and analyzed into themes, urgency, sentiment, and a recommendation.
        </div>
      </div>
      <div class="badge"><span>Deployed on</span><strong>Cloudflare Workers</strong></div>
    </div>

    <div class="grid">
      <div class="card">
        <h2>Submit feedback</h2>
        <label>Source</label>
        <select id="source">
          <option>Customer Support</option>
          <option>Discord</option>
          <option>GitHub</option>
          <option>Email</option>
          <option>X / Twitter</option>
          <option>Community Forum</option>
        </select>

        <label>Feedback text</label>
        <textarea id="text" placeholder="Example: Urgent bug — login broken after the latest deploy. Users are blocked."></textarea>

        <div class="row">
          <button class="primary" id="submit">Submit</button>
          <button id="refresh">Refresh analysis</button>
          <span class="pill status" id="status">Ready</span>
        </div>

        <div class="hint">Tip: submit 5–10 items from different sources, then refresh analysis.</div>
      </div>

      <div class="card">
        <h2>Aggregated analysis</h2>

        <div class="kpi">
          <div class="mini">
            <div class="t">Recommendation</div>
            <div class="v" id="rec">—</div>
          </div>
          <div class="mini">
            <div class="t">Urgency score</div>
            <div class="v" id="urg">—</div>
          </div>
          <div class="mini">
            <div class="t">Sentiment</div>
            <div class="v" id="sent">—</div>
          </div>
        </div>

        <div class="hint">Top themes</div>
        <div class="themes" id="themes"></div>

        <div class="hint">Raw JSON</div>
        <pre class="json" id="analysis">{}</pre>
      </div>
    </div>
  </div>

<script>
const statusEl = document.getElementById('status');
const analysisEl = document.getElementById('analysis');
const themesEl = document.getElementById('themes');
const recEl = document.getElementById('rec');
const urgEl = document.getElementById('urg');
const sentEl = document.getElementById('sent');

function setStatus(text, kind){
  statusEl.textContent = text;
  statusEl.className = "pill status " + (kind || "");
}

async function refresh(){
  try{
    setStatus("Loading…");
    const res = await fetch("/analyze");
    const txt = await res.text();
    analysisEl.textContent = txt;

    let data = {};
    try { data = JSON.parse(txt); } catch(e) {}

    recEl.textContent = data.recommendation || "—";
    urgEl.textContent = (data.urgencyScore ?? "—");
    sentEl.textContent = data.sentiment || "—";

    themesEl.innerHTML = "";
    (data.topThemes || []).forEach(t => {
      const tag = document.createElement("div");
      tag.className = "themeTag";
      tag.textContent = t;
      themesEl.appendChild(tag);
    });

    setStatus("Updated", "ok");
  } catch (e){
    setStatus("Error loading analysis", "err");
  }
}

async function submitFeedback(){
  try{
    setStatus("Submitting…");
    const payload = {
      source: document.getElementById("source").value,
      text: document.getElementById("text").value
    };

    const res = await fetch("/ingest", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(payload)
    });

    if(!res.ok){
      const t = await res.text();
      setStatus("Submit failed", "err");
      analysisEl.textContent = t;
      return;
    }

    document.getElementById("text").value = "";
    setStatus("Submitted", "ok");
    await refresh();
  } catch(e){
    setStatus("Submit error", "err");
  }
}

document.getElementById("submit").onclick = submitFeedback;
document.getElementById("refresh").onclick = refresh;
refresh();
</script>
</body>
</html>`,
        { headers: { "Content-Type": "text/html; charset=utf-8" } }
      );
    }

    // ---------- INGEST FEEDBACK ----------
    if (url.pathname === "/ingest" && request.method === "POST") {
      try {
        const body = await request.json();
        const text = body.text?.trim();
        const source = (body.source || "Unknown").toString();

        if (!text) {
          return new Response("Missing feedback text", { status: 400 });
        }

        if (!env.DB) {
          return new Response("D1 binding missing: expected env.DB", { status: 500 });
        }

        await env.DB.prepare(
          "INSERT INTO feedback (id, source, text, created_at) VALUES (?, ?, ?, ?)"
        )
          .bind(crypto.randomUUID(), source, text, Date.now())
          .run();

        return new Response(JSON.stringify({ status: "stored" }), {
          headers: { "Content-Type": "application/json" }
        });
      } catch (e) {
        return new Response(`Ingest error: ${e?.message || e}`, { status: 500 });
      }
    }

    // ---------- ANALYZE AGGREGATED FEEDBACK ----------
    if (url.pathname === "/analyze") {
      try {
        if (!env.DB) {
          return new Response(
            JSON.stringify({ error: "D1 binding missing: expected env.DB" }, null, 2),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }

        const result = await env.DB.prepare(
          "SELECT text FROM feedback ORDER BY created_at DESC LIMIT 50"
        ).all();

        const rows = result.results || [];

        // ----- Themes (keyword frequency) -----
        const keywordCounts = {};
        for (const r of rows) {
          const t = (r.text || "").toLowerCase();
          t.split(/\W+/).forEach(w => {
            if (w.length > 4) keywordCounts[w] = (keywordCounts[w] || 0) + 1;
          });
        }

        const topThemes = Object.entries(keywordCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([k, v]) => `${k} (${v})`);

        // ----- Sentiment (simple heuristic) -----
        let negativeHits = 0;
        for (const r of rows) {
          const t = (r.text || "").toLowerCase();
          if (
            t.includes("bad") ||
            t.includes("confusing") ||
            t.includes("problem") ||
            t.includes("broken") ||
            t.includes("hate") ||
            t.includes("frustrating") ||
            t.includes("issue") ||
            t.includes("error") ||
            t.includes("crash")
          ) {
            negativeHits += 1;
          }
        }
        const sentiment = negativeHits > rows.length / 2 ? "Negative" : "Mixed / Neutral";

        // ----- Urgency (weighted + max-aware) -----
        let urgencyWeightSum = 0;
        let maxUrgencyWeight = 0;

        for (const r of rows) {
          const t = (r.text || "").toLowerCase();
          let w = 0;

          if (t.includes("urgent") || t.includes("asap") || t.includes("blocking") || t.includes("blocker")) {
            w = Math.max(w, 3);
          }

          if (t.includes("login") || t.includes("payment") || t.includes("billing") || t.includes("crash") || t.includes("broken") || t.includes("error") || t.includes("bug")) {
            w = Math.max(w, 2);
          }

          if (t.includes("slow") || t.includes("timeout") || t.includes("performance")) {
            w = Math.max(w, 1);
          }

          urgencyWeightSum += w;
          if (w > maxUrgencyWeight) maxUrgencyWeight = w;
        }

        const n = Math.max(rows.length, 1);
        const avgUrgency = Math.round((urgencyWeightSum / (n * 3)) * 100);
        const maxUrgency = Math.round((maxUrgencyWeight / 3) * 100);
        const urgencyScore = Math.max(avgUrgency, maxUrgency);

        // ----- Recommendation -----
        let recommendation = "Later";
        if (urgencyScore >= 70) recommendation = "Now";
        else if (urgencyScore >= 40) recommendation = "Next";

        return new Response(
          JSON.stringify(
            {
              feedbackCount: rows.length,
              topThemes,
              urgencyScore,
              sentiment,
              recommendation,
              explanation: [
                "Themes extracted via keyword frequency",
                "Urgency inferred from weighted signals and max severity",
                "Recommendation based on aggregated urgency"
              ]
            },
            null,
            2
          ),
          { headers: { "Content-Type": "application/json" } }
        );
      } catch (e) {
        return new Response(
          JSON.stringify({ error: `Analyze error: ${e?.message || e}` }, null, 2),
          { status: 500, headers: { "Content-Type": "application/json" } }
        );
      }
    }

    return new Response("Not found", { status: 404 });
  }
};
