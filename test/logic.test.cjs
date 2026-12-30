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
eq([pr.rows.length, pr.total, pr.returnedCount, pr.start, pr.end], [60, 9000, 2000, 1, 2000], 'parseReadResult bounded with file total and returned range');
const shortRead = api.parseReadResult('1: only line\n(End of file - total 1 lines)');
eq([shortRead.rows.length, shortRead.total, shortRead.returnedCount, shortRead.start, shortRead.end], [1, 1, 1, 1, 1], 'single-line EOF trailer');
const emptyRead = api.parseReadResult('');
eq([emptyRead.rows.length, emptyRead.total, emptyRead.returnedCount, emptyRead.start, emptyRead.end], [0, null, null, 0, 0], 'empty response has no invented counts');
const zero = api.parseReadResult('(End of file - total 0 lines)');
eq([zero.returnedCount, zero.total], [0, 0], 'known empty file differs from missing metadata');
const noTrailer60 = api.parseReadResult(Array.from({ length: 60 }, (_, i) => `${i + 1}: line`).join('\n'));
eq([noTrailer60.rows.length, noTrailer60.total, noTrailer60.returnedCount, noTrailer60.start, noTrailer60.end], [60, null, null, 1, 60], '60-line preview without trailer is not a file total');
const offsetLines = Array.from({ length: 23 }, (_, i) => `${51 + i}: line`).join('\n');
for (const tail of ['(Showing lines 51-73 of 73.)', '(End of file - total 73 lines)']) {
  const text = '<content>\n' + offsetLines + '\n\n' + tail + '\n</content>';
  const offsetRead = api.parseReadResult(text);
  eq([offsetRead.rows.length, offsetRead.total, offsetRead.returnedCount, offsetRead.start, offsetRead.end], [23, 73, 23, 51, 73], 'offset range separates returned count from file total: ' + tail);
}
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
// 11. a fresh follow-up never flashes the previous turn's panel
const prev = result('p9', 'pwsh', { command: 'dir' }, 5000, 5100, 'ok\n[exit code: 0]');
// The Session status stream can say running before Chat has a new user node or turn/start.
const staleChat = chatOf([toolNode(prev, 3)]);
staleChat.timeline.turns.set(3, { turn: 3, status: 'closed', end: { seq: 19, time: 5200 } });
const opening = api.buildModel(staleChat, 9500);
eq([opening.live.type, opening.history.length], ['waiting', 0], 'running before new chat data: closed turn must not supply the panel or timeline');
const userNode = (seq, turn) => ({ key: 'u' + seq, kind: 'user', data: { kind: 'user', messageId: 'm' + seq, seq, time: 9000 + seq, content: [{ type: 'text', text: 'next' }] }, location: turn === undefined ? undefined : loc(turn) });
m = api.buildModel(chatOf([toolNode(prev, 3), userNode(20)], undefined, [3]), 9500);
eq([m.live.type, m.history.length], ['waiting', 0], 'a just-sent follow-up stages waiting, not the previous turn');
const prompt = { key: 'sp1', kind: 'system-prompt', data: { visibility: 'hidden' }, location: undefined };
m = api.buildModel(chatOf([toolNode(prev, 3), userNode(20), prompt], undefined, [3]), 9500);
eq([m.live.type, m.history.length], ['waiting', 0], 'hidden prompt nodes after the message keep waiting');
const steering = { key: 'u21', kind: 'steering', data: { kind: 'steering', seq: 21, time: 9600, content: [] }, location: loc(4) };
m = api.buildModel(chatOf([toolNode(prev, 3), userNode(20), steering], undefined, [3]), 9600);
eq([m.live.type, m.history.length], ['waiting', 0], 'a steer with nothing after it waits too');
const newCtx = ctx(22, 9700, { kind: 'agent-instructions', form: 'instructions', changes: [{ action: 'set', path: 'B.md' }] }, [], 4);
m = api.buildModel(chatOf([toolNode(prev, 3), userNode(20), newCtx], undefined, [3, 4]), 9800);
eq([m.live.type, m.live.entries[0].kind], ['context', 'instructions'], "the new turn's first panel shows as soon as it exists");
const firstRun = call('n1', 'read', { file_path: 'x' }, 9700);
m = api.buildModel(chatOf([toolNode(prev, 3), userNode(20), toolNode(firstRun, 4)], { runningCalls: [firstRun] }, [3, 4]), 9800);
eq(m.live.id, 'call:n1', 'a running call of the new turn stages at once');
m = api.buildModel(chatOf([toolNode(prev, 3)], undefined, [3]), 9500);
eq(m.live.id, 'call:p9', 'without a new message the last panel still stays');
// The timeline can lag behind the nodes: adopt the turn the newest node names.
m = api.buildModel(chatOf([toolNode(prev, 3), ctx(30, 9600, { kind: 'skill-catalog', form: 'catalog', entries: [{ name: 'a', description: 'x' }] }, [], 4)], undefined, [3]), 9700);
eq([m.live.type, m.live.entries && m.live.entries[0].kind, m.history.length], ['context', 'catalog', 1], 'nodes of an unlisted turn become the current turn');
m = api.buildModel(chatOf([toolNode(prev, 3), userNode(31, 4)], undefined, [3]), 9700);
eq([m.live.type, m.history.length], ['waiting', 0], 'a message that already names the new turn also waits');
// A waiting item must snap the dock away from a prior call id instead of
// letting useDebounced keep the old panel for 260ms.
eq(api.shouldSnapLive({ type: 'waiting', id: 'waiting' }), true, 'waiting state snaps immediately');
eq(api.shouldSnapLive({ type: 'tool', id: 'call:new' }), false, 'real tool calls remain debounced');
eq(api.shouldSnapLive(null), true, 'empty live state snaps away');
// 12. Messages are durable input, not the wait tool's result or a child transcript.
const letter = (seq, peer, body, turn = 3) => ctx(seq, 1000 + seq, { kind: 'agent-message', form: 'relay', senderSessionId: 'session-' + seq },
  [{ type: 'text', text: `Agent ${peer} sent a message: ` }, { type: 'text', text: body }], turn);
const one = letter(61, 'review', 'First line\nsecond line');
const two = letter(62, 'nested/qa', '<b>not markup</b>');
const wait = call('wait', 'wait_agent', { timeout_ms: 30000 }, 1040);
const doneWait = result('wait', 'wait_agent', {}, 1040, 1061, '{"timedOut":false}');
const snapshot = (...nodes) => api.buildModel(chatOf(nodes), 1090);
m = snapshot(ctxNode, one, two);
eq([m.live.id, m.live.from, m.live.text], ['relay:62', 'nested/qa', '<b>not markup</b>'], 'latest incoming body, author and route retained');
eq(m.history.map(x => x.id), ['settled:99', 'relay:61', 'relay:62'], 'both letters and runtime notice can be revisited');
m = snapshot(toolNode(wait, 3), one, two);
eq([m.live.id, m.live.messages.map(x => x.text)], ['call:wait', ['First line\nsecond line', '<b>not markup</b>']], 'active wait shows actual recent arrivals');
m = snapshot(toolNode(doneWait, 3), one, two);
eq(m.history.find(x => x.id === 'call:wait').messages.map(x => x.id), ['relay:61'], 'past wait excludes messages from its future');
eq(snapshot(letter(61, 'old', 'old body', 2), toolNode(wait, 3)).live.messages.length, 0, 'wait does not pull mail from previous turn');
eq(snapshot(ctx(63, 1063, { kind: 'session-relay', form: 'relay' }, [{ type: 'text', text: 'other relay' }])).live.type, 'context', 'non-agent relay remains context');
const noText = ctx(64, 1064, { kind: 'agent-message', senderSessionId: 'session-64' }, [{ type: 'image', data: 'not rendered' }]);
eq([snapshot(noText).live.from, snapshot(noText).live.text], ['session-64', ''], 'no invented text or agent identity');
const send = result('send', 'send_message', { agent: 'review', message: 'Please verify the fix' }, 1, 2, 'message delivered to agent review');
function stageText(item, language = 'zh') {
  const textOf = n => n == null || typeof n === 'boolean' ? '' : Array.isArray(n) ? n.map(textOf).join(' ') : typeof n !== 'object' ? String(n) :
    typeof n.type === 'function' ? textOf(n.type({ ...n.props, children: n.children })) : textOf(n.children);
  return textOf(api.Stage({ item, t: api.makeT(language) }));
}
// The visible breadcrumb, not just its title, must contain the original read argument.
const deepPath = String.raw`D:\cache\npm\_npx\c8633a242642d858\node_modules\@deepseek-ai\dsh-agent-preset\skills\dsh-doc\references\host-plugin.md`;
for (const [name, key, path] of [['read', 'file_path', deepPath], ['read_file', 'path', '\\\\server\\share\\' + 'long segment '.repeat(10) + 'file.txt'], ['read', 'path', '/tmp/' + 'x'.repeat(200) + '/file.ts']]) {
  for (const block of [call('path', name, { [key]: path }, 1), result('path', name, { [key]: path }, 1, 2, '1: sample')]) {
    eq(stageText({ type:'tool', block }).includes(path), true, `${name} ${block.kind || block.phase}: full path is visible`);
  }
}
eq(stageText({ type:'tool', block:call('write-path', 'write', {file_path:deepPath, content:'ok'}, 1) }).includes(deepPath), false, 'write breadcrumb stays compact');
const outbound = stageText(snapshot(toolNode(send, 3)).live);
eq(['发给 @review', 'Please verify the fix', '投递回执'].every(v => outbound.includes(v)), true, 'outgoing message distinct from delivery receipt');
eq(stageText(snapshot(two).live).includes('来自 @nested/qa'), true, 'relay opens incoming message view');
eq(stageText(snapshot(ctxNode).live).includes('完成通知'), true, 'runtime notice is not attributed to child');
eq(stageText(snapshot(toolNode(doneWait, 3)).live).includes('有新输入待处理'), true, 'pending input does not imply a reply');
eq(stageText(snapshot(toolNode(result('w2', 'wait_agent', {}, 3, 4, '{"timedOut":true}'), 3)).live, 'en').includes('Wait timed out'), true, 'timeout is a wait result');
eq(stageText(snapshot(toolNode(result('w3', 'wait_agent', {}, 3, 4, 'error detail', { isError: true }), 3)).live).includes('error detail'), true, 'failed wait keeps tool error');
// Only tool-side tiles opt into the new motion/palette, never the existing art.
function railOf(item) {
  let n = api.Stage({ item, t, mode: 'unified', setMode: () => {} });
  const unwrap = x => typeof x?.type === 'function' ? unwrap(x.type({ ...x.props, children: x.children })) : x;
  n = unwrap(n);
  const side = unwrap(n.children[0]);
  return { rail: side.props['data-rail'], live: !!side.children[0]?.props?.className?.includes('is-live') };
}
for (const [name, icon] of [['read', 'read'], ['grep', 'search'], ['write', 'write'], ['skill', 'book'], ['todo_write', 'todo'], ['get_goal', 'goal'], ['edit', 'diff'], ['apply_patch', 'diff'], ['pwsh', 'terminal']]) {
  const open = call('rail', name, {}, 10);
  const done = result('rail', name, {}, 10, 20, 'ok');
  eq([open, done].map(block => railOf({ type: 'tool', block })), [{ rail: icon, live: true }, { rail: icon, live: false }], `${name}: rail switches from live to settled`);
}
const protectedItems = [{ type: 'think', text: 'Review', running: true }, snapshot(one).live, snapshot(instr).live, snapshot(ctxNode).live];
eq(protectedItems.every(item => railOf(item).rail === undefined), true, 'thinking, incoming, context and completion keep their original rails');
eq(api.normalizeTermTheme('light', true), 'light', 'saved light wins on a dark host');
eq(api.normalizeTermTheme('dark', false), 'dark', 'saved dark wins on a light host');
eq([null, 'auto', 'invalid'].map(v => api.normalizeTermTheme(v, true)), ['dark', 'dark', 'dark'], 'legacy or unset preference on a dark host');
eq(api.normalizeTermTheme(null, false), 'light', 'first visit on a light host');
eq([t('termTheme.auto'), t('termTheme.light'), t('termTheme.dark')], ['跟随', '浅色', '深色'], 'terminal mode buttons include host-follow mode');
eq(api.ICONS.read.some(path => path.includes('M4 14.667')), true, 'read rail uses the Lucide file-text icon');
eq([t('termTheme.light'), t('termTheme.dark')], ['浅色', '深色'], 'terminal mode buttons use short Chinese labels');
// Inspect the actual Dock wrapper, not a standalone tool view: special stages
// need the same single divider even though they do not render ToolRail.
function hostParts(chat) {
  const dock = api.LiveDock({ useConversation: pick => pick({ views: new Map([['chat', chat]]) }), useSession: pick => pick({ running: true }) });
  const parts = { grips: 0, stage: null, particle: null };
  function visit(node) {
    if (Array.isArray(node)) { node.forEach(visit); return; }
    if (!node || typeof node !== 'object') return;
    if (node.props?.role === 'separator' && node.props['aria-orientation'] === 'vertical') parts.grips++;
    if (node.props?.activity && node.props.icon) parts.particle = node.props.icon;
    if (node.type === api.Stage) parts.stage = node.props.item.type;
    if (typeof node.type === 'function' && !node.type.prototype?.render) visit(node.type({ ...node.props, children: node.children }));
    else visit(node.children);
  }
  visit(dock);
  return parts;
}
for (const [kind, chat] of [ ['waiting', chatOf([])], ['tool', chatOf([toolNode(cmd, 3)])],
  ['context', chatOf([instr])], ['relay', chatOf([one])], ['agent-settled', chatOf([ctxNode])],
  ...[['think','reasoning'],['reply','text']].map(([kind, block]) => [kind, chatOf([], { partial: { turn:3, step:1, blocks:[{kind:block,text:'abcd'}] } })]) ]) {
  const icons = { waiting:'wait', tool:'terminal', context:'inject', relay:'agent-incoming', 'agent-settled':'agent-done', think:'brain', reply:'quill' };
  eq(hostParts(chat), {grips:1, stage:kind, particle:icons[kind]}, `shared divider and particle identity on ${kind}`);
}
const ended = { ...ctxNode, data:{ ...ctxNode.data, source:{ ...ctxNode.data.source, stopReason:'failed' } } };
eq(hostParts(chatOf([ended])).particle, 'agent-failed', 'failed child uses the cross, not the success glyph');
for (const [name, icon] of [['preview_operation','cube'], ['mcp__example__resources','plug'], ['working_directory','folder'], ['plugin_manager','package'], ['workflow','flow'], ['interrupt_agent','stop'], ['wait_agent','agent-wait'], ['send_message','agent-send']]) {
  eq(hostParts(chatOf([toolNode(call('sample', name, {}, 1),3)])).particle, icon, `${name}: correct particle target`);
}
eq(hostParts(chatOf([toolNode(q, 3)], { runningCalls:[q] })), {grips:0, stage:null, particle:null}, 'no divider or particle when DSH owns the native question');
// A whole run on one side shares one uninterrupted hatch, including wrapped lines.
const uneven = result('split', 'edit', { file_path: 'a.ts', old_string: 'keep\none\ntwo\nthree\nanchor\nend', new_string: 'keep\nanchor\nfour\nfive\nend' }, 10, 20, 'ok');
function diffNodes(mode) {
  const nodes = [];
  function visit(n) {
    if (Array.isArray(n)) return n.forEach(visit);
    if (!n || typeof n !== 'object') return;
    if (typeof n.type === 'function') return visit(n.type({ ...n.props, children: n.children }));
    nodes.push(n);
    visit(n.children);
  }
  visit(api.Stage({ item: { type: 'tool', block: uneven }, t, mode, setMode: () => {} }));
  return nodes;
}
const splitNodes = diffNodes('split');
for (const mode of ['unified', 'split']) {
  const group = diffNodes(mode).find(n => n.props?.['aria-label'] === t('diffMode'));
  eq(group.children.flat().map(b => [b.children[0]?.props?.name, b.children[1], b.props['aria-pressed']]),
    [['unifiedLayout', t('unified'), mode === 'unified'], ['splitLayout', t('split'), mode === 'split']],
    `diff mode icons keep their labels and pressed state (${mode})`);
}
eq(splitNodes.filter(n => n.props?.['data-t'] === 'void').map(n => n.children.length), [0, 0], 'one empty full-height cell per one-sided run');
eq(splitNodes.filter(n => n.props?.className === 'tlv-split-lines').map(n => n.children.flat().length), [3, 2], 'adjacent deleted and added lines retain their individual text rows');
eq(diffNodes('unified').filter(n => n.props?.className === 'tlv-dr').map(n => n.props['data-t']), ['=', '-', '-', '-', '=', '+', '+', '='], 'unified diff preserves individual lines and order');
const readSingle = result('read-single', 'read', { file_path: 'notes.md' }, 1, 2, '(End of file - total 1 lines.)\n1: hello');
const readSingleText = stageText({ type: 'tool', block: readSingle });
eq((readSingleText.match(/notes\.md/g) || []).length, 1, 'read panel hides duplicate filename-only path row');
const bareEdit = result('edit-single', 'edit', { file_path: 'notes.md', old_string:'one', new_string:'two' }, 1, 2, 'ok');
eq((stageText({ type:'tool', block:bareEdit }).match(/notes\.md/g) || []).length, 1, 'edit header renders a bare filename only once');
const diffLongPath = deepPath;
const diffLong = result('diff-long', 'edit', { file_path: diffLongPath, old_string: 'one', new_string: 'two' }, 1, 2, 'ok');
const diffLongText = stageText({ type: 'tool', block: diffLong });
eq(diffLongText.includes(diffLongPath), true, 'diff tab keeps original directory path');
eq(diffLongText.includes('…' + diffLongPath.slice(-47)), false, 'diff tab does not use shortPath');
const patchSingle = result('patch-single', 'apply_patch', { input: '*** Begin Patch\n*** Update File: src/one.js\n@@\n-old\n+new\n*** End Patch' }, 1, 2, 'ok');
eq(stageText({ type: 'tool', block: patchSingle }).includes('src/one.js'), true, 'single-file patch keeps original path');
const patchMulti = result('patch-multi', 'apply_patch', { input: '*** Begin Patch\n*** Update File: a.js\n@@\n-old\n+new\n*** Update File: b.md\n@@\n-old\n+new\n*** End Patch' }, 1, 2, 'ok');
eq(stageText({ type: 'tool', block: patchMulti }).includes('a.js, b.md'), true, 'multi-file patch keeps file list label');
// The full path gets the whole header width on its own row and never wraps: a
// long path scrolls sideways instead of becoming a tall block.
function rawTree(item) {
  let n = api.Stage({ item, t, mode: 'unified', setMode: () => {} });
  const unwrap = x => typeof x?.type === 'function' ? unwrap(x.type({ ...x.props, children: x.children })) : x;
  return unwrap(n);
}
function findNode(node, pred) {
  if (Array.isArray(node)) { for (const x of node) { const hit = findNode(x, pred); if (hit) return hit; } return null; }
  if (!node || typeof node !== 'object') return null;
  if (pred(node)) return node;
  return findNode(node.children, pred);
}
const diffHead = findNode(rawTree({ type: 'tool', block: diffLong }), n => String(n.props?.className || '').includes('tlv-diff-head'));
eq(!!diffHead, true, 'diff header exists');
eq(String(diffHead.props.className).includes('has-full-path'), true, 'diff header marks the full-path layout');
const diffCrumb = (diffHead.children || []).flat(Infinity).find?.(c => c && typeof c === 'object' && String(c.props?.className || '') === 'tlv-ed-crumb');
eq(!!diffCrumb, true, 'full path is a direct header child, so it spans the whole row');
eq(String(findNode(diffHead, n => String(n.props?.className || '') === 'tlv-diff-meta')?.props?.className || '').includes('has-full-path'), false, 'meta no longer narrows the path row');
eq(/\.has-full-path>\.tlv-ed-crumb\{[^}]*white-space:nowrap/.test(src) && !/\.has-full-path>\.tlv-ed-crumb\{[^}]*white-space:pre-wrap/.test(src), true, 'full path stays on one line');

// The particle rail hides the native icon with its own data attribute as well as the class: React rewrites
// className when a waiting view settles (live -> done) and used to expose the old native glyph beside the
// particle one. Both selectors must keep the native icon hidden, and fallback must clear both.
eq(/\.tlv-root \[data-particle-native\]\{display:none!important\}/.test(src), true, 'particle rail hides the native icon by attribute even after React rewrites className');
eq((src.match(/setAttribute\('data-particle-native',''\)/g) || []).length >= 2, true, 'both particle setup paths mark the native icon with the attribute');
eq(src.includes("native.removeAttribute('data-particle-native')"), true, 'fallback clears the native-icon attribute');

// DSH 0.4 ChatSnapshot has no `legacy` record: running tool calls and the streaming reply are Chat nodes.
function chatNew(nodes, turnOrder) { const c = chatOf(nodes, {}, turnOrder); delete c.legacy; return c; }
const settledMark = result('g', 'edit', { file_path: 'b.ts', old_string: 'x', new_string: 'y' }, 44, 45, 'ok');
const runningCall = call('f', 'pwsh', { command: 'npm test' }, 50);
m = api.buildModel(chatNew([toolNode(settledMark, 3), toolNode(runningCall, 3)]));
eq(m.live.id, 'call:f', 'new snapshot: a running tool-call node is staged without legacy.runningCalls');
const streaming = { key: 'a1', kind: 'assistant-step', data: { status: 'running', turn: 3, step: 4, blocks: [{ kind: 'reasoning', text: 'hmm' }] }, location: loc(3) };
m = api.buildModel(chatNew([toolNode(settledMark, 3), streaming]));
eq([m.live.type, m.live.text], ['think', 'hmm'], 'new snapshot: a running assistant-step is the streaming partial');
const settledStep = { key: 'a2', kind: 'assistant-step', data: { status: 'settled', turn: 3, step: 5, blocks: [{ kind: 'text', text: 'done' }] }, location: loc(3) };
m = api.buildModel(chatNew([toolNode(settledMark, 3), settledStep]));
eq(m.live.id, 'call:g', 'new snapshot: a settled assistant-step is not a streaming partial');

console.log(fail ? `${fail} FAILED` : 'ALL PASSED');
process.exit(fail ? 1 : 0);
