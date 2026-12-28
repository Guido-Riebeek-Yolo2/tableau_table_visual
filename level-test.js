/* Test only: can the grid add and remove the Grid Level fields itself, without workbook changes?
   Opened by level-test.html, or on a live dashboard (viewing only) with Ctrl+Alt+L in the grid. */
async function levelTest(ws) {
document.body.insertAdjacentHTML("beforeend", `<div style="position:fixed;inset:0;z-index:9999;background:#fff;color:#222;padding:12px;box-sizing:border-box;font:13px Arial,sans-serif">
  <b>Level test</b> <span id="ltState">Running…</span> <button id="ltCopy">Copy results</button>
  <textarea id="ltOut" readonly style="display:block;box-sizing:border-box;width:100%;height:calc(100% - 40px);margin-top:10px;font:12px Consolas,monospace"></textarea></div>`);
const out = document.getElementById("ltOut"), env = tableau.extensions.environment;
document.getElementById("ltCopy").onclick = () => { out.select(); document.execCommand("copy"); };
const say = s => { out.value += (out.value ? "\n" : "") + s; out.scrollTop = 1e9; };
const sec = t => ((performance.now() - t) / 1000).toFixed(2) + " s", pause = ms => new Promise(r => setTimeout(r, ms));
const msg = e => (e && (e.errorCode ? e.errorCode + ": " : "") + e.message) || String(e);
let changes = 0;
ws.addEventListener(tableau.TableauEventType.SummaryDataChanged, () => changes++);
say(`Tableau ${env.tableauVersion}, ${env.context}, ${env.mode}, API ${env.apiVersion}`);

// Every pill on the Marks card, in order. Tableau counts positions across the whole card, not per tile.
async function card() {
  const spec = await ws.getVisualSpecificationAsync(), i = spec.activeMarksSpecificationIndex;
  return { i, pills: spec.marksSpecifications[i].encodings.filter(e => e.field).map(e => ({ tile: e.id || "(no tile)", type: e.type, name: e.field.name, id: e.field.fieldId })) };
}
const names = r => r.map(f => f.name).join(" | ");
async function columns() { return (await ws.getSummaryColumnsInfoAsync()).map(c => c.fieldName); }
async function count() {
  const r = await ws.getSummaryDataReaderAsync(undefined, { ignoreSelection: true });
  try { return r.totalRowCount; } finally { await r.releaseAsync(); }
}
async function readAll() {
  const t = performance.now(), r = await ws.getSummaryDataReaderAsync(undefined, { ignoreSelection: true });
  try { if (r.totalRowCount) await r.getAllPagesAsync(); return `${r.totalRowCount} rows, read in ${sec(t)}`; } finally { await r.releaseAsync(); }
}
let levels = [];
const want = n => levels.slice(0, n).map(f => f.name).join();
const loaded = async () => { const c = await columns(); return levels.filter(f => c.includes(f.name)).map(f => f.name).join(); };
const where = async () => { const c = await card(); return levels.map((f, i) => (i + 1) + ":" + ((c.pills.find(p => p.name === f.name) || {}).tile || "-")).join(" "); };

// Runs one change, then waits until the data holds exactly the first n levels and Tableau has reported new data.
async function change(n, fn) {
  const t = performance.now(), before = changes;
  try { await fn(); } catch (e) { return { ok: false, why: "refused, " + msg(e) }; }
  let have;
  for (const end = t + 10000; performance.now() < end; await pause(100)) if ((have = await loaded()) === want(n)) break;
  if (have !== want(n)) return { ok: false, why: "accepted, but the data has: " + (have || "no levels") + ", tiles " + await where() };
  while (changes === before && performance.now() < t + 60000) await pause(25);
  return { ok: true, why: `${changes === before ? "NO new data event after" : "new data after"} ${sec(t)}, ${await count()} rows, tiles ${await where()}` };
}
async function dropFrom(n) {               // takes levels n+1.. off the card, wherever they are
  for (;;) {
    const c = await card(), below = levels.slice(n).map(f => f.name), at = c.pills.findIndex(p => below.includes(p.name));
    if (at < 0) return;
    let k = 1; while (at + k < c.pills.length && below.includes(c.pills[at + k].name)) k++;
    await ws.spliceMarksCardFieldsAsync(c.i, "custom", at, k, []);
    if ((await card()).pills.length >= c.pills.length) throw new Error("the pills were not removed");
  }
}
async function add(from, to, type) {       // puts levels from+1..to back, right after level `from`
  const c = await card(), at = c.pills.findIndex(p => p.name === levels[Math.max(from - 1, 0)].name) + 1;
  await ws.spliceMarksCardFieldsAsync(c.i, type, at, 0, levels.slice(from, to).map(f => f.id));
}
async function filter(fn) {
  const t = performance.now(), before = changes;
  await fn();
  while (changes === before && performance.now() < t + 30000) await pause(25);
}

async function run() {
  const start = await card(); levels = start.pills.filter(p => p.tile === "rows");
  const all = levels.length; let type = null;
  try {
    say("\nSTART: " + await readAll() + "\n  Pills: " + start.pills.map(p => p.tile + "=" + p.name).join(" | "));
    if (all < 2) { say("This sheet needs at least two fields on the Rows tile."); return; }

    say("\n1. REMOVE the levels below " + levels[0].name);
    let r = await change(1, () => dropFrom(1));
    say(`  ${r.ok ? "WORKS, " : "no, "}${r.why}`);
    if (!r.ok) return;

    say("\n2. ADD level 2 back");
    for (const as of ["custom", "detail", "rows"]) {
      r = await change(2, () => add(1, 2, as));
      say(`  as "${as}": ${r.ok ? "WORKS, " : "no, "}${r.why}`);
      const onRows = r.ok && (await card()).pills.find(p => p.name === levels[1].name && p.tile === "rows");
      if (r.ok && (!type || onRows)) type = as;
      if (await loaded() !== want(1)) await change(1, () => dropFrom(1));
      if (onRows) break;
    }
    if (!type) return;

    say("\n3. OPEN ONE MONTH: filter on it, add the levels one by one, as the grid would");
    if ((await ws.getFiltersAsync()).some(f => f.fieldName === levels[0].name)) say("  Skipped: the sheet already filters on this field.");
    else {
      const rd = await ws.getSummaryDataReaderAsync(undefined, { ignoreSelection: true });
      let value;
      try { const p = await rd.getPageAsync(0), c = p.columns.find(c => c.fieldName === levels[0].name); value = c && p.data[0][c.index].formattedValue; }
      finally { await rd.releaseAsync(); }
      let filtered = false;
      try {
        let t = performance.now();
        await filter(() => ws.applyFilterAsync(levels[0].name, [value], "replace", { isExcludeMode: false })); filtered = true;
        say(`  filter on ${value}: ${sec(t)}, ${await count()} rows`);
        for (let n = 2; n <= Math.min(all, 3); n++) {
          r = await change(n, () => add(n - 1, n, type)); say(`  + level ${n}: ${r.ok ? "" : "no, "}${r.why}`);
          if (!r.ok) break;
        }
        say("  " + await readAll() + ", " + sec(t) + " in total");
      } catch (e) { say("  no, " + msg(e)); }
      finally {
        const t = performance.now(); await dropFrom(1);
        if (filtered) await filter(() => ws.clearFilterAsync(levels[0].name));
        say(`  closed again: ${sec(t)}, ${await count()} rows`);
      }
    }
  } catch (e) { say("\nTest stopped: " + msg(e)); }
  finally {
    say("\n4. PUT EVERYTHING BACK");
    try {
      if (await loaded() === want(all)) say("  Nothing to put back.");
      else {
        const have = (await loaded()).split(",").filter(Boolean).length, r = await change(all, () => add(have, all, type || "custom"));
        say(r.ok ? "  Restored, " + r.why : "  NOT restored, " + r.why);
      }
    } catch (e) { say("  NOT restored, " + msg(e)); }
    say(env.mode === "authoring" ? "  Close the workbook without saving either way." : "  Reload the dashboard to get the grid back.");
    say("\nDONE");
  }
}

try { await run(); } catch (e) { say("Test stopped: " + msg(e)); }
document.getElementById("ltState").textContent = "Done. Copy the results and paste them in the chat.";
}
