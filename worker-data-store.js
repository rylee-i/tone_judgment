/**
 * 声调判断 · 数据收集 Worker（Cloudflare，无需飞书、无需后端服务器）
 *
 * 功能：
 *   POST /            被试页面把 CSV 传上来（带口令校验）→ 存进 KV
 *   GET  /?token=xxx  主试后台：列出所有被试记录，单条下载
 *   GET  /all?token=xxx  合并所有被试的 CSV（所有行拼成一个文件，方便丢进 R）
 *   GET  /csv/<key>?token=xxx  下载单条
 *
 * 部署（全在网页上完成）：
 *   1. dash.cloudflare.com → Workers & Pages → Create → Worker，把本文件全文粘进去，Deploy
 *   2. 该 Worker → Settings → Variables and Secrets，加两个变量：
 *        DATA          （类型选 KV Namespace，先建一个 KV 命名空间，名字随意，比如 tonejudge_store）
 *        ADMIN_TOKEN   （类型选 Secret，自己编一个长口令，比如 TJ2026x7Kq）
 *   3. 记下 Worker 地址 https://xxx.workers.dev
 *   4. 把地址填进 index.html 里 UPLOAD.url，把同一个口令填进 UPLOAD.token，重新发布网页
 *   5. 打开 https://xxx.workers.dev/?token=你的ADMIN_TOKEN 就能看到后台
 */

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400"
};

const PREFIX = "rec:";

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ "Content-Type": "application/json;charset=utf-8" }, CORS)
  });
}

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

async function saveRecord(env, body) {
  const now = Date.now();
  const pid = String(body.pid || "").trim() || "unknown";
  const key = PREFIX + String(now) + ":" + pid;
  const rec = {
    pid: pid,
    initials: String(body.initials || ""),
    listName: String(body.listName || ""),
    nTrials: Number(body.nTrials) || 0,
    startedAt: String(body.startedAt || ""),
    endedAt: String(body.endedAt || ""),
    filename: String(body.filename || (pid + "_tonejudge.csv")),
    csv: String(body.csv || ""),
    bytes: new Blob([String(body.csv || "")]).size,
    received: new Date(now).toISOString(),
    ua: String(body.ua || "")
  };
  await env.DATA.put(key, JSON.stringify(rec));
  return { key: key, bytes: rec.bytes };
}

async function listRecords(env) {
  const out = [];
  let cursor = undefined;
  for (let i = 0; i < 6; i++) {
    const page = await env.DATA.list({ prefix: PREFIX, cursor: cursor, limit: 1000 });
    for (const k of page.keys) {
      const v = await env.DATA.get(k.name);
      if (!v) continue;
      try {
        const o = JSON.parse(v);
        o.key = k.name;
        o.csv = "";                 // 列表页不传正文，省带宽
        out.push(o);
      } catch (e) {}
    }
    if (page.list_complete) break;
    cursor = page.cursor;
  }
  out.sort((a, b) => String(b.key).localeCompare(String(a.key)));   // 新的在前
  return out;
}

async function adminPage(env, token) {
  if (!env.ADMIN_TOKEN || token !== env.ADMIN_TOKEN) {
    return new Response("口令不对，或没有设置 ADMIN_TOKEN。", {
      status: 403, headers: { "Content-Type": "text/plain;charset=utf-8" }
    });
  }
  const recs = await listRecords(env);
  const total = recs.reduce((s, r) => s + (r.bytes || 0), 0);
  const rows = recs.map(r => {
    const kb = ((r.bytes || 0) / 1024).toFixed(1);
    const good = r.nTrials >= 500 ? "" : ' style="background:#fff4f0"';
    return '<tr' + good + '>' +
      '<td>' + esc(r.pid) + '</td>' +
      '<td>' + esc(r.initials) + '</td>' +
      '<td>' + esc(r.listName) + '</td>' +
      '<td>' + esc(r.nTrials) + '</td>' +
      '<td>' + esc(r.startedAt) + '</td>' +
      '<td>' + esc(r.endedAt) + '</td>' +
      '<td>' + kb + ' KB</td>' +
      '<td><a href="/csv/' + encodeURIComponent(r.key) + '?token=' + encodeURIComponent(token) + '">下载</a></td>' +
    '</tr>';
  }).join("");

  const html = `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>声调判断 · 数据后台</title>
<style>
 body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;margin:24px;color:#222}
 h1{font-size:20px;margin:0 0 6px}
 p.meta{color:#666;font-size:13px;margin:0 0 16px}
 table{border-collapse:collapse;width:100%;font-size:13px}
 th,td{border:1px solid #e3e3e3;padding:7px 9px;text-align:left}
 th{background:#f7f8fa;font-weight:600}
 tr:hover td{background:#fafcff}
 a{color:#2f6fed}
 .bar{margin:0 0 16px}
 .btn{display:inline-block;padding:9px 16px;background:#2f6fed;color:#fff;border-radius:8px;text-decoration:none;font-size:14px}
 .btn.ghost{background:#fff;color:#2f6fed;border:1px solid #c7d8ff}
 .tip{margin-top:14px;color:#888;font-size:12px;line-height:1.7}
</style></head><body>
<h1>声调判断 · 数据后台</h1>
<p class="meta">共 ${recs.length} 份数据，合计 ${(total / 1024 / 1024).toFixed(2)} MB。新建的记录在最上面；试次不足 500 的行标了浅橙底色。</p>
<div class="bar">
  <a class="btn" href="/all?token=${encodeURIComponent(token)}">合并下载全部数据</a>
  <a class="btn ghost" href="/?token=${encodeURIComponent(token)}">刷新</a>
</div>
<table>
<thead><tr><th>编号</th><th>姓名缩写</th><th>列表</th><th>完成试次</th><th>开始时间</th><th>结束时间</th><th>大小</th><th>数据</th></tr></thead>
<tbody>${rows || '<tr><td colspan="8" style="color:#999">还没有数据</td></tr>'}</tbody>
</table>
<div class="tip">提示：这个页面网址里带口令，请勿外传；要发给别人看，把 token 换掉即可（改 Worker 的 ADMIN_TOKEN）。<br>
「合并下载全部数据」会把每个被试的 CSV 去掉表头后拼接，表头只保留一份，可直接丢进 R / pandas。</div>
</body></html>`;

  return new Response(html, { headers: { "Content-Type": "text/html;charset=utf-8" } });
}

async function downloadOne(env, token, key) {
  if (!env.ADMIN_TOKEN || token !== env.ADMIN_TOKEN) return new Response("forbidden", { status: 403 });
  const v = await env.DATA.get(key);
  if (!v) return new Response("没有这条记录", { status: 404 });
  const o = JSON.parse(v);
  return new Response("\ufeff" + o.csv, {
    headers: {
      "Content-Type": "text/csv;charset=utf-8",
      "Content-Disposition": 'attachment; filename="' + (o.filename || "data.csv").replace(/["\\]/g, "") + '"'
    }
  });
}

async function downloadAll(env, token) {
  if (!env.ADMIN_TOKEN || token !== env.ADMIN_TOKEN) return new Response("forbidden", { status: 403 });
  const recs = await listRecords(env);
  let header = "";
  const body = [];
  for (const r of recs.slice().reverse()) {
    const v = await env.DATA.get(r.key);
    if (!v) continue;
    const csv = (JSON.parse(v).csv || "").replace(/^\ufeff/, "");
    const lines = csv.split(/\r?\n/).filter(l => l.length);
    if (!header && lines.length) header = lines[0];
    for (let i = 1; i < lines.length; i++) body.push(lines[i]);
  }
  const out = "\ufeff" + header + "\r\n" + body.join("\r\n") + "\r\n";
  const name = "tonejudge_all_" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + ".csv";
  return new Response(out, {
    headers: {
      "Content-Type": "text/csv;charset=utf-8",
      "Content-Disposition": 'attachment; filename="' + name + '"'
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const token = url.searchParams.get("token") || "";

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });

    if (request.method === "POST") {
      let body;
      try { body = await request.json(); } catch (e) { return json({ ok: false, error: "JSON 解析失败" }, 400); }
      if (env.SHARED_TOKEN && body.token !== env.SHARED_TOKEN) return json({ ok: false, error: "口令不对" }, 403);
      if (!body.pid || !body.csv) return json({ ok: false, error: "缺少 pid 或 csv" }, 400);
      if (!env.DATA) return json({ ok: false, error: "没有绑定 KV：请给 Worker 加一个名为 DATA 的 KV 变量" }, 500);
      try {
        const r = await saveRecord(env, body);
        return json({ ok: true, key: r.key, bytes: r.bytes });
      } catch (e) {
        return json({ ok: false, error: String(e && e.message ? e.message : e) }, 500);
      }
    }

    if (request.method === "GET") {
      if (url.pathname === "/" || url.pathname === "/list") return adminPage(env, token);
      if (url.pathname === "/all") return downloadAll(env, token);
      if (url.pathname.startsWith("/csv/")) return downloadOne(env, token, decodeURIComponent(url.pathname.slice(5)));
      return new Response("Not found", { status: 404 });
    }

    return new Response("Method not allowed", { status: 405 });
  }
};
