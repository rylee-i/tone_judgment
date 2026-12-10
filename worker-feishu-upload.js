/**
 * 声调判断 · 数据上报中转（Cloudflare Worker）
 *
 * 作用：网页是纯静态的，浏览器不能直接调飞书开放接口（飞书没开 CORS），
 *      所以由这个 Worker 代收 CSV 再写进飞书多维表格，App Secret 只放在 Worker 里。
 *
 * 部署（网页端操作，不用装任何东西）：
 *   1. https://dash.cloudflare.com → Workers & Pages → Create → Worker
 *   2. 把本文件全文粘进编辑器，Deploy
 *   3. 进入该 Worker → Settings → Variables and Secrets，添加 4 个变量（建议都加密保存）：
 *        FEISHU_APP_ID       飞书应用的 App ID（cli_xxx）
 *        FEISHU_APP_SECRET   飞书应用的 App Secret
 *        BITABLE_APP_TOKEN   多维表格 app_token（表格链接里 /base/ 后面那串）
 *        TABLE_ID            数据表 table_id（tblxxx）
 *      可选：SHARED_TOKEN    自定义口令，和网页 index.html 里 UPLOAD.token 一致（可留空）
 *   4. 记下 Worker 的地址（https://xxx.workers.dev），填进 index.html 的 UPLOAD.url
 *
 * 飞书应用需要：权限 bitable:app（读写多维表格）、drive:file（上传素材/文件），
 * 并且在该多维表格的「分享 → 添加协作者」里被加为可编辑。
 */

const FEISHU = "https://open.feishu.cn/open-apis";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400"
};

let tokenCache = { token: "", exp: 0 };

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ "Content-Type": "application/json;charset=utf-8" }, CORS)
  });
}

async function getToken(env) {
  const now = Math.floor(Date.now() / 1000);
  if (tokenCache.token && tokenCache.exp > now + 60) return tokenCache.token;
  const r = await fetch(`${FEISHU}/auth/v3/tenant_access_token/internal`, {
    method: "POST",
    headers: { "Content-Type": "application/json;charset=utf-8" },
    body: JSON.stringify({ app_id: env.FEISHU_APP_ID, app_secret: env.FEISHU_APP_SECRET })
  });
  const j = await r.json();
  if (j.code !== 0) throw new Error("tenant_access_token 获取失败：" + j.code + " " + j.msg);
  tokenCache = { token: j.tenant_access_token, exp: now + (j.expire || 7200) };
  return tokenCache.token;
}

/** 把 CSV 当成多维表格的附件上传，返回 file_token */
async function uploadCsv(env, token, fileName, csv) {
  const form = new FormData();
  form.append("file_name", fileName);
  form.append("parent_type", "bitable_file");
  form.append("parent_node", env.BITABLE_APP_TOKEN);
  form.append("size", String(new Blob([csv]).size));
  form.append("file", new Blob([csv], { type: "text/csv" }), fileName);

  const r = await fetch(`${FEISHU}/drive/v1/medias/upload_all`, {
    method: "POST",
    headers: { Authorization: "Bearer " + token },
    body: form
  });
  const j = await r.json();
  if (j.code !== 0) throw new Error("附件上传失败：" + j.code + " " + j.msg);
  return j.data.file_token;
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (request.method !== "POST") return json({ ok: false, error: "只接受 POST" }, 405);
    if (env.SHARED_TOKEN) {
      // 口令校验放在下面读完 body 之后
    }

    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ ok: false, error: "请求体不是合法 JSON" }, 400);
    }
    if (env.SHARED_TOKEN && body.token !== env.SHARED_TOKEN) {
      return json({ ok: false, error: "口令不对" }, 403);
    }
    if (!body.pid || !body.csv) return json({ ok: false, error: "缺少 pid 或 csv" }, 400);

    try {
      const token = await getToken(env);
      const fileName = body.filename || `${body.pid}_${body.initials || ""}_tonejudge.csv`;

      let fileToken = "";
      try {
        fileToken = await uploadCsv(env, token, fileName, body.csv);
      } catch (e) {
        fileToken = "";   // 附件传不上不影响主记录，CSV 文本照样写进去
      }

      const fields = {
        "编号": String(body.pid),
        "姓名缩写": String(body.initials || ""),
        "列表": String(body.listName || ""),
        "完成试次": Number(body.nTrials) || 0,
        "开始时间": String(body.startedAt || ""),
        "结束时间": String(body.endedAt || ""),
        "文件名": fileName,
        "数据CSV": String(body.csv).slice(0, 95000)
      };
      if (fileToken) fields["附件"] = [{ file_token: fileToken }];

      const r = await fetch(
        `${FEISHU}/bitable/v1/apps/${env.BITABLE_APP_TOKEN}/tables/${env.TABLE_ID}/records`,
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "application/json;charset=utf-8"
          },
          body: JSON.stringify({ fields })
        }
      );
      const j = await r.json();
      if (j.code !== 0) return json({ ok: false, error: j.code + " " + j.msg }, 502);

      return json({ ok: true, record_id: j.data && j.data.record && j.data.record.record_id, attached: !!fileToken });
    } catch (e) {
      return json({ ok: false, error: String(e && e.message ? e.message : e) }, 502);
    }
  }
};
