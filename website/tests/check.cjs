// Run with: node website/tests/check.cjs
// Built-in Node.js modules only. Browser checks require local Chrome or Edge.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const http = require("node:http");
const { spawn } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const pages = ["index.html", "guides.html", "about.html"];
const ids = ["git-command-not-found", "not-a-git-repository", "python-command-not-found", "npm-command-not-found"];
let passed = 0;
function check(condition, label) {
  assert.ok(condition, label);
  passed += 1;
  console.log(`PASS ${label}`);
}
const html = Object.fromEntries(pages.map(name => [name, fs.readFileSync(path.join(root, name), "utf8")]));
for (const [name, content] of Object.entries(html)) {
  const anchors = [...content.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  check(new Set(anchors).size === anchors.length, `${name}: unique IDs`);
  check((content.match(/<h1\b/g) || []).length === 1, `${name}: one main heading`);
  for (const [, ref] of content.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|data:)/.test(ref)) continue;
    const [file, fragment] = ref.split("#");
    const target = file || name;
    assert.ok(fs.existsSync(path.join(root, target)), `${name}: missing ${ref}`);
    if (fragment) assert.ok(html[target]?.includes(`id="${fragment}"`), `Missing fragment ${ref}`);
  }
}
check(true, "all internal page, asset and fragment targets exist");
const articles = [...html["guides.html"].matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)].map(match => match[0]);
check(articles.length === 4, "exactly four guide articles");
for (const [index, article] of articles.entries()) {
  for (const heading of ["Error message", "What the error means", "Likely causes", "Numbered troubleshooting steps", "Common mistakes", "Official documentation and review status"]) {
    assert.ok(article.includes(`<h3>${heading}</h3>`), `${ids[index]}: missing ${heading}`);
  }
  check(article.includes(`id="${ids[index]}"`) && /<h3>Verification commands? and expected result<\/h3>/.test(article)
    && article.includes("<ol>") && article.includes("<pre><code>") && /href="https:\/\//.test(article)
    && article.includes("Windows PowerShell") && article.includes("macOS / Linux") && !article.includes("Pending:"), `${ids[index]}: complete guide sections and platform labels`);
}

async function browserChecks() {
  const browser = process.env.DEVSOS_BROWSER || [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
  ].find(file => fs.existsSync(file));
  if (!browser) {
    console.log("SKIP browser checks: set DEVSOS_BROWSER to a Chrome/Edge executable.");
    return;
  }
  const temporaryRoot = fs.realpathSync(os.tmpdir());
  const profile = fs.mkdtempSync(path.join(temporaryRoot, "devsos-m2-"));
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const server = http.createServer((req, res) => {
    const requested = new URL(req.url, "http://localhost").pathname;
    const file = path.resolve(root, `.${requested === "/" ? "/index.html" : requested}`);
    if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    fs.readFile(file, (error, data) => {
      const type = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" }[path.extname(file)];
      res.writeHead(error ? 404 : 200, { "Content-Type": type || "text/plain" });
      res.end(error ? "Not found" : data);
    });
  });
  let child, socket;
  try {
    await new Promise((resolve, reject) => { server.once("error", reject); server.listen(0, "127.0.0.1", resolve); });
    const base = `http://127.0.0.1:${server.address().port}`;
    child = spawn(browser, ["--headless=new", "--no-first-run", "--no-default-browser-check", "--disable-background-networking", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"], { windowsHide: true, stdio: "ignore" });
    let launchError;
    child.on("error", error => { launchError = error; });
    let port;
    for (let i = 0; i < 100; i++) {
      if (launchError) throw launchError;
      try { port = fs.readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]; break; } catch { await sleep(100); }
    }
    assert.ok(port, "Browser debugging endpoint unavailable");
    const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    socket = new WebSocket(tabs.find(tab => tab.type === "page").webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { socket.addEventListener("open", resolve, { once: true }); socket.addEventListener("error", reject, { once: true }); });
    let sequence = 0;
    const waiting = new Map();
    const errors = [];
    socket.addEventListener("message", event => {
      const message = JSON.parse(event.data);
      if (message.id && waiting.has(message.id)) {
        const task = waiting.get(message.id);
        waiting.delete(message.id);
        clearTimeout(task.timer);
        message.error ? task.reject(Error(JSON.stringify(message.error))) : task.resolve(message.result);
      }
      if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.text);
    });
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++sequence;
      const timer = setTimeout(() => { waiting.delete(id); reject(Error(`Timed out: ${method}`)); }, 10000);
      waiting.set(id, { resolve, reject, timer });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async expression => {
      const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
      assert.ok(!result.exceptionDetails, JSON.stringify(result.exceptionDetails));
      return result.result.value;
    };
    const navigate = async url => {
      await send("Page.navigate", { url });
      for (let i = 0; i < 100; i++) {
        await sleep(40);
        if (await evaluate(`document.readyState === 'complete' && location.href === ${JSON.stringify(url)}`)) return;
      }
      throw Error(`Navigation timed out: ${url}`);
    };
    const change = (id, value) => evaluate(`(() => { const control = document.getElementById(${JSON.stringify(id)}); control.value = ${JSON.stringify(value)}; control.dispatchEvent(new Event('change', { bubbles: true })); return [...document.querySelectorAll('.guide:not([hidden])')].map(g => g.id); })()`);
    const key = async (key, code, virtual) => {
      await send("Input.dispatchKeyEvent", { type: "keyDown", key, code, windowsVirtualKeyCode: virtual });
      await send("Input.dispatchKeyEvent", { type: "keyUp", key, code, windowsVirtualKeyCode: virtual });
    };
    await send("Page.enable");
    await send("Runtime.enable");
    console.log(`Browser: ${(await send("Browser.getVersion")).product}`);
    for (const width of [375, 768, 1366]) {
      await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
      for (const page of pages) {
        await navigate(`${base}/${page}`);
        check(await evaluate(`document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('nav a, select, .guide, .guide pre')].every(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })`), `${page} at ${width}px: no horizontal overflow or clipped blocks`);
      }
    }
    await navigate(`${base}/guides.html`);
    check(await evaluate("document.querySelectorAll('.guide:not([hidden])').length === 4"), "initial four-guide view");
    for (const [category, expected] of [["git", ids.slice(0, 2)], ["python", [ids[2]]], ["node", [ids[3]]]]) {
      assert.deepEqual(await change("category", category), expected);
      check(true, `${category}: category filter`);
      for (const id of expected) {
        assert.deepEqual(await change("guide-choice", id), [id]);
        check(await evaluate(`location.hash === '#${id}'`), `${id}: individual selection and address`);
      }
    }
    check((await change("category", "all")).length === 4 && await evaluate("!location.hash && document.getElementById('guide-choice').value === 'all'"), "category reset clears stale selection/address");
    for (const id of ids) {
      await navigate(`${base}/guides.html#${id}`);
      check(await evaluate(`!document.getElementById('${id}').hidden && document.querySelectorAll('.guide:not([hidden])').length === 1 && document.activeElement.id === '${id}'`), `${id}: fragment opens guide and moves focus`);
    }
    await navigate(`${base}/guides.html#unknown-guide`);
    check(await evaluate("document.querySelectorAll('.guide:not([hidden])').length === 4"), "unknown fragment leaves guides usable");
    await navigate(`${base}/guides.html`);
    await key("Tab", "Tab", 9);
    check(await evaluate("document.activeElement.classList.contains('skip-link') && getComputedStyle(document.activeElement).outlineStyle === 'solid'"), "Tab reveals skip link and focus outline");
    await key("Enter", "Enter", 13);
    check(await evaluate("document.activeElement.id === 'main'"), "Enter activates skip link");
    await key("Tab", "Tab", 9);
    check(await evaluate("document.activeElement.id === 'category'"), "Tab reaches category select");
    await key("ArrowDown", "ArrowDown", 40); await key("Enter", "Enter", 13);
    check(await evaluate("document.getElementById('category').value === 'git' && document.querySelectorAll('.guide:not([hidden])').length === 2 && document.activeElement.id === 'category'"), "keyboard category filtering preserves focus");
    await key("Tab", "Tab", 9); await key("ArrowDown", "ArrowDown", 40); await key("Enter", "Enter", 13);
    check(await evaluate("document.querySelectorAll('.guide:not([hidden])').length === 1 && document.activeElement.id === 'guide-choice' && document.getElementById('selection-status').textContent.startsWith('Showing 1 guide.')"), "keyboard guide selection preserves focus and updates live status");
    await send("Emulation.setScriptExecutionDisabled", { value: true });
    await navigate(`${base}/guides.html`);
    check(await evaluate("document.querySelectorAll('.guide:not([hidden])').length === 4 && document.getElementById('guide-selector').hidden"), "JavaScript disabled: all content readable, inactive selector hidden");
    await send("Emulation.setScriptExecutionDisabled", { value: false });
    await navigate(`file:///${path.join(root, "guides.html").replaceAll("\\", "/")}`);
    check(await evaluate("!document.getElementById('guide-selector').hidden"), "direct filesystem opening initializes selector");
    assert.deepEqual(await change("category", "git"), ids.slice(0, 2));
    assert.deepEqual(await change("guide-choice", ids[1]), [ids[1]]);
    check(true, "filesystem category and individual guide selection work");
    check(errors.length === 0, "no uncaught JavaScript exceptions");
  } finally {
    if (socket) socket.close();
    if (child) { child.kill(); await sleep(500); }
    await new Promise(resolve => server.close(resolve));
    // Only remove this run's freshly allocated browser profile, inside OS temp.
    const resolved = fs.realpathSync(profile);
    assert.ok(path.dirname(resolved) === temporaryRoot && path.basename(resolved).startsWith("devsos-m2-"));
    try { fs.rmSync(resolved, { recursive: true, force: true }); } catch { console.log(`Temporary browser profile retained: ${resolved}`); }
  }
}
browserChecks().then(() => console.log(`${passed} checks passed.`)).catch(error => { console.error(error); process.exitCode = 1; });
