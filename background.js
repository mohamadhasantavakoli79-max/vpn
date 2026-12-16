const AI_DOMAINS = [
  "openai.com", "chatgpt.com", "chat.com", "sora.com",
  "oaistatic.com", "oaiusercontent.com", "chatgpt.livekit.cloud",
  "anthropic.com", "claude.ai", "claude.com", "claudeusercontent.com",
  "gemini.google.com", "gemini.google", "bard.google.com", "aistudio.google.com",
  "makersuite.google.com", "notebooklm.google.com", "notebooklm.google", "labs.google",
  "deepmind.google", "deepmind.com", "ai.google.dev", "ogs.google.com",
  "gstatic.com", "googleapis.com", "googleusercontent.com", "accounts.google.com",
  "copilot.microsoft.com", "copilot.com", "bing.com", "bing.net",
  "edgeservices.bing.com", "sydney.bing.com", "designer.microsoft.com",
  "microsoftonline.com", "live.com",
  "github.com", "githubusercontent.com", "githubassets.com", "githubcopilot.com",
  "api.githubcopilot.com", "copilot.github.com",
  "perplexity.ai", "pplx.ai", "poe.com", "you.com", "phind.com", "venice.ai",
  "huggingface.co", "hf.co", "hf.space",
  "midjourney.com", "leonardo.ai", "ideogram.ai", "stability.ai", "replicate.delivery",
  "runwayml.com", "runway.com", "pika.art", "luma.ai", "lumalabs.ai", "krea.ai",
  "haiper.ai", "recraft.ai", "playground.com", "openart.ai", "getimg.ai",
  "clipdrop.co", "remove.bg", "klingai.com", "kling.ai", "civitai.com",
  "elevenlabs.io", "suno.com", "suno.ai", "udio.com",
  "deepseek.com", "deepseek.ai", "qwen.ai", "z.ai", "minimax.io",
  "grok.com", "x.ai", "x.com", "twitter.com", "twimg.com",
  "mistral.ai", "groq.com", "together.ai", "together.xyz", "fireworks.ai",
  "cohere.com", "cohere.ai",
  "character.ai", "pi.ai", "meta.ai", "llama.com", "janitorai.com", "novelai.net",
  "replicate.com", "openrouter.ai", "cursor.com", "cursor.sh",
  "codeium.com", "codeiumdata.com", "windsurf.ai",
  "v0.dev", "v0.app", "bolt.new", "bolt.host", "lovable.dev", "lovableproject.com", "gamma.app",
  "challenges.cloudflare.com", "turnstile.cloudflare.com", "static.cloudflareinsights.com",
  "apis.google.com", "auth0.com", "sentry.io", "sentry-cdn.com", "intercom.io", "intercomcdn.com",
  "statsig.com", "statsigapi.net", "featuregates.org", "browser-intake-datadoghq.com"
];

const DEFAULT_STATE = { enabled: false, mode: "ai", proxies: [], activeProxy: null, pool: [] };

const SOURCES = [
  { url: "https://raw.githubusercontent.com/monosans/proxy-list/main/proxies/http.txt", scheme: "http" },
  { url: "https://raw.githubusercontent.com/ALIILAPRO/Proxy/main/http.txt", scheme: "http" },
  { url: "https://raw.githubusercontent.com/proxifly/free-proxy-list/main/proxies/protocols/http/data.txt", scheme: "http" },
  { url: "https://raw.githubusercontent.com/proxifly/free-proxy-list/main/proxies/all/data.txt", scheme: null },
  { url: "https://proxyspace.pro/http.txt", scheme: "http" },
  { url: "https://raw.githubusercontent.com/mmpx12/proxy-list/master/http.txt", scheme: "http" },
  { url: "https://raw.githubusercontent.com/TheSpeedX/PROXY-List/master/http.txt", scheme: "http" },
  { url: "https://vakhov.github.io/fresh-proxy-list/http.txt", scheme: "http" },
  { url: "https://raw.githubusercontent.com/zloi-user/hideip.me/main/http.txt", scheme: "http" },
  { url: "https://raw.githubusercontent.com/Anonym0usWork1221/Free-Proxies/main/proxy_files/socks5_proxies.txt", scheme: "socks5" },
  { url: "https://raw.githubusercontent.com/mmpx12/proxy-list/master/socks5.txt", scheme: "socks5" },
  { url: "https://raw.githubusercontent.com/TheSpeedX/PROXY-List/master/socks5.txt", scheme: "socks5" },
  { url: "https://raw.githubusercontent.com/proxifly/free-proxy-list/main/proxies/protocols/socks5/data.txt", scheme: "socks5" },
  { url: "https://vakhov.github.io/fresh-proxy-list/socks5.txt", scheme: "socks5" },
  { url: "https://raw.githubusercontent.com/zloi-user/hideip.me/main/socks5.txt", scheme: "socks5" },
  { url: "https://raw.githubusercontent.com/monosans/proxy-list/main/proxies/socks5.txt", scheme: "socks5" },
  { url: "https://raw.githubusercontent.com/roosterkid/openproxylist/main/SOCKS5_RAW.txt", scheme: "socks5" },
  { url: "https://raw.githubusercontent.com/roosterkid/openproxylist/main/HTTPS_RAW.txt", scheme: "https" },
  { url: "https://raw.githubusercontent.com/proxifly/free-proxy-list/main/proxies/protocols/https/data.txt", scheme: "https" },
  { url: "https://raw.githubusercontent.com/proxifly/free-proxy-list/main/proxies/protocols/socks4/data.txt", scheme: "socks4" },
  { url: "https://raw.githubusercontent.com/proxifly/free-proxy-list/main/proxies/protocols/http/data.txt", scheme: "http" },
  { url: "https://raw.githubusercontent.com/proxifly/free-proxy-list/main/proxies/protocols/socks5/data.txt", scheme: "socks5" },
  { url: "https://spys.me/proxy.txt", scheme: "http" },
  { url: "https://spys.me/socks.txt", scheme: "socks5" },
  { url: "https://raw.githubusercontent.com/monosans/proxy-list/main/proxies/socks4.txt", scheme: "socks4" },
  { url: "https://raw.githubusercontent.com/ShiftyTR/Proxy-List/master/http.txt", scheme: "http" },
  { url: "https://raw.githubusercontent.com/ShiftyTR/Proxy-List/master/socks4.txt", scheme: "socks4" },
  { url: "https://raw.githubusercontent.com/ShiftyTR/Proxy-List/master/socks5.txt", scheme: "socks5" },
  { url: "https://raw.githubusercontent.com/hookzof/socks5_list/master/proxy.txt", scheme: "socks5" },
  { url: "https://raw.githubusercontent.com/B4RC0DE-TM/proxy-list/main/HTTP.txt", scheme: "http" },
  { url: "https://raw.githubusercontent.com/B4RC0DE-TM/proxy-list/main/SOCKS4.txt", scheme: "socks4" },
  { url: "https://raw.githubusercontent.com/B4RC0DE-TM/proxy-list/main/SOCKS5.txt", scheme: "socks5" }
];

const PROBE_TARGET = "https://www.gstatic.com/generate_204";
const HEALTH_TARGET = "https://chatgpt.com/cdn-cgi/trace";
const PROBE_API = "http://ip-api.com/json";
const PROBE_FIELDS = "status,query,countryCode";
const PROBE_TIMEOUT = 6000;
const VERIFY_TIMEOUT = 6000;
const FAST_MS = 3500;
const HEALTH_TIMEOUT = 16000;
const HUNT_DEADLINE = 120000;
const MAX_CANDIDATES = 800;
const BATCH_SIZE = 40;
const POOL_MAX = 12;
const POOL_GOAL = 6;
const POOL_TEST_MAX = 8;
const REPLENISH_DEADLINE = 180000;
const BAD_TTL = 15 * 60 * 1000;
const BAD_MAX = 600;

const LOCAL_PROXY_CANDIDATES = [
  "socks5://127.0.0.1:10808",
  "http://127.0.0.1:10808",
  "http://127.0.0.1:10809",
  "socks5://127.0.0.1:1080",
  "http://127.0.0.1:1087",
  "http://127.0.0.1:7890",
  "socks5://127.0.0.1:7890",
  "http://127.0.0.1:7891",
  "http://127.0.0.1:2080",
  "socks5://127.0.0.1:2080",
  "http://127.0.0.1:2081",
  "socks5://127.0.0.1:20170",
  "socks5://127.0.0.1:9050",
  "socks5://127.0.0.1:9150",
  "socks5://127.0.0.1:40000",
  "http://127.0.0.1:8118",
  "http://127.0.0.1:3128"
];

const ALLOWED_SCHEMES = ["http", "https", "socks4", "socks5"];

let huntRunning = false;
let huntCancel = false;
let replenishRunning = false;
let replenishCancel = false;
let healthRunning = false;
let lastReplenishAt = 0;
let liveProbe = null;
let localIp = "";
let lastControl = null;
const authMap = new Map();
const authAttempts = new Map();

function huntError(code) {
  const err = new Error(code);
  err.huntCode = code;
  return err;
}

function decodeSafe(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

function validIPv4(ip) {
  const parts = ip.split(".");
  return parts.length === 4 && parts.every(part => {
    const n = parseInt(part, 10);
    return String(n) === part && n >= 0 && n <= 255;
  });
}

function parseProxy(value) {
  if (!value) return null;
  let raw = String(value).trim();
  if (!raw) return null;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)) raw = "http://" + raw;
  let u;
  try {
    u = new URL(raw);
  } catch {
    return null;
  }
  let scheme = u.protocol.slice(0, -1).toLowerCase();
  if (scheme === "socks" || scheme === "socks5h") scheme = "socks5";
  if (!ALLOWED_SCHEMES.includes(scheme)) return null;
  const authority = raw.slice(raw.indexOf("://") + 3).split(/[/?#]/)[0];
  const at = authority.lastIndexOf("@");
  const hostPort = at >= 0 ? authority.slice(at + 1) : authority;
  const match = hostPort.match(/^(.+):(\d{1,5})$/);
  if (!match) return null;
  let host = match[1];
  if (host.startsWith("[") && host.endsWith("]")) host = host.slice(1, -1);
  host = host.toLowerCase();
  if (!/^[a-z0-9.-]+$/.test(host) || !host) return null;
  if (host.startsWith(".") || host.endsWith(".") || host.includes("..")) return null;
  const port = parseInt(match[2], 10);
  if (!(port >= 1 && port <= 65535)) return null;
  const username = u.username ? decodeSafe(u.username) : "";
  const password = u.password ? decodeSafe(u.password) : "";
  const canonical = scheme + "://" + host + ":" + port;
  const url = username
    ? scheme + "://" + encodeURIComponent(username) + ":" + encodeURIComponent(password) + "@" + host + ":" + port
    : canonical;
  return { scheme, host, port, username, password, canonical, url };
}

function parseProxyLine(line, defaultScheme) {
  const s = String(line || "").trim();
  if (!s || s[0] === "#") return null;
  const m = s.match(/^(?:([a-z][a-z0-9+.-]*):\/\/)?(?:([^@\s\/:]+)(?::([^@\s\/]*))?@)?(\d{1,3}(?:\.\d{1,3}){3}):(\d{1,5})(?:\s.*)?$/i);
  if (!m) return null;
  let scheme = (m[1] || defaultScheme || "http").toLowerCase();
  if (scheme === "socks" || scheme === "socks5h") scheme = "socks5";
  if (scheme === "https") scheme = "http";
  if (!ALLOWED_SCHEMES.includes(scheme)) return null;
  if (!validIPv4(m[4])) return null;
  const port = parseInt(m[5], 10);
  if (!(port >= 1 && port <= 65535)) return null;
  const user = m[2] ? decodeSafe(m[2]) : "";
  const pass = m[3] !== undefined ? decodeSafe(m[3]) : "";
  const hp = m[4] + ":" + port;
  return user
    ? scheme + "://" + encodeURIComponent(user) + ":" + encodeURIComponent(pass) + "@" + hp
    : scheme + "://" + hp;
}

function parseProxyInput(text) {
  const tokens = String(text || "").split(/[\s,;]+/).filter(Boolean);
  const out = [];
  const seen = new Set();
  for (const token of tokens) {
    const p = parseProxy(token);
    if (p && !seen.has(p.canonical)) {
      seen.add(p.canonical);
      out.push(p.url);
    }
  }
  return out;
}

function registerAuth(parsedList) {
  for (const p of parsedList) {
    if (p && p.username) authMap.set(p.host + ":" + p.port, { username: p.username, password: p.password || "" });
  }
}

function pacKeyword(p) {
  const hp = p.host + ":" + p.port;
  if (p.scheme === "socks5") return "SOCKS5 " + hp;
  if (p.scheme === "socks4") return "SOCKS " + hp;
  if (p.scheme === "https") return "HTTPS " + hp;
  return "PROXY " + hp;
}

function buildPAC(state, probe, override) {
  const parsed = [];
  const seen = new Set();
  const add = (raw) => {
    const p = parseProxy(raw);
    if (!p || seen.has(p.canonical)) return;
    seen.add(p.canonical);
    parsed.push(p);
  };
  if (state) {
    add(state.activeProxy);
    for (const item of (state.pool || [])) add(item.url);
  }
  const lines = ["function FindProxyForURL(url, host) {", '  host = host.toLowerCase();'];
  if (probe && probe.valid) {
    for (let i = 0; i < probe.valid.length; i++) {
      lines.push('  if (url.indexOf("?pt=' + probe.nonce + "-" + i + '-") >= 0) return "' + pacKeyword(probe.valid[i].p) + '";');
    }
  }
  if (override && override.p && override.host) {
    lines.push('  if (host === "' + override.host.toLowerCase() + '") return "' + pacKeyword(override.p) + '";');
  }
  const localChecks = [
    '  if (/^\\d+\\.\\d+\\.\\d+\\.\\d+$/.test(host)) {',
    '    if (isInNet(host, "127.0.0.0", "255.0.0.0") || isInNet(host, "10.0.0.0", "255.0.0.0") || isInNet(host, "192.168.0.0", "255.255.0.0") || isInNet(host, "172.16.0.0", "255.240.0.0") || isInNet(host, "169.254.0.0", "255.255.0.0")) return "DIRECT";',
    "  }"
  ];
  if (parsed.length) {
    const chain = parsed.slice(0, 8).map(pacKeyword).join("; ");
    if (state.mode === "all") {
      lines.push(
        '  if (isPlainHostName(host) || host === "ir" || dnsDomainIs(host, ".ir")) return "DIRECT";',
        ...localChecks,
        '  return "' + chain + '";'
      );
    } else {
      const checks = AI_DOMAINS.map(d => '  if (host === "' + d + '" || dnsDomainIs(host, ".' + d + '")) return "' + chain + '";').join("\n");
      lines.push(
        '  if (isPlainHostName(host)) return "DIRECT";',
        ...localChecks,
        checks,
        '  return "DIRECT";'
      );
    }
  } else {
    lines.push('  return "DIRECT";');
  }
  lines.push("}");
  return lines.join("\n");
}

function buildProbePAC(nonce, valid, state) {
  return buildPAC(state || null, { nonce, valid });
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

function proxySet(value) {
  return new Promise((resolve, reject) => {
    chrome.proxy.settings.set({ value, scope: "regular" }, () => {
      const err = chrome.runtime.lastError;
      if (err) reject(new Error(err.message));
      else resolve();
    });
  }).then(() => sleep(150));
}

function proxyClear() {
  return new Promise((resolve, reject) => {
    chrome.proxy.settings.clear({ scope: "regular" }, () => {
      const err = chrome.runtime.lastError;
      if (err) reject(new Error(err.message));
      else resolve();
    });
  }).then(() => sleep(150));
}

function proxyLevel() {
  return new Promise(resolve => {
    try {
      chrome.proxy.settings.get({ incognito: false }, cfg => {
        resolve(cfg && cfg.levelOfControl ? cfg.levelOfControl : "unknown");
      });
    } catch {
      resolve("unknown");
    }
  });
}

function proxySettingsGet() {
  return new Promise(resolve => {
    try {
      chrome.proxy.settings.get({ incognito: false }, cfg => resolve(cfg || null));
    } catch {
      resolve(null);
    }
  });
}

async function setProxyControl(level) {
  if (level === lastControl) return;
  lastControl = level;
  try {
    await chrome.storage.local.set({ proxyControl: level });
  } catch {}
  refreshBadge();
}

async function applyProxy(state) {
  try {
    if (!state.enabled) {
      await proxyClear();
      await setProxyControl(await proxyLevel());
      return;
    }
    const active = parseProxy(state.activeProxy);
    if (!active) {
      await proxyClear();
      await setProxyControl(await proxyLevel());
      return;
    }
    await proxySet({
      mode: "pac_script",
      pacScript: { data: buildPAC(state), mandatory: true }
    });
    await setProxyControl(await proxyLevel());
  } catch (e) {
    console.warn("Tavakoli proxy error:", e);
  }
}

async function getState() {
  const stored = await chrome.storage.local.get(DEFAULT_STATE);
  const rawProxies = Array.isArray(stored.proxies) ? stored.proxies : [];
  const seen = new Set();
  const proxies = [];
  const parsedList = [];
  for (const raw of rawProxies) {
    const p = parseProxy(raw);
    if (!p || seen.has(p.canonical)) continue;
    seen.add(p.canonical);
    parsedList.push(p);
    proxies.push(p.url);
  }
  registerAuth(parsedList);
  let pool = Array.isArray(stored.pool) ? stored.pool.filter(p => p && p.url && parseProxy(p.url)) : [];
  const poolSeen = new Set();
  pool = pool.filter(item => {
    const p = parseProxy(item.url);
    if (!p || poolSeen.has(p.canonical)) return false;
    poolSeen.add(p.canonical);
    return true;
  }).slice(0, POOL_MAX);
  let activeProxy = null;
  if (stored.activeProxy) {
    const ap = parseProxy(stored.activeProxy);
    if (ap) activeProxy = proxies.find(pr => parseProxy(pr).canonical === ap.canonical) || null;
  }
  if (!activeProxy) activeProxy = proxies[0] || null;
  return {
    enabled: !!stored.enabled,
    mode: stored.mode === "all" ? "all" : "ai",
    proxies,
    activeProxy,
    pool
  };
}

function saveState(state) {
  return chrome.storage.local.set({
    enabled: state.enabled,
    mode: state.mode,
    proxies: state.proxies,
    activeProxy: state.activeProxy,
    pool: state.pool
  });
}

async function getProgress() {
  const data = await chrome.storage.local.get({ autoProgress: null });
  const p = data.autoProgress;
  if (p && p.running && !huntRunning && (!p.startedAt || Date.now() - p.startedAt > 180000)) {
    const stale = Object.assign({}, p, { running: false, phase: "failed", error: "stale", stale: true, finishedAt: Date.now() });
    await chrome.storage.local.set({ autoProgress: stale });
    return stale;
  }
  return p;
}

async function setProgress(p) {
  await chrome.storage.local.set({ autoProgress: p });
  refreshBadge();
}

async function refreshBadge() {
  try {
    const data = await chrome.storage.local.get({ enabled: false, autoProgress: null, proxyControl: "" });
    const p = data.autoProgress;
    const running = !!(p && p.running);
    let text = "";
    let color = "#10b981";
    let title = "Tavakoli — خاموش";
    if (running) {
      text = "...";
      color = "#f59e0b";
      title = "Tavakoli — در حال یافتن پروکسی";
    } else if (data.enabled) {
      const conflict = data.proxyControl === "controlled_by_other_extensions" || data.proxyControl === "not_controllable";
      text = conflict ? "!" : "ON";
      color = conflict ? "#f59e0b" : "#10b981";
      title = conflict ? "Tavakoli — تداخل با افزونه VPN دیگر" : "Tavakoli — روشن";
    }
    await chrome.action.setBadgeText({ text });
    if (text) await chrome.action.setBadgeBackgroundColor({ color });
    await chrome.action.setTitle({ title });
  } catch {}
}

async function fetchSource(url, defaultScheme) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
    if (!res.ok) return [];
    const text = await res.text();
    const out = [];
    const seen = new Set();
    for (const line of text.split(/\r?\n/)) {
      const normalized = parseProxyLine(line, defaultScheme);
      if (!normalized) continue;
      const p = parseProxy(normalized);
      if (!p || seen.has(p.canonical)) continue;
      seen.add(p.canonical);
      out.push(p.url);
    }
    return out;
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

async function getBad() {
  const data = await chrome.storage.local.get({ bad: [] });
  const now = Date.now();
  return (Array.isArray(data.bad) ? data.bad : []).filter(b => b && b.url && now - (b.t || 0) < BAD_TTL);
}

async function saveBad(list) {
  const now = Date.now();
  const seen = new Set();
  const pruned = [];
  for (const b of list) {
    if (!b || !b.url || now - (b.t || 0) >= BAD_TTL || seen.has(b.url)) continue;
    seen.add(b.url);
    pruned.push({ url: b.url, t: b.t });
  }
  await chrome.storage.local.set({ bad: pruned.slice(-BAD_MAX) });
}

function buildQueue(lists, badSet, triedSet) {
  const shuffled = lists.map(list => shuffle(list));
  const maxLen = Math.max(0, ...shuffled.map(a => a.length));
  const seen = new Set();
  const out = [];
  for (let i = 0; i < maxLen && out.length < MAX_CANDIDATES; i++) {
    for (const arr of shuffled) {
      const candidate = arr[i];
      if (!candidate) continue;
      const p = parseProxy(candidate);
      if (!p || seen.has(p.canonical)) continue;
      seen.add(p.canonical);
      if (badSet.has(p.canonical) || triedSet.has(p.canonical)) continue;
      out.push(candidate);
      if (out.length >= MAX_CANDIDATES) break;
    }
  }
  return out;
}

function proxyFixedConfig(p) {
  return {
    mode: "fixed_servers",
    rules: {
      singleProxy: { scheme: p.scheme, host: p.host, port: p.port },
      bypassList: ["localhost", "127.0.0.1", "[::1]", "<local>"]
    }
  };
}

async function detectLocalIp() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(PROBE_API + "?fields=query", { cache: "no-store", signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.query) localIp = data.query;
  } catch {}
}

async function probeOne(nonce, idx, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const url = PROBE_API + "?pt=" + nonce + "-" + idx + "-" + Math.random().toString(36).slice(2, 7) + "&fields=" + PROBE_FIELDS;
  const started = Date.now();
  try {
    const res = await fetch(url, {
      mode: "cors",
      cache: "no-store",
      credentials: "omit",
      signal: controller.signal
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || data.status !== "success" || !data.query) return null;
    if (localIp && data.query === localIp) return null;
    if (data.countryCode === "IR") return null;
    return { ip: data.query, cc: data.countryCode || "", ms: Date.now() - started };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function runProbeBatch(candidates, timeoutMs, baseState) {
  const valid = [];
  const seen = new Set();
  for (const raw of candidates) {
    const p = parseProxy(raw);
    if (!p || seen.has(p.canonical)) continue;
    seen.add(p.canonical);
    valid.push({ raw: p.url, p });
  }
  if (!valid.length) return [];
  registerAuth(valid.map(v => v.p));
  const nonce = Math.random().toString(36).slice(2, 8);
  const useState = baseState && baseState.enabled ? baseState : null;
  const probeCtx = { nonce, valid };
  liveProbe = probeCtx;
  try {
    await proxySet({ mode: "pac_script", pacScript: { data: buildProbePAC(nonce, valid, useState), mandatory: true } });
    const level = await proxyLevel();
    await setProxyControl(level);
    if (level === "controlled_by_other_extensions") throw huntError("other-vpn");
    if (level === "not_controllable") throw huntError("not-controllable");
    if (level !== "controlled_by_this_extension") throw huntError("other-vpn");
    const results = await Promise.all(valid.map((v, i) =>
      probeOne(nonce, i, timeoutMs).then(r => r ? { raw: v.raw, ms: r.ms, ip: r.ip, cc: r.cc } : null)
    ));
    return results.filter(Boolean);
  } finally {
    if (liveProbe === probeCtx) liveProbe = null;
  }
}

async function verifyProxy(proxyUrl, timeoutMs) {
  const p = parseProxy(proxyUrl);
  if (!p) return null;
  registerAuth([p]);
  try {
    await proxySet(proxyFixedConfig(p));
  } catch {
    return null;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs || VERIFY_TIMEOUT);
  const started = Date.now();
  try {
    const res = await fetch(HEALTH_TARGET, { signal: controller.signal, cache: "no-store", credentials: "omit" });
    if (!res.ok) return null;
    const text = await res.text();
    const loc = (text.match(/^loc=(\S+)$/m) || [])[1] || "";
    if (!/^ip=\S+/m.test(text) || loc === "IR") return null;
    return { url: p.url, ms: Date.now() - started };
  } catch {
  } finally {
    clearTimeout(timer);
  }
  return null;
}

async function connectWith(state, proxyUrl, ms, progress, source) {
  const parsed = parseProxy(proxyUrl);
  if (!parsed) return null;
  registerAuth([parsed]);
  const entry = { url: parsed.url, ms, t: Date.now() };
  let pool = (Array.isArray(state.pool) ? state.pool : []).filter(p => {
    const q = parseProxy(p.url);
    return q && q.canonical !== parsed.canonical;
  });
  pool = [entry].concat(pool).slice(0, POOL_MAX);
  state.pool = pool;
  const existing = state.proxies.filter(p => {
    const q = parseProxy(p);
    return q && q.canonical !== parsed.canonical;
  });
  state.proxies = [parsed.url].concat(existing).slice(0, 80);
  state.activeProxy = parsed.url;
  state.enabled = true;
  await saveState(state);
  await applyProxy(state);
  const done = {
    running: false,
    phase: "done",
    tested: progress.tested || 0,
    total: progress.total || 0,
    working: 1,
    proxy: parsed.url,
    ms,
    source,
    startedAt: progress.startedAt,
    finishedAt: Date.now()
  };
  await setProgress(done);
  return done;
}

async function finishFailed(progress, error) {
  const p = {
    running: false,
    phase: "failed",
    error,
    tested: progress.tested || 0,
    total: progress.total || 0,
    working: 0,
    startedAt: progress.startedAt,
    finishedAt: Date.now()
  };
  await setProgress(p);
  return p;
}

async function runHunt(progress, startedAt) {
  let state = await getState();
  const aborted = () => huntCancel;
  const update = async (patch) => {
    Object.assign(progress, patch);
    await setProgress(progress);
  };
  try {
    const preLevel = await proxyLevel();
    if (preLevel === "controlled_by_other_extensions") throw huntError("other-vpn");
    if (preLevel === "not_controllable") throw huntError("not-controllable");

    const poolUrls = (state.pool || []).slice(0, POOL_TEST_MAX).map(p => p.url);
    const firstCandidates = LOCAL_PROXY_CANDIDATES.concat(poolUrls);
    await update({ phase: "local", tested: 0, total: firstCandidates.length, working: 0, current: "" });
    let firstHits = [];
    try {
      firstHits = await runProbeBatch(firstCandidates, 5000);
    } catch (e) {
      if (e && e.huntCode) throw e;
      firstHits = [];
    }
    const firstHitCanon = new Set(firstHits.map(h => { const p = parseProxy(h.raw); return p && p.canonical; }));
    const orderedHits = [];
    for (const c of firstCandidates) {
      const p = parseProxy(c);
      if (p && firstHitCanon.has(p.canonical)) orderedHits.push({ raw: p.url, canonical: p.canonical, local: LOCAL_PROXY_CANDIDATES.some(l => { const q = parseProxy(l); return q && q.canonical === p.canonical; }) });
    }
    for (const item of orderedHits) {
      if (aborted()) throw huntError("cancelled");
      progress.tested = (progress.tested || 0) + 1;
      await update({ phase: "verify", current: item.raw });
      const v = await verifyProxy(item.raw);
      if (v) {
        await connectWith(state, v.url, v.ms, progress, item.local ? "local" : "pool");
        startReplenish(await getState(), [], 0, await getBad());
        return;
      }
    }

    if (aborted()) throw huntError("cancelled");
    await update({ phase: "fetch", tested: 0, total: 0, working: 0, current: "" });
    await proxySet({ mode: "pac_script", pacScript: { data: 'function FindProxyForURL(url, host) { return "DIRECT"; }', mandatory: true } });
    await detectLocalIp();
    const lists = await Promise.all(SOURCES.map(s => fetchSource(s.url, s.scheme)));
    const anyList = lists.some(l => l.length > 0);
    const bad = await getBad();
    const badSet = new Set(bad.map(b => b.url));
    const tried = new Set();
    for (const c of firstCandidates) {
      const p = parseProxy(c);
      if (p) tried.add(p.canonical);
    }
    const queue = buildQueue(lists, badSet, tried);
    if (!anyList || !queue.length) {
      await finishFailed(progress, anyList ? "no-working" : "fetch-failed");
      return;
    }
    await update({ phase: "test", tested: 0, total: queue.length, working: 0, current: queue[0] });

    const newlyBad = [];
    let backupHit = null;
    let idx = 0;
    while (idx < queue.length && Date.now() - startedAt < HUNT_DEADLINE) {
      if (aborted()) throw huntError("cancelled");
      const batch = queue.slice(idx, idx + BATCH_SIZE);
      progress.phase = "test";
      progress.current = batch[0];
      progress.tested = idx;
      await setProgress(progress);
      let hits = [];
      try {
        hits = await runProbeBatch(batch, PROBE_TIMEOUT);
      } catch (e) {
        if (e && e.huntCode) throw e;
        hits = [];
      }
      idx += batch.length;
      progress.tested = idx;
      const hitCanon = new Set(hits.map(h => { const p = parseProxy(h.raw); return p && p.canonical; }));
      for (const c of batch) {
        const p = parseProxy(c);
        if (p && !hitCanon.has(p.canonical)) newlyBad.push({ url: p.canonical, t: Date.now() });
      }
      for (const hit of hits) {
        if (aborted()) throw huntError("cancelled");
        await update({ phase: "verify", current: hit.raw });
        const v = await verifyProxy(hit.raw);
        if (v) {
          if (v.ms <= FAST_MS) {
            await saveBad(bad.concat(newlyBad));
            await connectWith(state, v.url, v.ms, progress, "hunt");
            startReplenish(await getState(), queue.slice(idx), 0, await getBad());
            return;
          }
          if (!backupHit) backupHit = v;
          continue;
        }
        const p = parseProxy(hit.raw);
        if (p) newlyBad.push({ url: p.canonical, t: Date.now() });
      }
      await setProgress(progress);
      if (idx % (BATCH_SIZE * 4) === 0) await saveBad(bad.concat(newlyBad));
    }
    if (backupHit) {
      await saveBad(bad.concat(newlyBad));
      await connectWith(state, backupHit.url, backupHit.ms, progress, "hunt");
      startReplenish(await getState(), [], 0, await getBad());
      return;
    }
    await saveBad(bad.concat(newlyBad));
    await finishFailed(progress, "no-working");
  } catch (e) {
    const code = e && e.huntCode ? e.huntCode : "no-working";
    await finishFailed(progress, code);
  } finally {
    huntRunning = false;
    huntCancel = false;
    if (progress.phase !== "done") {
      const latest = await getState();
      await applyProxy(latest);
    }
    await refreshBadge();
  }
}

async function autoConnect() {
  if (huntRunning) return { busy: true, state: await getState(), autoProgress: await getProgress() };
  huntRunning = true;
  huntCancel = false;
  const startedAt = Date.now();
  const progress = { running: true, phase: "local", tested: 0, total: LOCAL_PROXY_CANDIDATES.length, working: 0, startedAt };
  await setProgress(progress);
  runHunt(progress, startedAt).catch(e => console.warn("Tavakoli hunt error:", e));
  return { started: true, state: await getState(), autoProgress: progress };
}

async function stopReplenish() {
  if (!replenishRunning) return;
  replenishCancel = true;
  for (let i = 0; i < 90 && replenishRunning; i++) await sleep(100);
}

function startReplenish(state, queue, idx, badList) {
  if (replenishRunning || !state || !state.enabled) return;
  if ((state.pool || []).length >= POOL_GOAL) return;
  replenish(state, queue || [], idx || 0, badList).catch(e => console.warn("Tavakoli replenish error:", e));
}

async function replenish(state, queue, idx, badList) {
  if (replenishRunning) return;
  replenishRunning = true;
  replenishCancel = false;
  lastReplenishAt = Date.now();
  let workingQueue = Array.isArray(queue) ? queue.slice() : [];
  let bad = Array.isArray(badList) ? badList.slice() : await getBad();
  const startedAt = Date.now();
  let refetched = false;
  try {
    while (!replenishCancel && Date.now() - startedAt < REPLENISH_DEADLINE) {
      const latest = await getState();
      if (!latest.enabled) break;
      if ((latest.pool || []).length >= POOL_GOAL) break;
      if (idx >= workingQueue.length) {
        if (refetched) break;
        refetched = true;
        await applyProxy(latest);
        const lists = await Promise.all(SOURCES.map(s => fetchSource(s.url, s.scheme)));
        const badNow = await getBad();
        const badSet = new Set(badNow.map(b => b.url));
        const tried = new Set();
        for (const c of workingQueue) {
          const p = parseProxy(c);
          if (p) tried.add(p.canonical);
        }
        const more = buildQueue(lists, badSet, tried);
        if (!more.length) break;
        workingQueue = workingQueue.concat(more);
        bad = badNow;
        continue;
      }
      const batch = workingQueue.slice(idx, idx + BATCH_SIZE);
      idx += batch.length;
      let hits = [];
      try {
        hits = await runProbeBatch(batch, PROBE_TIMEOUT, latest);
      } catch (e) {
        if (e && e.huntCode) break;
        hits = [];
      }
      if (replenishCancel) break;
      const hitCanon = new Set(hits.map(h => { const p = parseProxy(h.raw); return p && p.canonical; }));
      for (const c of batch) {
        const p = parseProxy(c);
        if (p && !hitCanon.has(p.canonical)) bad.push({ url: p.canonical, t: Date.now() });
      }
      for (const hit of hits) {
        if (replenishCancel) break;
        let cur = await getState();
        if (!cur.enabled) break;
        if ((cur.pool || []).length >= POOL_GOAL) break;
        const p = parseProxy(hit.raw);
        if (!p) continue;
        const activeP = parseProxy(cur.activeProxy);
        if (activeP && activeP.canonical === p.canonical) continue;
        const pool = Array.isArray(cur.pool) ? cur.pool : [];
        if (pool.some(x => { const q = parseProxy(x.url); return q && q.canonical === p.canonical; })) continue;
        const v = await verifyViaCombinedPAC(cur, p.url);
        if (replenishCancel) break;
        if (!v) {
          bad.push({ url: p.canonical, t: Date.now() });
          continue;
        }
        cur = await getState();
        if (!cur.enabled) break;
        const poolNow = Array.isArray(cur.pool) ? cur.pool : [];
        if (poolNow.length >= POOL_GOAL) break;
        if (poolNow.some(x => { const q = parseProxy(x.url); return q && q.canonical === p.canonical; })) continue;
        cur.pool = [{ url: p.url, ms: v.ms, ip: hit.ip, cc: hit.cc, t: Date.now() }].concat(poolNow).slice(0, POOL_MAX);
        await saveState(cur);
      }
      await saveBad(bad);
      await sleep(150);
    }
  } finally {
    replenishRunning = false;
    replenishCancel = false;
    const latest = await getState();
    if (latest.enabled) await applyProxy(latest);
  }
}

async function quickHealth() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), HEALTH_TIMEOUT);
  try {
    const res = await fetch(HEALTH_TARGET, { signal: controller.signal, cache: "no-store" });
    if (!res.ok) return false;
    const text = await res.text();
    const loc = (text.match(/^loc=(\S+)$/m) || [])[1] || "";
    if (!/^ip=\S+/m.test(text)) return false;
    if (loc === "IR") return false;
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchViaOverridePAC(baseState, host, p, target, timeoutMs) {
  const base = baseState && baseState.enabled ? baseState : null;
  registerAuth([p]);
  await proxySet({ mode: "pac_script", pacScript: { data: buildPAC(base, liveProbe, { host, p }), mandatory: true } });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const started = Date.now();
  try {
    const res = await fetch(target, { signal: controller.signal, cache: "no-store", credentials: "omit" });
    if (target.endsWith("generate_204")) {
      return res.status === 204 ? { ms: Date.now() - started } : null;
    }
    if (!res.ok) return null;
    const text = await res.text();
    const loc = (text.match(/^loc=(\S+)$/m) || [])[1] || "";
    if (!/^ip=\S+/m.test(text) || loc === "IR") return null;
    return { ms: Date.now() - started };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function verifyViaCombinedPAC(baseState, raw) {
  const p = parseProxy(raw);
  if (!p) return null;
  return fetchViaOverridePAC(baseState, "www.gstatic.com", p, PROBE_TARGET, 6000);
}

async function healthVia(baseState, raw, timeoutMs) {
  const p = parseProxy(raw);
  if (!p) return null;
  return fetchViaOverridePAC(baseState, "chatgpt.com", p, HEALTH_TARGET, timeoutMs || 10000);
}

async function healthTick() {
  if (huntRunning || healthRunning) return;
  healthRunning = true;
  try {
    let state = await getState();
    if (!state.enabled || !state.activeProxy) return;
    const level = await proxyLevel();
    await setProxyControl(level);
    if (level === "controlled_by_other_extensions" || level === "not_controllable") return;
    state = await getState();
    const cfg = await proxySettingsGet();
    if (level !== "controlled_by_this_extension" || !cfg || !cfg.value || cfg.value.mode !== "pac_script") {
      await stopReplenish();
      state = await getState();
      await applyProxy(state);
      if ((await proxyLevel()) !== "controlled_by_this_extension") return;
    }
    const ok = await healthVia(state, state.activeProxy, HEALTH_TIMEOUT);
    if (ok) {
      if (!replenishRunning && Date.now() - lastReplenishAt > 5 * 60 * 1000) startReplenish(state, [], 0, await getBad());
      return;
    }
    await stopReplenish();
    state = await getState();
    const activeParsed = parseProxy(state.activeProxy);
    const newlyBad = activeParsed ? [{ url: activeParsed.canonical, t: Date.now() }] : [];
    const poolCandidates = (state.pool || []).filter(item => {
      const q = parseProxy(item.url);
      return q && (!activeParsed || q.canonical !== activeParsed.canonical);
    }).sort((a, b) => (a.ms || 99999) - (b.ms || 99999)).slice(0, POOL_TEST_MAX);
    for (const item of poolCandidates) {
      if (huntRunning) return;
      const p = parseProxy(item.url);
      if (!p) continue;
      state = await getState();
      const alive = await healthVia(state, p.url, 8000);
      if (alive) {
        await saveBad((await getBad()).concat(newlyBad));
        await connectWith(state, p.url, alive.ms, { tested: 0, total: 0, startedAt: Date.now() }, "pool");
        startReplenish(await getState(), [], 0, await getBad());
        return;
      }
      newlyBad.push({ url: p.canonical, t: Date.now() });
    }
    state = await getState();
    state.pool = [];
    state.enabled = false;
    await saveState(state);
    await saveBad((await getBad()).concat(newlyBad));
    await proxyClear();
    await setProxyControl(await proxyLevel());
    await autoConnect();
  } finally {
    healthRunning = false;
  }
}

async function testConnection() {
  const targets = ["https://chatgpt.com/cdn-cgi/trace", "https://api.openai.com/cdn-cgi/trace", "https://www.gstatic.com/generate_204"];
  for (const target of targets) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), target.endsWith("generate_204") ? 6000 : 8000);
    try {
      const res = await fetch(target, { signal: controller.signal, cache: "no-store" });
      if (target.endsWith("generate_204")) {
        if (res.status === 204) return { ok: true, ip: "", loc: "" };
        continue;
      }
      if (!res.ok) continue;
      const text = await res.text();
      const ip = (text.match(/^ip=(\S+)$/m) || [])[1] || "";
      const loc = (text.match(/^loc=(\S+)$/m) || [])[1] || "";
      if (ip || loc) return { ok: true, ip, loc };
    } catch {
    } finally {
      clearTimeout(timer);
    }
  }
  return { ok: false };
}

async function handleMessage(msg) {
  const state = await getState();
  switch (msg.type) {
    case "get-state": {
      const extra = await chrome.storage.local.get({ lastDisconnect: 0, proxyControl: "" });
      return { state, autoProgress: await getProgress(), lastDisconnect: extra.lastDisconnect, proxyControl: extra.proxyControl || lastControl || "" };
    }
    case "auto-connect":
      return await autoConnect();
    case "set-enabled": {
      if (msg.enabled && !state.proxies.length) return { state, error: "no-proxy" };
      if (!msg.enabled) {
        huntCancel = true;
        replenishCancel = true;
      }
      state.enabled = !!msg.enabled;
      if (state.enabled && !state.activeProxy) state.activeProxy = state.proxies[0];
      await saveState(state);
      if (!state.enabled) await chrome.storage.local.set({ lastDisconnect: Date.now() });
      await applyProxy(state);
      if (state.enabled) startReplenish(state, [], 0, await getBad());
      return { state };
    }
    case "set-mode": {
      state.mode = msg.mode === "all" ? "all" : "ai";
      await saveState(state);
      await applyProxy(state);
      return { state };
    }
    case "select-proxy": {
      const chosen = parseProxy(msg.url);
      const matched = chosen ? state.proxies.find(p => { const q = parseProxy(p); return q && q.canonical === chosen.canonical; }) : null;
      if (matched) {
        state.activeProxy = matched;
        await saveState(state);
        await applyProxy(state);
      }
      return { state };
    }
    case "next-proxy": {
      if (!state.proxies.length) return { state, error: "no-proxy" };
      const i = state.proxies.indexOf(state.activeProxy);
      state.activeProxy = state.proxies[(i + 1) % state.proxies.length];
      await saveState(state);
      await applyProxy(state);
      return { state };
    }
    case "add-proxy": {
      const urls = parseProxyInput(msg.text);
      if (!urls.length) return { state, error: "bad-proxy" };
      for (let i = urls.length - 1; i >= 0; i--) {
        const p = parseProxy(urls[i]);
        if (!p) continue;
        state.proxies = state.proxies.filter(pr => { const q = parseProxy(pr); return !q || q.canonical !== p.canonical; });
        state.proxies.unshift(p.url);
      }
      state.proxies = state.proxies.slice(0, 80);
      const first = parseProxy(urls[0]);
      state.activeProxy = first ? first.url : state.proxies[0] || null;
      await saveState(state);
      await applyProxy(state);
      return { state, added: urls.length };
    }
    case "remove-proxy": {
      const target = parseProxy(msg.url);
      state.proxies = state.proxies.filter(p => {
        const q = parseProxy(p);
        return q && (!target || q.canonical !== target.canonical);
      });
      if (target) {
        state.pool = (state.pool || []).filter(item => { const q = parseProxy(item.url); return q && q.canonical !== target.canonical; });
        const ap = parseProxy(state.activeProxy);
        if (!ap || ap.canonical === target.canonical) state.activeProxy = state.proxies[0] || null;
      }
      if (!state.proxies.length) state.enabled = false;
      await saveState(state);
      await applyProxy(state);
      return { state };
    }
    case "fetch-proxies": {
      const defaultScheme = msg.protocol === "socks5" ? "socks5" : "http";
      const urls = SOURCES.filter(s => s.scheme === defaultScheme).map(s => s.url);
      const lists = await Promise.all(urls.map(u => fetchSource(u, defaultScheme)));
      const found = [];
      const seen = new Set();
      const maxLen = Math.max(0, ...lists.map(l => l.length));
      for (let i = 0; i < maxLen && found.length < 60; i++) {
        for (const list of lists) {
          const candidate = list[i];
          if (!candidate) continue;
          const p = parseProxy(candidate);
          if (!p || seen.has(p.canonical)) continue;
          seen.add(p.canonical);
          found.push(p.url);
          if (found.length >= 60) break;
        }
      }
      if (!found.length) return { state, error: "fetch-failed" };
      const foundCanon = new Set(found.map(f => parseProxy(f).canonical));
      const existing = state.proxies.filter(p => { const q = parseProxy(p); return q && !foundCanon.has(q.canonical); });
      state.proxies = found.concat(existing).slice(0, 80);
      state.activeProxy = found[0];
      await saveState(state);
      await applyProxy(state);
      return { state, added: found.length };
    }
    case "test": {
      const test = await testConnection();
      return { state, test };
    }
  }
  return { state };
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  handleMessage(msg)
    .then(sendResponse)
    .catch(err => sendResponse({ error: String(err) }));
  return true;
});

chrome.webRequest.onAuthRequired.addListener((details, callback) => {
  if (!details.isProxy) {
    callback({});
    return;
  }
  const host = (details.challenger && details.challenger.host ? details.challenger.host : "").toLowerCase();
  const port = details.challenger && details.challenger.port ? details.challenger.port : 0;
  const creds = authMap.get(host + ":" + port);
  const count = (authAttempts.get(details.requestId) || 0) + 1;
  authAttempts.set(details.requestId, count);
  if (count > 2) {
    authAttempts.delete(details.requestId);
    callback({ cancel: true });
    return;
  }
  if (creds && creds.username) {
    callback({ authCredentials: { username: creds.username, password: creds.password || "" } });
    return;
  }
  callback({ cancel: true });
}, { urls: ["<all_urls>"] }, ["asyncBlocking"]);

chrome.proxy.settings.onChange.addListener(details => {
  if (details && details.levelOfControl) setProxyControl(details.levelOfControl);
  else proxyLevel().then(setProxyControl);
});

function ensureAlarm() {
  try {
    chrome.alarms.get("health", alarm => {
      if (!alarm || alarm.periodInMinutes !== 0.5) chrome.alarms.create("health", { periodInMinutes: 0.5 });
    });
  } catch {}
}

chrome.alarms.onAlarm.addListener(alarm => {
  if (alarm && alarm.name === "health") {
    healthTick().catch(e => console.warn("Tavakoli health error:", e));
  }
});

async function init() {
  lastControl = null;
  const state = await getState();
  await applyProxy(state);
  const p = await getProgress();
  if (p && p.running) {
    await setProgress({ running: false, phase: "failed", error: "stale", stale: true, tested: p.tested || 0, total: p.total || 0, working: 0, startedAt: p.startedAt, finishedAt: Date.now() });
  }
  ensureAlarm();
  await refreshBadge();
}

chrome.runtime.onInstalled.addListener(init);
chrome.runtime.onStartup.addListener(init);

ensureAlarm();
refreshBadge();
