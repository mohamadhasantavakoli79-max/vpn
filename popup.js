const $ = (id) => document.getElementById(id);

let state = { enabled: false, mode: "ai", proxies: [], activeProxy: null };
let progress = null;
let control = "";
let elapsedTimer = null;
let initialHandled = false;
let busyLocal = false;

function send(msg) {
  return chrome.runtime.sendMessage(msg);
}

function isRunning() {
  return !!(progress && progress.running);
}

function showMessage(text, type) {
  const el = $("message");
  el.textContent = text || "";
  el.className = "message " + (type || "info");
  el.style.display = text ? "" : "none";
}

function apply(res) {
  if (res && res.state) state = res.state;
  if (res && res.proxyControl !== undefined) control = res.proxyControl || "";
  renderState();
}

function maskProxy(url) {
  return String(url).replace(/^([a-z0-9+.-]+:\/\/)([^:@\/]+):[^@]*@/i, "$1$2:***@");
}

function renderState() {
  const running = isRunning();
  $("statusText").textContent = running ? "در حال اتصال..." : (state.enabled ? "روشن" : "خاموش");
  $("statusDot").className = "dot " + (running ? "busy" : (state.enabled ? "on" : "off"));
  const btn = $("autoBtn");
  if (running) {
    btn.textContent = "در حال یافتن اتصال...";
    btn.className = "primary";
    btn.disabled = true;
  } else if (state.enabled) {
    btn.textContent = "قطع اتصال";
    btn.className = "primary connected";
    btn.disabled = busyLocal;
  } else {
    btn.textContent = "اتصال خودکار";
    btn.className = "primary";
    btn.disabled = busyLocal;
  }
  const warn = $("warn");
  const conflict = state.enabled && (control === "controlled_by_other_extensions" || control === "not_controllable");
  warn.style.display = conflict ? "" : "none";
  if (conflict) {
    warn.textContent = control === "not_controllable"
      ? "تنظیمات پروکسی توسط سیاست سیستم قفل شده است."
      : "افزونه VPN دیگری (مثل VeePN یا Windscribe) کنترل پروکسی را در دست گرفته؛ آن را قطع یا غیرفعال کن.";
  }
  document.querySelectorAll("button").forEach(b => {
    if (b.id !== "autoBtn") b.disabled = running || busyLocal;
  });
  document.querySelectorAll('input[name="mode"]').forEach(r => { r.checked = r.value === state.mode; });
  $("proxyCount").textContent = state.proxies.length;
  const list = $("proxyList");
  list.innerHTML = "";
  if (!state.proxies.length) {
    const d = document.createElement("div");
    d.className = "empty";
    d.textContent = "هنوز پروکسی نداری. دکمه «اتصال خودکار» را بزن.";
    list.appendChild(d);
    return;
  }
  for (const url of state.proxies) {
    const item = document.createElement("div");
    item.className = "proxy-item" + (url === state.activeProxy ? " active" : "");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "proxy";
    radio.checked = url === state.activeProxy;
    radio.disabled = running || busyLocal;
    radio.addEventListener("change", () => onSelect(url));
    const span = document.createElement("span");
    span.className = "proxy-url";
    const label = maskProxy(url);
    span.textContent = label;
    span.title = label;
    const del = document.createElement("button");
    del.className = "del";
    del.type = "button";
    del.textContent = "×";
    del.title = "حذف";
    del.disabled = running || busyLocal;
    del.addEventListener("click", () => onRemove(url));
    item.append(radio, span, del);
    list.appendChild(item);
  }
}

function phaseText(p) {
  if (p.phase === "local") return "بررسی VPN داخلی و پروکسی‌های ذخیره‌شده...";
  if (p.phase === "pool") return "تست پروکسی‌های ذخیره‌شده...";
  if (p.phase === "fetch") return "دریافت لیست پروکسی‌های رایگان...";
  if (p.phase === "verify") return "تأیید پروکسی کاندید...";
  return "تست موازی پروکسی‌ها: " + (p.tested || 0) + " از " + (p.total || 0);
}

function renderProgress(p) {
  progress = p || null;
  const running = isRunning();
  $("progressBox").style.display = running ? "" : "none";
  if (elapsedTimer) {
    clearInterval(elapsedTimer);
    elapsedTimer = null;
  }
  renderState();
  if (!running) return;
  const update = () => {
    const secs = p.startedAt ? Math.max(0, Math.round((Date.now() - p.startedAt) / 1000)) : 0;
    $("progressText").textContent = phaseText(p) + " • " + secs + " ثانیه";
    const pct = p.phase === "test" && p.total ? Math.round(((p.tested || 0) / p.total) * 100) : (p.phase === "verify" ? 96 : 8);
    $("progressBar").style.width = Math.max(4, Math.min(100, pct)) + "%";
  };
  update();
  elapsedTimer = setInterval(update, 500);
}

function failMessage(err) {
  if (err === "other-vpn") return "افزونه VPN دیگری (مثل VeePN یا Windscribe) کنترل اتصال را در دست گرفته. اول آن را قطع یا غیرفعال کن، بعد دوباره تلاش کن.";
  if (err === "not-controllable") return "تنظیمات پروکسی توسط سیاست سیستم قفل شده است.";
  if (err === "cancelled") return "جستجو لغو شد.";
  if (err === "fetch-failed") return "دریافت لیست پروکسی ناموفق بود؛ اتصال اینترنت را چک کن.";
  if (err === "stale") return "جستجوی قبلی نیمه‌کاره ماند؛ دوباره «اتصال خودکار» را بزن.";
  return "پروکسی سالمی پیدا نشد؛ دوباره «اتصال خودکار» را بزن.";
}

async function refresh() {
  const res = await send({ type: "get-state" });
  apply(res);
  if (res) {
    control = res.proxyControl || control || "";
    renderProgress(res.autoProgress || null);
  }
  renderState();
  if (!initialHandled) {
    initialHandled = true;
    const running = isRunning();
    const recentlyDisconnected = !!(res && res.lastDisconnect && Date.now() - res.lastDisconnect < 120000);
    const p = res && res.autoProgress;
    const recentlyFailed = !!(p && !p.running && p.phase === "failed" && p.finishedAt && Date.now() - p.finishedAt < 60000);
    if (res && res.state && !res.state.enabled && !running && !recentlyDisconnected && !recentlyFailed) {
      startAuto();
    }
  }
}

async function onSelect(url) {
  setLocalBusy(true);
  apply(await send({ type: "select-proxy", url }));
  setLocalBusy(false);
}

async function onRemove(url) {
  setLocalBusy(true);
  apply(await send({ type: "remove-proxy", url }));
  setLocalBusy(false);
}

function setLocalBusy(v) {
  busyLocal = v;
  renderState();
}

async function startAuto() {
  if (isRunning() || busyLocal) return;
  showMessage("", "info");
  const res = await send({ type: "auto-connect" });
  if (res && res.error) {
    showMessage(failMessage(res.error), "error");
    apply(res);
    return;
  }
  if (res && res.state) state = res.state;
  if (res && res.autoProgress) renderProgress(res.autoProgress);
  renderState();
}

$("autoBtn").addEventListener("click", async () => {
  if (isRunning()) return;
  if (state.enabled) {
    const res = await send({ type: "set-enabled", enabled: false });
    apply(res);
    showMessage("اتصال قطع شد.", "info");
    return;
  }
  await startAuto();
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;
  if (changes.proxyControl) {
    control = changes.proxyControl.newValue || "";
    renderState();
  }
  if (changes.autoProgress) {
    const p = changes.autoProgress.newValue;
    renderProgress(p);
    if (p && !p.running) {
      refresh().then(() => {
        if (p.phase === "done") {
          const src = p.source === "local" ? "VPN داخلی" : p.source === "pool" ? "از حافظه" : "تازه تست شد";
          const ms = p.ms != null ? " (" + p.ms + " میلی‌ثانیه، " + src + ")" : "";
          showMessage("متصل شد: " + maskProxy(p.proxy) + ms, "success");
        } else if (p.phase === "failed") {
          showMessage(failMessage(p.error), "error");
        }
      });
    }
  }
});

document.querySelectorAll('input[name="mode"]').forEach(r => {
  r.addEventListener("change", async () => {
    if (!r.checked) return;
    apply(await send({ type: "set-mode", mode: r.value }));
    showMessage(r.value === "all" ? "همه ترافیک مرورگر از پروکسی رد می‌شود." : "فقط دامنه‌های هوش مصنوعی از پروکسی رد می‌شوند.", "info");
  });
});

$("nextProxy").addEventListener("click", async () => {
  setLocalBusy(true);
  const res = await send({ type: "next-proxy" });
  setLocalBusy(false);
  apply(res);
  if (res && res.error === "no-proxy") showMessage("پروکسی‌ای نداری.", "error");
  else showMessage("پروکسی بعدی انتخاب شد؛ دوباره تست کن.", "info");
});

$("testBtn").addEventListener("click", async () => {
  setLocalBusy(true);
  showMessage("در حال تست اتصال...", "info");
  const res = await send({ type: "test" });
  setLocalBusy(false);
  if (res && res.test && res.test.ok) {
    if (res.test.ip) {
      const loc = res.test.loc ? " (" + res.test.loc + ")" : "";
      showMessage("اتصال برقرار است. IP خروجی: " + res.test.ip + loc, "success");
    } else {
      showMessage("مسیر پروکسی پاسخ داد، ولی ChatGPT جواب نداد؛ ممکن است IP خروجی مسدود باشد.", "info");
    }
  } else {
    showMessage("اتصال برقرار نشد؛ «اتصال خودکار» را بزن.", "error");
  }
});

$("addProxy").addEventListener("click", async () => {
  const text = $("proxyInput").value;
  const res = await send({ type: "add-proxy", text });
  apply(res);
  if (res && res.error === "bad-proxy") {
    showMessage("فرمت درست نیست. مثال: 1.2.3.4:8080 یا socks5://1.2.3.4:1080 یا user:pass@1.2.3.4:8080", "error");
  } else if (res && res.added) {
    $("proxyInput").value = "";
    showMessage("پروکسی اضافه و فعال شد.", "success");
  }
});

$("proxyInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") $("addProxy").click();
});

$("fetchHttp").addEventListener("click", () => fetchFree("http"));
$("fetchSocks").addEventListener("click", () => fetchFree("socks5"));

async function fetchFree(protocol) {
  setLocalBusy(true);
  showMessage("در حال دریافت لیست...", "info");
  const res = await send({ type: "fetch-proxies", protocol });
  apply(res);
  setLocalBusy(false);
  if (res && res.error === "fetch-failed") {
    showMessage("هیچ لیستی دریافت نشد؛ اتصال اینترنت را چک کن.", "error");
  } else {
    showMessage((res.added || 0) + " پروکسی دریافت شد (تست‌نشده). برای انتخاب سالم، «اتصال خودکار» را بزن.", "success");
  }
}

refresh();
