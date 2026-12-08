import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const windowsBrowsers = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
];
const browser = process.argv[2] ?? process.env.LEARNCRAFT_BROWSER
  ?? windowsBrowsers.find(existsSync) ?? "chromium";
const tempRoot = await realpath(tmpdir());
const profile = await mkdtemp(join(tempRoot, "learncraft-browser-"));
const processHandle = spawn(browser, [
  "--headless", "--remote-debugging-port=0", "--no-first-run",
  "--no-default-browser-check", "--disable-background-networking", "--disable-gpu",
  "--user-data-dir=" + profile, "about:blank",
], { stdio: ["ignore", "ignore", "pipe"], windowsHide: true });

let processError;
let stderr = "";
processHandle.on("error", (error) => { processError = error; });
processHandle.stderr.setEncoding("utf8");
processHandle.stderr.on("data", (chunk) => { stderr = (stderr + chunk).slice(-2400); });

async function eventually(read, description) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    if (processError) throw processError;
    if (processHandle.exitCode !== null) throw Error("Browser stopped: " + stderr);
    const result = await read();
    if (result) return result;
    await delay(100);
  }
  throw Error("Timed out waiting for " + description + ". " + stderr);
}

let socket;
let sequence = 0;
const messages = new Map();
const pageErrors = [];
const externalRequests = [];

function command(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    const timeout = setTimeout(() => {
      messages.delete(id);
      reject(Error("Browser command timed out: " + method + ". " + stderr));
    }, 8000);
    messages.set(id, (response) => {
      clearTimeout(timeout);
      if (response.error) reject(Error(response.error.message));
      else resolve(response.result);
    });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const result = await command("Runtime.evaluate", { expression, returnByValue: true });
  if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description ?? expression);
  return result.result.value;
}

async function openFile(relative) {
  const url = new URL(relative, import.meta.url).href;
  const result = await command("Page.navigate", { url });
  assert.equal(result.errorText, undefined);
  await eventually(() => evaluate("document.readyState === 'complete' && location.href === "
    + JSON.stringify(url)), url);
  assert.equal(await evaluate("document.documentElement.scrollWidth <= innerWidth"), true, "no horizontal scroll");
}

const read = (id) => evaluate("document.getElementById(" + JSON.stringify(id) + ").textContent");
const disabled = (id) => evaluate("document.getElementById(" + JSON.stringify(id) + ").disabled");
const click = (id) => evaluate("document.getElementById(" + JSON.stringify(id) + ").click()");
async function setValue(id, value, event) {
  await evaluate("(() => { const node = document.getElementById(" + JSON.stringify(id) +
    "); node.value = " + JSON.stringify(value) + "; node.dispatchEvent(new Event(" +
    JSON.stringify(event) + ", { bubbles: true })); })()");
}

async function key(name, code, number) {
  const parameters = { key: name, code, windowsVirtualKeyCode: number };
  const text = name === "Enter" ? { type: "keyDown", text: "\r" } : { type: "rawKeyDown" };
  await command("Input.dispatchKeyEvent", { ...parameters, ...text });
  await command("Input.dispatchKeyEvent", { type: "keyUp", ...parameters });
}

try {
  const port = await eventually(async () => {
    try { return (await readFile(join(profile, "DevToolsActivePort"), "utf8")).split("\n")[0].trim(); }
    catch (error) { if (error.code !== "ENOENT") throw error; }
  }, "Chromium DevTools");
  const response = await fetch("http://127.0.0.1:" + port + "/json/list");
  const pages = await response.json();
  socket = new WebSocket(pages.find((page) => page.type === "page").webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  socket.addEventListener("message", ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) {
      const finish = messages.get(message.id);
      messages.delete(message.id);
      finish?.(message);
    } else if (message.method === "Runtime.exceptionThrown") {
      pageErrors.push(message.params.exceptionDetails);
    } else if (message.method === "Network.requestWillBeSent") {
      const url = message.params.request.url;
      if (/^https?:/i.test(url)) externalRequests.push(url);
    }
  });
  await command("Page.enable");
  await command("Runtime.enable");
  await command("Network.enable");
  await command("Network.emulateNetworkConditions", {
    offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0,
  });
  await command("Emulation.setDeviceMetricsOverride", {
    width: 360, height: 880, deviceScaleFactor: 1, mobile: false,
  });

  await openFile("../examples/physics/feedback-lab.html");
  assert.match(await read("reading"), /Step 0.*0\.00 cm.*5\.00 cm/);
  await click("step");
  assert.match(await read("reading"), /Step 1.*2\.50 cm.*2\.50 cm/);
  await setValue("gain", "1.5", "input");
  assert.match(await read("reading"), /Step 0/);
  await click("step");
  await click("step");
  await click("step");
  assert.equal(await read("history"), "0.00 → 7.50 → 3.75 → 5.63");
  assert.equal(await evaluate("document.querySelector('#trace').points.numberOfItems"), 4);
  await setValue("gain", "0", "input");
  await click("step");
  assert.equal(await read("history"), "0.00 → 0.00");
  await setValue("gain", "2.2", "input");
  for (let index = 0; index < 8; index += 1) await click("step");
  assert.match(await read("reading"), /Step 8.*-16\.50 cm.*21\.50 cm/);
  assert.equal(await disabled("step"), true);
  await click("reset");
  assert.equal(await disabled("step"), false);
  assert.match(await read("reading"), /Step 0/);
  await evaluate("document.querySelector('summary').focus()");
  await key("Enter", "Enter", 13);
  await eventually(() => evaluate("document.querySelector('details').open"), "keyboard answer reveal");
  console.log("PASS feedback lab: values, graph, bounds, reset and keyboard answer reveal");

  await openFile("../examples/computer-science/recursion-lab.html");
  for (let index = 0; index < 4; index += 1) await click("step");
  assert.equal(await evaluate("document.querySelectorAll('#stack li').length"), 4);
  assert.match(await read("stack"), /factorial\(0\) · active/);
  await click("step");
  assert.match(await read("stack"), /factorial\(1\) · received 1/);
  for (let index = 0; index < 3; index += 1) await click("step");
  assert.match(await read("reading"), /Final result: 6/);
  assert.equal(await evaluate("document.querySelectorAll('#stack li').length"), 0);
  assert.equal(await disabled("step"), true);
  await setValue("input", "5", "change");
  for (let index = 0; index < 12; index += 1) await click("step");
  assert.match(await read("reading"), /Final result: 120/);
  await setValue("input", "0", "change");
  await click("step");
  await click("step");
  assert.match(await read("reading"), /Final result: 1/);
  await click("base-case");
  for (let index = 0; index < 7; index += 1) await click("step");
  assert.match(await read("reading"), /Stack limit reached.*No result/);
  assert.equal(await evaluate("document.querySelectorAll('#stack li').length"), 6);
  await click("reset");
  assert.equal(await disabled("step"), false);
  assert.match(await read("reading"), /Ready to enter factorial\(0\)/);
  console.log("PASS recursion lab: push, return, 0!, 3!, 5!, overflow and reset");

  await openFile("../skills/learncraft/assets/templates/local-lab.html");
  assert.equal(await read("reading"), "2 s × 2 m/s = 4 m");
  await evaluate("document.querySelector('#time').focus()");
  await key("End", "End", 35);
  assert.equal(await read("reading"), "5 s × 2 m/s = 10 m");
  await key("Home", "Home", 36);
  assert.equal(await read("reading"), "0 s × 2 m/s = 0 m");
  await click("reset");
  assert.equal(await read("reading"), "2 s × 2 m/s = 4 m");
  console.log("PASS starter: default, keyboard slider bounds and reset");

  await command("Emulation.setScriptExecutionDisabled", { value: true });
  for (const relative of ["../examples/physics/feedback-lab.html",
    "../examples/computer-science/recursion-lab.html",
    "../skills/learncraft/assets/templates/local-lab.html"]) {
    await openFile(relative);
    assert.equal(await evaluate("Boolean(document.querySelector('noscript p')?.getClientRects().length)"), true);
  }
  assert.deepEqual(pageErrors, []);
  assert.deepEqual(externalRequests, []);
  console.log("PASS offline file loads, 360px layout, no page errors or external requests, and JavaScript-disabled paths");
} finally {
  if (socket?.readyState === WebSocket.OPEN) {
    await command("Browser.close").catch(() => {});
    socket.close();
  }
  if (processHandle.exitCode === null && !processError) {
    processHandle.kill();
    await delay(300);
  }
  const resolved = await realpath(profile);
  if (dirname(resolved) === tempRoot && basename(resolved).startsWith("learncraft-browser-")) {
    await rm(resolved, { recursive: true, force: true, maxRetries: 4, retryDelay: 150 });
  }
}
