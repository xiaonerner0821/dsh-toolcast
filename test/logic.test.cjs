// Pure-logic tests for client.js: model selection, diffing, bounded text.
// Runs in plain Node with stubbed React; no DOM and no dependencies.
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'client.js'), 'utf8');
let mod = null;
global.window = { __ModuleLoader__: { load: (m) => { mod = m; } }, __TLV_TEST__: {} };
const React = { createElement: (type, props, ...children) => ({ type, props, children }), Component: class {} ,
  useState: () => [], useEffect: () => {}, useRef: () => ({}), useMemo: (f) => f(), useLayoutEffect: () => {}, useSyncExternalStore: () => 'zh' };
eval(src);
mod.factory((name) => (name === 'react' ? React : null));
const api = window.__TLV_TEST__.api;
let fail = 0;
const eq = (a, b, msg) => { const ok = JSON.stringify(a) === JSON.stringify(b); if (!ok) { fail++; console.log('FAIL', msg, JSON.stringify(a), '!==', JSON.stringify(b)); } else console.log('ok  ', msg); };

// Fake partial-args view
function args(obj, done = true) {
  return { text: (k) => (typeof obj[k] === 'string' ? obj[k] : undefined), value: (k) => (typeof obj[k] === 'string' ? undefined : obj[k]),
    complete: () => done, has: (k) => k in obj, keys: () => Object.keys(obj) };
}
const call = (id, name, a, t, extra) => Object.assign({ callId: id, name, phase: 'start', time: t, turn: 3, args: args(a), argsRaw: JSON.stringify(a), subCalls: [] }, extra || {});
const result = (id, name, a, t0, t1, text, extra) => Object.assign({ kind: 'tool-result', callId: id, name, time: t1, callTime: t0, args: args(a), call: { name, argsRaw: JSON.stringify(a) }, content: [{ type: 'text', text }], isError: false, subCalls: [] }, extra || {});
function chatOf(nodes, legacy, turnOrder) {
  const map = new Map(nodes.map((n) => [n.key, n]));
  return { order: nodes.map((n) => n.key), nodes: { get: (k) => map.get(k) }, legacy: Object.assign({ runningCalls: [], partial: null }, legacy || {}), timeline: { turnOrder: turnOrder || [3], turns: new Map() } };
}
const loc = (turn) => ({ kind: 'step', turn: { turn }, step: { step: 1 } });
const toolNode = (root, turn) => ({ key: 'k' + root.callId, kind: 'tool-call', data: { root }, location: loc(turn) });

// 1. Latest settled tool of current turn, previous turn ignored
const oldCmd = result('a', 'pwsh', { command: 'ls' }, 1, 2, 'x\n[exit code: 0]');
const cmd = result('b', 'pwsh', { command: 'dir' }, 10, 20, 'out\n[exit code: 1]');
const ed = result('c', 'edit', { file_path: 'a.ts', old_string: 'a\nb', new_string: 'a\nc' }, 30, 31, 'ok');
let m = api.buildModel(chatOf([toolNode(oldCmd, 2), toolNode(cmd, 3), toolNode(ed, 3)]));
eq(m.history.map((x) => x.id), ['call:b', 'call:c'], 'history only current turn, chronological');
eq(m.live.id, 'call:c', 'live = newest settled (edit after command)');
eq(api.familyOf(m.live.block).view, 'diff', 'edit -> diff view');
eq(api.statusOf(m.history[0]), 'error', 'nonzero exit -> error');

// 2. running call beats everything, newest running when parallel
const r1 = call('d', 'grep', { pattern: 'foo' }, 40);
const r2 = call('e', 'write', { file_path: 'x.md', content: '# hi' }, 41, { phase: 'preparing' });
m = api.buildModel(chatOf([toolNode(cmd, 3), toolNode(r1, 3), toolNode(r2, 3)], { runningCalls: [r1, r2] }));
eq(m.live.id, 'call:e', 'newest running call');
eq(m.live.parallel, 2, 'parallel count');

// 3. reasoning after settled tool -> think
m = api.buildModel(chatOf([toolNode(cmd, 3)], { partial: { turn: 3, step: 2, blocks: [{ kind: 'reasoning', text: 'let me ' }, { kind: 'reasoning', text: 'think' }] } }));
eq([m.live.type, m.live.text], ['think', 'let me think'], 'reasoning partial -> think');

// 4. nothing yet in running turn -> waiting
m = api.buildModel(chatOf([toolNode(oldCmd, 2)], {}, [2, 3]));
eq(m.live.type, 'waiting', 'empty current turn -> waiting');

// 5. diff
const ops = api.diffLines(['a', 'b', 'c'], ['a', 'B', 'c', 'd']);
eq(ops.map((o) => o.t + o.text), ['=a', '-b', '+B', '=c', '+d'], 'diffLines');
eq(api.splitRows(ops).length, 4, 'split rows pair -/+');
const marked = api.markPairs([{ t: '-', text: 'return 10;' }, { t: '+', text: 'return 30;' }]);
eq([marked[0].mark, marked[1].mark], [[7, 8], [7, 8]], 'intra-line mark');
const h = api.hunkify(api.diffLines(Array.from({ length: 20 }, (_, i) => 'l' + i), Array.from({ length: 20 }, (_, i) => (i === 10 ? 'X' : 'l' + i))), 3);
eq(h.filter((o) => o.t === 'gap').map((o) => o.count), [7, 6], 'hunkify gaps');
const files = api.parsePatch('*** Begin Patch\n*** Update File: a.js\n@@ fn\n-x\n+y\n context\n*** Add File: b.md\n+new\n*** End Patch');
eq(files.map((f) => [f.path, f.op, f.ops.length]), [['a.js', 'Update', 4], ['b.md', 'Add', 1]], 'parsePatch');

// 6. families cover tools
const names = ['pwsh', 'bash', 'terminal_send', 'terminal_read', 'job_output', 'write', 'edit', 'apply_patch', 'read', 'read_image', 'grep', 'glob', 'lsp', 'web_search', 'web_fetch',
  'mcp__prismsearch__web_search', 'mcp__prismsearch__fetch_page', 'subagent', 'wait_agent', 'todo_write', 'create_goal', 'schedule_create', 'ask_user_question', 'a2ui_ask',
  'a2ui_render', 'render_ui', 'validate_dsh_ui', 'skill', 'present', 'workflow', 'cordis_inspect_query', 'cordis_run', 'plugin_manager', 'hindsight_search_knowledge_pages',
  'list_mcp_resources', 'session_search', 'office_render', 'team_task_create', 'something_new'];
const t = api.makeT('zh#1');
const expectView = { pwsh: 'shell', write: 'code', edit: 'diff', read: 'read', read_image: 'image', grep: 'search', web_search: 'web',
  subagent: 'agent', todo_write: 'todo', ask_user_question: 'question', present: 'files', something_new: 'card' };
for (const n of names) {
  const b = call('z', n, {}, 1);
  const f = api.familyOf(b);
  const d = api.describe({ type: 'tool', block: b }, t);
  if (!d.title || d.title.startsWith('n.')) { fail++; console.log('FAIL missing title for', n); }
  if (expectView[n] && expectView[n] !== f.view) { fail++; console.log('FAIL view for', n, f.view); }
}
console.log('ok   every tool family has a view and a localized title');
eq(api.shellExit(result('s', 'pwsh', {}, 0, 1, 'hello\n[exit code: 2]')).code, 2, 'shellExit');
eq(api.parseLinks('1. [Title](https://a.com/x) - snip').length, 1, 'parseLinks md');
// 7. bounded rendering helpers
const big = Array.from({ length: 5000 }, (_, i) => 'line ' + (i + 1)).join('\n');
const hd = api.headLines(big, 60);
eq([hd.lines.length, hd.lines[0], hd.more], [60, 'line 1', 4940], 'headLines');
const tl = api.tailLines(big, 60);
eq([tl.lines.length, tl.lines[59], tl.more], [60, 'line 5000', 4940], 'tailLines');
eq(api.tailLines('a\nb', 60).more, 0, 'tailLines small');
const readText = '<path>x</path>\n' + Array.from({ length: 2000 }, (_, i) => `${i + 1}: code ${i}`).join('\n') + '\n\n(Showing lines 1-2000 of 9000. Use offset=2001 to continue.)';
const pr = api.parseReadResult(readText);
eq([pr.rows.length, pr.total, pr.lastShown], [60, 9000, 2000], 'parseReadResult bounded');
eq(api.clipText(big).length < 4100, true, 'clipText bounded');
// Durations never read as 5m60s or 59.6s at the boundary.
eq([api.fmtDur(400), api.fmtDur(9990), api.fmtDur(58900), api.fmtDur(359499)], ['0.4s', '10s', '59s', '5m59s'], 'fmtDur seconds');
eq([api.fmtDur(359600), api.fmtDur(360000), api.fmtDur(60000), api.fmtDur(64200)], ['6m00s', '6m00s', '1m00s', '1m04s'], 'fmtDur carries into the minute');
eq([api.fmtDur(9 * 60000 + 59900), api.fmtDur(-1), api.fmtDur(null)], ['10m00s', '', ''], 'fmtDur edges');
// 8. background subagent: launch receipt hides, completion notice shows then expires
const launch = result('sa', 'subagent', { description: 'count', prompt: 'p' }, 50, 51, 'started subagent agent-1', { meta: { kind: 'activation', name: 'agent-1' } });
m = api.buildModel(chatOf([toolNode(launch, 3)]), 60);
eq(m.live.type, 'waiting', 'background launch -> panel steps back to waiting');
const ctxNode = { key: 'ctx1', kind: 'turn-trigger', data: { seq: 99, time: 1000, content: [{ type: 'text', text: 'done!' }], source: { kind: 'subagent-settled', summary: 'agent-1 completed', stopReason: 'completed' } }, location: loc(3) };
m = api.buildModel(chatOf([toolNode(launch, 3), ctxNode]), 2000);
eq(m.live.type, 'agent-settled', 'settled notice shows');
m = api.buildModel(chatOf([toolNode(launch, 3), ctxNode], { partial: { turn: 3, step: 4, blocks: [{ kind: 'reasoning', text: 'ok' }] } }));
eq(m.live.type, 'agent-settled', 'notice outranks follow-up thinking');
const later = call('later', 'read', { file_path: 'x' }, 5000);
m = api.buildModel(chatOf([toolNode(launch, 3), ctxNode, toolNode(later, 3)]));
eq(m.live.id, 'call:later', 'a newer tool call takes the stage back');
// 9. parallel batch stages only its newest member; questions defer to DSH
const p1 = call('p1', 'grep', { pattern: 'a' }, 100);
const p2 = call('p2', 'read', { file_path: 'b' }, 101);
const p2done = result('p2', 'read', { file_path: 'b' }, 101, 105, 'x');
m = api.buildModel(chatOf([toolNode(p1, 3), toolNode(p2done, 3)], { runningCalls: [p1] }));
eq(m.live.id, 'call:p2', 'parallel batch keeps its newest member, never flips back');
const p1done = result('p1', 'grep', { pattern: 'a' }, 100, 110, 'hit');
m = api.buildModel(chatOf([toolNode(p1done, 3), toolNode(p2done, 3)], { runningCalls: [p1] }));
eq(m.live.id, 'call:p2', 'still the newest member while a sibling runs');
const q = call('q1', 'ask_user_question', { questions: [{ question: 'ok?' }] }, 200);
m = api.buildModel(chatOf([toolNode(p2done, 3), toolNode(q, 3)], { runningCalls: [q] }));
eq([m.live, m.history.some((x) => x.id === 'call:q1')], [null, false], 'pending question hides the dock');
// 10. context injections
const ctx = (seq, time, source, content, turn = 3, extra) => Object.assign({ key: 'c' + seq, kind: 'context', data: Object.assign({ kind: 'context', seq, time, source, content: content || [] }, extra || {}), location: loc(turn) });
const instr = ctx(10, 9000, { kind: 'agent-instructions', form: 'instructions', baseline: true, changes: [{ action: 'set', path: 'C:/u/.dsh/AGENTS.md' }] }, [{ type: 'text', text: '# rules' }]);
const catalog = ctx(11, 9001, { kind: 'skill-catalog', form: 'catalog', entries: [{ name: 'a', description: 'x' }, { name: 'b', description: 'y' }] }, [{ type: 'text', text: 'list' }]);
m = api.buildModel(chatOf([instr, catalog]), 9100);
eq([m.live.type, m.live.entries.length, m.live.entries.map((e) => e.kind)], ['context', 2, ['instructions', 'catalog']], 'turn-opening injections form one context panel');
eq(m.live.entries[0].lines[0].act, 'ctx.loaded', 'baseline instructions read as loaded');
const thinking = { partial: { turn: 3, step: 1, blocks: [{ kind: 'reasoning', text: 'hmm' }] } };
m = api.buildModel(chatOf([instr, catalog], thinking), 9500);
eq(m.live.type, 'context', 'context holds the stage briefly over thinking');
m = api.buildModel(chatOf([instr, catalog], thinking), 20000);
eq(m.live.type, 'think', 'thinking takes over after the hold');
const afterCtx = call('rd', 'read', { file_path: 'x' }, 9200);
m = api.buildModel(chatOf([instr, catalog, toolNode(afterCtx, 3)], { runningCalls: [afterCtx] }), 9300);
eq(m.live.id, 'call:rd', 'a tool call takes over from context at once');
const old = ctx(5, 100, { kind: 'agent-instructions', form: 'instructions', changes: [{ action: 'set', path: 'A.md' }] }, [], 2);
m = api.buildModel(chatOf([old, toolNode(afterCtx, 3)], undefined, [2, 3]), 9300);
eq(m.history.some((x) => x.type === 'context'), false, 'earlier turns stay out');
const skill = ctx(12, 30000, { kind: 'skill-invocation', name: 'frontend-design' }, [{ type: 'text', text: 'line1\n\nline2' }]);
const tools = ctx(13, 30001, { kind: 'tool-changes' }, [{ type: 'tool-addition', toolName: 'web_fetch' }, { type: 'tool-removal', toolName: 'old' }]);
const rdDone = result('rd', 'read', { file_path: 'x' }, 9200, 9300, 'x');
m = api.buildModel(chatOf([toolNode(rdDone, 3), skill, tools]), 30100);
eq([m.live.entries[0].kind, m.live.entries[0].title, m.live.entries[0].lines, m.live.entries[1].kind, m.live.entries[1].lines], ['skill', 'frontend-design', ['line1', 'line2'], 'tools', ['+ web_fetch', '− old']], 'skill and tool-change entries');
eq(m.history.filter((x) => x.type === 'context').length, 1, 'injections after a tool call form a new group');
const huge = ctx(14, 40000, { kind: 'mystery' }, [{ type: 'text', text: Array.from({ length: 5000 }, (_, i) => 'x'.repeat(500) + i).join('\n') }]);
m = api.buildModel(chatOf([huge]), 40001);
eq([m.live.entries[0].lines.length <= 32, m.live.entries[0].lines.every((l) => l.length <= 201)], [true, true], 'unknown context stays bounded');
const d = api.describe(m.live, api.makeT('zh#1'));
eq([d.title, d.icon], ['上下文注入', 'inject'], 'context header');
console.log(fail ? `${fail} FAILED` : 'ALL PASSED');
process.exit(fail ? 1 : 0);
