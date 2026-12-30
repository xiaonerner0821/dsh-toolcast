/*!
 * dsh-toolcast — live, per-tool visualization of AI tool calls for DeepSeek Harness.
 * https://github.com/xiaonerner0821/dsh-toolcast
 * MIT License
 */
window.__ModuleLoader__.load({
  id: 'dsh-toolcast',
  factory(require) {
    const React = require('react');
    let ReactDOM = null;
    try { ReactDOM = require('react-dom'); } catch { ReactDOM = null; }
    const h = React.createElement;
    const { useState, useEffect, useRef, useMemo, useLayoutEffect, useSyncExternalStore } = React;

    // ==================================================================
    // Locale
    // ==================================================================
    const NS = 'dsh-toolcast';
    const ZH = {
      'panel': '工具调用实况',
      'think': '思考', 'reply': '撰写回复', 'waiting': '等待响应',
      'ctx.title': '上下文注入', 'ctx.count': '%n% 条', 'ctx.items': '%n% 项', 'ctx.more': '还有 %n% 项未显示', 'ctx.empty': '（无文本内容）',
      'ctx.loaded': '载入', 'ctx.added': '新增', 'ctx.updated': '更新', 'ctx.removed': '移除',
      'ctx.retained': '保留 %n% 条消息', 'ctx.omitted': '省略 %n% 条',
      'ctx.k.instructions': '指令文件', 'ctx.k.catalog': '目录', 'ctx.k.skillCatalog': '技能目录', 'ctx.k.snapshot': '环境快照', 'ctx.k.recall': '会话引用', 'ctx.k.notice': '通知',
      'ctx.k.relay': '转发消息', 'ctx.k.skill': '技能', 'ctx.k.tools': '工具变更', 'ctx.k.other': '注入内容',
      'thinking': '思考中', 'replying': '撰写中', 'warming': '已发送，等待模型开始输出…',
      'warmingSub': '模型返回思考、回复或工具调用后，这里会立即切换到对应面板。',
      'chars': '%n% 字', 'lines': '%n% 行', 'charsLong': '%n% 字符',
      'parallel': '+%n% 并行', 'follow': '回到最新', 'collapse': '折叠实况面板', 'expand': '展开实况面板',
      'resize': '调整面板高度', 'resizeHint': '拖动调整高度，双击恢复默认；也可用上下方向键',
      'railWidth': '调整左栏宽度', 'railWidthHint': '拖动调整左右分栏，双击复位；也可用左右方向键',
      'termTheme': '终端配色', 'termTheme.auto': '跟随', 'termTheme.light': '浅色', 'termTheme.dark': '深色',
      'history': '本轮工具调用', 'diffMode': 'Diff 显示模式',
      'running': '运行中', 'preparing': '生成参数', 'waitingOutput': '命令执行中，输出将在结束后显示',
      'background': '已在后台启动', 'exit': '退出码 %n%', 'signal': '信号 %n%',
      'failed': '失败', 'done': '完成', 'streaming': '编写中',
      'writing': '写入中', 'written': '已写入', 'editing': '编辑中', 'edited': '已编辑',
      'unified': '统一', 'split': '并排', 'replaceAll': '全部替换', 'unchanged': '%n% 行未改动',
      'locating': '已读取原文，等待替换内容…', 'readonly': '只读', 'opening': '正在读取…', 'range': '第 %a%–%b% 行', 'readCount': '本次读取 %n% 行', 'fileTotal': '文件共 %n% 行',
      'searching': '搜索中…', 'noResult': '没有结果', 'loading': '加载中…',
      'args': '参数', 'result': '结果', 'pending': '等待结果…', 'agentTask': '任务指令', 'agentReply': '回复',
      'empty': '（空）', 'waitUser': '等待用户作答', 'answered': '已作答', 'multi': '可多选', 'fields': '表单字段',
      'imagePending': '正在载入图片…', 'files': '%n% 个文件', 'untitled': '等待文件路径…',
      'hiddenAbove': '上方省略 %n% 行', 'hiddenBelow': '下方省略 %n% 行',
      'hoverZoom': '悬停查看大图', 'imgSize': '尺寸', 'imgRatio': '比例', 'imgBytes': '大小', 'imgFormat': '格式', 'imgPalette': '主色',
      'imgOrig': '原图 %w% × %h%', 'imgBpp': '%n% 位/像素', 'imgCount': '共 %n% 张', 'animated': '动图', 'imgStored': '附件存为 %f%', 'imgNoPalette': '无法读取像素颜色',
      'agentDone': '子代理已完成', 'agentEnded': '子代理已结束', 'agentBg': '后台运行中', 'agentReceipt': '启动回执', 'moreChars': '还有 %n% 字未显示',
      'agentMsg': '代理来信', 'agentMsgFrom': '来自 %name%', 'agentMsgPeer': '其他代理', 'agentOutgoing': '发给 %name%', 'agentDelivery': '投递回执', 'agentNotice': '完成通知',
      'agentWaitLimit': '时限 %time%', 'agentWait': '正在等待新输入', 'agentNoMail': '本轮暂未收到代理消息', 'agentWaitExpired': '本次等待已超时', 'agentWaitReady': '有新输入待处理', 'agentRecent': '本轮最近来信', 'agentNoText': '（无文本正文）',
      'landscape': '横向', 'portrait': '纵向', 'square': '方形',
      'n.shell': '运行命令', 'n.terminal_open': '打开终端', 'n.terminal_send': '终端输入', 'n.terminal_read': '读取终端',
      'n.terminal_signal': '终端信号', 'n.terminal_close': '关闭终端', 'n.terminal_list': '终端列表',
      'n.job_output': '后台任务输出', 'n.job_list': '后台任务', 'n.job_kill': '停止后台任务',
      'n.write': '写入', 'n.edit': '编辑', 'n.apply_patch': '应用补丁', 'n.read': '读取', 'n.read_image': '查看图片',
      'n.office_render': '渲染文档', 'n.office_convert': '转换文档', 'n.office_recalculate': '重算表格',
      'n.grep': '搜索内容', 'n.glob': '查找文件', 'n.lsp': '代码导航',
      'n.session_search': '搜索会话', 'n.session_event_search': '搜索事件', 'n.session_event_read': '读取事件',
      'n.session_event_trace': '追踪事件', 'n.session_trace': '追踪会话',
      'n.web_search': '网络搜索', 'n.web_fetch': '抓取网页', 'n.image_search': '图片搜索', 'n.wechat_search': '公众号搜索',
      'n.list_engines': '搜索引擎状态',
      'n.subagent': '派生子代理', 'n.subagent_fork': '分叉子代理', 'n.send_message': '发送消息', 'n.wait_agent': '等待代理',
      'n.list_agents': '代理列表', 'n.interrupt_agent': '中断代理', 'n.spawn_teammate': '召集队友', 'n.list_subagent_models': '子代理模型',
      'n.team_task': '团队任务', 'n.todo_write': '更新待办',
      'n.create_goal': '设定目标', 'n.get_goal': '查看目标', 'n.update_goal': '更新目标',
      'n.schedule': '定时任务', 'n.ask_user_question': '询问用户', 'n.a2ui_ask': '表单询问', 'n.propose_action': '建议操作',
      'n.a2ui_render': '渲染界面', 'n.render_ui': '渲染界面', 'n.validate_dsh_ui': '校验界面',
      'n.skill': '加载技能', 'n.present': '交付文件', 'n.workflow': '编排工作流', 'n.ralph': 'Ralph 循环',
      'n.cordis_inspect': '检查运行时', 'n.cordis_run': '运行插件代码', 'n.cordis_define': '定义插件', 'n.cordis_undefine': '卸载插件',
      'n.cordis_stop': '停止插件', 'n.plugin_manager': '插件管理', 'n.working_directory': '工作目录',
      'n.memory': '项目记忆', 'n.mcp': 'MCP 资源', 'n.mcp_tool': 'MCP 工具', 'n.generic': '调用工具',
    };
    const EN = {
      'panel': 'Live tool view',
      'think': 'Thinking', 'reply': 'Writing reply', 'waiting': 'Waiting',
      'ctx.title': 'Context injection', 'ctx.count': '%n% items', 'ctx.items': '%n% entries', 'ctx.more': '%n% more not shown', 'ctx.empty': '(no text)',
      'ctx.loaded': 'Loaded', 'ctx.added': 'Added', 'ctx.updated': 'Updated', 'ctx.removed': 'Removed',
      'ctx.retained': '%n% messages kept', 'ctx.omitted': '%n% omitted',
      'ctx.k.instructions': 'Instructions', 'ctx.k.catalog': 'Catalog', 'ctx.k.skillCatalog': 'Skill catalog', 'ctx.k.snapshot': 'Snapshot', 'ctx.k.recall': 'Session reference', 'ctx.k.notice': 'Notice',
      'ctx.k.relay': 'Relayed message', 'ctx.k.skill': 'Skill', 'ctx.k.tools': 'Tool changes', 'ctx.k.other': 'Injected',
      'thinking': 'Thinking', 'replying': 'Writing', 'warming': 'Sent. Waiting for the model to start…',
      'warmingSub': 'This switches to the matching panel as soon as the model streams thinking, a reply or a tool call.',
      'chars': '%n% chars', 'lines': '%n% lines', 'charsLong': '%n% chars',
      'parallel': '+%n% parallel', 'follow': 'Follow latest', 'collapse': 'Collapse live view', 'expand': 'Expand live view',
      'resize': 'Resize panel', 'resizeHint': 'Drag to resize, double-click to reset; arrow keys work too',
      'railWidth': 'Resize left pane', 'railWidthHint': 'Drag or use the arrow keys to resize; double-click to reset',
      'termTheme': 'Terminal appearance', 'termTheme.auto': 'Follow', 'termTheme.light': 'Light', 'termTheme.dark': 'Dark',
      'history': 'Tool calls this turn', 'diffMode': 'Diff layout',
      'running': 'Running', 'preparing': 'Preparing', 'waitingOutput': 'Command running; output appears when it finishes',
      'background': 'Started in background', 'exit': 'exit %n%', 'signal': 'signal %n%',
      'failed': 'Failed', 'done': 'Done', 'streaming': 'Composing',
      'writing': 'Writing', 'written': 'Written', 'editing': 'Editing', 'edited': 'Edited',
      'unified': 'Unified', 'split': 'Split', 'replaceAll': 'Replace all', 'unchanged': '%n% unchanged lines',
      'locating': 'Original received; waiting for the replacement…', 'readonly': 'Read-only', 'opening': 'Reading…', 'range': 'Lines %a%–%b%', 'readCount': 'Read %n% lines', 'fileTotal': 'File total %n% lines',
      'searching': 'Searching…', 'noResult': 'No results', 'loading': 'Loading…',
      'args': 'Arguments', 'result': 'Result', 'pending': 'Waiting for result…', 'agentTask': 'Instructions', 'agentReply': 'Reply',
      'empty': '(empty)', 'waitUser': 'Waiting for the user', 'answered': 'Answered', 'multi': 'Multiple choice', 'fields': 'Form fields',
      'imagePending': 'Loading image…', 'files': '%n% files', 'untitled': 'Waiting for the file path…',
      'hiddenAbove': '%n% earlier lines hidden', 'hiddenBelow': '%n% more lines not shown',
      'hoverZoom': 'Hover to enlarge', 'imgSize': 'Size', 'imgRatio': 'Ratio', 'imgBytes': 'Bytes', 'imgFormat': 'Format', 'imgPalette': 'Palette',
      'imgOrig': 'Original %w% × %h%', 'imgBpp': '%n% bits/pixel', 'imgCount': '%n% images', 'animated': 'Animated', 'imgStored': 'Stored as %f%', 'imgNoPalette': 'Pixel colors unavailable',
      'agentDone': 'Subagent finished', 'agentEnded': 'Subagent ended', 'agentBg': 'Running in background', 'agentReceipt': 'Launch receipt', 'moreChars': '%n% more characters not shown',
      'agentMsg': 'Agent message', 'agentMsgFrom': 'From %name%', 'agentMsgPeer': 'another agent', 'agentOutgoing': 'To %name%', 'agentDelivery': 'Delivery receipt', 'agentNotice': 'Completion notice',
      'agentWaitLimit': 'Limit %time%', 'agentWait': 'Waiting for input', 'agentNoMail': 'No agent messages received this turn', 'agentWaitExpired': 'Wait timed out', 'agentWaitReady': 'New input pending', 'agentRecent': 'Recent messages this turn', 'agentNoText': '(no text content)',
      'landscape': 'Landscape', 'portrait': 'Portrait', 'square': 'Square',
      'n.shell': 'Run command', 'n.terminal_open': 'Open terminal', 'n.terminal_send': 'Terminal input', 'n.terminal_read': 'Read terminal',
      'n.terminal_signal': 'Signal terminal', 'n.terminal_close': 'Close terminal', 'n.terminal_list': 'Terminals',
      'n.job_output': 'Job output', 'n.job_list': 'Background jobs', 'n.job_kill': 'Stop job',
      'n.write': 'Write', 'n.edit': 'Edit', 'n.apply_patch': 'Apply patch', 'n.read': 'Read', 'n.read_image': 'View image',
      'n.office_render': 'Render document', 'n.office_convert': 'Convert document', 'n.office_recalculate': 'Recalculate workbook',
      'n.grep': 'Search content', 'n.glob': 'Find files', 'n.lsp': 'Code navigation',
      'n.session_search': 'Search sessions', 'n.session_event_search': 'Search events', 'n.session_event_read': 'Read events',
      'n.session_event_trace': 'Trace events', 'n.session_trace': 'Trace session',
      'n.web_search': 'Web search', 'n.web_fetch': 'Fetch page', 'n.image_search': 'Image search', 'n.wechat_search': 'WeChat search',
      'n.list_engines': 'Search engines',
      'n.subagent': 'Start subagent', 'n.subagent_fork': 'Fork subagent', 'n.send_message': 'Send message', 'n.wait_agent': 'Wait for agent',
      'n.list_agents': 'Agents', 'n.interrupt_agent': 'Interrupt agent', 'n.spawn_teammate': 'Spawn teammate', 'n.list_subagent_models': 'Subagent models',
      'n.team_task': 'Team task', 'n.todo_write': 'Update todos',
      'n.create_goal': 'Set goal', 'n.get_goal': 'Read goal', 'n.update_goal': 'Update goal',
      'n.schedule': 'Scheduled task', 'n.ask_user_question': 'Ask the user', 'n.a2ui_ask': 'Ask with a form', 'n.propose_action': 'Propose action',
      'n.a2ui_render': 'Render UI', 'n.render_ui': 'Render UI', 'n.validate_dsh_ui': 'Validate UI',
      'n.skill': 'Load skill', 'n.present': 'Present files', 'n.workflow': 'Run workflow', 'n.ralph': 'Ralph loop',
      'n.cordis_inspect': 'Inspect runtime', 'n.cordis_run': 'Run plugin code', 'n.cordis_define': 'Define plugin', 'n.cordis_undefine': 'Remove plugin',
      'n.cordis_stop': 'Stop plugin', 'n.plugin_manager': 'Plugin manager', 'n.working_directory': 'Working directory',
      'n.memory': 'Project memory', 'n.mcp': 'MCP resources', 'n.mcp_tool': 'MCP tool', 'n.generic': 'Tool call',
    };

    let localeSvc = null;
    let uiConversationSvc = null;
    function localeSnap() {
      try { const s = localeSvc && localeSvc.getLocale(); return s ? `${s.active}#${s.revision}` : 'zh'; } catch { return 'zh'; }
    }
    function subscribeLocale(fn) {
      try { return localeSvc && localeSvc.subscribe ? localeSvc.subscribe(fn) : () => {}; } catch { return () => {}; }
    }
    function makeT(snap) {
      const dict = String(snap).toLowerCase().startsWith('zh') ? ZH : EN;
      let bound = null;
      try { bound = localeSvc ? localeSvc.bind(NS) : null; } catch { bound = null; }
      return (key, vars) => {
        let s;
        try { s = bound ? bound(key) : undefined; } catch { s = undefined; }
        if (typeof s !== 'string' || s === '' || s === key) s = dict[key] !== undefined ? dict[key] : key;
        if (vars) for (const k of Object.keys(vars)) s = s.split(`%${k}%`).join(String(vars[k]));
        return s;
      };
    }
    function useT() {
      const snap = useSyncExternalStore(subscribeLocale, localeSnap, localeSnap);
      return useMemo(() => makeT(snap), [snap]);
    }

    // ==================================================================
    // Utilities
    // ==================================================================
    const STORE = 'dsh-toolcast:';
    function load(k, d) { try { const v = window.localStorage.getItem(STORE + k); return v == null ? d : JSON.parse(v); } catch { return d; } }
    function save(k, v) { try { window.localStorage.setItem(STORE + k, JSON.stringify(v)); } catch { /* unavailable */ } }
    function basename(p) {
      if (!p) return '';
      const parts = String(p).split(/[\\/]/).filter(Boolean);
      return parts.length ? parts[parts.length - 1] : String(p);
    }
    function shortPath(p, max) {
      const s = String(p || '');
      const m = max || 42;
      if (s.length <= m) return s;
      const parts = s.split(/([\\/])/);
      let out = '';
      for (let i = parts.length - 1; i >= 0; i--) {
        if ((parts[i] + out).length > m - 2) break;
        out = parts[i] + out;
      }
      return '…' + (out || s.slice(-(m - 1)));
    }
    function firstLine(s, max) {
      const line = String(s || '').split('\n').find((l) => l.trim() !== '') || '';
      const m = max || 120;
      return line.length > m ? line.slice(0, m - 1) + '…' : line;
    }
    function fmtDur(ms) {
      if (ms == null || !isFinite(ms) || ms < 0) return '';
      const s = ms / 1000;
      if (s < 9.95) return s.toFixed(1) + 's';
      // Round once, then split, so 359.6s reads 6m00s rather than 5m60s.
      const t = Math.round(s);
      if (t < 60) return t + 's';
      return Math.floor(t / 60) + 'm' + String(t % 60).padStart(2, '0') + 's';
    }
    function fmtNum(n) { return Number(n || 0).toLocaleString(); }
    // Display budget: panels show a bounded slice of any large text so a whole
    // file, log or result never becomes thousands of DOM rows.
    const MAX_LINES = 60;
    const MAX_CHARS = 4000;
    // First `n` lines without splitting the whole string.
    function headLines(text, n) {
      const s = String(text || '');
      const lines = [];
      let at = 0;
      while (lines.length < n && at <= s.length) {
        const nl = s.indexOf('\n', at);
        if (nl < 0) { lines.push(s.slice(at)); at = s.length + 1; break; }
        lines.push(s.slice(at, nl));
        at = nl + 1;
      }
      return { lines, more: at <= s.length ? countLines(s, at) : 0 };
    }
    // Last `n` lines without splitting the whole string.
    function tailLines(text, n) {
      const s = String(text || '');
      let end = s.length;
      const lines = [];
      while (lines.length < n && end >= 0) {
        const nl = s.lastIndexOf('\n', end - 1);
        lines.unshift(s.slice(nl + 1, end));
        if (nl < 0) { end = -1; break; }
        end = nl;
      }
      return { lines, more: end > 0 ? countLines(s.slice(0, end), 0) : 0 };
    }
    // Bounded text for prose blocks: at most MAX_LINES lines / MAX_CHARS chars.
    function clipText(s) {
      const src = String(s || '');
      const head = headLines(src.slice(0, MAX_CHARS * 2), MAX_LINES);
      const body = head.lines.join('\n');
      return body.length > MAX_CHARS || head.more || src.length > MAX_CHARS * 2 ? body.slice(0, MAX_CHARS) + ' …' : body;
    }
    function countLines(s, from) {
      let c = 1;
      let i = from - 1;
      while ((i = s.indexOf('\n', i + 1)) >= 0) c++;
      return from >= s.length ? 0 : c;
    }
    function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
    function reducedMotion() {
      try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
    }
    function tryJson(text) {
      const s = String(text || '').trim();
      if (!s || (s[0] !== '{' && s[0] !== '[')) return undefined;
      try { return JSON.parse(s); } catch { return undefined; }
    }

    // ==================================================================
    // Tool block readers
    // ==================================================================
    const isSettled = (b) => !!b && b.kind === 'tool-result';
    // Parsed raw-argument cache keyed by the argument text itself, so a block
    // whose text grows never reads a stale parse.
    const rawCache = new Map();
    function rawArgs(b) {
      if (!b || typeof b !== 'object') return {};
      const raw = typeof b.argsRaw === 'string' ? b.argsRaw : (b.call && typeof b.call.argsRaw === 'string' ? b.call.argsRaw : null);
      if (!raw) return {};
      const hit = rawCache.get(raw);
      if (hit) return hit;
      let o = {};
      try { const v = JSON.parse(raw); if (v && typeof v === 'object' && !Array.isArray(v)) o = v; } catch { o = {}; }
      if (rawCache.size > 64) rawCache.clear();
      rawCache.set(raw, o);
      return o;
    }
    // Reads through the lazy argument view register interest, so the Chat
    // Definition republishes the block whenever the field grows.
    function aText(b, k) {
      try { const v = b && b.args && b.args.text(k); if (typeof v === 'string') return v; } catch { /* fall back */ }
      const v = rawArgs(b)[k];
      return typeof v === 'string' ? v : undefined;
    }
    function aValue(b, k) {
      try { const v = b && b.args && b.args.value(k); if (v !== undefined) return v; } catch { /* fall back */ }
      return rawArgs(b)[k];
    }
    function aAny(b, k) {
      const s = aText(b, k);
      return s !== undefined ? s : aValue(b, k);
    }
    function aDone(b, k) {
      if (!b) return false;
      if (isSettled(b) || b.phase === 'start') return true;
      try { return !!(b.args && b.args.complete(k)); } catch { return false; }
    }
    function aHas(b, k) {
      try { if (b && b.args && b.args.has(k)) return true; } catch { /* fall back */ }
      return Object.prototype.hasOwnProperty.call(rawArgs(b), k);
    }
    function aKeys(b) {
      let ks = [];
      try { ks = (b && b.args && b.args.keys()) || []; } catch { ks = []; }
      const raw = Object.keys(rawArgs(b));
      return ks.length >= raw.length ? Array.from(ks) : raw;
    }
    function pickText(b, keys) {
      for (const k of keys) { const v = aText(b, k); if (v !== undefined && v !== '') return v; }
      return undefined;
    }
    function resultText(b) {
      if (!isSettled(b)) return undefined;
      const parts = [];
      for (const c of b.content || []) if (c && c.type === 'text' && typeof c.text === 'string') parts.push(c.text);
      return parts.join('\n');
    }
    function resultImages(b) {
      if (!isSettled(b)) return 0;
      return (b.content || []).filter((c) => c && c.type === 'image').length;
    }
    function toolName(b) { return (b && (b.name || (b.call && b.call.name))) || ''; }
    function startTime(b) { return isSettled(b) ? (b.callTime != null ? b.callTime : b.time) : b.time; }
    function shellExit(b) {
      if (!isSettled(b)) return null;
      const text = resultText(b) || '';
      const sig = /\n?\[killed by signal: ([^\]\n]+)\]\s*$/.exec(text);
      if (sig) return { output: text.slice(0, sig.index), signal: sig[1], bad: true };
      const ex = /\n?\[exit code: (-?\d+|null)\]\s*$/.exec(text);
      if (ex) {
        const code = ex[1] === 'null' ? null : Number(ex[1]);
        return { output: text.slice(0, ex.index), code, bad: code !== 0 };
      }
      return { output: text, code: b.isError ? null : 0, bad: !!b.isError };
    }

    // ==================================================================
    // Families: which view, icon, accent and title each tool gets
    // ==================================================================
    function fam(view, icon, title, acc, extra) { return Object.assign({ view, icon, title, acc }, extra || {}); }
    const PRIMARY_KEYS = ['description', 'title', 'objective', 'name', 'query', 'pattern', 'file_path', 'path', 'url', 'target', 'agent', 'id', 'job_id', 'sessionId', 'cd', 'action'];
    function familyOf(b) {
      const n = toolName(b);
      const l = n.toLowerCase();
      switch (l) {
        case 'pwsh': case 'bash': case 'powershell': case 'shell': case 'sh': case 'run_command': case 'exec':
          return fam('shell', 'terminal', 'n.shell', 'green');
        case 'terminal_send': return fam('shell', 'terminal', 'n.terminal_send', 'green');
        case 'write': case 'create_file': case 'write_file': return fam('code', 'write', 'n.write', 'blue', { code: 'write' });
        case 'str_replace_editor':
          return aText(b, 'command') === 'create' ? fam('code', 'write', 'n.write', 'blue', { code: 'write' }) : fam('diff', 'diff', 'n.edit', 'amber');
        case 'edit': case 'multi_edit': case 'edit_file': return fam('diff', 'diff', 'n.edit', 'amber');
        case 'apply_patch': return fam('diff', 'diff', 'n.apply_patch', 'amber');
        case 'read': case 'read_file': return fam('read', 'read', 'n.read', 'teal');
        case 'read_image': return fam('image', 'image', 'n.read_image', 'teal');
        case 'grep': return fam('search', 'search', 'n.grep', 'violet');
        case 'glob': return fam('search', 'search', 'n.glob', 'violet');
        case 'lsp': return fam('search', 'search', 'n.lsp', 'violet');
        case 'web_search': return fam('web', 'globe', 'n.web_search', 'blue');
        case 'web_fetch': return fam('web', 'globe', 'n.web_fetch', 'blue');
        case 'subagent': return fam('agent', 'agent', 'n.subagent', 'violet');
        case 'subagent_fork': return fam('agent', 'agent', 'n.subagent_fork', 'violet');
        case 'send_message': return fam('agent', 'agent', 'n.send_message', 'violet');
        case 'spawn_teammate': return fam('agent', 'agent', 'n.spawn_teammate', 'violet');
        case 'wait_agent': return fam('wait', 'agent', 'n.wait_agent', 'violet');
        case 'list_agents': return fam('card', 'agent', 'n.list_agents', 'violet');
        case 'interrupt_agent': return fam('card', 'stop', 'n.interrupt_agent', 'rose');
        case 'list_subagent_models': return fam('card', 'cpu', 'n.list_subagent_models', 'violet');
        case 'todo_write': return fam('todo', 'todo', 'n.todo_write', 'green');
        case 'create_goal': return fam('card', 'goal', 'n.create_goal', 'rose', { primary: ['objective'] });
        case 'get_goal': return fam('card', 'goal', 'n.get_goal', 'rose');
        case 'update_goal': return fam('card', 'goal', 'n.update_goal', 'rose', { primary: ['objective', 'action'] });
        case 'ask_user_question': return fam('question', 'question', 'n.ask_user_question', 'amber');
        case 'a2ui_ask': return fam('question', 'question', 'n.a2ui_ask', 'amber');
        case 'propose_action': return fam('card', 'sparkle', 'n.propose_action', 'amber');
        case 'a2ui_render': return fam('code', 'sparkle', 'n.a2ui_render', 'rose', { code: 'a2ui' });
        case 'render_ui': return fam('code', 'sparkle', 'n.render_ui', 'rose', { code: 'genui' });
        case 'validate_dsh_ui': return fam('code', 'sparkle', 'n.validate_dsh_ui', 'rose', { code: 'genui' });
        case 'skill': return fam('card', 'book', 'n.skill', 'teal', { primary: ['name'] });
        case 'present': return fam('files', 'doc', 'n.present', 'blue');
        case 'workflow': return fam('code', 'flow', 'n.workflow', 'violet', { code: 'workflow' });
        case 'ralph': return fam('card', 'flow', 'n.ralph', 'violet');
        case 'plugin_manager': return fam('card', 'package', 'n.plugin_manager', 'amber', { primary: ['target', 'action'] });
        case 'working_directory': return fam('card', 'folder', 'n.working_directory', 'teal', { primary: ['cd'] });
        default: break;
      }
      if (l.startsWith('terminal_')) return fam('term', 'terminal', 'n.' + l, 'green');
      if (l.startsWith('job_')) return fam('term', 'terminal', 'n.' + l, 'green');
      if (l.startsWith('office_')) return fam('card', 'doc', 'n.' + l, 'teal');
      if (l.startsWith('session_')) return l.includes('search') ? fam('search', 'search', 'n.' + l, 'violet') : fam('card', 'list', 'n.' + l, 'violet');
      if (l.startsWith('schedule_')) return fam('card', 'calendar', 'n.schedule', 'amber', { primary: ['title', 'id'] });
      if (l.startsWith('team_task_')) return fam('card', 'list', 'n.team_task', 'green');
      if (l.startsWith('cordis_inspect')) return fam('card', 'cpu', 'n.cordis_inspect', 'slate', { primary: ['provider', 'method'] });
      if (l === 'cordis_run' || l === 'cordis_define') return fam('code', 'cpu', 'n.' + l, 'slate', { code: 'cordis' });
      if (l.startsWith('cordis_')) return fam('card', 'cpu', 'n.' + l, 'slate');
      if (l.startsWith('hindsight_')) return fam('card', 'memory', 'n.memory', 'violet', { primary: ['query', 'title', 'page_id'] });
      if (l.startsWith('mcp__')) {
        if (/(web_search)$/.test(l)) return fam('web', 'globe', 'n.web_search', 'blue');
        if (/(wechat_search)$/.test(l)) return fam('web', 'globe', 'n.wechat_search', 'blue');
        if (/(image_search)$/.test(l)) return fam('web', 'image', 'n.image_search', 'blue');
        if (/(fetch_page|fetch)$/.test(l)) return fam('web', 'globe', 'n.web_fetch', 'blue');
        if (/list_engines$/.test(l)) return fam('card', 'globe', 'n.list_engines', 'blue');
        return fam('card', 'plug', 'n.mcp_tool', 'slate');
      }
      if (l.includes('mcp_resource')) return fam('card', 'plug', 'n.mcp', 'slate', { primary: ['uri', 'server'] });
      return fam('card', 'cube', 'n.generic', 'slate');
    }

    function statusOf(item) {
      if (item.type !== 'tool') return item.running ? 'running' : 'ok';
      const b = item.block;
      if (!isSettled(b)) return b.phase === 'preparing' ? 'preparing' : 'running';
      if (b.isError) return 'error';
      if (familyOf(b).view === 'shell') { const ex = shellExit(b); if (ex && ex.bad) return 'error'; }
      return 'ok';
    }

    function patchFiles(text) {
      const out = [];
      const re = /^\*\*\* (?:Add|Update|Delete) File: (.+)$/gm;
      let m;
      while ((m = re.exec(String(text || ''))) !== null && out.length < 8) out.push(m[1].trim());
      return out;
    }

    function describe(item, t) {
      if (item.type === 'think') return { title: t('think'), sum: t('chars', { n: fmtNum(item.text.length) }), icon: 'brain', mono: false, acc: 'blue' };
      if (item.type === 'waiting') return { title: t('waiting'), sum: t('warming'), icon: 'hourglass', mono: false, acc: 'slate' };
      if (item.type === 'context') {
        const parts = item.entries.map((e) => ctxEntryTitle(e, t)).filter(Boolean);
        return { title: t('ctx.title'), sum: firstLine(parts.join(' · '), 140), icon: 'inject', mono: false, acc: 'teal' };
      }
      if (item.type === 'reply') return { title: t('reply'), sum: firstLine(item.text.split('\n').filter(Boolean).pop() || '', 90), icon: 'quill', mono: false, acc: 'blue' };
      if (item.type === 'agent-settled') {
        const r = item.source && item.source.stopReason;
        return { title: t(r === 'completed' || !r ? 'agentDone' : 'agentEnded'), sum: firstLine(item.source && item.source.summary || item.text, 100), icon: 'agent', mono: false, acc: 'violet' };
      }
      if (item.type === 'relay') {
        return { title: t('agentMsg'), sum: firstLine((item.from ? '@' + item.from + ' · ' : '') + item.text, 120), icon: 'agent', mono: false, acc: 'violet' };
      }
      const b = item.block;
      const f = familyOf(b);
      const name = toolName(b);
      let title = t(f.title);
      if (title === f.title) title = t('n.generic');
      let sum = '';
      let mono = false;
      switch (f.view) {
        case 'shell': {
          const desc = aText(b, 'description');
          const cmd = name === 'terminal_send' ? aText(b, 'text') : aText(b, 'command');
          sum = desc || firstLine(cmd, 120);
          mono = !desc;
          break;
        }
        case 'code':
          if (f.code === 'write') { sum = basename(pickText(b, ['file_path', 'path']) || ''); mono = true; }
          else if (f.code === 'workflow') { const meta = aValue(b, 'meta'); sum = (meta && (meta.name || meta.description)) || ''; }
          else sum = pickText(b, ['title', 'description']) || '';
          break;
        case 'diff':
          sum = name.toLowerCase() === 'apply_patch' ? patchFiles(pickText(b, ['input', 'patch'])).map(basename).join(', ') : basename(pickText(b, ['file_path', 'path']) || '');
          mono = true;
          break;
        case 'read': case 'image':
          sum = basename(pickText(b, ['file_path', 'path']) || ''); mono = true; break;
        case 'search':
          sum = pickText(b, ['pattern', 'query', 'symbol']) || ''; mono = name !== 'session_search'; break;
        case 'web': {
          const url = readableUrl(pickText(b, ['url']));
          const qs = aValue(b, 'queries');
          sum = url || pickText(b, ['query']) || (Array.isArray(qs) ? qs.join(' · ') : '');
          mono = !!url;
          break;
        }
        case 'agent':
          sum = aText(b, 'description') || (name === 'send_message' ? aText(b, 'agent') : '') || firstLine(aText(b, 'prompt') || aText(b, 'message') || '', 90);
          break;
        case 'todo': {
          const todos = aValue(b, 'todos');
          sum = Array.isArray(todos) ? `${todos.filter((x) => x && x.status === 'completed').length}/${todos.length}` : '';
          break;
        }
        case 'question': {
          const qs = aValue(b, 'questions');
          sum = Array.isArray(qs) && qs[0] ? String(qs[0].question || '') : (aText(b, 'title') || '');
          break;
        }
        case 'files': {
          const files = aValue(b, 'files');
          sum = Array.isArray(files) ? files.map((x) => basename(x && x.path)).join(', ') : '';
          break;
        }
        default: {
          const keys = (f.primary || []).concat(PRIMARY_KEYS);
          const v = pickText(b, keys);
          sum = v ? firstLine(v, 100) : '';
          if (f.title === 'n.generic' || f.title === 'n.mcp_tool') sum = name + (sum ? ' · ' + sum : '');
        }
      }
      return { title, sum, icon: f.icon, mono, acc: f.acc };
    }

    // ==================================================================
    // Model: the latest activity of the running turn
    // ==================================================================
    const selectChat = (s) => (s && s.views && typeof s.views.get === 'function' ? s.views.get('chat') : undefined);
    const selectRunning = (s) => !!(s && s.running);
    const HISTORY = 16;
    // A shorter-lived call than this never gets its own stage: the newest wins.
    const SWITCH_DEBOUNCE_MS = 260;
    // Context injections: how far back to look, how long one holds the stage
    // before the thinking it feeds, and how much of each one is shown.
    const CONTEXT_SCAN = 40;
    const CONTEXT_HOLD_MS = 1800;
    const CTX_GROUP_MS = 3000;
    const CTX_LINES = 8;
    // Stored per entry so a taller panel has more to show; the view decides
    // how many fit.
    const CTX_KEEP = 32;
    const CTX_LINE_CHARS = 200;
    // Pending questions are rendered by DSH's own composer panel, so the dock
    // stages no question view and steps aside while one is pending.

    function toolItem(b) { return { id: 'call:' + b.callId, type: 'tool', block: b, running: !isSettled(b), at: startTime(b) }; }
    function nodeTurn(node) {
      const l = node && node.location;
      if (l && (l.kind === 'step' || l.kind === 'turn') && l.turn && typeof l.turn.turn === 'number') return l.turn.turn;
      return undefined;
    }
    // A user message becomes a chat node of kind `user` (or `steering` when it
    // steers a turn already running). Just after a follow-up is sent, that
    // node is the newest one while the new turn is not in the snapshot yet, so
    // everything else in the snapshot still belongs to the turn before it.
    // Hidden prompt nodes may trail the message; any other rendered node means
    // the new turn has already produced activity.
    const HUMAN_NODE_KINDS = { user: true, steering: true };
    function tailIsHumanMessage(chat, order) {
      const stop = Math.max(0, order.length - 12);
      for (let i = order.length - 1; i >= stop; i--) {
        const node = chat.nodes.get(order[i]);
        if (!node) continue;
        if (HUMAN_NODE_KINDS[node.kind] === true) return true;
        const data = node.data;
        const hidden = (data && data.visibility === 'hidden') || node.kind === 'system-prompt' || node.kind === 'request-prompt';
        if (!hidden) return false;
      }
      return false;
    }

    function buildModel(chat, now) {
      if (now === undefined) now = Date.now();
      const empty = { history: [], live: null };
      if (!chat || !chat.nodes) return empty;
      const order = chat.order || [];
      // DSH 0.4 publishes running work as Chat nodes: an unfinished
      // `assistant-step` carries the streamed blocks and a `tool-call` whose
      // root has no result is the running call itself. Older snapshots kept
      // the same facts in a `legacy` record; accept both shapes.
      const legacy = chat.legacy || {};
      const runningCalls = legacy.runningCalls || [];
      let partial = legacy.partial;
      if (partial === undefined) {
        for (let i = order.length - 1; i >= 0; i--) {
          const node = chat.nodes.get(order[i]);
          if (!node || node.kind !== 'assistant-step' || !node.data) continue;
          if (node.data.status === 'running') partial = node.data;
          break;
        }
      }
      const turnOrder = (chat.timeline && chat.timeline.turnOrder) || [];
      let turn = turnOrder.length ? turnOrder[turnOrder.length - 1] : undefined;
      if (partial && typeof partial.turn === 'number' && (turn === undefined || partial.turn > turn)) turn = partial.turn;
      for (const rc of runningCalls) if (typeof rc.turn === 'number' && (turn === undefined || rc.turn > turn)) turn = rc.turn;

      const byId = new Map();
      // The newest nodes can already belong to a turn the timeline does not
      // list yet (the moment a follow-up starts). Adopt that turn, otherwise
      // the turn before it still reads as current and can stage its last panel.
      for (let i = order.length - 1; i >= 0 && i >= order.length - 12; i--) {
        const nt = nodeTurn(chat.nodes.get(order[i]));
        if (nt === undefined) continue;
        if (turn === undefined || nt > turn) turn = nt;
        break;
      }
      // Session status can enter the running state before Chat receives the
      // first node of the follow-up. Once the newest known turn is explicitly
      // closed, its tools and context are no longer valid live activity for
      // that opening frame. A newer partial, running call, or node changes
      // `turn` above and therefore continues through the normal model path.
      const turnMap = chat.timeline && chat.timeline.turns;
      const turnLocation = turnMap && typeof turnMap.get === 'function' && turn !== undefined ? turnMap.get(turn) : null;
      if (turnLocation && turnLocation.status === 'closed') {
        return { history: [], live: { id: 'waiting', type: 'waiting', text: '', running: true } };
      }
      for (let i = order.length - 1; i >= 0 && byId.size < HISTORY; i--) {
        const node = chat.nodes.get(order[i]);
        if (!node) continue;
        const nt = nodeTurn(node);
        if (turn !== undefined && nt !== undefined && nt < turn) break;
        const tid = node.data && node.data.root && node.data.root.callId;
        if (node.kind === 'tool-call' && tid) {
          const it = toolItem(node.data.root);
          byId.set(it.id, it);
        }
      }
      for (const rc of runningCalls) {
        if (!rc || !rc.callId) continue;
        if (turn !== undefined && typeof rc.turn === 'number' && rc.turn < turn) continue;
        const it = toolItem(rc);
        byId.set(it.id, it);
      }

      // A background subagent finishing wakes this agent with a durable
      // `subagent-settled` context message; surface it as its own activity.
      // Every other non-user context message of this turn is a context
      // injection (instruction files, skill catalog, recalled sessions...).
      const notices = [];
      const injections = [];
      for (let i = order.length - 1; i >= 0 && i >= order.length - CONTEXT_SCAN; i--) {
        const node = chat.nodes.get(order[i]);
        if (!node) continue;
        const nt = nodeTurn(node);
        if (turn !== undefined && nt !== undefined && nt < turn) break;
        const data = node.data && (node.data.message || node.data.node || node.data);
        const src = data && data.source;
        const isContextNode = node.kind === 'context' || node.kind === 'turn-trigger' || (data && data.kind === 'context');
        if (isContextNode && src && (src.kind === 'agent-message' || src.kind === 'subagent-settled')) {
          // Only the current turn's delivered context, never a session baseline or another agent's transcript.
          if (nt !== undefined && nt === turn) {
            const seq = data.seq ?? node.anchorSeq ?? i;
            if (src.kind === 'agent-message') notices.push(agentLetter(data, seq));
            else notices.push({ id: 'settled:' + seq, seq, type: 'agent-settled', source: src,
              text: contentText(data.content), at: data.time || 0, running: false });
          }
          continue;
        }
        const isCtx = (node.kind === 'context' || node.kind === 'turn-trigger' || (data && data.kind === 'context'))
          && !(src && src.kind === 'retry');
        // Context recorded outside this turn (a session baseline) has no turn.
        if (isCtx && data && nt !== undefined && (turn === undefined || nt === turn)) {
          injections.push({ seq: data.seq !== undefined ? data.seq : (node.anchorSeq !== undefined ? node.anchorSeq : i), at: data.time || 0, entry: contextEntry(data) });
        }
      }

      notices.sort((a, b) => a.at - b.at || a.seq - b.seq);
      const allItems = [...byId.values(), ...notices];
      for (const item of byId.values()) {
        if (toolName(item.block) !== 'wait_agent') continue;
        // A pinned, finished wait must not acquire messages from its future.
        const until = item.running ? Infinity : item.block.time;
        item.messages = notices.filter(n => n.type === 'relay' && n.at <= until).slice(-3);
      }
      const ctxGroups = groupInjections(injections, allItems);
      for (const g of ctxGroups) allItems.push(g);
      allItems.sort((a, b) => (a.at || 0) - (b.at || 0));
      // Questions keep DSH's own panel: the dock neither stages nor lists them,
      // and it steps aside entirely while one is pending.
      const isQuestion = (x) => x.type === 'tool' && familyOf(x.block).view === 'question';
      const pendingQuestion = allItems.some((x) => isQuestion(x) && !isSettled(x.block));
      const history = allItems.filter((x) => !isQuestion(x));
      if (pendingQuestion) return { history, live: null };

      let live = null;
      const runningItems = history.filter((x) => x.type === 'tool' && x.running);
      const tools = history.filter((x) => x.type === 'tool');
      const lastTool = tools.length ? tools[tools.length - 1] : null;
      // A completion notice or an agent message is the newest event until a
      // tool call starts after it, so it holds the stage over follow-up thinking.
      const freshNotice = notices[notices.length - 1];
      const noticeFresh = !!(freshNotice && (!lastTool || freshNotice.at >= (lastTool.at || 0)));
      // A context injection holds the stage for a beat, then yields to the
      // thinking or reply it feeds; a tool call takes over at once.
      const lastCtx = ctxGroups.length ? ctxGroups[ctxGroups.length - 1] : null;
      const ctxFresh = !!(lastCtx && (!lastTool || lastCtx.lastAt >= (lastTool.at || 0)));
      const streamed = streamedItem(partial);
      // Nothing of this turn exists yet (a follow-up was just sent), so staging
      // anything here would show the previous turn's last panel before this
      // turn's first one. Wait instead.
      if (!runningItems.length && !streamed && tailIsHumanMessage(chat, order)) {
        return { history: [], live: { id: 'waiting', type: 'waiting', text: '', running: true } };
      }
      if (runningItems.length > 0) {
        // Parallel calls are one batch: always stage the newest member of the
        // batch, even after it settles, instead of flipping between siblings.
        const firstAt = Math.min.apply(null, runningItems.map((x) => x.at || 0));
        const batch = tools.filter((x) => (x.at || 0) >= firstAt);
        live = batch[batch.length - 1] || runningItems[runningItems.length - 1];
        live = Object.assign({}, live, { parallel: runningItems.length });
      } else if (noticeFresh) {
        live = freshNotice;
      } else if (ctxFresh && (!streamed || now - lastCtx.lastAt < CONTEXT_HOLD_MS)) {
        live = lastCtx;
      } else if (streamed) {
        live = streamed;
      }
      if (!live && ctxFresh) live = lastCtx;
      if (!live && lastTool) live = backgroundLaunch(lastTool) ? { id: 'waiting:' + lastTool.id, type: 'waiting', text: '', running: true } : lastTool;
      if (!live) live = { id: 'waiting', type: 'waiting', text: '', running: true };
      return { history, live };
    }
    function streamedItem(partial) {
      if (!partial || !partial.blocks || partial.blocks.length === 0) return null;
      const blocks = partial.blocks;
      const last = blocks[blocks.length - 1];
      if (!last || (last.kind !== 'reasoning' && last.kind !== 'text')) return null;
      let text = '';
      for (let j = blocks.length - 1; j >= 0 && blocks[j].kind === last.kind; j--) text = (blocks[j].text || '') + text;
      if (text.trim() === '') return null;
      return { id: `${last.kind}:${partial.turn}:${partial.step}`, type: last.kind === 'reasoning' ? 'think' : 'reply', text, running: true };
    }

    // ==================================================================
    // Context injections
    // ==================================================================
    function sourceKind(source) { return source && typeof source.kind === 'string' ? source.kind : ''; }
    // File names, widened to `dir/name` where two paths share a name.
    function distinctNames(paths) {
      const names = paths.map(basename);
      return paths.map((p, i) => {
        if (names.filter((n) => n === names[i]).length < 2) return names[i];
        const parts = String(p).replace(/\\/g, '/').split('/').filter(Boolean);
        return parts.slice(-2).join('/');
      });
    }
    function sourceForm(source) { return source && typeof source.form === 'string' ? source.form : ''; }
    function clipLines(text, n) {
      return headLines(String(text || ''), n * 3).lines.filter((l) => l.trim() !== '').slice(0, n)
        .map((l) => (l.length > CTX_LINE_CHARS ? l.slice(0, CTX_LINE_CHARS) + '…' : l));
    }
    // Reduces one durable context message to what the panel shows: a kind,
    // a title, and a bounded preview. Unknown shapes keep their text.
    function contextEntry(data) {
      const src = data.source && typeof data.source === 'object' ? data.source : {};
      const content = Array.isArray(data.content) ? data.content : [];
      const kind = sourceKind(src);
      const form = (data.form && typeof data.form === 'string') ? data.form : sourceForm(src);
      const producer = data.producer && typeof data.producer.label === 'string' ? data.producer.label : '';
      const text = contentText(content);
      const chars = text.length;
      const tools = content.filter((c) => c && (c.type === 'tool-addition' || c.type === 'tool-removal'));
      if (tools.length > 0 && tools.length === content.length) {
        const added = tools.filter((c) => c.type === 'tool-addition').map((c) => String(c.toolName || ''));
        const removed = tools.filter((c) => c.type === 'tool-removal').map((c) => String(c.toolName || ''));
        return { kind: 'tools', title: [added.length ? '+' + added.length : '', removed.length ? '−' + removed.length : ''].filter(Boolean).join(' '),
          lines: added.slice(0, CTX_KEEP).map((n) => '+ ' + n).concat(removed.slice(0, CTX_KEEP).map((n) => '− ' + n)).slice(0, CTX_KEEP), chars: 0 };
      }
      if (kind === 'skill-invocation') {
        return { kind: 'skill', title: typeof src.name === 'string' ? src.name : producer, lines: clipLines(text, CTX_KEEP), chars };
      }
      if (form === 'instructions' && Array.isArray(src.changes) && src.changes.length > 0) {
        const lines = src.changes.slice(0, CTX_KEEP).map((c) => {
          const act = c && c.action === 'remove' ? 'ctx.removed' : src.baseline === true ? 'ctx.loaded' : c && c.action === 'set' ? 'ctx.added' : 'ctx.updated';
          return { act, path: String((c && c.path) || '') };
        });
        return { kind: 'instructions', title: distinctNames(lines.map((l) => l.path)).join(', '), lines, chars: 0 };
      }
      if (form === 'instructions') {
        return { kind: 'instructions', textual: true, title: producer || kind, lines: clipLines(text, CTX_KEEP), chars };
      }
      if (form === 'catalog' && Array.isArray(src.entries)) {
        return { kind: 'catalog', skills: /skill/.test(kind), title: String(src.entries.length), count: src.entries.length,
          lines: src.entries.slice(0, CTX_KEEP).map((e) => ({ name: String((e && e.name) || ''), desc: firstLine(String((e && e.description) || ''), CTX_LINE_CHARS) })), chars: 0 };
      }
      if (form === 'snapshot' && Array.isArray(src.sections)) {
        return { kind: 'snapshot', title: producer || src.sections.map((s) => String((s && s.name) || '')).filter(Boolean).slice(0, 4).join(', '),
          lines: src.sections.slice(0, CTX_KEEP).map((s) => ({ name: String((s && s.name) || ''), desc: firstLine(String((s && s.text) || ''), CTX_LINE_CHARS) })), chars: 0 };
      }
      if ((form === 'recall' || kind === 'session-reference') && Array.isArray(src.references)) {
        return { kind: 'recall', title: src.references.map((r) => String((r && r.label) || '')).filter(Boolean).join(', '),
          lines: src.references.slice(0, CTX_KEEP).map((r) => ({ name: String((r && r.label) || ''), retained: r && r.retainedMessages, omitted: r && r.omittedMessages })), chars: 0 };
      }
      if (form === 'notice' && typeof src.summary === 'string' && src.summary) {
        return { kind: 'notice', title: firstLine(src.summary, 120), lines: clipLines(text, CTX_KEEP), chars };
      }
      if (form === 'relay') {
        return { kind: 'relay', title: producer || (typeof src.senderSessionId === 'string' ? src.senderSessionId.slice(0, 12) : ''), lines: clipLines(text, CTX_KEEP), chars };
      }
      return { kind: 'other', title: producer || kind, lines: clipLines(text, CTX_KEEP), chars };
    }
    // Context messages written together (no tool call between them, close in
    // time) become one activity, so a turn's opening batch is one panel.
    function groupInjections(injections, items) {
      const sorted = injections.slice().sort((a, b) => (a.at - b.at) || (a.seq - b.seq));
      const toolAts = items.filter((x) => x.type === 'tool').map((x) => x.at || 0);
      const groups = [];
      for (const inj of sorted) {
        const g = groups[groups.length - 1];
        const split = !g || inj.at - g.lastAt > CTX_GROUP_MS || toolAts.some((t) => t > g.lastAt && t <= inj.at);
        if (split) groups.push({ id: 'ctx:' + inj.seq, type: 'context', entries: [inj.entry], at: inj.at, lastAt: inj.at, running: false });
        else { g.entries.push(inj.entry); g.lastAt = inj.at; }
      }
      return groups;
    }
    // A subagent that was launched to run in the background: its panel should
    // not linger once the launch receipt arrives.
    function backgroundLaunch(item) {
      if (!item || item.type !== 'tool' || !isSettled(item.block) || item.block.isError) return false;
      const n = toolName(item.block).toLowerCase();
      if (n !== 'subagent' && n !== 'subagent_fork' && n !== 'spawn_teammate') return false;
      const meta = item.block.meta;
      if (meta && typeof meta === 'object' && meta.kind === 'activation') return true;
      return /started|已启动|running in the background|independently managed/i.test((resultText(item.block) || '').slice(0, 400));
    }
    function agentLetter(data, seq) {
      const blocks = Array.isArray(data.content) ? data.content : [];
      // DSH prepends the attribution as a separate text block. Do not strip a
      // similar-looking sentence from an author's message on older hosts.
      const first = blocks[0];
      const header = first && first.type === 'text' && typeof first.text === 'string'
        ? /^Agent ([^\r\n]+) sent a message: $/.exec(first.text) : null;
      const from = header ? header[1] : data.source.senderSessionId || '';
      return { id: 'relay:' + seq, seq, type: 'relay', at: data.time || 0, from,
        text: contentText(header ? blocks.slice(1) : blocks), running: false };
    }
    function contentText(content) {
      if (!Array.isArray(content)) return '';
      const parts = [];
      for (const c of content) if (c && c.type === 'text' && typeof c.text === 'string') parts.push(c.text);
      return parts.join('\n');
    }

    // ==================================================================
    // Hooks
    // ==================================================================
    function useNow(active, step) {
      const [n, setN] = useState(() => Date.now());
      useEffect(() => {
        if (!active) return undefined;
        setN(Date.now());
        const id = setInterval(() => setN(Date.now()), step || 250);
        return () => clearInterval(id);
      }, [active, step]);
      return active ? n : Date.now();
    }
    function Elapsed({ since, until, prefix }) {
      const live = until == null;
      const now = useNow(live, 250);
      if (since == null) return null;
      return h('span', { className: 'tlv-elapsed' }, (prefix || '') + fmtDur((live ? now : until) - since));
    }
    function useStickBottom() {
      const ref = useRef(null);
      const stick = useRef(true);
      useLayoutEffect(() => {
        const el = ref.current;
        if (el && stick.current) el.scrollTop = el.scrollHeight;
      });
      const onScroll = (e) => {
        const el = e.currentTarget;
        stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 28;
      };
      return [ref, onScroll];
    }
    // Replays command output with a short typing effect, only for calls this
    // page watched while they ran.
    const sawRunning = new Set();
    const revealed = new Set();
    function useReveal(id, settled, len) {
      const animate = settled && sawRunning.has(id) && !revealed.has(id) && !reducedMotion();
      const [n, setN] = useState(animate ? 0 : len);
      useEffect(() => {
        if (!settled) { sawRunning.add(id); return undefined; }
        if (!sawRunning.has(id) || revealed.has(id) || reducedMotion()) { revealed.add(id); setN(len); return undefined; }
        let raf = 0;
        const start = performance.now();
        const dur = Math.min(1400, Math.max(260, len * 0.9));
        const step = (ts) => {
          const p = Math.min(1, (ts - start) / dur);
          setN(Math.ceil(len * (1 - Math.pow(1 - p, 2))));
          if (p < 1) raf = requestAnimationFrame(step);
          else revealed.add(id);
        };
        raf = requestAnimationFrame(step);
        return () => { cancelAnimationFrame(raf); revealed.add(id); };
      }, [id, settled, len]);
      if (!settled) return 0;
      return animate ? Math.min(n, len) : len;
    }

    // ==================================================================
    // Icons
    // ==================================================================
    const layoutFrame = 'M3.33 2h9.34A1.33 1.33 0 0 1 14 3.33v9.34A1.33 1.33 0 0 1 12.67 14H3.33A1.33 1.33 0 0 1 2 12.67V3.33A1.33 1.33 0 0 1 3.33 2Z';
    const ICONS = {
      unifiedLayout: [layoutFrame, 'M4.67 5.33h6.66M4.67 8h6.66M4.67 10.67h6.66'],
      splitLayout: [layoutFrame, 'M8 2v12'],
      terminal: ['M2.5 3.5h11a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z', 'M4.5 6.5 6.5 8l-2 1.5', 'M8 10h3.5'],
      write: ['M9 1.8H4.5A1.5 1.5 0 0 0 3 3.3v9.4a1.5 1.5 0 0 0 1.5 1.5h7a1.5 1.5 0 0 0 1.5-1.5V5.8z', 'M9 1.8v4h4', 'M5.8 11.6 9.3 8.1l1.1 1.1-3.5 3.5H5.8z'],
      diff: ['M4.5 2.5v7', 'M2 6h5', 'M9 6h5', 'M9 12.5h5', 'M2 12.5h5'],
      read: ['M4 14.667a1.333 1.333 0 0 1-1.333-1.333V2.667A1.333 1.333 0 0 1 4 1.333h5.333a1.6 1.6 0 0 1 1.136.471l2.392 2.392a1.6 1.6 0 0 1 .472 1.137v8a1.333 1.333 0 0 1-1.333 1.333z', 'M9.333 1.333v3.333a.667.667 0 0 0 .667.667h3.333', 'M6.667 6H5.333', 'M10.667 8.667H5.333', 'M10.667 11.333H5.333'],
      search: ['M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z', 'M10.3 10.3 14 14'],
      globe: ['M8 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12z', 'M2 8h12', 'M8 2c1.8 1.7 2.6 3.7 2.6 6S9.8 12.3 8 14', 'M8 2C6.2 3.7 5.4 5.7 5.4 8s.8 4.3 2.6 6'],
      agent: ['M4.5 5h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M8 2.2V5', 'M6 8.6v.8', 'M10 8.6v.8', 'M6.5 11.2h3'],
      todo: ['M2.5 4.5 3.8 5.8 6 3.5', 'M8.5 4.7H13.5', 'M2.5 10.5l1.3 1.3L6 9.5', 'M8.5 10.7H13.5'],
      brain: ['M7.5 3.2c-.6-1.2-2.6-1.2-3.1.2-1.3.1-2 1.4-1.5 2.5-1.1.6-1.2 2.3-.2 3-.5 1.2.4 2.6 1.7 2.5.5 1.3 2.2 1.7 3.1.7z', 'M8.5 3.2c.6-1.2 2.6-1.2 3.1.2 1.3.1 2 1.4 1.5 2.5 1.1.6 1.2 2.3.2 3 .5 1.2-.4 2.6-1.7 2.5-.5 1.3-2.2 1.7-3.1.7z', 'M8 3v10.3'],
      quill: ['M13.5 2.5c-4.5.3-7.6 3.4-8.6 8.2', 'M4.9 10.7 3 13.5', 'M6 9.5c2.4-.1 4.6-1.6 5.6-4'],
      cube: ['M8 1.8 13.5 4.9v6.2L8 14.2l-5.5-3.1V4.9z', 'M2.5 4.9 8 8l5.5-3.1', 'M8 8v6.2'],
      image: ['M2.5 3.5h11v9h-11z', 'M2.5 10.5l3-3 3 3 2-2 3 3', 'M10.5 6.7a.7.7 0 1 0 0-1.4.7.7 0 0 0 0 1.4z'],
      doc: ['M4 1.8h5.5L12.5 5v9.2H4z', 'M9.5 1.8V5h3', 'M6 8h4.5', 'M6 10.5h4.5'],
      goal: ['M8 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12z', 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M8 8.6a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2z'],
      calendar: ['M2.5 4h11v9.5h-11z', 'M2.5 7h11', 'M5.5 2.5v3', 'M10.5 2.5v3'],
      question: ['M8 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12z', 'M6.3 6.3a1.8 1.8 0 1 1 2.4 1.7c-.5.2-.7.6-.7 1.1v.4', 'M8 11.3v.2'],
      sparkle: ['M8 2l1.4 3.6L13 7l-3.6 1.4L8 12l-1.4-3.6L3 7l3.6-1.4z', 'M12.5 11.2l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z'],
      book: ['M3 2.5h7.5A1.5 1.5 0 0 1 12 4v9.5H4.5A1.5 1.5 0 0 1 3 12z', 'M3 12a1.5 1.5 0 0 1 1.5-1.5H12', 'M6 5.5h3.5'],
      package: ['M8 1.8 13.5 4.9v6.2L8 14.2l-5.5-3.1V4.9z', 'M5.2 3.4l5.5 3.1', 'M2.5 4.9 8 8l5.5-3.1', 'M8 8v6.2'],
      folder: ['M2 4.5A1.5 1.5 0 0 1 3.5 3h3l1.5 1.5h4.5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z'],
      memory: ['M8 2c3 0 5.5.9 5.5 2s-2.5 2-5.5 2-5.5-.9-5.5-2S5 2 8 2z', 'M2.5 4v8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2V4', 'M2.5 8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2'],
      plug: ['M6 2v3', 'M10 2v3', 'M4.5 5h7v2.5a3.5 3.5 0 0 1-7 0z', 'M8 11v3'],
      cpu: ['M4.5 4.5h7v7h-7z', 'M6.5 6.5h3v3h-3z', 'M6 2v2.5', 'M10 2v2.5', 'M6 11.5V14', 'M10 11.5V14', 'M2 6h2.5', 'M2 10h2.5', 'M11.5 6H14', 'M11.5 10H14'],
      flow: ['M3.5 5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'M12.5 14a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'M3.5 5v2.5a2 2 0 0 0 2 2h5a2 2 0 0 1 2 2v-.5'],
      stop: ['M8 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12z', 'M6 6h4v4H6z'],
      list: ['M5.5 4h8', 'M5.5 8h8', 'M5.5 12h8', 'M2.5 4h.1', 'M2.5 8h.1', 'M2.5 12h.1'],
      monitor: ['M2 3h12v8H2z', 'M6 14h4', 'M8 11v3'],
      sun: ['M10.67 8a2.67 2.67 0 1 1-5.34 0 2.67 2.67 0 1 1 5.34 0z', 'M8 1.33v1.34m0 10.66v1.34M1.33 8h1.34m10.66 0h1.34M3.29 3.29l.94.94m7.54 7.54.94.94m0-9.42-.94.94m-7.54 7.54-.94.94'],
      moon: ['M13.99 8.53A6 6 0 0 1 7.47 2.01a6 6 0 1 0 6.52 6.52z'],
      chevronDown: ['M4 6l4 4 4-4'],
      chevronUp: ['M4 10l4-4 4 4'],
      follow: ['M8 2.5v8', 'M4.5 7.5 8 11l3.5-3.5', 'M3.5 13.5h9'],
      lock: ['M4.5 7h7v6.5h-7z', 'M5.8 7V5.3a2.2 2.2 0 0 1 4.4 0V7'],
      check: ['M3.5 8.5 6.5 11.5 12.5 4.5'],
      hourglass: ['M4.5 2h7', 'M4.5 14h7', 'M5.5 2v2.2c0 1.2.6 2.2 1.6 2.9L8 8l.9-.9c1-.7 1.6-1.7 1.6-2.9V2', 'M5.5 14v-2.2c0-1.2.6-2.2 1.6-2.9L8 8l.9.9c1 .7 1.6 1.7 1.6 2.9V14'],
      inject: ['M6.5 2.5h4l2.5 2.5v8.5h-6.5V11', 'M10.5 2.5V5H13', 'M1.8 8h6', 'M5.6 5.8 7.8 8l-2.2 2.2', 'M9 10.5h2'],
    };
    function Icon({ name, size, stroke }) {
      const paths = ICONS[name] || ICONS.cube;
      return h('svg', {
        width: size || 14, height: size || 14, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor',
        strokeWidth: stroke || 1.35, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: false, className: 'tlv-ico',
      }, paths.map((d, i) => h('path', { key: i, d })));
    }

    // ==================================================================
    // Syntax highlighting (line-local, cached)
    // ==================================================================
    const KW = new Set(('const let var function return if else for while do import export from as class extends new async await try catch finally throw '
      + 'def lambda self None True False true false null undefined nil type interface enum func package struct switch case break continue default in of this '
      + 'super public private protected static void int string bool fn pub mut impl use mod match where yield with elif not and or is echo param foreach '
      + 'readonly declare namespace module require go chan defer select map range surface root').split(' '));
    const RX = {
      c: /(\/\/.*$|\/\*.*?(?:\*\/|$))|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|(\b(?:0x[\da-fA-F]+|\d+(?:\.\d+)?)\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)/g,
      hash: /(#.*$)|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][\w-]*)(?=\s*\()|(\$?[A-Za-z_][\w]*)/g,
      html: /(<!--.*?(?:-->|$))|("[^"]*"?|'[^']*'?)|(&\w+;)|(<\/?[A-Za-z][\w:.-]*|\/?>)|([A-Za-z_:][\w:.-]*)(?==)/g,
      md: /(^\s{0,3}#{1,6}\s.*$)|(`[^`]*`?)|(^\s*(?:[-*+]|\d+\.)\s)|(\*\*[^*]+\*\*)|(\[[^\]]*\]\([^)]*\))/g,
    };
    const RX_CLS = {
      c: ['tk-c', 'tk-s', 'tk-n', 'tk-f', 'kw'],
      hash: ['tk-c', 'tk-s', 'tk-n', 'tk-f', 'kw'],
      html: ['tk-c', 'tk-s', 'tk-n', 'tk-k', 'tk-f'],
      md: ['tk-k', 'tk-s', 'tk-p', 'tk-f', 'tk-l'],
    };
    function extOf(path) { const base = basename(path).toLowerCase(); return base.includes('.') ? base.split('.').pop() : ''; }
    function langOf(path) {
      const base = basename(path).toLowerCase();
      if (base === 'dockerfile' || base === 'makefile') return 'hash';
      const e = extOf(path);
      if (['js', 'mjs', 'cjs', 'ts', 'tsx', 'jsx', 'mts', 'cts', 'json', 'jsonc', 'java', 'c', 'h', 'cpp', 'cc', 'hpp', 'cs', 'go', 'rs', 'kt', 'swift', 'dart', 'css', 'scss', 'less', 'php', 'scala', 'groovy', 'gradle', 'proto', 'sql', 'a2ui'].includes(e)) return 'c';
      if (['py', 'sh', 'bash', 'zsh', 'ps1', 'psm1', 'psd1', 'rb', 'yml', 'yaml', 'toml', 'ini', 'conf', 'cfg', 'pl', 'r', 'cmake', 'env', 'properties', 'gitignore'].includes(e)) return 'hash';
      if (['html', 'htm', 'xml', 'svg', 'xaml', 'vue', 'svelte', 'jsp', 'csproj'].includes(e)) return 'html';
      if (['md', 'markdown', 'mdx'].includes(e)) return 'md';
      return 'plain';
    }
    const EXT_COLORS = {
      js: '#e8c547', mjs: '#e8c547', cjs: '#e8c547', jsx: '#e8c547', ts: '#3178c6', tsx: '#3178c6', py: '#3f7cbf', go: '#00add8', rs: '#dea584',
      md: '#519aba', json: '#cbb44a', css: '#7b5ccf', scss: '#c6538c', html: '#e3623e', vue: '#41b883', ps1: '#5391fe', sh: '#6fbf4b', yml: '#cb4b4b',
      yaml: '#cb4b4b', java: '#b07219', cs: '#68217a', c: '#7f8c9b', cpp: '#f34b7d', sql: '#e38c00', xml: '#e3623e', svg: '#ffb13b', txt: '#8a8f98',
      a2ui: '#d1495b', docx: '#2b579a', xlsx: '#217346', pptx: '#d24726', pdf: '#e5252a', png: '#a46fd8', jpg: '#a46fd8', jpeg: '#a46fd8', webp: '#a46fd8',
    };
    function extColor(path) { return EXT_COLORS[extOf(path)] || 'var(--dsw-alias-label-tertiary)'; }
    // Highlight a file whose path has not streamed yet by its first lines.
    function guessLang(text) {
      const head = String(text || '').slice(0, 600);
      if (/^\s*</.test(head)) return 'html';
      if (/^\s*#{1,6}\s/m.test(head) && !/[;{}]\s*$/m.test(head)) return 'md';
      if (/^\s*(def |import \w+$|from \w+ import|#!)/m.test(head) || /^\s*\$\w+\s*=/m.test(head)) return 'hash';
      if (/[;{}]\s*$|\b(const|let|function|import|export|class|interface)\b/m.test(head)) return 'c';
      return 'plain';
    }
    const hlCache = new Map();
    function hl(line, lang) {
      if (line === '') return ' ';
      if (lang === 'plain' || line.length > 1500) return line;
      const ck = lang + '\u0000' + line;
      const hit = hlCache.get(ck);
      if (hit) return hit;
      const re = RX[lang];
      const cls = RX_CLS[lang];
      re.lastIndex = 0;
      const out = [];
      let last = 0;
      let k = 0;
      let m;
      while ((m = re.exec(line)) !== null) {
        if (m[0].length === 0) { re.lastIndex++; continue; }
        if (m.index > last) out.push(line.slice(last, m.index));
        let c = null;
        for (let g = 1; g <= 5; g++) if (m[g] !== undefined) { c = cls[g - 1]; break; }
        if (c === 'kw') c = KW.has(m[0]) ? 'tk-k' : null;
        out.push(c ? h('span', { key: k++, className: c }, m[0]) : m[0]);
        last = re.lastIndex;
      }
      if (last < line.length) out.push(line.slice(last));
      if (hlCache.size > 4000) hlCache.clear();
      hlCache.set(ck, out);
      return out;
    }
    const SH_RE = /(\s+)|("(?:[^"\\]|\\.)*"?|'[^']*'?)|(\$\{[^}]*\}|\$[\w:]+)|(--?[A-Za-z][\w-]*)|(\|\||&&|[|;&]|>>?|<)|([^\s"'|;&<>$]+)|(.)/g;
    function hlShell(line, atStart) {
      SH_RE.lastIndex = 0;
      const out = [];
      let expectCmd = atStart;
      let k = 0;
      let m;
      while ((m = SH_RE.exec(line)) !== null) {
        const s = m[0];
        if (m[1]) { out.push(s); continue; }
        let c = null;
        if (m[2]) c = 'sh-str';
        else if (m[3]) c = 'sh-var';
        else if (m[4]) c = 'sh-flag';
        else if (m[5]) { out.push(h('span', { key: k++, className: 'sh-op' }, s)); expectCmd = true; continue; }
        else if (m[6]) c = expectCmd ? 'sh-cmd' : null;
        expectCmd = false;
        out.push(c ? h('span', { key: k++, className: c }, s) : s);
      }
      return out;
    }

    // ==================================================================
    // Diff
    // ==================================================================
    function splitLines(s) {
      if (!s) return [];
      const lines = String(s).replace(/\r\n/g, '\n').split('\n');
      if (lines.length > 1 && lines[lines.length - 1] === '') lines.pop();
      return lines;
    }
    function diffLines(a, b) {
      const ops = [];
      let o = 1;
      let n = 1;
      let s = 0;
      while (s < a.length && s < b.length && a[s] === b[s]) s++;
      let ea = a.length;
      let eb = b.length;
      while (ea > s && eb > s && a[ea - 1] === b[eb - 1]) { ea--; eb--; }
      for (let i = 0; i < s; i++) ops.push({ t: '=', o: o++, n: n++, text: a[i] });
      const A = a.slice(s, ea);
      const B = b.slice(s, eb);
      const N = A.length;
      const M = B.length;
      if (N * M > 160000) {
        for (const x of A) ops.push({ t: '-', o: o++, text: x });
        for (const y of B) ops.push({ t: '+', n: n++, text: y });
      } else {
        const W = M + 1;
        const dp = new Int32Array((N + 1) * W);
        for (let i = N - 1; i >= 0; i--) {
          for (let j = M - 1; j >= 0; j--) {
            dp[i * W + j] = A[i] === B[j] ? dp[(i + 1) * W + j + 1] + 1 : Math.max(dp[(i + 1) * W + j], dp[i * W + j + 1]);
          }
        }
        let i = 0;
        let j = 0;
        while (i < N || j < M) {
          if (i < N && j < M && A[i] === B[j]) { ops.push({ t: '=', o: o++, n: n++, text: A[i] }); i++; j++; }
          else if (i < N && (j >= M || dp[(i + 1) * W + j] >= dp[i * W + j + 1])) { ops.push({ t: '-', o: o++, text: A[i] }); i++; }
          else { ops.push({ t: '+', n: n++, text: B[j] }); j++; }
        }
      }
      for (let i = ea; i < a.length; i++) ops.push({ t: '=', o: o++, n: n++, text: a[i] });
      return ops;
    }
    function markPairs(ops) {
      const out = ops.map((x) => Object.assign({}, x));
      let i = 0;
      while (i < out.length) {
        if (out[i].t !== '-') { i++; continue; }
        const ds = i;
        while (i < out.length && out[i].t === '-') i++;
        const as = i;
        while (i < out.length && out[i].t === '+') i++;
        const pairs = Math.min(as - ds, i - as);
        for (let k = 0; k < pairs; k++) {
          const d = out[ds + k];
          const a = out[as + k];
          const x = d.text;
          const y = a.text;
          if (x === y) continue;
          let p = 0;
          while (p < x.length && p < y.length && x[p] === y[p]) p++;
          let q = 0;
          while (q < x.length - p && q < y.length - p && x[x.length - 1 - q] === y[y.length - 1 - q]) q++;
          if (p + q === 0) continue;
          d.mark = [p, x.length - q];
          a.mark = [p, y.length - q];
        }
      }
      return out;
    }
    function hunkify(ops, ctx) {
      const keep = new Uint8Array(ops.length);
      let any = false;
      ops.forEach((op, i) => {
        if (op.t === '-' || op.t === '+') {
          any = true;
          for (let j = Math.max(0, i - ctx); j <= Math.min(ops.length - 1, i + ctx); j++) keep[j] = 1;
        }
      });
      if (!any) return ops.slice(0, 300);
      const out = [];
      let skipped = 0;
      for (let i = 0; i < ops.length; i++) {
        if (keep[i]) {
          if (skipped) { out.push({ t: 'gap', count: skipped }); skipped = 0; }
          out.push(ops[i]);
        } else skipped++;
      }
      if (skipped) out.push({ t: 'gap', count: skipped });
      return out;
    }
    function splitRows(ops) {
      const rows = [];
      let i = 0;
      while (i < ops.length) {
        const op = ops[i];
        if (op.t === '=') { rows.push({ l: op, r: op }); i++; continue; }
        if (op.t === 'gap') { rows.push({ gap: op }); i++; continue; }
        const dels = [];
        const adds = [];
        while (i < ops.length && ops[i].t === '-') dels.push(ops[i++]);
        while (i < ops.length && ops[i].t === '+') adds.push(ops[i++]);
        const m = Math.max(dels.length, adds.length);
        for (let k = 0; k < m; k++) rows.push({ l: dels[k] || null, r: adds[k] || null });
      }
      return rows;
    }
    function parsePatch(text) {
      const files = [];
      let cur = null;
      for (const line of String(text || '').split('\n')) {
        let m = /^\*\*\* (Add|Update|Delete) File: (.+)$/.exec(line);
        if (m) { cur = { path: m[2].trim(), op: m[1], ops: [] }; files.push(cur); continue; }
        m = /^\*\*\* Move to: (.+)$/.exec(line);
        if (m) { if (cur) cur.moveTo = m[1].trim(); continue; }
        if (/^\*\*\* (Begin|End) Patch/.test(line) || line === '*** End of File') continue;
        if (!cur) continue;
        if (line.startsWith('@@')) { cur.ops.push({ t: 'gap', text: line.slice(2).trim() }); continue; }
        if (line.startsWith('+')) cur.ops.push({ t: '+', text: line.slice(1) });
        else if (line.startsWith('-')) cur.ops.push({ t: '-', text: line.slice(1) });
        else if (line.startsWith(' ')) cur.ops.push({ t: '=', text: line.slice(1) });
      }
      return files;
    }
    function withMark(text, mark, cls) {
      if (!mark || mark[1] <= mark[0]) return text === '' ? ' ' : text;
      return [text.slice(0, mark[0]), h('span', { key: 'm', className: cls }, text.slice(mark[0], mark[1])), text.slice(mark[1])];
    }

    // ==================================================================
    // Shared pieces
    // ==================================================================
    function Pill({ tone, children }) { return h('span', { className: 'tlv-pill', 'data-tone': tone || 'neutral' }, children); }
    function Spin() { return h('span', { className: 'tlv-spin', 'aria-hidden': true }); }
    function StatePill({ block, t, labels }) {
      const L = labels || {};
      if (!isSettled(block)) {
        return h(Pill, { tone: 'live' }, h(Spin), (block.phase === 'preparing' ? (L.preparing || t('preparing')) : (L.running || t('running'))), ' ',
          h(Elapsed, { since: block.time }));
      }
      if (block.isError) return h(Pill, { tone: 'bad' }, L.failed || t('failed'));
      return h(Pill, { tone: 'good' }, h(Icon, { name: 'check', size: 11, stroke: 2 }), L.done || t('done'),
        block.callTime ? h('span', { className: 'tlv-pill-sub' }, fmtDur(block.time - block.callTime)) : null);
    }
    function JsonOrText({ text }) {
      const full = String(text || '');
      const parsed = useMemo(() => (full.length <= 200000 ? tryJson(full) : undefined), [full]);
      if (parsed !== undefined) {
        const pretty = headLines(JSON.stringify(parsed, null, 2), MAX_LINES);
        return h('div', { className: 'tlv-json' }, pretty.lines.map((l, i) => h('div', { key: i }, hl(l.length > 300 ? l.slice(0, 300) + '…' : l, 'c'))),
          pretty.more ? h('div', { className: 'tlv-more' }, `⋯ ${pretty.more}`) : null);
      }
      const head = headLines(full.slice(0, MAX_CHARS * 2), MAX_LINES);
      const body = head.lines.join('\n');
      return h('div', { className: 'tlv-raw' }, body.length > MAX_CHARS ? body.slice(0, MAX_CHARS) + '…' : body,
        head.more || full.length > MAX_CHARS * 2 ? h('div', { className: 'tlv-more' }, '⋯') : null);
    }

    // ==================================================================
    // Terminal views
    // ==================================================================
    // Shared two-column shell for tool panels: the left rail owns identity and
    // state, while the right side stays dedicated to the tool's operation view.
    function ToolRail({ block, f, t, status }) {
      const label = t(f.title);
      const title = label === f.title ? t('n.generic') : label;
      return h('div', { className: 'tlv-card-side', 'data-rail': f.icon },
        h('span', { className: cx('tlv-tile', !isSettled(block) && 'is-live') }, h(Icon, { name: f.icon, size: 20, stroke: 1.4 })),
        h('div', { className: 'tlv-think-label', title }, title),
        status || h(StatePill, { block, t }));
    }
    function ToolFrame({ block, t, status, className, termTheme, children }) {
      const f = familyOf(block);
      const surface = f.view === 'shell' || f.view === 'term' ? 'terminal' : f.view === 'read' || f.view === 'code' ? 'editor' : undefined;
      return h('div', { className: 'tlv-stage tlv-panel tlv-tool-frame', 'data-acc': f.acc, 'data-surface': surface, 'data-term-theme': termTheme },
        h(ToolRail, { block, f, t, status }),
        h('div', { className: cx('tlv-tool-main', className) }, children));
    }

    // A mode change reveals the new view in the existing scroll container.
    // Streamed output, repeated selections and the initial mount stay still.
    function useModeReveal(ref, mode) {
      const previous = useRef(mode);
      useLayoutEffect(() => {
        if (previous.current === mode) return;
        previous.current = mode;
        if (reducedMotion() || !ref.current?.animate) return;
        const reveal = ref.current.animate([{ opacity: 0.74 }, { opacity: 1 }],
          { duration: 160, easing: 'ease-out' });
        return () => reveal.cancel();
      }, [ref, mode]);
    }

    function normalizeTermTheme(value, hostDark) {
      return value === 'dark' || value === 'light' ? value : hostDark ? 'dark' : 'light';
    }
    function storedTermTheme() {
      const value = load('termTheme', null);
      return value === 'dark' || value === 'light' ? value : null;
    }
    const hostIsDark = () => {
      if (typeof document === 'undefined') return false;
      const body = document.body;
      const bodyScheme = body ? getComputedStyle(body).colorScheme : '';
      const rootScheme = getComputedStyle(document.documentElement).colorScheme;
      if (bodyScheme === 'dark' || rootScheme === 'dark') return true;
      if (bodyScheme === 'light' || rootScheme === 'light') return false;
      return !!body?.hasAttribute('data-ds-dark-theme');
    };
    function observeHostMode(notify) {
      if (typeof MutationObserver !== 'function' || !document.body) return () => {};
      const observer = new MutationObserver(notify);
      observer.observe(document.body, { attributes: true, attributeFilter: ['data-ds-dark-theme', 'data-cm-theme'] });
      return () => observer.disconnect();
    }
    function TermFrame({ block, t, title, status, children }) {
      const [ref, onScroll] = useStickBottom();
      const [choice, setChoice] = useState(storedTermTheme);
      const hostDark = useSyncExternalStore(observeHostMode, hostIsDark, () => false);
      const theme = normalizeTermTheme(choice, hostDark);
      useModeReveal(ref, theme);
       const setTermTheme = value => {
         const next = value === 'auto' ? null : value;
         setChoice(next);
         save('termTheme', next);
       };
      return h(ToolFrame, { block, t, status, termTheme: choice === null ? 'auto' : theme, className: 'tlv-term' },
        h('div', { className: 'tlv-term-bar' },
          h('span', { className: 'tlv-dots', 'aria-hidden': true }, h('i'), h('i'), h('i')),
          h('span', { className: 'tlv-term-title' }, title),
          h('div', { className: 'tlv-seg tlv-term-switch', role: 'group', 'aria-label': t('termTheme') },
            ['auto', 'light', 'dark'].map(value => h('button', { key: value, type: 'button', 'aria-pressed': value === 'auto' ? choice === null : choice === value,
              'aria-label': t('termTheme.' + value), title: t('termTheme.' + value), onClick: () => setTermTheme(value) },
              h(Icon, { name: value === 'auto' ? 'monitor' : value === 'light' ? 'sun' : 'moon', size: 12 }), t('termTheme.' + value))))),
        h('div', { className: 'tlv-term-body', ref, onScroll, role: 'log' }, children));
    }
    function termStatus(block, t, ex) {
      if (!isSettled(block)) {
        return h(Pill, { tone: 'live' }, h(Spin), t(block.phase === 'preparing' ? 'preparing' : 'running'), ' ', h(Elapsed, { since: block.time }));
      }
      const dur = block.callTime ? h('span', { className: 'tlv-pill-sub' }, fmtDur(block.time - block.callTime)) : null;
      if (ex && ex.signal) return h(Pill, { tone: 'bad' }, t('signal', { n: ex.signal }), dur);
      if (ex) return h(Pill, { tone: ex.bad ? 'bad' : 'good' }, t('exit', { n: ex.code === null ? '?' : ex.code }), dur);
      return h(Pill, { tone: block.isError ? 'bad' : 'good' }, t(block.isError ? 'failed' : 'done'), dur);
    }
    function OutputLines({ text, isErr, t }) {
      const { lines, more } = tailLines(text, MAX_LINES);
      return [
        more ? h('div', { key: 'c', className: 'tlv-term-line tlv-dim' }, `… ${t('hiddenAbove', { n: fmtNum(more) })}`) : null,
        h('div', { key: 'o', className: cx('tlv-term-out', isErr && 'is-err') }, lines.join('\n')),
      ];
    }

    function ShellView({ block, t }) {
      const name = toolName(block).toLowerCase();
      const isPs = /pwsh|powershell/.test(name);
      const cmdKey = name === 'terminal_send' ? 'text' : 'command';
      const cmd = aText(block, cmdKey) || '';
      const cmdDone = aDone(block, cmdKey);
      const settled = isSettled(block);
      const meta = settled && block.meta && typeof block.meta === 'object' ? block.meta : {};
      const cwd = (typeof meta.cwd === 'string' && meta.cwd) || aText(block, 'workdir') || '';
      const bg = aValue(block, 'run_in_background') === true;
      const ex = settled ? shellExit(block) : null;
      const output = ex ? ex.output.replace(/\s+$/, '') : '';
      const outTail = useMemo(() => tailLines(output, MAX_LINES), [output]);
      const tailText = outTail.lines.join('\n');
      const shown = useReveal(block.callId, settled, tailText.length);
      const prompt = isPs ? `PS ${cwd || '~'}>` : `${cwd ? shortPath(cwd, 28) : '~'} $`;
      const cmdTail = tailLines(cmd, 24);
      const cmdLines = cmdTail.lines;
      const typing = shown < tailText.length;
      const title = `${isPs ? 'pwsh' : (name === 'terminal_send' ? 'terminal' : 'bash')}${cwd ? ' — ' + shortPath(cwd, 48) : ''}`;
      const status = settled && bg && !ex.bad ? h(Pill, { tone: 'neutral' }, t('background')) : termStatus(block, t, ex);
      return h(TermFrame, { block, t, title, status },
        cmdTail.more ? h('div', { className: 'tlv-term-line tlv-dim' }, `… ${t('hiddenAbove', { n: fmtNum(cmdTail.more) })}`) : null,
        cmdLines.map((line, i) => h('div', { key: 'c' + i, className: 'tlv-term-line' },
          i === 0 && !cmdTail.more ? h('span', { className: 'tlv-prompt' }, prompt + ' ') : h('span', { className: 'tlv-prompt tlv-dim' }, '>> '),
          hlShell(line, i === 0 && !cmdTail.more),
          !cmdDone && i === cmdLines.length - 1 ? h('span', { className: 'tlv-cursor' }) : null)),
        !settled && cmdDone ? h('div', { className: 'tlv-term-line tlv-dim' }, h(Spin), ' ', t('waitingOutput'), ' ', h('span', { className: 'tlv-cursor' })) : null,
        settled && output && outTail.more ? h('div', { className: 'tlv-term-line tlv-dim' }, `… ${t('hiddenAbove', { n: fmtNum(outTail.more) })}`) : null,
        settled && output ? h('div', { className: cx('tlv-term-out', block.isError && 'is-err') }, tailText.slice(0, shown)) : null,
        settled && !typing ? h('div', { className: 'tlv-term-line tlv-term-end' }, h('span', { className: 'tlv-prompt' }, prompt + ' '), h('span', { className: 'tlv-cursor' })) : null);
    }

    // Terminal-like tools without a typed command (terminal_*, job_*).
    function TermToolView({ block, t }) {
      const name = toolName(block);
      const settled = isSettled(block);
      const args = aKeys(block).map((k) => {
        const v = aAny(block, k);
        if (v === undefined || typeof v === 'object') return null;
        const s = String(v).length > 80 ? String(v).slice(0, 80) + '…' : String(v);
        return `--${k} ${/\s/.test(s) ? JSON.stringify(s) : s}`;
      }).filter(Boolean).join(' ');
      const text = settled ? (resultText(block) || '').replace(/\s+$/, '') : '';
      const sid = aText(block, 'sessionId') || aText(block, 'job_id') || aText(block, 'id') || '';
      return h(TermFrame, { block, t, title: `${name}${sid ? ' — ' + sid.slice(0, 24) : ''}`, status: termStatus(block, t, null) },
        h('div', { className: 'tlv-term-line' }, h('span', { className: 'tlv-prompt' }, '❯ '), hlShell(`${name} ${args}`.trim(), true)),
        !settled ? h('div', { className: 'tlv-term-line tlv-dim' }, h(Spin), ' ', t('pending'), ' ', h('span', { className: 'tlv-cursor' })) : null,
        settled && text ? h(OutputLines, { text, isErr: block.isError, t }) : null,
        settled ? h('div', { className: 'tlv-term-line tlv-term-end' }, h('span', { className: 'tlv-prompt' }, '❯ '), h('span', { className: 'tlv-cursor' })) : null);
    }

    // ==================================================================
    // Editor views
    // ==================================================================
    function CodeLines({ lines, startNo, lang, caret }) {
      return lines.map((line, i) => {
        const no = startNo + i;
        const isLast = i === lines.length - 1;
        return h('div', { key: no, className: 'tlv-ln', 'data-active': caret && isLast ? '' : undefined },
          h('span', { className: 'tlv-ln-no' }, no),
          h('span', { className: 'tlv-ln-tx' }, hl(line, lang), caret && isLast ? h('span', { className: 'tlv-caret' }) : null));
      });
    }
    function pathHasDirectory(p) {
      const s = String(p || '');
      return !!s && basename(s) !== s;
    }
    function fileTab(path, label, pending, badge) {
      return h('div', { className: 'tlv-ed-tab' },
        h('span', { className: 'tlv-ext', style: { background: extColor(path) }, 'aria-hidden': true }),
        h('span', { className: cx('tlv-ed-name', pending && 'is-pending'), title: path || label }, label || basename(path) || '—'), badge);
    }
    function EditorFrame({ block, t, path, label, pathPending, badge, children, status, info, fullPath = false }) {
      const showPath = !fullPath || pathHasDirectory(path);
      return h(ToolFrame, { block, t, status: Array.isArray(status) ? status[0] : status, className: 'tlv-ed' },
        h('div', { className: cx('tlv-ed-tabs', fullPath && showPath && 'has-full-path') },
          fileTab(path, label, pathPending, badge),
          showPath ? h('div', { className: 'tlv-ed-crumb', title: path }, fullPath ? path : shortPath(path, 70)) : null),
        children,
        h('div', { className: 'tlv-ed-status' }, info || status));
    }

    function codeSource(block, kind) {
      switch (kind) {
        case 'write': {
          const key = aHas(block, 'file_text') ? 'file_text' : 'content';
          const path = pickText(block, ['file_path', 'path']) || '';
          return { path, label: basename(path), key, text: aText(block, key) };
        }
        case 'workflow': {
          const meta = aValue(block, 'meta');
          const name = meta && typeof meta.name === 'string' ? meta.name : 'workflow';
          return { path: `${name}.js`, label: `${name}.js`, key: 'script', text: aText(block, 'script') };
        }
        case 'a2ui': {
          const title = aText(block, 'title') || 'surface';
          return { path: 'surface.a2ui', label: title, key: 'ui', text: aText(block, 'ui') };
        }
        case 'genui': {
          const key = 'spec';
          let text = aText(block, key);
          if (text === undefined) {
            const v = aValue(block, key);
            if (v !== undefined) text = JSON.stringify(v, null, 2);
          } else {
            const parsed = aDone(block, key) ? tryJson(text) : undefined;
            if (parsed !== undefined) text = JSON.stringify(parsed, null, 2);
          }
          return { path: 'genui.json', label: aText(block, 'title') || 'genui.json', key, text };
        }
        case 'cordis': {
          const key = ['code', 'source', 'script', 'program'].find((k) => aHas(block, k)) || 'code';
          const name = aText(block, 'name') || aText(block, 'id') || 'plugin';
          return { path: `${name}.js`, label: `${name}.js`, key, text: aText(block, key) };
        }
        default: return { path: '', label: '', key: 'content', text: '' };
      }
    }

    function CodeView({ block, t, kind }) {
      const src = codeSource(block, kind);
      const content = src.text || '';
      const settled = isSettled(block);
      const streaming = !settled && !aDone(block, src.key);
      // Only the newest lines are rendered; the total comes from a newline count.
      const tail = tailLines(content.replace(/\r\n/g, '\n'), MAX_LINES);
      const lines = tail.lines;
      if (!streaming && lines.length > 1 && lines[lines.length - 1] === '') lines.pop();
      const total = content === '' ? 0 : tail.more + lines.length;
      const start = total - lines.length;
      const lang = src.path ? langOf(src.path) : guessLang(content);
      const [ref, onScroll] = useStickBottom();
      const isWrite = kind === 'write';
      const label = src.label || (isWrite ? t('untitled') : '');
      const state = settled ? (block.isError ? t('failed') : (isWrite ? t('written') : t('done'))) : (isWrite ? t('writing') : t('streaming'));
      return h(EditorFrame, {
        path: src.path, label, pathPending: isWrite && !src.path,
        badge: !settled ? h('span', { className: 'tlv-dirty', 'aria-hidden': true }) : null,
        block, t, status: h(Pill, { tone: settled ? (block.isError ? 'bad' : 'good') : 'live' }, state),
        info: [
          h('span', { key: 'l' }, t('lines', { n: fmtNum(total) })),
          h('span', { key: 'c' }, t('charsLong', { n: fmtNum(content.length) })),
          h('span', { key: 'g', className: 'tlv-grow' }),
          h('span', { key: 'x' }, (extOf(src.path) || 'text').toUpperCase()),
          h('span', { key: 'u' }, 'UTF-8'),
        ],
      },
      h('div', { className: 'tlv-ed-code', ref, onScroll },
        total === 0
          ? h('div', { className: 'tlv-ln', 'data-active': '' }, h('span', { className: 'tlv-ln-no' }, 1), h('span', { className: 'tlv-ln-tx' }, ' ', h('span', { className: 'tlv-caret' })))
          : h(CodeLines, { lines, startNo: start + 1, lang, caret: streaming })));
    }

    // Parses only the first MAX_LINES numbered rows. Trailer metadata is kept
    // separate: a range describes this tool return, while `total` is the file.
    function parseReadResult(text) {
      const s = String(text || '');
      const rows = [];
      const { lines } = headLines(s, MAX_LINES + 8);
      for (const line of lines) {
        const m = /^(\d+): ?(.*)$/.exec(line);
        if (m) rows.push({ no: Number(m[1]), text: m[2].length > 400 ? m[2].slice(0, 400) + '…' : m[2] });
        if (rows.length >= MAX_LINES) break;
      }
      const trailer = s.slice(-400);
      const showing = /(?:^|\n)\((?:Output capped\. )?Showing lines\s+(\d+)-(\d+)(?: of (\d+))?\.(?: Use offset=\d+ to continue\.)?\)\s*(?:<\/content>\s*)?$/i.exec(trailer);
      const eof = /(?:^|\n)\(End of file - total (\d+) lines?\)\s*(?:<\/content>\s*)?$/i.exec(trailer);
      const total = showing?.[3] !== undefined ? Number(showing[3]) : eof ? Number(eof[1]) : null;
      const start = showing ? Number(showing[1]) : (rows[0]?.no || 0);
      const end = showing ? Number(showing[2]) : (eof ? total : (rows[rows.length - 1]?.no || 0));
      const returnedCount = (showing || eof) && start > 0 && end >= start ? end - start + 1
        : total === 0 ? 0 : (!showing && !eof && rows.length > 0 && rows.length < MAX_LINES ? rows.length : null);
      return { rows, total, returnedCount, start, end, lastShown: end };
    }
    function ReadView({ block, t }) {
      const path = pickText(block, ['file_path', 'path']) || '';
      const settled = isSettled(block);
      const text = settled ? resultText(block) || '' : '';
      const parsed = useMemo(() => parseReadResult(text), [text]);
      const rows = parsed.rows;
      const lang = langOf(path);
      const info = [];
      const status = h(Pill, { tone: !settled ? 'live' : block.isError ? 'bad' : 'good' }, t(!settled ? 'opening' : block.isError ? 'failed' : 'readonly'));
      if (settled && !block.isError) {
        if (parsed.start && parsed.end) info.push(h('span', { key: 'r' }, t('range', { a: parsed.start, b: parsed.end })));
        if (parsed.returnedCount !== null) info.push(h('span', { key: 'c' }, t('readCount', { n: fmtNum(parsed.returnedCount) })));
        if (parsed.total !== null) info.push(h('span', { key: 't' }, t('fileTotal', { n: fmtNum(parsed.total) })));
      }
      info.push(h('span', { key: 'g', className: 'tlv-grow' }), h('span', { key: 'x' }, (extOf(path) || 'text').toUpperCase()));
      const lastRow = rows.length ? rows[rows.length - 1].no : 0;
      const hidden = parsed.end > lastRow && parsed.returnedCount > rows.length ? parsed.end - lastRow : 0;
      let body;
      if (!settled) {
        body = h('div', { className: 'tlv-ed-code' }, [72, 54, 88, 40, 64, 80, 36].map((w, i) => h('div', { key: i, className: 'tlv-ln' },
          h('span', { className: 'tlv-ln-no' }, i + 1), h('span', { className: 'tlv-skel-bar', style: { width: w + '%' } }))));
      } else if (rows.length) {
        body = h('div', { className: 'tlv-ed-code' }, rows.map((r) => h('div', { key: r.no, className: 'tlv-ln' },
          h('span', { className: 'tlv-ln-no' }, r.no), h('span', { className: 'tlv-ln-tx' }, hl(r.text, lang)))),
          hidden ? h('div', { className: 'tlv-more' }, `⋯ ${t('hiddenBelow', { n: fmtNum(hidden) })}`) : null);
      } else {
        body = h('div', { className: 'tlv-ed-code tlv-raw' }, text.slice(0, MAX_CHARS) || t('empty'));
      }
      return h(EditorFrame, { block, t, info, path, fullPath: true, badge: h('span', { className: 'tlv-ro' }, h(Icon, { name: 'lock', size: 11 })), status }, body);
    }

    // ==================================================================
    // Diff view
    // ==================================================================
    function gapLabel(op) { return op.text !== undefined ? '@@ ' + op.text : `⋯ ${op.label || ''}`; }
    // Bound rendered diff rows: keep the newest rows while the replacement
    // streams, the first rows once settled.
    function capOps(ops, fromEnd, t) {
      const limit = MAX_LINES * 2;
      if (ops.length <= limit) return ops;
      const hidden = ops.length - limit;
      const note = { t: 'gap', label: t(fromEnd ? 'hiddenAbove' : 'hiddenBelow', { n: fmtNum(hidden) }) };
      return fromEnd ? [note].concat(ops.slice(-limit)) : ops.slice(0, limit).concat([note]);
    }
    function DiffRowsUnified({ ops }) {
      return ops.map((op, i) => {
        if (op.t === 'gap') return h('div', { key: i, className: 'tlv-dgap', 'data-file': op.file ? '' : undefined }, gapLabel(op));
        return h('div', { key: i, className: 'tlv-dr', 'data-t': op.t },
          h('span', { className: 'tlv-dr-no' }, op.t !== '+' && op.o ? op.o : ''),
          h('span', { className: 'tlv-dr-no' }, op.t !== '-' && op.n ? op.n : ''),
          h('span', { className: 'tlv-dr-sg' }, op.t === '=' ? ' ' : (op.t === '-' ? '−' : '+')),
          h('span', { className: 'tlv-dr-tx' }, withMark(op.text, op.mark, op.t === '+' ? 'tlv-chg-add' : 'tlv-chg-del')));
      });
    }
    function DiffRowsSplit({ ops }) {
      const rows = splitRows(ops);
      const side = (op, which, key) => {
        const t2 = op.t === '=' ? '=' : (which === 'l' ? '-' : '+');
        const no = which === 'l' ? op.o : op.n;
        return h('div', { key, className: 'tlv-sr', 'data-t': t2 },
          h('span', { className: 'tlv-dr-no' }, no || ''),
          h('span', { className: 'tlv-dr-tx' }, op.t === '=' ? (op.text === '' ? ' ' : op.text) : withMark(op.text, op.mark, which === 'l' ? 'tlv-chg-del' : 'tlv-chg-add')));
      };
      const groups = [];
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        if (row.gap) {
          groups.push(h('div', { key: i, className: 'tlv-dgap', 'data-file': row.gap.file ? '' : undefined }, gapLabel(row.gap)));
        } else if (row.l && row.r) {
          groups.push(h('div', { key: i, className: 'tlv-split-row' }, side(row.l, 'l'), side(row.r, 'r')));
        } else {
          // One painted cell per contiguous missing side, even when its peers wrap.
          const start = i;
          const which = row.l ? 'l' : 'r';
          const missing = row.l ? 'r' : 'l';
          while (rows[i + 1]?.[which] && !rows[i + 1][missing]) i++;
          const lines = h('div', { className: 'tlv-split-lines' }, rows.slice(start, i + 1).map((r, n) => side(r[which], which, n)));
          const blank = h('div', { className: 'tlv-sr', 'data-t': 'void', 'aria-hidden': true });
          groups.push(h('div', { key: start, className: 'tlv-split-row' }, row.l ? lines : blank, row.l ? blank : lines));
        }
      }
      return groups;
    }

    function DiffView({ block, t, mode, setMode }) {
      const name = toolName(block).toLowerCase();
      const settled = isSettled(block);
      const isPatch = name === 'apply_patch';
      const path = isPatch ? '' : (pickText(block, ['file_path', 'path']) || '');
      const oldKey = aHas(block, 'old_str') ? 'old_str' : 'old_string';
      const newKey = aHas(block, 'new_str') ? 'new_str' : 'new_string';
      const oldText = isPatch ? '' : (aText(block, oldKey) || '');
      const newHas = isPatch ? true : aHas(block, newKey);
      const newText = isPatch ? '' : (aText(block, newKey) || '');
      const newStreaming = !isPatch && !settled && !aDone(block, newKey);
      const patchText = isPatch ? (pickText(block, ['input', 'patch']) || '') : '';
      const replaceAll = aValue(block, 'replace_all') === true;

      const data = useMemo(() => {
        if (isPatch) {
          const files = parsePatch(patchText);
          const ops = [];
          let add = 0;
          let del = 0;
          for (const f of files) {
            ops.push({ t: 'gap', file: true, label: `${f.op === 'Add' ? '+ ' : f.op === 'Delete' ? '− ' : ''}${f.path}${f.moveTo ? ' → ' + f.moveTo : ''}` });
            for (const op of f.ops) { if (op.t === '+') add++; if (op.t === '-') del++; ops.push(op); }
          }
          return { ops: capOps(markPairs(ops), false, t), add, del, files };
        }
        // The replacement has not started: show the original as context, not as deletions.
        if (!newHas) return { ops: capOps(splitLines(oldText).map((x, i) => ({ t: '=', o: i + 1, n: i + 1, text: x })), false, t), add: 0, del: 0, files: null, locating: true };
        let ops = diffLines(splitLines(oldText), splitLines(newText));
        if (newStreaming) {
          let k = ops.length;
          while (k > 0 && ops[k - 1].t === '-') k--;
          if (k > 0) ops = ops.slice(0, k);
        }
        let add = 0;
        let del = 0;
        for (const op of ops) { if (op.t === '+') add++; else if (op.t === '-') del++; }
        const hunks = hunkify(markPairs(ops), 3).map((op) => (op.t === 'gap' ? Object.assign({}, op, { label: t('unchanged', { n: op.count }) }) : op));
        return { ops: capOps(hunks, newStreaming, t), add, del, files: null };
      }, [isPatch, patchText, oldText, newText, newHas, newStreaming, t]);

      const [ref, onScroll] = useStickBottom();
      useModeReveal(ref, mode);
      const singlePath = isPatch ? (data.files.length === 1 ? data.files[0].path : '') : path;
      const title = isPatch && data.files.length > 1 ? data.files.map(f => basename(f.path)).join(', ') : basename(singlePath);
      const showPath = pathHasDirectory(singlePath);
      const state = settled ? (block.isError ? t('failed') : t('edited')) : t('editing');
      return h(ToolFrame, { block, t, status: h(Pill, { tone: settled ? (block.isError ? 'bad' : 'good') : 'live' }, state), className: 'tlv-ed tlv-diff' },
        h('div', { className: cx('tlv-diff-head', showPath && 'has-full-path') },
          h('div', { className: 'tlv-diff-meta' },
            fileTab(singlePath, title),
            h('span', { className: 'tlv-stat' },
              h('span', { className: 'tlv-stat-add' }, '+' + data.add), h('span', { className: 'tlv-stat-del' }, '−' + data.del),
              h('span', { className: 'tlv-stat-bar', 'aria-hidden': true }, [0, 1, 2, 3, 4].map((i) => {
                const total = data.add + data.del;
                const adds = total ? Math.round((data.add / total) * 5) : 0;
                return h('i', { key: i, 'data-k': total === 0 ? 'n' : (i < adds ? 'a' : 'd') });
              }))),
            replaceAll ? h(Pill, { tone: 'neutral' }, t('replaceAll')) : null),
          h('div', { className: 'tlv-seg', role: 'group', 'aria-label': t('diffMode') },
            ['unified', 'split'].map((m) => h('button', { key: m, type: 'button', 'aria-pressed': mode === m, onClick: () => setMode(m) },
              h(Icon, { name: m === 'unified' ? 'unifiedLayout' : 'splitLayout', size: 13 }), t(m)))),
          showPath ? h('div', { className: 'tlv-ed-crumb', title: singlePath }, singlePath) : null),
        data.locating ? h('div', { className: 'tlv-diff-note' }, h(Spin), ' ', t('locating')) : null,
        h('div', { className: cx('tlv-diff-body', mode === 'split' && 'is-split'), ref, onScroll },
          mode === 'split' ? h(DiffRowsSplit, { ops: data.ops }) : h(DiffRowsUnified, { ops: data.ops }),
          newStreaming && newHas ? h('div', { className: 'tlv-dr', 'data-t': '+' },
            h('span', { className: 'tlv-dr-no' }), h('span', { className: 'tlv-dr-no' }), h('span', { className: 'tlv-dr-sg' }, '+'),
            h('span', { className: 'tlv-dr-tx' }, h('span', { className: 'tlv-caret' }))) : null));
    }

    // ==================================================================
    // Thinking
    // ==================================================================
    function Brain({ running }) {
      const dots = [[22, 24], [27, 34], [21, 44], [42, 24], [37, 34], [43, 44], [32, 18], [32, 48]];
      const links = [[0, 1], [1, 2], [3, 4], [4, 5], [6, 0], [6, 3], [1, 4], [2, 7], [5, 7]];
      return h('svg', { className: cx('tlv-brain-svg', running && 'is-live'), viewBox: '0 0 64 64', width: 76, height: 76, 'aria-hidden': true },
        h('path', { className: 'tlv-brain-shell', d: 'M31 12c-6-3-14-1-16 6-6 1-9 8-6 13-4 5-1 13 5 14 1 6 8 10 14 7 1 2 3 2 3 0zM33 12c6-3 14-1 16 6 6 1 9 8 6 13 4 5 1 13-5 14-1 6-8 10-14 7-1 2-3 2-3 0z' }),
        h('path', { className: 'tlv-brain-fold', d: 'M15 18c5 1 7 5 5 9M9 31c5-1 9 2 9 6M14 45c4-3 9-2 10-6M24 13c1 5 4 7 7 8M49 18c-5 1-7 5-5 9M55 31c-5-1-9 2-9 6M50 45c-4-3-9-2-10-6M40 13c-1 5-4 7-7 8' }),
        links.map(([a, b], i) => h('line', { key: 'l' + i, className: 'tlv-syn', x1: dots[a][0], y1: dots[a][1], x2: dots[b][0], y2: dots[b][1], style: { animationDelay: (i * 0.23).toFixed(2) + 's' } })),
        dots.map(([x, y], i) => h('circle', { key: 'd' + i, className: 'tlv-neuron', cx: x, cy: y, r: 1.9, style: { animationDelay: (i * 0.31).toFixed(2) + 's' } })));
    }
    // Shown between sending and the first streamed token: nothing is being
    // thought yet, so it must not look like the thinking panel.
    function WaitArt() {
      return h('div', { className: 'tlv-wait-art', 'aria-hidden': true },
        h('span', { className: 'tlv-wait-ring' }), h('span', { className: 'tlv-wait-ring r2' }),
        h('span', { className: 'tlv-wait-dots' }, h('i'), h('i'), h('i')));
    }
    function ThinkView({ item, t }) {
      const kind = item.type;
      const text = item.text || '';
      const tail = text.length > 3200 ? text.slice(-3200) : text;
      const cut = Math.max(tail.lastIndexOf('\n'), tail.lastIndexOf('。'), tail.lastIndexOf('. '));
      const head = cut > 0 ? tail.slice(0, cut + 1) : '';
      const fresh = cut > 0 ? tail.slice(cut + 1) : tail;
      if (kind === 'waiting') {
        return h('div', { className: 'tlv-stage tlv-think is-wait' },
          h('div', { className: 'tlv-think-art' }, h(WaitArt),
            h('div', { className: 'tlv-think-label' }, t('waiting'))),
          h('div', { className: 'tlv-think-text is-wait' },
            h('div', { className: 'tlv-wait-msg' }, t('warming')),
            h('div', { className: 'tlv-dim tlv-wait-sub' }, t('warmingSub'))));
      }
      const label = kind === 'reply' ? t('replying') : t('thinking');
      return h('div', { className: cx('tlv-stage tlv-think', kind === 'reply' && 'is-reply') },
        h('div', { className: 'tlv-think-art' },
          kind === 'reply' ? h('div', { className: 'tlv-quill' }, h(Icon, { name: 'quill', size: 40 })) : h(Brain, { running: item.running }),
          h('div', { className: 'tlv-think-label' }, h('span', { className: 'tlv-shimmer' }, label)),
          text ? h('div', { className: 'tlv-think-count' }, t('chars', { n: fmtNum(text.length) })) : null),
        h('div', { className: 'tlv-think-text' },
          h('div', { className: 'tlv-think-flow' },
            head ? h('span', { className: 'tlv-think-old' }, head) : null,
            h('span', { className: 'tlv-think-new' }, fresh),
            h('span', { className: 'tlv-caret' }))));
    }

    // ==================================================================
    // Search / web
    // ==================================================================
    function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    function highlightHits(line, re, k) {
      if (!re) return line;
      const out = [];
      let last = 0;
      let m;
      let i = 0;
      re.lastIndex = 0;
      while ((m = re.exec(line)) !== null && i < 20) {
        if (m[0].length === 0) { re.lastIndex++; continue; }
        if (m.index > last) out.push(line.slice(last, m.index));
        out.push(h('mark', { key: k + ':' + i++, className: 'tlv-hit' }, m[0]));
        last = re.lastIndex;
      }
      if (last < line.length) out.push(line.slice(last));
      return out.length ? out : line;
    }
    function SearchView({ block, t }) {
      const name = toolName(block).toLowerCase();
      const query = pickText(block, ['pattern', 'query', 'symbol']) || '';
      const queryKey = ['pattern', 'query', 'symbol'].find((k) => aHas(block, k)) || 'pattern';
      const chips = ['include', 'path', 'operation', 'file_path', 'scope'].map((k) => [k, aText(block, k)]).filter(([, v]) => v);
      const settled = isSettled(block);
      const text = settled ? resultText(block) || '' : '';
      const re = useMemo(() => {
        if (!query || name === 'glob') return null;
        try { return new RegExp(name === 'grep' ? query : escapeRe(query), 'gi'); } catch { try { return new RegExp(escapeRe(query), 'gi'); } catch { return null; } }
      }, [name, query]);
      const head = useMemo(() => headLines(text, MAX_LINES), [text]);
      const lines = head.lines;
      return h(ToolFrame, { block, t, className: 'tlv-search' },
        h('div', { className: 'tlv-sbar' },
          h(Icon, { name: 'search', size: 14 }),
          h('span', { className: 'tlv-sbar-q' }, query || '…', !aDone(block, queryKey) ? h('span', { className: 'tlv-caret' }) : null),
          chips.slice(0, 2).map(([k, v]) => h('span', { key: k, className: 'tlv-chip', title: v }, shortPath(v, 30)))),
        h('div', { className: 'tlv-sres' },
          !settled ? h('div', { className: 'tlv-empty' }, h(Spin), ' ', t('searching'))
            : text.trim() === '' ? h('div', { className: 'tlv-empty' }, t('noResult'))
              : lines.map((line, i) => {
                const isFile = line.trim() !== '' && !/^\s/.test(line) && !/^(Found|No) /.test(line)
                  && (name === 'glob' || /[\\/]|\.[A-Za-z0-9]+:?$/.test(line));
                const lm = /^(\s+Line \d+:)(.*)$/.exec(line);
                if (lm) return h('div', { key: i, className: 'tlv-sline' }, h('span', { className: 'tlv-dim' }, lm[1]), highlightHits(lm[2], re, i));
                return h('div', { key: i, className: cx('tlv-sline', isFile && 'is-file', /^(Found|No) /.test(line) && 'tlv-dim') },
                  isFile ? h('span', { className: 'tlv-ext', style: { background: extColor(line.replace(/:$/, '')) } }) : null,
                  line === '' ? ' ' : (isFile ? line : highlightHits(line.length > 300 ? line.slice(0, 300) + '…' : line, re, i)));
              }).concat(head.more ? [h('div', { key: 'more', className: 'tlv-more' }, `⋯ ${t('hiddenBelow', { n: fmtNum(head.more) })}`)] : [])));
    }

    function parseLinks(text) {
      const out = [];
      const seen = new Set();
      const md = /\[([^\]]{1,200})\]\((https?:\/\/[^)\s]+)\)/g;
      let m;
      while ((m = md.exec(text)) !== null && out.length < 12) {
        if (seen.has(m[2])) continue;
        seen.add(m[2]);
        out.push({ title: m[1], url: m[2] });
      }
      if (out.length === 0) {
        const parsed = tryJson(text);
        const arr = Array.isArray(parsed) ? parsed : (parsed && (parsed.results || parsed.items || parsed.data));
        if (Array.isArray(arr)) {
          for (const r of arr) {
            if (!r || typeof r !== 'object') continue;
            const url = r.url || r.link || r.href;
            if (typeof url !== 'string' || seen.has(url)) continue;
            seen.add(url);
            out.push({ title: String(r.title || r.name || url), url, snippet: typeof r.snippet === 'string' ? r.snippet : (typeof r.description === 'string' ? r.description : '') });
            if (out.length >= 12) break;
          }
        }
      }
      if (out.length === 0) {
        const lines = text.split('\n');
        for (let i = 0; i < lines.length && out.length < 12; i++) {
          const u = /(https?:\/\/[^\s)"'>\]]+)/.exec(lines[i]);
          if (!u || seen.has(u[1])) continue;
          seen.add(u[1]);
          let title = lines[i].slice(0, u.index).replace(/^[\s\-*\d.)#]+/, '').replace(/[:\-–|\s]+$/, '').trim();
          if (!title && i > 0) title = lines[i - 1].replace(/^[\s\-*\d.)#]+/, '').trim();
          let snippet = (lines[i + 1] || '').trim();
          if (/https?:\/\//.test(snippet)) snippet = '';
          out.push({ title: title || u[1], url: u[1], snippet });
        }
      }
      return out;
    }
    // Percent-encoded URLs (non-ASCII queries) read as noise; show them decoded.
    function readableUrl(u) {
      // A URL still streaming in can end inside a %XX escape; drop that tail.
      const s = String(u || '').replace(/%[0-9A-Fa-f]?$/, '');
      try { return decodeURI(s); } catch { /* fall through */ }
      // Decode what can be decoded, escape by escape.
      return s.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => { try { return decodeURIComponent(m); } catch { return m; } });
    }
    function WebView({ block, t }) {
      const url = readableUrl(pickText(block, ['url']));
      const qs = aValue(block, 'queries');
      const query = pickText(block, ['query']) || (Array.isArray(qs) ? qs.join(' · ') : '');
      const settled = isSettled(block);
      const text = settled ? resultText(block) || '' : '';
      const links = useMemo(() => (url ? [] : parseLinks(text.slice(0, 30000))), [url, text]);
      let host = '';
      if (url) { try { host = new URL(url).host; } catch { host = url; } }
      const hostAt = url ? url.indexOf(host) : -1;
      return h(ToolFrame, { block, t, className: 'tlv-web' },
        h('div', { className: 'tlv-web-bar' },
          h('span', { className: 'tlv-dots is-soft', 'aria-hidden': true }, h('i'), h('i'), h('i')),
          h('div', { className: 'tlv-addr' },
            h(Icon, { name: url ? 'lock' : 'search', size: 12 }),
            url ? h('span', { className: 'tlv-addr-url' }, hostAt >= 0 ? url.slice(0, hostAt) : '', h('b', null, host), hostAt >= 0 ? url.slice(hostAt + host.length) : '')
              : h('span', { className: 'tlv-addr-url is-q' }, query || '…'),
            !settled ? h('span', { className: 'tlv-addr-load' }) : null)),
        h('div', { className: 'tlv-web-body' },
          !settled ? h('div', { className: 'tlv-web-skel' }, [92, 70, 84].map((w, i) => h('div', { key: i, className: 'tlv-res' },
            h('span', { className: 'tlv-skel-bar', style: { width: '30%' } }), h('span', { className: 'tlv-skel-bar is-tall', style: { width: w + '%' } }))))
            : block.isError ? h('div', { className: 'tlv-raw is-err' }, clipText(text))
              : links.length ? links.map((l, i) => {
                let lh = '';
                try { lh = new URL(l.url).host; } catch { lh = l.url; }
                return h('div', { key: i, className: 'tlv-res' },
                  h('div', { className: 'tlv-res-host' }, h('span', { className: 'tlv-fav' }, (lh.replace(/^www\./, '')[0] || '?').toUpperCase()), lh),
                  h('div', { className: 'tlv-res-title' }, l.title),
                  l.snippet ? h('div', { className: 'tlv-res-snip' }, l.snippet) : null);
              })
                : h('div', { className: 'tlv-doc' }, text.slice(0, MAX_CHARS) || t('noResult'), text.length > MAX_CHARS ? h('div', { className: 'tlv-more' }, '⋯') : null)));
    }

    // ==================================================================
    // Agents, todos, questions, files, images
    // ==================================================================
    // Animated agent glyph: a core with orbiting satellites and a pulse ring.
    function AgentGlyph({ state }) {
      return h('svg', { className: cx('tlv-agent-glyph', 'is-' + state), viewBox: '0 0 96 96', width: 84, height: 84, 'aria-hidden': true },
        h('defs', null,
          h('radialGradient', { id: 'tlvAgCore', cx: '38%', cy: '32%', r: '75%' },
            h('stop', { offset: '0%', stopColor: '#b7a2ff' }),
            h('stop', { offset: '55%', stopColor: '#7c5cd6' }),
            h('stop', { offset: '100%', stopColor: '#4b33a8' })),
          h('linearGradient', { id: 'tlvAgArc', x1: '0', y1: '0', x2: '1', y2: '1' },
            h('stop', { offset: '0%', stopColor: '#7c5cd6', stopOpacity: '0' }),
            h('stop', { offset: '100%', stopColor: '#a58bff' }))),
        h('circle', { className: 'tlv-ag-pulse', cx: 48, cy: 48, r: 22 }),
        h('ellipse', { className: 'tlv-ag-track', cx: 48, cy: 48, rx: 40, ry: 15, transform: 'rotate(-28 48 48)' }),
        h('ellipse', { className: 'tlv-ag-track', cx: 48, cy: 48, rx: 40, ry: 15, transform: 'rotate(32 48 48)' }),
        h('circle', { className: 'tlv-ag-arc', cx: 48, cy: 48, r: 31 }),
        h('g', { className: 'tlv-ag-sat s1' }, h('circle', { cx: 88, cy: 48, r: 3.6 })),
        h('g', { className: 'tlv-ag-sat s2' }, h('circle', { cx: 8, cy: 48, r: 2.6 })),
        h('circle', { className: 'tlv-ag-core', cx: 48, cy: 48, r: 17 }),
        h('rect', { x: 39.5, y: 41, width: 17, height: 13, rx: 4, fill: 'none', stroke: '#fff', strokeWidth: 1.8 }),
        h('path', { d: 'M48 37.5v3.5', stroke: '#fff', strokeWidth: 1.8, strokeLinecap: 'round' }),
        h('circle', { className: 'tlv-ag-eye', cx: 44.5, cy: 47.5, r: 1.5, fill: '#fff' }),
        h('circle', { className: 'tlv-ag-eye', cx: 51.5, cy: 47.5, r: 1.5, fill: '#fff' }),
        state === 'done' ? h('g', { className: 'tlv-ag-badge' }, h('circle', { cx: 68, cy: 66, r: 9 }), h('path', { d: 'M63.8 66.2l2.9 2.9 5.4-6', fill: 'none', stroke: '#fff', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' })) : null,
        state === 'error' ? h('g', { className: 'tlv-ag-badge is-bad' }, h('circle', { cx: 68, cy: 66, r: 9 }), h('path', { d: 'M64.5 62.5l7 7M71.5 62.5l-7 7', stroke: '#fff', strokeWidth: 2, strokeLinecap: 'round' })) : null);
    }

    // Long agent text: bounded, with a fade and a always-visible truncation pill.
    function LongText({ text, t, isErr, tone }) {
      const src = String(text || '');
      const shown = clipText(src);
      const cut = shown.length < src.length;
      return h('div', { className: cx('tlv-msg', tone && 'is-' + tone, isErr && 'is-err', cut && 'is-cut') },
        h('div', { className: 'tlv-msg-b' }, shown || t('empty')),
        cut ? h('span', { className: 'tlv-msg-more' }, t('moreChars', { n: fmtNum(src.length - shown.length + 2) })) : null);
    }

    function parseSubagentReceipt(text) {
      const out = {};
      const m1 = /name[:：]\s*"?([\w.-]+)"?/i.exec(text) || /agent[- ]?\d+|^[a-z][\w-]{1,31}$/m.exec(text);
      if (m1) out.name = m1[1] || m1[0];
      return out;
    }

    function AgentView({ block, t }) {
      const name = toolName(block).toLowerCase();
      const settled = isSettled(block);
      const desc = aText(block, 'description') || '';
      const meta = settled && block.meta && typeof block.meta === 'object' ? block.meta : {};
      const reply = settled ? resultText(block) || '' : '';
      const agent = aText(block, 'name') || aText(block, 'agent') || (typeof meta.name === 'string' ? meta.name : '') || (settled ? parseSubagentReceipt(reply).name : '') || '';
      const prompt = pickText(block, ['prompt', 'message', 'task']) || '';
      const isLaunch = name === 'subagent' || name === 'subagent_fork' || name === 'spawn_teammate';
      const background = isLaunch && settled && !block.isError && (meta.kind === 'activation' || /started|已启动|running in the background|independently managed/i.test(reply.slice(0, 400)));
      const state = !settled ? 'live' : block.isError ? 'error' : background ? 'bg' : 'done';
      const [ref, onScroll] = useStickBottom();
      return h('div', { className: 'tlv-stage tlv-panel tlv-agent', 'data-state': state },
        h('div', { className: 'tlv-agent-side' },
          h(AgentGlyph, { state }),
          agent ? h('div', { className: 'tlv-agent-name' }, '@' + agent) : null,
          state === 'bg' ? h(Pill, { tone: 'live' }, h('span', { className: 'tlv-bg-dot' }), t('agentBg')) : h(StatePill, { block, t })),
        h('div', { className: 'tlv-agent-main', ref, onScroll },
          h('div', { className: 'tlv-agent-head' },
            h('div', { className: 'tlv-agent-desc' }, desc || (name === 'send_message' && agent ? '→ @' + agent : t(isLaunch ? 'n.subagent' : 'n.send_message')))),
          prompt ? h('div', { className: 'tlv-thread' },
            h('div', { className: 'tlv-thread-h' }, h('span', { className: 'tlv-thread-dot is-out' }), name === 'send_message' ? t('agentOutgoing', { name: agent ? '@' + agent : t('agentMsgPeer') }) : t('agentTask'),
              h('span', { className: 'tlv-thread-n' }, t('charsLong', { n: fmtNum(prompt.length) }))),
            h(LongText, { text: prompt, t, tone: 'out' })) : null,
          settled ? h('div', { className: 'tlv-thread' },
            h('div', { className: 'tlv-thread-h' }, h('span', { className: 'tlv-thread-dot is-in' }), t(block.isError ? 'failed' : name === 'send_message' ? 'agentDelivery' : background ? 'agentReceipt' : 'result'),
              h('span', { className: 'tlv-thread-n' }, t('charsLong', { n: fmtNum(reply.length) }))),
            h(LongText, { text: reply, t, tone: 'in', isErr: block.isError })) : null));
    }

    // A background subagent reported back.
    function AgentSettledView({ item, t }) {
      const src = item.source || {};
      const reason = src.stopReason;
      const ok = !reason || reason === 'completed';
      return h('div', { className: 'tlv-stage tlv-panel tlv-agent', 'data-state': ok ? 'done' : 'error' },
        h('div', { className: 'tlv-agent-side' },
          h(AgentGlyph, { state: ok ? 'done' : 'error' }),
          h(Pill, { tone: ok ? 'good' : 'bad' }, ok ? h(Icon, { name: 'check', size: 11, stroke: 2 }) : null, t(ok ? 'agentDone' : 'agentEnded'))),
        h('div', { className: 'tlv-agent-main' },
          h('div', { className: 'tlv-agent-head' }, h('div', { className: 'tlv-agent-desc' }, src.summary || t('agentDone'))),
          h('div', { className: 'tlv-thread' },
            h('div', { className: 'tlv-thread-h' }, h('span', { className: 'tlv-thread-dot is-in' }), t('agentNotice'),
              h('span', { className: 'tlv-thread-n' }, t('charsLong', { n: fmtNum(item.text.length) }))),
            h(LongText, { text: item.text, t, tone: 'in', isErr: !ok }))));
    }

    function TodoView({ block, t }) {
      const todos = aValue(block, 'todos');
      const list = Array.isArray(todos) ? todos : [];
      const done = list.filter((x) => x && x.status === 'completed').length;
      return h(ToolFrame, { block, t, className: 'tlv-todo' },
        h('div', { className: 'tlv-todo-head' },
          h('span', { className: 'tlv-todo-ring', style: { '--p': list.length ? Math.round((done / list.length) * 100) : 0 } }),
          h('span', { className: 'tlv-todo-count' }, `${done} / ${list.length || '…'}`)),
        h('div', { className: 'tlv-todo-list' },
          list.length === 0 ? h('div', { className: 'tlv-empty' }, h(Spin), ' ', t('loading'))
            : list.map((x, i) => {
              const st = x && x.status;
              return h('div', { key: i, className: 'tlv-todo-row', 'data-s': st },
                h('span', { className: 'tlv-check', 'aria-hidden': true }, st === 'completed' ? h(Icon, { name: 'check', size: 10, stroke: 2.4 }) : null),
                h('span', { className: 'tlv-todo-tx' }, (x && x.content) || ''));
            })));
    }

    function FilesView({ block, t }) {
      const files = aValue(block, 'files');
      const list = Array.isArray(files) ? files : [];
      return h(ToolFrame, { block, t, className: 'tlv-files' },
        h('div', { className: 'tlv-q-head' }, h('span', { className: 'tlv-q-title' }, t('files', { n: list.length || '…' }))),
        h('div', { className: 'tlv-file-grid' }, list.map((f, i) => {
          const p = (f && f.path) || '';
          return h('div', { key: i, className: 'tlv-file' },
            h('span', { className: 'tlv-file-badge', style: { background: extColor(p) } }, (extOf(p) || 'file').slice(0, 4).toUpperCase()),
            h('div', { className: 'tlv-file-meta' }, h('div', { className: 'tlv-file-name' }, basename(p)), h('div', { className: 'tlv-file-desc' }, (f && f.description) || shortPath(p, 40))));
        })));
    }

    // Resolves a durable image through the same Gateway-authorized, per-Session
    // cached loader the chat transcript uses.
    // Resolves the attachment URL, retrying a few times: right after a tool
    // settles the attachment can still be on its way into the store.
    function useImageUrl(sessionId, attachment) {
      const svc = uiConversationSvc;
      const peek = () => {
        try { return svc && sessionId && attachment ? svc.peekImageUrl(sessionId, attachment) : undefined; } catch { return undefined; }
      };
      const [url, setUrl] = useState(peek);
      const [failed, setFailed] = useState(false);
      const [attempt, setAttempt] = useState(0);
      const key = attachment ? attachment.attachmentId : '';
      useEffect(() => { setAttempt(0); }, [sessionId, key]);
      useEffect(() => {
        setFailed(false);
        if (!svc || !sessionId || !attachment) { setUrl(undefined); return undefined; }
        const cached = attempt === 0 ? peek() : undefined;
        if (cached) { setUrl(cached); return undefined; }
        let alive = true;
        let timer = 0;
        Promise.resolve().then(() => svc.imageUrl(sessionId, attachment)).then(
          (u) => { if (alive) setUrl(u); },
          () => {
            if (!alive) return;
            if (attempt < IMAGE_RETRIES) timer = setTimeout(() => { if (alive) setAttempt(attempt + 1); }, 600 * (attempt + 1));
            else setFailed(true);
          },
        );
        return () => { alive = false; if (timer) clearTimeout(timer); };
      }, [sessionId, key, attempt]);
      // An <img> that fails to decode asks for a fresh URL once more.
      const retry = () => { if (attempt < IMAGE_RETRIES) { setUrl(undefined); setAttempt(attempt + 1); } else setFailed(true); };
      return { url, failed, retry };
    }
    const IMAGE_RETRIES = 3;
    function firstImageRef(block) {
      if (!isSettled(block)) return null;
      for (const c of block.content || []) {
        if (c && c.type === 'image' && c.attachment && typeof c.attachment.attachmentId === 'string') return c.attachment;
      }
      return null;
    }
    function fmtBytes(n) {
      if (!(n > 0)) return '';
      if (n < 1024) return n + ' B';
      if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
      return (n / 1024 / 1024).toFixed(1) + ' MB';
    }

    function gcd(a, b) { return b ? gcd(b, a % b) : a; }
    function aspectLabel(w, hgt) {
      if (!w || !hgt) return '';
      const known = [[1, 1], [4, 3], [3, 2], [16, 10], [16, 9], [21, 9], [3, 4], [2, 3], [9, 16]];
      const r = w / hgt;
      for (const [a, b] of known) if (Math.abs(r - a / b) < 0.015) return `${a}:${b}`;
      const g = gcd(w, hgt);
      return w / g <= 40 && hgt / g <= 40 ? `${w / g}:${hgt / g}` : r.toFixed(2) + ':1';
    }
    // A few dominant colours sampled from a downscaled copy; empty when the
    // canvas cannot read the pixels.
    function samplePalette(img) {
      try {
        const c = document.createElement('canvas');
        const S = 28;
        c.width = S; c.height = S;
        const g = c.getContext('2d', { willReadFrequently: true });
        g.drawImage(img, 0, 0, S, S);
        const d = g.getImageData(0, 0, S, S).data;
        const buckets = new Map();
        for (let i = 0; i < d.length; i += 4) {
          if (d[i + 3] < 128) continue;
          const key = ((d[i] >> 5) << 6) | ((d[i + 1] >> 5) << 3) | (d[i + 2] >> 5);
          const b = buckets.get(key) || { n: 0, r: 0, g: 0, b: 0 };
          b.n++; b.r += d[i]; b.g += d[i + 1]; b.b += d[i + 2];
          buckets.set(key, b);
        }
        const hex = (v) => Math.round(v).toString(16).padStart(2, '0');
        return Array.from(buckets.values()).sort((a, b) => b.n - a.n).slice(0, 6)
          .map((b) => ({ c: `#${hex(b.r / b.n)}${hex(b.g / b.n)}${hex(b.b / b.n)}`, p: b.n }));
      } catch { return []; }
    }

    // Large preview shown while the pointer rests on the thumbnail: centred in
    // the window, as big as the window allows (small images are enlarged up
    // to 4x), with the name and size underneath. It never takes pointer
    // events, so it cannot hold itself open; it closes on pointer leave and,
    // as a backstop, whenever the pointer is no longer over the thumbnail,
    // the page scrolls, the window loses focus or Escape is pressed.
    function useHoverPreview(enabled) {
      const [anchor, setAnchor] = useState(null);
      useEffect(() => {
        if (!anchor) return undefined;
        const close = () => setAnchor(null);
        const onMove = (e) => {
          if (!anchor.isConnected) { close(); return; }
          const r = anchor.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
        };
        const onKey = (e) => { if (e.key === 'Escape') close(); };
        window.addEventListener('pointermove', onMove, true);
        window.addEventListener('scroll', close, true);
        window.addEventListener('blur', close);
        window.addEventListener('keydown', onKey, true);
        document.addEventListener('visibilitychange', close);
        return () => {
          window.removeEventListener('pointermove', onMove, true);
          window.removeEventListener('scroll', close, true);
          window.removeEventListener('blur', close);
          window.removeEventListener('keydown', onKey, true);
          document.removeEventListener('visibilitychange', close);
        };
      }, [anchor]);
      useEffect(() => { if (!enabled) setAnchor(null); }, [enabled]);
      return {
        anchor,
        bind: {
          onPointerEnter: (e) => { if (enabled) setAnchor(e.currentTarget); },
          onPointerLeave: () => setAnchor(null),
        },
      };
    }
    function HoverPreview({ url, w, hgt, name, meta }) {
      if (!url || !ReactDOM || typeof ReactDOM.createPortal !== 'function') return null;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const maxW = Math.max(240, vw - 96);
      const maxH = Math.max(200, vh - 150);
      const scale = w && hgt ? Math.min(maxW / w, maxH / hgt, 4) : 1;
      const pw = w && hgt ? Math.round(w * scale) : Math.round(Math.min(maxW, 960));
      const ph = w && hgt ? Math.round(hgt * scale) : Math.round(Math.min(maxH, 640));
      // Pixel art and icons stay crisp when blown up a lot.
      const crisp = scale >= 3 && w && w <= 256;
      return ReactDOM.createPortal(
        h('div', { className: 'tlv-zoom-layer', 'aria-hidden': true },
          h('figure', { className: 'tlv-zoom' },
            h('div', { className: 'tlv-zoom-frame', style: { width: pw + 'px', height: ph + 'px' } },
              h('img', { src: url, alt: '', style: crisp ? { imageRendering: 'pixelated' } : undefined })),
            h('figcaption', { className: 'tlv-zoom-cap' }, h('b', null, name), meta ? h('span', null, meta) : null))),
        document.body);
    }

    function ImageView({ block, t, sessionId }) {
      const path = pickText(block, ['file_path', 'path']) || '';
      const settled = isSettled(block);
      const text = settled ? resultText(block) || '' : '';
      const ref = firstImageRef(block);
      const { url, failed, retry } = useImageUrl(sessionId, ref);
      const [loaded, setLoaded] = useState(false);
      const [palette, setPalette] = useState([]);
      const [natural, setNatural] = useState(null);
      // Reset before a cached image can deliver its load event for the new URL.
      useLayoutEffect(() => { setLoaded(false); setPalette([]); setNatural(null); }, [url]);
      const dimMatch = /(\d{2,5})\s*[×x]\s*(\d{2,5})/.exec(text);
      const w = (ref && ref.width) || (natural && natural.w) || (dimMatch ? Number(dimMatch[1]) : 0);
      const hgt = (ref && ref.height) || (natural && natural.h) || (dimMatch ? Number(dimMatch[2]) : 0);
      const orig = ref && ref.originalDimensions;
      const stored = ref && ref.mediaType ? String(ref.mediaType).replace('image/', '').toUpperCase() : '';
      const srcExt = (extOf(path) || '').toUpperCase().replace('JPG', 'JPEG');
      // The attachment store may normalize the source (a GIF becomes a still WEBP frame).
      const fmt = srcExt || stored;
      const converted = !!(stored && srcExt && stored !== srcExt);
      const isGif = srcExt === 'GIF';
      const showImg = !!url && !failed;
      const count = settled ? resultImages(block) : 0;
      const onLoad = (e) => {
        const img = e.currentTarget;
        setLoaded(true);
        setNatural({ w: img.naturalWidth, h: img.naturalHeight });
        setPalette(samplePalette(img));
      };
      const total = palette.reduce((s, x) => s + x.p, 0) || 1;
      const zoom = useHoverPreview(showImg && loaded);
      const spec = (label, value, sub) => h('div', { className: 'tlv-spec', title: sub || undefined },
        h('div', { className: 'tlv-spec-l' }, label),
        h('div', { className: 'tlv-spec-v' }, value || '—', sub ? h('span', { className: 'tlv-spec-s' }, sub) : null));
      return h(ToolFrame, { block, t, className: 'tlv-image' },
        h('div', Object.assign({
          className: cx('tlv-photo', (!settled || (showImg && !loaded)) && 'is-loading', showImg && loaded && 'has-img', zoom.anchor && 'is-zoomed'),
        }, zoom.bind),
          showImg ? h('img', { className: 'tlv-photo-img', src: url, alt: basename(path), 'data-ready': loaded ? '' : undefined, onLoad, onError: retry }) : null,
          !showImg || !loaded ? h('div', { className: 'tlv-photo-art' }, h(Icon, { name: 'image', size: 38, stroke: 1.1 })) : null,
          isGif && showImg ? h('span', { className: 'tlv-photo-tag' }, 'GIF') : null,
          showImg && loaded ? h('span', { className: 'tlv-photo-hint' }, t('hoverZoom')) : null),
        zoom.anchor ? h(HoverPreview, { url, w, hgt, name: basename(path), meta: [w && hgt ? `${w} × ${hgt}` : '', fmt].filter(Boolean).join(' · ') }) : null,
        h('div', { className: 'tlv-image-meta' },
          h('div', { className: 'tlv-image-title' },
            h('span', { className: 'tlv-file-badge is-sm', style: { background: extColor(path || ('x.' + fmt.toLowerCase())) } }, (fmt || 'IMG').slice(0, 4)),
            h('div', { className: 'tlv-image-id' },
              h('div', { className: 'tlv-file-name' }, basename(path) || '—'),
              h('div', { className: 'tlv-file-desc', title: path }, shortPath(path, 56)))),
          h('div', { className: 'tlv-specs' },
            spec(t('imgSize'), w && hgt ? `${w} × ${hgt}` : '', orig ? t('imgOrig', { w: orig.width, h: orig.height }) : null),
            spec(t('imgRatio'), aspectLabel(w, hgt), w && hgt ? t(w > hgt ? 'landscape' : w < hgt ? 'portrait' : 'square') : null),
            spec(t('imgBytes'), ref && ref.bytes ? fmtBytes(ref.bytes) : '', w && hgt && ref && ref.bytes ? t('imgBpp', { n: ((ref.bytes * 8) / (w * hgt)).toFixed(2) }) : null),
            spec(t('imgFormat'), fmt, converted ? t('imgStored', { f: stored }) : (count > 1 ? t('imgCount', { n: count }) : null))),
          h('div', { className: 'tlv-palette' },
            h('div', { className: 'tlv-spec-l' }, t('imgPalette')),
            palette.length
              ? h('div', { className: 'tlv-swatches' }, palette.map((x, i) => h('span', { key: i, className: 'tlv-swatch', title: x.c, style: { background: x.c, flexGrow: Math.max(1, Math.round((x.p / total) * 20)) } })))
              : (showImg && loaded
                ? h('div', { className: 'tlv-swatches is-none' }, t('imgNoPalette'))
                : h('div', { className: 'tlv-swatches is-empty' }, h('span', { className: 'tlv-skel-bar' })))),
          !settled ? h('div', { className: 'tlv-dim' }, t('imagePending')) : null));
    }

    // ==================================================================
    // Inspector card for every other tool
    // ==================================================================
    function argEntries(block, primaryKey) {
      const chips = [];
      const longs = [];
      for (const k of aKeys(block)) {
        if (k === primaryKey) continue;
        const v = aAny(block, k);
        if (v === undefined || v === null || v === '') continue;
        if (typeof v === 'string') {
          if (v.length <= 48 && !v.includes('\n')) chips.push([k, v]); else longs.push([k, v]);
        } else if (typeof v === 'number' || typeof v === 'boolean') chips.push([k, String(v)]);
        else {
          const s = JSON.stringify(v);
          if (s.length <= 48) chips.push([k, s]); else longs.push([k, JSON.stringify(v, null, 2)]);
        }
      }
      return { chips: chips.slice(0, 8), longs: longs.slice(0, 3) };
    }
    // ------------------------------------------------------------------
    // Context injection: what entered the model's context this turn.
    // ------------------------------------------------------------------
    function ctxKindLabel(e, t) { return t(e.kind === 'catalog' && e.skills ? 'ctx.k.skillCatalog' : 'ctx.k.' + e.kind); }
    function ctxEntryTitle(e, t) {
      const label = ctxKindLabel(e, t);
      if (e.kind === 'catalog') return `${label} ${t('ctx.items', { n: fmtNum(e.count) })}`;
      return e.title ? `${label} ${e.title}` : label;
    }
    function InjectGlyph() {
      return h('svg', { className: 'tlv-inject-svg', width: 64, height: 64, viewBox: '0 0 64 64', 'aria-hidden': true },
        h('rect', { className: 'tlv-inject-sheet s3', x: 26, y: 12, width: 26, height: 34, rx: 5 }),
        h('rect', { className: 'tlv-inject-sheet s2', x: 22, y: 16, width: 26, height: 34, rx: 5 }),
        h('rect', { className: 'tlv-inject-sheet s1', x: 18, y: 20, width: 26, height: 34, rx: 5 }),
        [0, 1, 2, 3].map((i) => h('line', { key: i, className: 'tlv-inject-line', x1: 24, x2: i % 2 ? 34 : 38, y1: 30 + i * 6, y2: 30 + i * 6, style: { animationDelay: (i * 0.22).toFixed(2) + 's' } })),
        h('g', { className: 'tlv-inject-arrow' },
          h('path', { d: 'M3 37h17', fill: 'none' }),
          h('path', { d: 'M14 31l6 6-6 6', fill: 'none' })));
    }
    function ContextEntry({ e, t, compact }) {
      const panelH = usePanelH();
      // Rows that fit beside the header and padding; compact grid cards get fewer.
      const fit = Math.max(3, Math.floor((panelH - 92) / 20));
      const max = Math.min(CTX_KEEP, compact ? Math.max(3, Math.floor((panelH - 110) / 20)) : fit);
      let body = null;
      if (e.kind === 'instructions' && !e.textual) {
        body = e.lines.slice(0, max).map((l, i) => h('div', { key: i, className: 'tlv-ctx-row' },
          h('span', { className: 'tlv-ctx-act', 'data-a': l.act }, t(l.act)), h('span', { className: 'tlv-ctx-path' }, shortPath(l.path, 80))));
      } else if (e.kind === 'catalog' || e.kind === 'snapshot') {
        body = e.lines.slice(0, max).map((l, i) => h('div', { key: i, className: 'tlv-ctx-row' },
          h('span', { className: 'tlv-ctx-name' }, l.name), l.desc ? h('span', { className: 'tlv-ctx-desc' }, l.desc) : null));
      } else if (e.kind === 'recall') {
        body = e.lines.slice(0, max).map((l, i) => h('div', { key: i, className: 'tlv-ctx-row' },
          h('span', { className: 'tlv-ctx-name' }, l.name),
          typeof l.retained === 'number' ? h('span', { className: 'tlv-ctx-desc' }, t('ctx.retained', { n: fmtNum(l.retained) }) + (l.omitted ? ' · ' + t('ctx.omitted', { n: fmtNum(l.omitted) }) : '')) : null));
      } else if (e.kind === 'tools') {
        body = e.lines.slice(0, max).map((l, i) => h('div', { key: i, className: 'tlv-ctx-row tlv-ctx-tool', 'data-sign': l.charAt(0) === '+' ? 'add' : 'del' }, l));
      } else {
        body = e.lines.length ? h('div', { className: 'tlv-ctx-text' }, e.lines.slice(0, max).join('\n')) : h('div', { className: 'tlv-dim' }, t('ctx.empty'));
      }
      const total = e.kind === 'catalog' ? e.count : e.lines.length;
      const hidden = Math.max(0, total - Math.min(max, e.lines.length));
      return h('div', { className: 'tlv-ctx-entry', 'data-k': e.kind },
        h('div', { className: 'tlv-ctx-head' },
          h('span', { className: 'tlv-ctx-kind' }, ctxKindLabel(e, t)),
          h('span', { className: 'tlv-ctx-title' }, e.kind === 'catalog' ? t('ctx.items', { n: fmtNum(e.count) }) : e.title || ''),
          e.chars ? h('span', { className: 'tlv-ctx-meta' }, t('chars', { n: fmtNum(e.chars) })) : null),
        h('div', { className: 'tlv-ctx-body' }, body,
          hidden > 0 ? h('div', { className: 'tlv-ctx-more' }, t('ctx.more', { n: fmtNum(hidden) })) : null));
    }
    function ContextView({ item, t }) {
      const entries = item.entries.slice(0, CTX_LINES);
      const compact = entries.length > 1;
      return h('div', { className: 'tlv-stage tlv-ctx' },
        h('div', { className: 'tlv-think-art' }, h(InjectGlyph),
          h('div', { className: 'tlv-think-label' }, t('ctx.title')),
          h('div', { className: 'tlv-think-count' }, t('ctx.count', { n: fmtNum(item.entries.length) }))),
        h('div', { className: cx('tlv-ctx-list', compact && 'is-grid') },
          entries.map((e, i) => h(ContextEntry, { key: i, e, t, compact })),
          item.entries.length > entries.length ? h('div', { className: 'tlv-ctx-more' }, t('ctx.more', { n: fmtNum(item.entries.length - entries.length) })) : null));
    }

    // Every panel shares one frame: a narrow column on the left with the
    // glyph and status, the content on the right.
    function CardView({ block, t, f }) {
      const settled = isSettled(block);
      const keys = (f.primary || []).concat(PRIMARY_KEYS);
      const primaryKey = keys.find((k) => typeof aAny(block, k) === 'string' && aAny(block, k) !== '');
      const primary = primaryKey ? aText(block, primaryKey) || '' : '';
      const { chips, longs } = argEntries(block, primaryKey);
      const text = settled ? resultText(block) || '' : '';
      const [ref, onScroll] = useStickBottom();
      return h('div', { className: 'tlv-stage tlv-panel tlv-card', 'data-acc': f.acc },
        h(ToolRail, { block, f, t }),
        h('div', { className: 'tlv-card-main', ref, onScroll },
          h('div', { className: 'tlv-card-top' },
            h('div', { className: 'tlv-card-id' },
              h('div', { className: 'tlv-card-kicker' }, h('span', { className: 'tlv-card-tool' }, toolName(block))),
              h('div', { className: 'tlv-card-primary' }, primary ? firstLine(primary, 160) : h('span', { className: 'tlv-dim' }, '—')))),
          chips.length ? h('div', { className: 'tlv-chips' }, chips.map(([k, v]) => h('span', { key: k, className: 'tlv-kchip', title: `${k}: ${v}` }, h('b', null, k), v))) : null,
          h('div', { className: 'tlv-card-body' },
            longs.map(([k, v]) => h('div', { key: k, className: 'tlv-sec' }, h('div', { className: 'tlv-sec-h' }, k), h('div', { className: 'tlv-sec-b is-clamp' }, v.slice(0, 1200)))),
            h('div', { className: 'tlv-sec' }, h('div', { className: 'tlv-sec-h' }, t('result')),
              settled ? (text ? h(JsonOrText, { text }) : h('div', { className: 'tlv-dim' }, t('empty')))
                : h('div', { className: 'tlv-empty is-tight' }, h(Spin), ' ', t('pending'))))));
    }

    // A message an agent sent into this session (a subagent reporting back, or
    // an agent-to-agent message): the text is the point, so it gets its own
    // panel in the same thread shape as a subagent exchange.
    function IncomingLetter({ item, t }) {
      return h('div', { className: 'tlv-thread' },
        h('div', { className: 'tlv-thread-h' }, h('span', { className: 'tlv-thread-dot is-in' }),
          t('agentMsgFrom', { name: item.from ? '@' + item.from : t('agentMsgPeer') })),
        h(LongText, { text: item.text || t('agentNoText'), t, tone: 'in' }));
    }
    function AgentMessageView({ item, t }) {
      return h('div', { className: 'tlv-stage tlv-panel tlv-agent', 'data-state': 'done' },
        h('div', { className: 'tlv-agent-side' }, h(AgentGlyph, { state: 'done' }), h(Pill, { tone: 'live' }, t('agentMsg'))),
        h('div', { className: 'tlv-agent-main' }, h(IncomingLetter, { item, t })));
    }
    function AgentWaitView({ item, t }) {
      const b = item.block;
      const settled = isSettled(b);
      const raw = settled ? resultText(b) : '';
      let status = settled ? t(b.isError ? 'failed' : 'result') : t('agentWait');
      let detail = raw;
      if (settled && !b.isError && raw) {
        try {
          const receipt = JSON.parse(raw);
          if (typeof receipt?.timedOut === 'boolean') {
            status = t(receipt.timedOut ? 'agentWaitExpired' : 'agentWaitReady');
            detail = '';
          }
        } catch { /* Display unfamiliar tool results verbatim. */ }
      }
      const messages = item.messages || [];
      const timeout = aValue(b, 'timeout_ms');
      const [ref, onScroll] = useStickBottom();
      return h('div', { className: 'tlv-stage tlv-panel tlv-agent' },
        h('div', { className: 'tlv-agent-side' }, h(AgentGlyph, { state: !settled ? 'live' : b.isError ? 'error' : 'done' }), h(StatePill, { block: b, t })),
        h('div', { className: 'tlv-agent-main', ref, onScroll },
          h('div', { className: 'tlv-agent-head' }, h('div', { className: 'tlv-agent-desc' }, status),
            typeof timeout === 'number' && timeout > 0 ? h('span', { className: 'tlv-agent-len' }, t('agentWaitLimit', { time: fmtDur(timeout) })) : null),
          detail ? h(LongText, { text: detail, t, isErr: b.isError }) : null,
          messages.length ? h('div', { className: 'tlv-sec-h' }, t('agentRecent')) : h('div', { className: 'tlv-dim' }, t('agentNoMail')),
          messages.map(msg => h(IncomingLetter, { key: msg.id, item: msg, t }))));
    }

    // ==================================================================
    // Stage switch
    // ==================================================================
    function Stage({ item, t, mode, setMode, sessionId }) {
      if (item.type === 'context') return h(ContextView, { item, t });
      if (item.type === 'agent-settled') return h(AgentSettledView, { item, t });
      if (item.type === 'relay') return h(AgentMessageView, { item, t });
      if (item.type !== 'tool') return h(ThinkView, { item, t });
      const b = item.block;
      const f = familyOf(b);
      if (f.view === 'wait') return h(AgentWaitView, { item, t });
      switch (f.view) {
        case 'shell': return h(ShellView, { block: b, t });
        case 'term': return h(TermToolView, { block: b, t });
        case 'code': return h(CodeView, { block: b, t, kind: f.code });
        case 'diff': return h(DiffView, { block: b, t, mode, setMode });
        case 'read': return h(ReadView, { block: b, t });
        case 'image': return h(ImageView, { block: b, t, sessionId });
        case 'search': return h(SearchView, { block: b, t });
        case 'web': return h(WebView, { block: b, t });
        case 'agent': return h(AgentView, { block: b, t });
        case 'todo': return h(TodoView, { block: b, t });
        case 'question': return null;
        case 'files': return h(FilesView, { block: b, t });
        default: return h(CardView, { block: b, t, f });
      }
    }
    class Guard extends React.Component {
      constructor(props) { super(props); this.state = { error: null }; }
      static getDerivedStateFromError(error) { return { error }; }
      componentDidUpdate(prev) { if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null }); }
      render() {
        if (this.state.error) return h('div', { className: 'tlv-stage tlv-panel' }, h('div', { className: 'tlv-raw is-err' }, String((this.state.error && this.state.error.message) || this.state.error)));
        return this.props.children;
      }
    }

    // ==================================================================
    // Dock entry
    // ==================================================================
    // DSH hides the composer stack (and this dock with it) while a business
    // takeover such as the question card owns the composer seat. The dock stays
    // mounted, so it detects that state and steps aside.
    function shouldSnapLive(item) { return !item || item.type === 'waiting'; }

    // Panel switches are debounced for bursts, but a waiting state is a turn
    // boundary rather than a burst: it must replace the previous turn's panel
    // immediately after the user sends a follow-up.
    function useDebounced(value, delay, snap) {
      const [shown, setShown] = useState(value);
      useEffect(() => {
        if (snap) { if (shown !== value) setShown(value); return undefined; }
        if (value === shown) return undefined;
        const id = setTimeout(() => setShown(value), delay);
        return () => clearTimeout(id);
      }, [value, delay, shown, snap]);
      return snap ? value : shown;
    }

    const PanelHeight = typeof React.createContext === 'function' ? React.createContext(196) : null;
    const RAIL_MIN_PX = 88;
    const RAIL_MAX = 34;
    function railMetrics(lane) {
      const width = lane.parentElement.getBoundingClientRect().width;
      const current = width > 0 ? lane.getBoundingClientRect().width / width * 100 : 0;
      return { width, current, min: width > 0 ? Math.min(RAIL_MAX, RAIL_MIN_PX / width * 100) : 0 };
    }
    function useRailWidth() {
      const [ratio, setRatio] = useState(() => {
        const saved = load('railWidth', null);
        // Older resets saved 22 (the old default); new manual values are tagged.
        const value = typeof saved === 'number' ? (saved === 22 ? null : saved) : saved?.percent;
        return Number.isFinite(value) && value > 0 && value <= RAIL_MAX ? value : null;
      });
      const [active, setActive] = useState(false);
      const commit = value => { setRatio(value); save('railWidth', value === null ? null : { percent: value }); };
      const reset = () => commit(null);
      const measure = el => railMetrics(el.parentElement);
      const onPointerDown = e => {
        if (e.button !== 0 || !e.isPrimary) return;
        e.preventDefault();
        const el = e.currentTarget;
        const { width, current, min } = measure(el);
        const start = e.clientX;
        let last = null;
        el.setPointerCapture(e.pointerId);
        setActive(true);
        const move = ev => {
          if (ev.pointerId !== e.pointerId || ev.clientX === start && last === null) return;
          last = Math.max(min, Math.min(RAIL_MAX, current + (ev.clientX - start) / width * 100));
          setRatio(last);
        };
        const end = ev => {
          if (ev.pointerId !== e.pointerId) return;
          el.removeEventListener('pointermove', move);
          el.removeEventListener('lostpointercapture', end);
          if (last !== null) commit(last);
          setActive(false);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('lostpointercapture', end);
      };
      const onKeyDown = e => {
        const { current, min } = measure(e.currentTarget);
        if (e.key === 'ArrowLeft') commit(Math.max(min, current - 2));
        else if (e.key === 'ArrowRight') commit(Math.min(RAIL_MAX, current + 2));
        else if (e.key === 'Home') reset();
        else if (e.key === 'End') commit(RAIL_MAX);
        else return;
        e.preventDefault();
      };
      return { ratio, active, onPointerDown, onKeyDown, reset };
    }
    // This sibling of the keyed Stage keeps pointer capture when the tool changes.
    function RailDivider({ rail, t }) {
      const lane = useRef(null);
      const [percent, setPercent] = useState(0);
      useLayoutEffect(() => {
        const el = lane.current, host = el.parentElement;
        const measure = () => {
          const width = host.getBoundingClientRect().width;
          if (width > 0) setPercent(Math.round(100 * el.getBoundingClientRect().width / width));
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(el); observer.observe(host);
        return () => observer.disconnect();
      }, []);
      return h('div', { className: 'tlv-rail-lane', ref: lane },
        h('div', { className: 'tlv-rail-grip', role: 'separator', 'aria-orientation': 'vertical', tabIndex: 0,
          'aria-label': t('railWidth'), title: t('railWidthHint'), 'aria-valuemin': 0, 'aria-valuemax': RAIL_MAX,
          'aria-valuenow': percent, 'aria-valuetext': percent + '%',
          onPointerDown: rail.onPointerDown, onKeyDown: rail.onKeyDown, onDoubleClick: rail.reset }, h('i')));
    }

    const usePanelH = () => (PanelHeight && typeof React.useContext === 'function' ? React.useContext(PanelHeight) : 196);
    const PANEL_DEFAULT_H = 196;
    const PANEL_MIN_H = 120;
    function panelMaxH() {
      const vh = typeof window !== 'undefined' && window.innerHeight ? window.innerHeight : 900;
      return Math.max(PANEL_MIN_H, Math.min(760, Math.round(vh * 0.68)));
    }
    function clampH(v, max) {
      const n = Number(v);
      if (!isFinite(n)) return PANEL_DEFAULT_H;
      return Math.round(Math.min(max, Math.max(PANEL_MIN_H, n)));
    }
    function usePanelHeight() {
      const [max, setMax] = useState(panelMaxH);
      const [raw, setRaw] = useState(() => load('height', PANEL_DEFAULT_H));
      const [active, setActive] = useState(false);
      const drag = useRef(null);
      useEffect(() => {
        const onResize = () => setMax(panelMaxH());
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
      }, []);
      const height = clampH(raw, max);
      const commit = (v) => { const c = clampH(v, panelMaxH()); setRaw(c); save('height', c); };
      const onPointerDown = (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        const el = e.currentTarget;
        try { el.setPointerCapture(e.pointerId); } catch { /* not capturable */ }
        drag.current = { y: e.clientY, h: height, last: height, frame: 0 };
        setActive(true);
        const move = (ev) => {
          const d = drag.current;
          if (!d) return;
          d.last = clampH(d.h + (d.y - ev.clientY), panelMaxH());
          if (!d.frame) d.frame = requestAnimationFrame(() => { if (drag.current) { drag.current.frame = 0; setRaw(drag.current.last); } });
        };
        const end = () => {
          const d = drag.current;
          drag.current = null;
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerup', end);
          el.removeEventListener('pointercancel', end);
          if (d) { if (d.frame) cancelAnimationFrame(d.frame); commit(d.last); }
          setActive(false);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', end);
        el.addEventListener('pointercancel', end);
      };
      const onKeyDown = (e) => {
        const step = e.shiftKey ? 64 : 16;
        if (e.key === 'ArrowUp') { e.preventDefault(); commit(height + step); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); commit(height - step); }
        else if (e.key === 'Home') { e.preventDefault(); commit(PANEL_MIN_H); }
        else if (e.key === 'End') { e.preventDefault(); commit(panelMaxH()); }
      };
      const reset = () => commit(PANEL_DEFAULT_H);
      return [height, { active, max, onPointerDown, onKeyDown, reset }];
    }

    // Particle artwork is scoped to this section, with no external runtime assets.
    const ParticleRail = (() => {
      const items = [
        {
          "id": "terminal",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 3.5h11a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z\"/><path d=\"M4.5 6.5 6.5 8l-2 1.5\"/><path d=\"M8 10h3.5\"/></svg>"
        },
        {
          "id": "write",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 1.8H4.5A1.5 1.5 0 0 0 3 3.3v9.4a1.5 1.5 0 0 0 1.5 1.5h7a1.5 1.5 0 0 0 1.5-1.5V5.8z\"/><path d=\"M9 1.8v4h4\"/><path d=\"M5.8 11.6 9.3 8.1l1.1 1.1-3.5 3.5H5.8z\"/></svg>"
        },
        {
          "id": "diff",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 2.5v7\"/><path d=\"M2 6h5\"/><path d=\"M9 6h5\"/><path d=\"M9 12.5h5\"/><path d=\"M2 12.5h5\"/></svg>"
        },
        {
          "id": "read",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 14.667a1.333 1.333 0 0 1-1.333-1.333V2.667A1.333 1.333 0 0 1 4 1.333h5.333a1.6 1.6 0 0 1 1.136.471l2.392 2.392a1.6 1.6 0 0 1 .472 1.137v8a1.333 1.333 0 0 1-1.333 1.333z\"/><path d=\"M9.333 1.333v3.333a.667.667 0 0 0 .667.667h3.333\"/><path d=\"M6.667 6H5.333\"/><path d=\"M10.667 8.667H5.333\"/><path d=\"M10.667 11.333H5.333\"/></svg>"
        },
        {
          "id": "image",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 3.5h11v9h-11z\"/><path d=\"M2.5 10.5l3-3 3 3 2-2 3 3\"/><path d=\"M10.5 6.7a.7.7 0 1 0 0-1.4.7.7 0 0 0 0 1.4z\"/></svg>"
        },
        {
          "id": "search",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z\"/><path d=\"M10.3 10.3 14 14\"/></svg>"
        },
        {
          "id": "globe",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12z\"/><path d=\"M2 8h12\"/><path d=\"M8 2c1.8 1.7 2.6 3.7 2.6 6S9.8 12.3 8 14\"/><path d=\"M8 2C6.2 3.7 5.4 5.7 5.4 8s.8 4.3 2.6 6\"/></svg>"
        },
        {
          "id": "doc",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 1.8h5.5L12.5 5v9.2H4z\"/><path d=\"M9.5 1.8V5h3\"/><path d=\"M6 8h4.5\"/><path d=\"M6 10.5h4.5\"/></svg>"
        },
        {
          "id": "agent",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 5h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z\"/><path d=\"M8 2.2V5\"/><path d=\"M6 8.6v.8\"/><path d=\"M10 8.6v.8\"/><path d=\"M6.5 11.2h3\"/></svg>"
        },
        {
          "id": "stop",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12z\"/><path d=\"M6 6h4v4H6z\"/></svg>"
        },
        {
          "id": "list",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 4h8\"/><path d=\"M5.5 8h8\"/><path d=\"M5.5 12h8\"/><path d=\"M2.5 4h.1\"/><path d=\"M2.5 8h.1\"/><path d=\"M2.5 12h.1\"/></svg>"
        },
        {
          "id": "todo",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 4.5 3.8 5.8 6 3.5\"/><path d=\"M8.5 4.7H13.5\"/><path d=\"M2.5 10.5l1.3 1.3L6 9.5\"/><path d=\"M8.5 10.7H13.5\"/></svg>"
        },
        {
          "id": "goal",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12z\"/><path d=\"M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z\"/><path d=\"M8 8.6a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2z\"/></svg>"
        },
        {
          "id": "sparkle",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2l1.4 3.6L13 7l-3.6 1.4L8 12l-1.4-3.6L3 7l3.6-1.4z\"/><path d=\"M12.5 11.2l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z\"/></svg>"
        },
        {
          "id": "book",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 2.5h7.5A1.5 1.5 0 0 1 12 4v9.5H4.5A1.5 1.5 0 0 1 3 12z\"/><path d=\"M3 12a1.5 1.5 0 0 1 1.5-1.5H12\"/><path d=\"M6 5.5h3.5\"/></svg>"
        },
        {
          "id": "flow",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z\"/><path d=\"M12.5 14a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z\"/><path d=\"M3.5 5v2.5a2 2 0 0 0 2 2h5a2 2 0 0 1 2 2v-.5\"/></svg>"
        },
        {
          "id": "package",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 1.8 13.5 4.9v6.2L8 14.2l-5.5-3.1V4.9z\"/><path d=\"M5.2 3.4l5.5 3.1\"/><path d=\"M2.5 4.9 8 8l5.5-3.1\"/><path d=\"M8 8v6.2\"/></svg>"
        },
        {
          "id": "folder",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 4.5A1.5 1.5 0 0 1 3.5 3h3l1.5 1.5h4.5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z\"/></svg>"
        },
        {
          "id": "calendar",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 4h11v9.5h-11z\"/><path d=\"M2.5 7h11\"/><path d=\"M5.5 2.5v3\"/><path d=\"M10.5 2.5v3\"/></svg>"
        },
        {
          "id": "cpu",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 4.5h7v7h-7z\"/><path d=\"M6.5 6.5h3v3h-3z\"/><path d=\"M6 2v2.5\"/><path d=\"M10 2v2.5\"/><path d=\"M6 11.5V14\"/><path d=\"M10 11.5V14\"/><path d=\"M2 6h2.5\"/><path d=\"M2 10h2.5\"/><path d=\"M11.5 6H14\"/><path d=\"M11.5 10H14\"/></svg>"
        },
        {
          "id": "memory",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2c3 0 5.5.9 5.5 2s-2.5 2-5.5 2-5.5-.9-5.5-2S5 2 8 2z\"/><path d=\"M2.5 4v8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2V4\"/><path d=\"M2.5 8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2\"/></svg>"
        },
        {
          "id": "plug",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 2v3\"/><path d=\"M10 2v3\"/><path d=\"M4.5 5h7v2.5a3.5 3.5 0 0 1-7 0z\"/><path d=\"M8 11v3\"/></svg>"
        },
        {
          "id": "cube",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 1.8 13.5 4.9v6.2L8 14.2l-5.5-3.1V4.9z\"/><path d=\"M2.5 4.9 8 8l5.5-3.1\"/><path d=\"M8 8v6.2\"/></svg>"
        },
        {
          "id": "brain",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M31 12c-6-3-14-1-16 6-6 1-9 8-6 13-4 5-1 13 5 14 1 6 8 10 14 7 1 2 3 2 3 0zM33 12c6-3 14-1 16 6 6 1 9 8 6 13 4 5 1 13-5 14-1 6-8 10-14 7-1 2-3 2-3 0z\" fill=\"#fff\" fill-opacity=\".12\" stroke-width=\"1.6\"/><path d=\"M15 18c5 1 7 5 5 9M9 31c5-1 9 2 9 6M14 45c4-3 9-2 10-6M24 13c1 5 4 7 7 8M49 18c-5 1-7 5-5 9M55 31c-5-1-9 2-9 6M50 45c-4-3-9-2-10-6M40 13c-1 5-4 7-7 8\" stroke-opacity=\".65\" stroke-width=\"1.2\"/><line x1=\"22\" y1=\"24\" x2=\"27\" y2=\"34\" stroke-opacity=\".55\"/><line x1=\"27\" y1=\"34\" x2=\"21\" y2=\"44\" stroke-opacity=\".55\"/><line x1=\"42\" y1=\"24\" x2=\"37\" y2=\"34\" stroke-opacity=\".55\"/><line x1=\"37\" y1=\"34\" x2=\"43\" y2=\"44\" stroke-opacity=\".55\"/><line x1=\"32\" y1=\"18\" x2=\"22\" y2=\"24\" stroke-opacity=\".55\"/><line x1=\"32\" y1=\"18\" x2=\"42\" y2=\"24\" stroke-opacity=\".55\"/><line x1=\"27\" y1=\"34\" x2=\"37\" y2=\"34\" stroke-opacity=\".55\"/><line x1=\"21\" y1=\"44\" x2=\"32\" y2=\"48\" stroke-opacity=\".55\"/><line x1=\"43\" y1=\"44\" x2=\"32\" y2=\"48\" stroke-opacity=\".55\"/><circle cx=\"22\" cy=\"24\" r=\"1.9\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"27\" cy=\"34\" r=\"1.9\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"21\" cy=\"44\" r=\"1.9\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"42\" cy=\"24\" r=\"1.9\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"37\" cy=\"34\" r=\"1.9\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"43\" cy=\"44\" r=\"1.9\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"32\" cy=\"18\" r=\"1.9\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"32\" cy=\"48\" r=\"1.9\" fill=\"#fff\" fill-opacity=\".8\"/></svg>"
        },
        {
          "id": "wait",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#fff\"><circle cx=\"32\" cy=\"32\" r=\"20\" stroke-opacity=\".22\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"32\" r=\"13\" stroke-opacity=\".55\" stroke-width=\"2\"/><circle cx=\"25\" cy=\"32\" r=\"2.5\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"32\" cy=\"32\" r=\"2.5\" fill=\"#fff\" fill-opacity=\".72\" stroke=\"none\"/><circle cx=\"39\" cy=\"32\" r=\"2.5\" fill=\"#fff\" fill-opacity=\".45\" stroke=\"none\"/></svg>"
        },
        {
          "id": "quill",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13.5 2.5c-4.5.3-7.6 3.4-8.6 8.2\"/><path d=\"M4.9 10.7 3 13.5\"/><path d=\"M6 9.5c2.4-.1 4.6-1.6 5.6-4\"/></svg>"
        },
        {
          "id": "inject",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"26\" y=\"12\" width=\"26\" height=\"34\" rx=\"5\" stroke-opacity=\".35\" stroke-width=\"1.4\"/><rect x=\"22\" y=\"16\" width=\"26\" height=\"34\" rx=\"5\" stroke-opacity=\".6\" stroke-width=\"1.4\"/><rect x=\"18\" y=\"20\" width=\"26\" height=\"34\" rx=\"5\" fill=\"#fff\" fill-opacity=\".1\" stroke-width=\"1.4\"/><path d=\"M24 30h14M24 36h10M24 42h14M3 37h17M14 31l6 6-6 6\" stroke-width=\"2.2\"/></svg>"
        },
        {
          "id": "agent-active",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\" fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"48\" cy=\"48\" r=\"22\" stroke-opacity=\".35\" stroke-width=\"1.4\"/><ellipse cx=\"48\" cy=\"48\" rx=\"40\" ry=\"15\" transform=\"rotate(-28 48 48)\" stroke-opacity=\".5\"/><ellipse cx=\"48\" cy=\"48\" rx=\"40\" ry=\"15\" transform=\"rotate(32 48 48)\" stroke-opacity=\".5\"/><circle cx=\"48\" cy=\"48\" r=\"31\" stroke-opacity=\".55\"/><circle cx=\"88\" cy=\"48\" r=\"3.6\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"8\" cy=\"48\" r=\"2.6\" fill=\"#fff\" fill-opacity=\".65\"/><circle cx=\"48\" cy=\"48\" r=\"17\" fill=\"#fff\" fill-opacity=\".14\"/><rect x=\"39.5\" y=\"41\" width=\"17\" height=\"13\" rx=\"4\" stroke-width=\"1.8\"/><path d=\"M48 37.5v3.5\" stroke-width=\"1.8\"/><circle cx=\"44.5\" cy=\"47.5\" r=\"1.5\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"51.5\" cy=\"47.5\" r=\"1.5\" fill=\"#fff\" stroke=\"none\"/></svg>"
        },
        {
          "id": "agent-incoming",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\" fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"48\" cy=\"48\" r=\"22\" stroke-opacity=\".35\" stroke-width=\"1.4\"/><ellipse cx=\"48\" cy=\"48\" rx=\"40\" ry=\"15\" transform=\"rotate(-28 48 48)\" stroke-opacity=\".5\"/><ellipse cx=\"48\" cy=\"48\" rx=\"40\" ry=\"15\" transform=\"rotate(32 48 48)\" stroke-opacity=\".5\"/><circle cx=\"48\" cy=\"48\" r=\"31\" stroke-opacity=\".55\"/><circle cx=\"88\" cy=\"48\" r=\"3.6\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"8\" cy=\"48\" r=\"2.6\" fill=\"#fff\" fill-opacity=\".65\"/><circle cx=\"48\" cy=\"48\" r=\"17\" fill=\"#fff\" fill-opacity=\".14\"/><rect x=\"39.5\" y=\"41\" width=\"17\" height=\"13\" rx=\"4\" stroke-width=\"1.8\"/><path d=\"M48 37.5v3.5\" stroke-width=\"1.8\"/><circle cx=\"44.5\" cy=\"47.5\" r=\"1.5\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"51.5\" cy=\"47.5\" r=\"1.5\" fill=\"#fff\" stroke=\"none\"/></svg>"
        },
        {
          "id": "agent-done",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\" fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"48\" cy=\"48\" r=\"22\" stroke-opacity=\".35\" stroke-width=\"1.4\"/><ellipse cx=\"48\" cy=\"48\" rx=\"40\" ry=\"15\" transform=\"rotate(-28 48 48)\" stroke-opacity=\".5\"/><ellipse cx=\"48\" cy=\"48\" rx=\"40\" ry=\"15\" transform=\"rotate(32 48 48)\" stroke-opacity=\".5\"/><circle cx=\"48\" cy=\"48\" r=\"31\" stroke-opacity=\".55\"/><circle cx=\"88\" cy=\"48\" r=\"3.6\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"8\" cy=\"48\" r=\"2.6\" fill=\"#fff\" fill-opacity=\".65\"/><circle cx=\"48\" cy=\"48\" r=\"17\" fill=\"#fff\" fill-opacity=\".14\"/><rect x=\"39.5\" y=\"41\" width=\"17\" height=\"13\" rx=\"4\" stroke-width=\"1.8\"/><path d=\"M48 37.5v3.5\" stroke-width=\"1.8\"/><circle cx=\"44.5\" cy=\"47.5\" r=\"1.5\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"51.5\" cy=\"47.5\" r=\"1.5\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"68\" cy=\"66\" r=\"9\" fill=\"#fff\" fill-opacity=\".18\"/><path d=\"M63.8 66.2l2.9 2.9 5.4-6\" stroke-width=\"2\"/></svg>"
        },
        {
          "id": "agent-failed",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\" fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"48\" cy=\"48\" r=\"22\" stroke-opacity=\".35\" stroke-width=\"1.4\"/><ellipse cx=\"48\" cy=\"48\" rx=\"40\" ry=\"15\" transform=\"rotate(-28 48 48)\" stroke-opacity=\".5\"/><ellipse cx=\"48\" cy=\"48\" rx=\"40\" ry=\"15\" transform=\"rotate(32 48 48)\" stroke-opacity=\".5\"/><circle cx=\"48\" cy=\"48\" r=\"31\" stroke-opacity=\".55\"/><circle cx=\"88\" cy=\"48\" r=\"3.6\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"8\" cy=\"48\" r=\"2.6\" fill=\"#fff\" fill-opacity=\".65\"/><circle cx=\"48\" cy=\"48\" r=\"17\" fill=\"#fff\" fill-opacity=\".14\"/><rect x=\"39.5\" y=\"41\" width=\"17\" height=\"13\" rx=\"4\" stroke-width=\"1.8\"/><path d=\"M48 37.5v3.5\" stroke-width=\"1.8\"/><circle cx=\"44.5\" cy=\"47.5\" r=\"1.5\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"51.5\" cy=\"47.5\" r=\"1.5\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"68\" cy=\"66\" r=\"9\" fill=\"#fff\" fill-opacity=\".18\"/><path d=\"M64.5 62.5l7 7M71.5 62.5l-7 7\" stroke-width=\"2\"/></svg>"
        },
        {
          "id": "agent-wait",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\" fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"48\" cy=\"48\" r=\"22\" stroke-opacity=\".35\" stroke-width=\"1.4\"/><ellipse cx=\"48\" cy=\"48\" rx=\"40\" ry=\"15\" transform=\"rotate(-28 48 48)\" stroke-opacity=\".5\"/><ellipse cx=\"48\" cy=\"48\" rx=\"40\" ry=\"15\" transform=\"rotate(32 48 48)\" stroke-opacity=\".5\"/><circle cx=\"48\" cy=\"48\" r=\"31\" stroke-opacity=\".55\"/><circle cx=\"88\" cy=\"48\" r=\"3.6\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"8\" cy=\"48\" r=\"2.6\" fill=\"#fff\" fill-opacity=\".65\"/><circle cx=\"48\" cy=\"48\" r=\"17\" fill=\"#fff\" fill-opacity=\".14\"/><rect x=\"39.5\" y=\"41\" width=\"17\" height=\"13\" rx=\"4\" stroke-width=\"1.8\"/><path d=\"M48 37.5v3.5\" stroke-width=\"1.8\"/><circle cx=\"44.5\" cy=\"47.5\" r=\"1.5\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"51.5\" cy=\"47.5\" r=\"1.5\" fill=\"#fff\" stroke=\"none\"/></svg>"
        },
        {
          "id": "agent-send",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\" fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"48\" cy=\"48\" r=\"22\" stroke-opacity=\".35\" stroke-width=\"1.4\"/><ellipse cx=\"48\" cy=\"48\" rx=\"40\" ry=\"15\" transform=\"rotate(-28 48 48)\" stroke-opacity=\".5\"/><ellipse cx=\"48\" cy=\"48\" rx=\"40\" ry=\"15\" transform=\"rotate(32 48 48)\" stroke-opacity=\".5\"/><circle cx=\"48\" cy=\"48\" r=\"31\" stroke-opacity=\".55\"/><circle cx=\"88\" cy=\"48\" r=\"3.6\" fill=\"#fff\" fill-opacity=\".8\"/><circle cx=\"8\" cy=\"48\" r=\"2.6\" fill=\"#fff\" fill-opacity=\".65\"/><circle cx=\"48\" cy=\"48\" r=\"17\" fill=\"#fff\" fill-opacity=\".14\"/><rect x=\"39.5\" y=\"41\" width=\"17\" height=\"13\" rx=\"4\" stroke-width=\"1.8\"/><path d=\"M48 37.5v3.5\" stroke-width=\"1.8\"/><circle cx=\"44.5\" cy=\"47.5\" r=\"1.5\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"51.5\" cy=\"47.5\" r=\"1.5\" fill=\"#fff\" stroke=\"none\"/></svg>"
        }
      ];
      const by=new Map(items.map(i=>[i.id,i])), cache=new Map();
      const PartMotion = (() => {
        const tau=2*Math.PI, fract=x=>x-Math.floor(x), wave=x=>(1-Math.cos(tau*x))/2;
        const labels={inject:'箭头向纸张送入',terminal:'终端光标明灭',write:'笔尖书写',read:'末行扫读',diff:'增删标记交替',todo:'勾选依次点亮',globe:'经线转动',brain:'神经节点点亮',wait:'等待环与三点',quill:'羽笔书写'};
        function prepare(it){
          const root=new DOMParser().parseFromString(it.svg,'image/svg+xml').documentElement, groups=new Map();
          function append(tag,el){if(!groups.has(tag))groups.set(tag,root.cloneNode(false));groups.get(tag).append(el)}
          Array.from(root.children).forEach((original,i)=>{const el=original.cloneNode(true),id=it.id;let tag='static';
            if(id==='inject'&&el.hasAttribute('d')){const d=el.getAttribute('d'),k=d.indexOf('M3 37');if(k>=0){const arrow=el.cloneNode(true);el.setAttribute('d',d.slice(0,k));arrow.setAttribute('d',d.slice(k));append('static',el);append('arrow',arrow);return}}
            if(id==='terminal'&&i===2)tag='blink';
            else if(id==='write'&&i===2||id==='quill')tag='pen';
            else if(id==='read'&&i===4)tag='scan';
            else if(id==='diff')tag=i<2?'plus':'minus';
            else if(id==='todo'&&(i===0||i===2))tag=i===0?'check1':'check2';
            else if(id==='globe'&&i>=2)tag='meridian';
            else if(id==='brain'&&el.localName==='circle')tag='neuron';
            else if(id==='brain'&&el.localName==='line')tag='synapse';
            else if(id==='wait')tag=i<2?'ring'+i:'dot'+(i-2);
            else if(['agent-active','agent-wait','agent-send'].includes(id)&&[4,5].includes(i))tag=i===4?'sat1':'sat2';
            else if(['agent-done','agent-failed','agent-incoming','stop'].includes(id))tag='static';
            else if(id==='search')tag='look';
            else if(!['inject','terminal','write','read','todo','globe','brain','agent-active','agent-wait','agent-send'].includes(id))tag='glint';
            append(tag,el);
          });const layers=[...groups].map(([tag,g])=>({tag,svg:new XMLSerializer().serializeToString(g)}));const tags=layers.map(l=>l.tag);
          return {layers,label:labels[it.id]||(tags.includes('sat1')?'轨道卫星转动':tags.includes('look')?'探查移动':tags.includes('glint')?'轮廓局部掠光':'稳定状态')}
        }
        function pose(id,tag,x,y,t,seed){if(tag==='static')return [x,y,1];let alpha=1;
          if(tag==='arrow'){let p=fract(t/1.6),u=Math.min(1,p/.7),e=u*u*(3-2*u);x-=.219*(1-e);alpha=Math.min(1,p/.25)*Math.min(1,(1-p)/.11)}
          else if(tag==='blink')alpha=.25+.75*wave(t/1.2);
          else if(tag==='pen'){x+=.064*Math.sin(t*tau/1.8);y-=.082*wave(t/1.8)}
          else if(tag==='scan')x+=.117*Math.sin(t*tau/2.2);
          else if(tag==='plus'||tag==='minus'){const e=wave(t/2.7+(tag==='plus'?0:.5));alpha=.46+.54*e;y+=.045*(1-e)}
          else if(tag.startsWith('check')){const e=wave(t/2.2+(tag==='check1'?0:.17));alpha=.45+.55*e;x-=.058*(1-e)}
          else if(tag==='meridian')x*=1-.48*wave(t/2.8);
          else if(tag==='neuron'||tag==='synapse')alpha=.30+.70*wave(t/1.8+y*.9+x*.5);
          else if(tag.startsWith('ring')){const e=fract(t/2.4+(tag==='ring0'?0:.5)),s=.65+.62*e;x*=s;y*=s;alpha=Math.sin(e*Math.PI)*.85}
          else if(tag.startsWith('dot')){const e=wave(t/1.2-Number(tag.slice(3))*.125);y-=.065*e;alpha=.5+.5*e}
          else if(tag==='sat1'||tag==='sat2'){const a=t*tau/(tag==='sat1'?2.8:-4.6),c=Math.cos(a),s=Math.sin(a),xx=x;x=xx*c-y*s;y=xx*s+y*c}
          else if(tag==='look'){x+=.07*Math.sin(t*tau/2.4);y-=.05*wave(t/2.4)}
          else if(tag==='glint'){const d=Math.abs(fract(t/2.8-(x+y+2)/4)-.5);alpha=.64+.36*Math.exp(-d*d*110)}
          return [x,y,alpha];
        }return {prepare,pose};
      })();
      const FineStyle = (() => {
        'use strict';
        // only the settled states override it for explicit success/failure semantics.
        // Columns: light body, light glint, dark body, dark glint (sRGB hex).
        const colors = new Map(Object.entries({
          terminal:         '146544 118054 57d995 a5f4c6',
          write:            '2454a6 3772c0 72a8ff bedaff',
          diff:             '854c09 a76813 eeb052 ffd79a',
          read:             '0d645f 127d75 50cabe a4eee2',
          image:            '12656e 117f85 67cfd4 b3f3ed',
          search:           '633d9e 8056b4 b195f1 ddc6ff',
          globe:            '155c94 247bad 6ab9ee b2e1ff',
          doc:              '166350 27826d 65c9a9 abe9d0',
          agent:            '58419f 795cb7 a693ee d8c8ff',
          stop:             'a0294a ba4865 f58b9c ffc3cd',
          list:             '5d498a 79629e b4a2dc ded0f5',
          todo:             '356820 518134 8bd36d c5efaa',
          goal:             'a02f58 b74d74 eb8aa9 f8c4d8',
          sparkle:          '993771 b05787 e58cba fac4e1',
          book:             '26645b 387e70 76c5b6 afe7d8',
          flow:             '744195 9259aa c395dd e8c8f5',
          package:          '91521c a76727 ecab66 ffce99',
          folder:           '22695f 378677 63ceba b7eee1',
          calendar:         '795a0d 946e1e dec064 f6df9b',
          cpu:              '465e75 637a90 9cb4cb d2e0ef',
          memory:           '704681 8e639a c8a1ce ebd2ef',
          plug:             '475f67 637d84 95b4bc cde1e3',
          cube:             '515d6a 687988 aab6c4 d9e2eb',
          brain:            '394fa8 586ec4 91a4ff c8d1ff',
          wait:             '586271 707d8d acb8c9 d9e3ee',
          quill:            '315b9a 497bb6 82b1ef c5dfff',
          inject:           '006875 15818b 4dcfdd a2f0f4',
          'agent-active':   '6737a5 8554bf ba92fc e4c9ff',
          'agent-incoming': '76409d 965caf c999e8 eccffa',
          'agent-done':     '176634 218047 64dc85 abf4b8',
          'agent-failed':   'a42c32 bd4446 ff7979 ffb6ae',
          'agent-wait':     '675581 827097 bcaace e5d7ef',
          'agent-send':     '573daf 775bc4 a995ff d5c9ff'
        }).map(([id, row]) => [id, row.split(' ').map(c => '#' + c)]));

        function palette(it, light) {
          const pair = colors.get(it.id);
          if (!pair) throw new RangeError(`Unknown particle id: ${it.id}`);
          const [body, glint] = pair.slice(light ? 0 : 2);
          if (it.id === 'agent-done') return { body, glint, ring: light ? '#297d48' : '#49c874', mark: light ? '#095429' : '#a4ffb9' };
          if (it.id === 'agent-failed') return { body, glint, ring: light ? '#af383b' : '#ef6566', mark: light ? '#8c1820' : '#ffc1bc' };
          if (it.id === 'agent-incoming') return { body, glint, ring: light ? '#315a74' : '#64b9dc', mark: light ? '#0f4262' : '#b6ecff' };
          return { body, glint, ring: body, mark: glint };
        }

        function prepare(it) {
          const done = it.id === 'agent-done';
          const failed = it.id === 'agent-failed';
          const incoming = it.id === 'agent-incoming';
          if (!done && !failed && !incoming) return PartMotion.prepare(it);
          const root = new DOMParser().parseFromString(it.svg, 'image/svg+xml').documentElement;
          const body = Array.from(root.children).map(el => new XMLSerializer().serializeToString(el)).join('');
          const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
          const cutout = [74,72,20];
          const ring = incoming ? '<rect x="60" y="58" width="28" height="22" rx="3" stroke-width="2.6"/>' : '<circle cx="74" cy="72" r="15" stroke-width="2.6"/>';
          const mark = incoming ? '<path d="M61.5 60.5 74 70l12.5-9.5M61.5 78.5 70 71.8M86.5 78.5 78 71.8" stroke-width="2.7"/>' : done ? '<path d="M66.8 72.2l4.4 4.4 9.2-10.2" stroke-width="4"/>' : '<path d="M68 66l12 12M80 66L68 78" stroke-width="3.7"/>';
          return { layers: [{ tag: 'static', cutout, svg: svg(body) }, { tag: 'badge-ring', svg: svg(ring) }, { tag: 'badge-mark', svg: svg(mark) }], label: done ? '代理已完成' : failed ? '代理执行失败' : '代理来信' };
        }
        return { prepare, palette };
      })();
      const DenseParts = (() => {
        'use strict';
        // Indices identify original paths in the 16x16 assets. All unlisted paths stay still.
        const plans = new Map(Object.entries({
          image: ['画框内日光微升', {2:'sun'}], book: ['书页短横轻展', {2:'title-line'}],
          doc: ['两行文字依次展开', {2:'text-a',3:'text-b'}], goal: ['靶心呼吸', {2:'bullseye'}],
          cpu: ['芯片核心脉动', {1:'core'}], agent: ['机器人双眼轻眨', {2:'eyes',3:'eyes'}],
          memory: ['存储层轻抬', {2:'stratum'}], flow: ['信号沿连线传到下一节点', {0:'source',1:'sink'}],
          list: ['列表圆点依次点亮', {3:'bullet',4:'bullet',5:'bullet'}], sparkle: ['副星轻闪', {1:'star'}],
          package: ['箱顶封带揭起再贴合', {1:'peel'}], calendar: ['装订环轻提', {2:'binding',3:'binding'}],
          plug: ['双插针伸出再插回', {0:'prong',1:'prong'}], cube: ['立方体内棱折转', {1:'fold',2:'fold'}],
          stop: ['停止方块收放', {1:'stop-core'}],
          folder: ['文件夹上沿轻启', {0:'folder-lip'}]
        }));
        function prepare(item) {
          const plan = plans.get(item.id);
          if (!plan) {
            const result = FineStyle.prepare(item);
            const label={'agent-incoming':'来信信封折线轻启','agent-done':'勾尾轻提确认','agent-failed':'失败叉轻摇后停稳'}[item.id];
            return label ? {...result,label} : result;
          }
          const [label, tags] = plan;
          const root = new DOMParser().parseFromString(item.svg, 'image/svg+xml').documentElement;
          const groups = new Map();
          Array.from(root.children).forEach((child, i) => {
            const tag = tags[i] || 'static';
            if (!groups.has(tag)) groups.set(tag, root.cloneNode(false));
            groups.get(tag).append(child.cloneNode(true));
          });
          if (item.id==='flow') {
            const packet=document.createElementNS(root.namespaceURI,'circle');
            packet.setAttribute('cx','3.5'); packet.setAttribute('cy','3.5'); packet.setAttribute('r','1.05');
            packet.setAttribute('fill','#fff'); packet.setAttribute('stroke','none');
            const layer=root.cloneNode(false); layer.append(packet); groups.set('flow-packet',layer);
          }
          const serializer = new XMLSerializer();
          return {label, layers:Array.from(groups, ([tag, svg]) => ({tag, svg:serializer.serializeToString(svg)}))};
        }
        const wave = cycles => .5 - .5 * Math.cos(2*Math.PI*cycles);
        // Normalized [-1,1] rest coordinates; time in seconds. Return absolute x,y,alpha.
        function pose(id, tag, x, y, t, seed) {
          switch (tag) {
            case 'static': case 'badge-ring': return [x,y,1];
            case 'badge-mark': {
              if (id==='agent-done') {
                // Follow the check from its short stroke into its upstroke, leaving it legible throughout.
                const phase=t%3.6, along=Math.max(0,Math.min(1,(x-(66.8/48-1))/(14/48)));
                const beat=wave(Math.min(1,Math.max(0,(phase-.40*along)/.75)));
                return [x+.021*beat*along,y-.058*beat*along,1-.18*beat*(1-along)];
              }
              if (id==='agent-failed') {
                // A short, damped head-shake of the cross, then a long quiet hold.
                const u=Math.min(1,(t%3.5)/.8), shake=Math.sin(2*Math.PI*u)*Math.sin(Math.PI*u)*(1-.45*u);
                return [x+.072*shake,y,1];
              }
              if (id !== 'agent-incoming') return [x,y,1];
              // Lift the fold center; keep its left/right joins anchored.
              const taper = Math.max(0, 1-Math.abs(x-(74/48-1))/(12.5/48));
              return [x,y-.029*taper*wave(t/2.8),1];
            }
            case 'sun': { const u=wave(t/2.7); return [x+.022*u,y-.049*u,.82+.18*u]; }
            case 'title-line': case 'text-a': case 'text-b': {
              const u=wave(t/2.5-(tag==='text-b' ? .18 : 0));
              return [-.25+(x+.25)*(1-.24*u),y,1-.15*u];
            }
            case 'stop-core': {
              const beat=wave(t/1.9), s=1+.23*beat;
              return [x*s,y*s,1-.11*beat];
            }
            case 'folder-lip': {
              // The folder is one closed path: taper to zero at the hinge, side walls and base.
              const tab=Math.max(0,1-((x+.37)/.43)**2)*Math.min(1,Math.max(0,(-.30-y)/.21));
              const lift=wave(Math.min(1,(t%3.2)/1.65));
              return [x,y-.11*tab*lift,1];
            }
            case 'bullseye': case 'core': {
              const u=wave(t/(tag==='core' ? 1.9 : 2.6)), s=1+(tag==='core' ? .13 : .33)*u;
              return [x*s,y*s,.79+.21*u];
            }
            case 'eyes': { const blink=wave(t/2.9)**22; return [x,.125+(y-.125)*(1-.71*blink),1-.14*blink]; }
            case 'stratum': return [x,y-.072*Math.max(0,1-(x/.69)**2)*wave(t/2.6),1];
            case 'flow-packet': {
              const u=Math.min(1,(t%2.5)/1.85), d=18.6*u; let px,py;
              if(d<4){px=3.5;py=3.5+d}
              else if(d<7.14){const a=(d-4)/2;px=5.5-2*Math.cos(a);py=7.5+2*Math.sin(a)}
              else if(d<12.14){px=5.5+d-7.14;py=9.5}
              else if(d<15.28){const a=(d-12.14)/2;px=10.5+2*Math.sin(a);py=11.5-2*Math.cos(a)}
              else {px=12.5;py=Math.min(12.5,11.5+d-15.28)}
              return [x+(px-3.5)/8,y+(py-3.5)/8,.94];
            }
            case 'source': case 'sink': {
              const src=tag==='source', c=(src?3.5:12.5)/8-1, pulse=wave(Math.min(1, Math.max(0,((t%2.5)-(src?0:1.55))/.68)));
              return [c+(x-c)*(1+.24*pulse),c+(y-c)*(1+.24*pulse),.85+.15*pulse];
            }
            case 'prong': { const root=5/8-1;return [x,root+(y-root)*(1-.53*wave(t/1.7)),1]; }
            case 'peel': { const w=Math.max(0,Math.min(1,(x-(5.2/8-1))/(5.5/8)));return [x-.054*w*wave(t/2.1),y-.23*w*w*wave(t/2.1),1]; }
            case 'fold': { const w=Math.max(0,1-Math.max(Math.abs(x)/.69,Math.abs(y)/.775));return [x+.185*w*wave(t/2.15),y-.095*w*wave(t/2.15),1]; }
            case 'bullet': return [x,y,.48+.52*wave(t/2.2-y*.55)];
            case 'star': { const u=wave(t/2.4), s=1-.23*u; return [.5625+(x-.5625)*s,.625+(y-.625)*s,1-.23*u]; }
            case 'binding': return [x,y-.035*wave(t/2.7),1];
            case 'tape': case 'ridge': case 'contact': return [x,y,.68+.32*wave(t/2.3-.65*x-.35*y)];
            default: return PartMotion.pose(id,tag,x,y,t,seed);
          }
        }
        return {prepare,pose};
      })();
      const BANK=1450, BANKS=3, D=620;
      const mix=(a,b,t)=>t===0?a:t===1?b:a+(b-a)*t, ease=t=>t*t*(3-2*t), clamp=t=>Math.max(0,Math.min(1,t)), badge=t=>t.startsWith('badge-'), uri=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
      function rng(s){return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
      const palettes=[new Map(),new Map()];
      function pal(id,onLight){const table=palettes[+onLight];if(!table.has(id)){const base=FineStyle.palette(by.get(id),onLight);table.set(id,onLight?Object.fromEntries(Object.entries(base).map(([key,hex])=>[key,tint(hex,'#13232a',key==='glint'?.25:key==='ring'?.15:.20)])):base)}return table.get(id)}
      function ink(tag,seed,p){return tag==='badge-mark'?p.mark:tag==='badge-ring'?p.ring:seed>.77?p.glint:p.body}
      const rgbCache=new Map();function rgb(h){if(!rgbCache.has(h)){const v=parseInt(h.slice(1),16);rgbCache.set(h,[v>>16,(v>>8)&255,v&255])}return rgbCache.get(h)}function tint(x,y,t){if(x===y||t===1)return y;if(!t)return x;const a=rgb(x),b=rgb(y);return '#'+(0x1000000+((Math.round(mix(a[0],b[0],t))<<16)|(Math.round(mix(a[1],b[1],t))<<8)|Math.round(mix(a[2],b[2],t)))).toString(16).slice(1)}
      // Our bundled artwork uses only these primitives. Rasterize them locally before
      // first paint instead of round-tripping each SVG layer through Image.decode().
      function layerPixels(layer,res) {
        const root = new DOMParser().parseFromString(layer.svg,'image/svg+xml').documentElement;
        const [left,top,width,height] = root.getAttribute('viewBox').split(/\s+/).map(Number);
        const canvas = document.createElement('canvas'); canvas.width=canvas.height=res;
        const g = canvas.getContext('2d',{willReadFrequently:true});
        g.setTransform(res/width,0,0,res/height,-left*res/width,-top*res/height);
        function paint(el, parent) {
          const style = Object.create(parent);
          for(const key of ['stroke','fill','stroke-width','stroke-opacity','fill-opacity','stroke-linecap','stroke-linejoin']) {
            if(el.hasAttribute(key)) style[key]=el.getAttribute(key);
          }
          const n = key => Number(el.getAttribute(key));
          g.save();
          const rot=el.getAttribute('transform');
          if(rot){const [a,cx=0,cy=0]=rot.match(/[-\d.]+/g).map(Number);g.translate(cx,cy);g.rotate(a*Math.PI/180);g.translate(-cx,-cy);}
          let p=new Path2D();
          switch(el.localName){
            case 'g': case 'svg': for(const child of el.children)paint(child,style);g.restore();return;
            case 'path': p=new Path2D(el.getAttribute('d'));break;
            case 'rect': p.roundRect(n('x'),n('y'),n('width'),n('height'),n('rx'));break;
            case 'line': p.moveTo(n('x1'),n('y1'));p.lineTo(n('x2'),n('y2'));break;
            case 'ellipse': p.ellipse(n('cx'),n('cy'),n('rx'),n('ry'),0,0,Math.PI*2);break;
            case 'circle': p.arc(n('cx'),n('cy'),n('r'),0,Math.PI*2);break;
            default: throw Error('Unsupported particle artwork: '+el.localName);
          }
          if(style.fill!=='none'){g.globalAlpha=Number(style['fill-opacity']);g.fill(p);}
          if(style.stroke!=='none'){g.globalAlpha=Number(style['stroke-opacity']);g.lineWidth=Number(style['stroke-width']);g.lineCap=style['stroke-linecap'];g.lineJoin=style['stroke-linejoin'];g.stroke(p);}
          g.restore();
        }
        paint(root, {fill:'black',stroke:'none','stroke-width':1,'fill-opacity':1,'stroke-opacity':1,'stroke-linecap':'butt','stroke-linejoin':'miter'});
        if(layer.cutout){g.globalCompositeOperation='destination-out';g.beginPath();g.arc(...layer.cutout,0,Math.PI*2);g.fill();}
        return g.getImageData(0,0,res,res).data;
      }
      function cloud(id){if(cache.has(id))return cache.get(id);const parts=DenseParts.prepare(by.get(id)),res=192,groups=[];for(const layer of parts.layers){const raw=layerPixels(layer,res),cells=[],cum=[];let weight=0;for(let i=0;i<res*res;i++){const a=raw[i*4+3]/255;if(a<=.05)continue;weight+=a;cells.push(i);cum.push(weight)}if(!weight)throw Error('图层无像素：'+id+' / '+layer.tag);groups.push({tag:layer.tag,cells,cum,weight})}
      const mark=groups.some(g=>g.tag==='badge-mark'),left=BANK-(mark?300:0),ordinary=groups.filter(g=>!badge(g.tag)),mass=ordinary.reduce((a,g)=>a+g.weight,0);let assigned=0;for(const g of groups){g.n=g.tag==='badge-mark'?165:g.tag==='badge-ring'?135:Math.floor(left*g.weight/mass);assigned+=g.n}ordinary[0].n+=BANK-assigned;
      const points=[];for(let k=0;k<BANKS;k++){const r=rng(55913+items.indexOf(by.get(id))*117+k*92791),bank=[];for(const g of groups){let z=0;for(let j=0;j<g.n;j++){const w=(j+r())/g.n*g.weight;while(z+1<g.cum.length&&w>g.cum[z])z++;const cell=g.cells[z];bank.push({x:(cell%res+r())/res*2-1,y:(Math.floor(cell/res)+r())/res*2-1,seed:r(),a:1,tag:g.tag})}}for(let i=bank.length-1;i;i--){const j=Math.floor(r()*(i+1));[bank[i],bank[j]]=[bank[j],bank[i]]}points.push(...bank)}const cloudData={points,label:parts.label,motion:groups.some(g=>g.tag!=='static'&&g.tag!=='badge-ring')};cache.set(id,cloudData);return cloudData;}
      // Balanced nearest-free lookup per bank: exact nearest remaining target, straight-line travel.
      async function correspondence(from,to,valid){let sliceStart=performance.now();const inv=new Int32Array(to.length);for(let off=0;off<to.length;off+=BANK){function tree(ids,depth){if(!ids.length)return null;const axis=depth%2?'y':'x';ids.sort((i,j)=>to[i][axis]-to[j][axis]||i-j);const m=ids.length>>1;return{i:ids[m],axis,used:false,n:ids.length,l:tree(ids.slice(0,m),depth+1),r:tree(ids.slice(m+1),depth+1)}}const root=tree(Array.from({length:BANK},(_,i)=>i+off),0);for(let s=off;s<off+BANK;s++){if((s-off)%128===0){if(!valid())return null;if(performance.now()-sliceStart>3){await new Promise(r=>setTimeout(r,0));sliceStart=performance.now();if(!valid())return null;}}const p=from[s];let best=null,d=Infinity;function search(n){if(!n?.n)return;const q=to[n.i],dx=p.x-q.x,dy=p.y-q.y,ds=dx*dx+dy*dy;if(!n.used&&ds<d){d=ds;best=n}const v=n.axis==='x'?dx:dy;search(v<0?n.l:n.r);if(v*v<=d)search(v<0?n.r:n.l)}search(root);inv[best.i]=s;best.used=true;function consume(n){n.n--;if(n===best)return;const k=n.axis;consume(to[best.i][k]<to[n.i][k]||(to[best.i][k]===to[n.i][k]&&best.i<n.i)?n.l:n.r)}consume(root)}}return inv}
      // The keyed Stage owns the rail markup; the unkeyed dock owns its canvas and last frame.
      function particleId(item) {
        switch (item.type) {
          case 'think': return 'brain'; case 'reply': return 'quill'; case 'waiting': return 'wait';
          case 'context': return 'inject'; case 'relay': return 'agent-incoming';
          case 'agent-settled': return !item.source?.stopReason || item.source.stopReason === 'completed' ? 'agent-done' : 'agent-failed';
          default: {
            const f = familyOf(item.block);
            if (f.view === 'wait') return 'agent-wait';
            if (f.view === 'agent') return toolName(item.block) === 'send_message' ? 'agent-send' : 'agent-active';
            return f.icon;
          }
        }
      }
      function RailParticles({ icon, activity }) {
        const state = useRef(null), marker = useRef(null);
        useLayoutEffect(() => {
          const rail = marker.current?.parentElement?.querySelector('.tlv-card-side,.tlv-agent-side,.tlv-think-art');
          if (!rail || !by.has(icon)) return;
          const mount = rail.querySelector('.tlv-tile') || rail;
          const native = mount.firstElementChild;
          if (!native) return;
          if (!state.current) {
            const c = document.createElement('canvas');
            c.className = 'tlv-particles'; c.setAttribute('aria-hidden','true');
            state.current = { c, last: null };
          }
          const store = state.current, c = store.c, g = c.getContext('2d');
          if (!g) return;
          const forced = matchMedia('(forced-colors: active)'), reduced = matchMedia('(prefers-reduced-motion: reduce)');
          const term = mount.closest('[data-term-theme]');
          let light, active = false, dead = false, generation = 0, frame = 0, nowDrawn = -Infinity;
          let from, inv, target, start = 0, delay = 0, w, h, d, base = null, lastLight, lastSize;
          const colorsFor = [pal(icon,false),pal(icon,true)];
          function cancel(){ cancelAnimationFrame(frame); frame=0; }
          // React rewrites a managed element's className on every re-render, which would drop the
          // tlv-particle-native class the moment a running view settles; the data attribute is ours and
          // survives, so the native icon stays hidden behind the particle drawing.
          function fallback(){ c.remove(); native.classList.remove('tlv-particle-native'); native.removeAttribute('data-particle-native'); mount.removeAttribute('data-particle-ready'); }
          function draw(now) {
            if (!active || !target) return;
            const u = reduced.matches || !from ? 1 : ease(clamp((now-start)/D));
            const elapsed = Math.max(0,(now-start-delay)/1000);
            const b = reduced.matches ? 0 : ease(clamp(elapsed/.16));
            const scale = Math.min(w,h)*.415, pts = target.points, out = store.last;
            const blends = new Map();
            const blend = (a,z) => { if (a===z || u===1) return z; if (!u) return a; const k=a+z; if(!blends.has(k))blends.set(k,tint(a,z,u));return blends.get(k); };
            function point(ctx,i) {
              const q=pts[i], v=q.seed, p=from && u<1 ? from[inv[i]] : null;
              let x=q.x,y=q.y,a=1;
              if(p){ x=mix(p.x,x,u); y=mix(p.y,y,u); a=mix(p.a,1,u); }
              else if(b && q.tag!=='static' && q.tag!=='badge-ring') {
                const pos=DenseParts.pose(icon,q.tag,x,y,elapsed,v); x=mix(x,pos[0],b);y=mix(y,pos[1],b);a=mix(1,pos[2],b);
              }
              const o=out[i];o.x=x;o.y=y;o.a=a;o.c=p?blend(p.c,q.c):q.c;o.l=p?blend(p.l,q.l):q.l;
              ctx.fillStyle=light?o.l:o.c;
              ctx.globalAlpha=clamp(a*(badge(q.tag)?.98:(light?.84+.15*v:.66+.33*v))*1.12);
              ctx.beginPath();ctx.arc(w/2+x*scale,h/2+y*scale,(.010+.012*v)*scale*.55,0,Math.PI*2);ctx.fill();
            }
            g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.globalAlpha=1;
            if(u===1 && target.fixed.length){
              if(!base || light!==lastLight || lastSize!==c.width+':'+c.height){
                base=document.createElement('canvas');base.width=c.width;base.height=c.height;
                const bg=base.getContext('2d');bg.setTransform(d,0,0,d,0,0);
                for(const i of target.fixed)point(bg,i);
                lastLight=light;lastSize=c.width+':'+c.height;
              }
              g.drawImage(base,0,0,w,h); for(const i of target.moving)point(g,i);
            }else{for(let i=0;i<pts.length;i++)point(g,i);}
            g.globalAlpha=1;
            if(c.dataset.formed!==String(u===1))c.dataset.formed=String(u===1);
            if(u===1){from=null;inv=null;}
          }
          function tick(now){ frame=0; if(!active || !target)return;
            if(now-nowDrawn>=1000/30-1){ draw(now);nowDrawn=now; }
            if(!reduced.matches && (from || target.moving.length))frame=requestAnimationFrame(tick);
          }
          function repaint(){ if(!active || !target)return;cancel(); draw(performance.now());if(!reduced.matches && (from || target.moving.length))frame=requestAnimationFrame(tick); }
          async function setup(version){
            try {
              const valid=()=>!dead && active && version===generation;
              // Keep the current particle bitmap on screen while matching the new target.
              if(store.last){
                mount.insertBefore(c,native); native.classList.add('tlv-particle-native'); native.setAttribute('data-particle-native','');
                mount.setAttribute('data-particle-ready',''); c.dataset.formed='false';
              }
              const next=cloud(icon);if(!valid())return;
              if(!next.fixed){next.fixed=[];next.moving=[];next.points.forEach((q,i)=>{
                q.c=ink(q.tag,q.seed,colorsFor[0]);q.l=ink(q.tag,q.seed,colorsFor[1]);
                (q.tag==='static'||q.tag==='badge-ring'?next.fixed:next.moving).push(i);
              });}
              const prev=store.last;
              const match=prev && store.icon!==icon && !reduced.matches ? await correspondence(prev,next.points,valid) : null;
              if(!valid())return;
              from=match?prev:null;inv=match;target=next;delay=from?D:0;start=performance.now();base=null;
              store.last=next.points.map(()=>({x:0,y:0,a:1,c:'',l:''}));store.icon=icon;
              c.dataset.icon=icon;c.dataset.points=String(next.points.length);
              mount.insertBefore(c,native);mount.setAttribute('data-particle-ready','');native.classList.add('tlv-particle-native');native.setAttribute('data-particle-native','');
              measure();repaint();
            }catch{if(!dead && version===generation){target=null;fallback();}}
          }
          function measure(){
            if(!target || c.parentNode!==mount)return;
            const r=c.getBoundingClientRect(); w=r.width;h=r.height;d=Math.min(2,window.devicePixelRatio||1);
            const cw=Math.max(1,Math.round(w*d)),ch=Math.max(1,Math.round(h*d));
            if(c.width!==cw)c.width=cw;if(c.height!==ch)c.height=ch;
          }
          function sync(){
            if(dead)return;
            light=term?(term.dataset.termTheme==='auto'?!hostIsDark():term.dataset.termTheme==='light'):!hostIsDark();
            const visible=!document.hidden && !forced.matches && !!rail.getClientRects().length;
            if(visible!==active){active=visible;++generation;cancel();if(!active){fallback();target=null;return;}setup(generation);return;}
            if(active && target){measure();repaint();}
          }
          const resize=new ResizeObserver(sync);resize.observe(rail);resize.observe(mount);
          const appearance=new MutationObserver(sync);appearance.observe(document.body,{attributes:true,attributeFilter:['data-ds-dark-theme','data-cm-theme']});
          if(term)appearance.observe(term,{attributes:true,attributeFilter:['data-term-theme']});
          document.addEventListener('visibilitychange',sync);forced.addEventListener('change',sync);reduced.addEventListener('change',sync);
          sync();
          return ()=>{dead=true;++generation;active=false;cancel();resize.disconnect();appearance.disconnect();document.removeEventListener('visibilitychange',sync);forced.removeEventListener('change',sync);reduced.removeEventListener('change',sync);fallback();};
        },[icon,activity]);
        return h('span',{hidden:true,ref:marker});
      }

      return {RailParticles, particleId};
    })();

    function LiveDock(props) {
      const t = useT();
      const useConversation = props.useConversation;
      const useSession = props.useSession;
      const chat = typeof useConversation === 'function' ? useConversation(selectChat) : undefined;
      const running = typeof useSession === 'function' ? useSession(selectRunning) : true;
      const [collapsed, setCollapsed] = useState(() => load('collapsed', false) === true);
      const [height, resize] = usePanelHeight();
      const rail = useRailWidth();
      const [pin, setPin] = useState(null);
      const [mode, setModeState] = useState(() => (load('diffMode', 'unified') === 'split' ? 'split' : 'unified'));
      const setMode = (m) => { setModeState(m); save('diffMode', m); };
      const model = running ? buildModel(chat) : { history: [], live: null };
      const pinHit = pin ? model.history.find((x) => x.id === pin) : undefined;
      useEffect(() => { if (pin && !pinHit) setPin(null); }, [pin, pinHit]);
      useEffect(() => { if (!running) setPin(null); }, [running]);
      // A burst of short calls would otherwise flip the stage several times a
      // second; only the call that stays newest for a beat gets shown.
      const liveId = model.live ? model.live.id : null;
      const shownId = useDebounced(liveId, SWITCH_DEBOUNCE_MS, shouldSnapLive(model.live));
      const trackRef = useRef(null);
      // The track is a timeline: it keeps its right (newest) end in view.
      useEffect(() => {
        const el = trackRef.current;
        if (el) el.scrollLeft = el.scrollWidth;
      }, [shownId, model.history.length, collapsed]);
      // Closing the panel lifts the composer that held it, but the transcript
      // keeps the room the taller composer needed (DSH's turn spacer) and shows
      // it as a blank strip above the composer until the reader scrolls. Give
      // that room back once the tail is in view again.
      const visible = !!(running && model.live);
      const wasVisible = useRef(false);
      const rootRef = useRef(null);
      const scrollerRef = useRef(null);
      useEffect(() => {
        if (visible) {
          wasVisible.current = true;
          const root = rootRef.current;
          const scroller = root ? root.closest('[data-conversation-scroll]') : null;
          if (scroller) scrollerRef.current = scroller;
          return undefined;
        }
        if (!wasVisible.current) return undefined;
        wasVisible.current = false;
        const scroller = scrollerRef.current;
        const spacer = scroller && scroller.isConnected ? scroller.querySelector('[data-chat-turn-spacer]') : null;
        if (!spacer) return undefined;
        // DSH writes that room when the turn's process folds, which can land
        // well after the panel is gone on a busy page; so watch the spacer for
        // a while instead of checking at fixed moments.
        const following = () => !!(scroller.closest('[data-chat-following-tail]') || scroller.querySelector('[data-chat-following-tail]'));
        const release = () => {
          if (!spacer.isConnected || !(parseFloat(spacer.style.height) > 0)) return;
          // Leave a fold in progress alone; its last write is observed below.
          if (scroller.querySelector('[data-input-fold]')) return;
          const floor = scroller.scrollHeight - scroller.clientHeight;
          if (Math.abs(scroller.scrollTop - floor) > 2 && !following()) return;
          spacer.style.height = '';
          scroller.scrollTop = scroller.scrollHeight;
        };
        let frame = 0;
        const later = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(release); };
        const watch = new MutationObserver(later);
        watch.observe(spacer, { attributes: true, attributeFilter: ['style'] });
        const list = spacer.parentElement;
        if (list) watch.observe(list, { attributes: true, subtree: true, attributeFilter: ['data-input-fold'] });
        later();
        const timers = [160, 480, 1200, 2400].map((ms) => setTimeout(later, ms));
        const stop = setTimeout(() => watch.disconnect(), 4000);
        return () => { watch.disconnect(); cancelAnimationFrame(frame); timers.forEach(clearTimeout); clearTimeout(stop); };
      }, [visible]);
      if (!running || !model.live) return null;

      const followed = !shownId || shownId === liveId
        ? model.live
        : (model.history.find((x) => x.id === shownId) || model.live);
      const cur = pinHit || followed;
      const pinned = !!(pinHit && pinHit.id !== model.live.id);
      const toggle = () => { const v = !collapsed; setCollapsed(v); save('collapsed', v); };
      const d = describe(cur, t);
      const st = statusOf(cur);
      const b = cur.type === 'tool' ? cur.block : null;
      const stage = h('div', { className: 'tlv-stage-host', style: rail.ratio == null ? undefined : { '--tlv-rail': `max(${RAIL_MIN_PX}px, ${rail.ratio}%)` }, 'data-rail-active': rail.active ? '' : undefined },
        h(Guard, { resetKey: cur.id }, h('div', { key: cur.id, className: 'tlv-swap' }, h(Stage, { item: cur, t, mode, setMode, sessionId: props.sessionId }))),
        h(ParticleRail.RailParticles, { icon: ParticleRail.particleId(cur), activity: cur.id }),
        h(RailDivider, { rail, t }));
      return h('section', { className: 'tlv-root', ref: rootRef, 'data-collapsed': collapsed ? '' : undefined, 'data-resizing': resize.active ? '' : undefined,
        'aria-label': t('panel'), style: { '--tlv-h': height + 'px' } },
        collapsed ? null : h('div', {
          className: 'tlv-grip', role: 'separator', 'aria-orientation': 'horizontal', tabIndex: 0,
          'aria-label': t('resize'), title: t('resizeHint'),
          'aria-valuemin': PANEL_MIN_H, 'aria-valuemax': resize.max, 'aria-valuenow': height,
          onPointerDown: resize.onPointerDown, onKeyDown: resize.onKeyDown, onDoubleClick: resize.reset,
        }, h('i')),
        h('div', { className: 'tlv-head', 'data-acc': d.acc },
          h('span', { className: 'tlv-tile-ico', 'data-s': st, 'aria-hidden': true },
            h('span', { className: 'tlv-tile-ico-glyph' }, h(Icon, { name: d.icon, size: 13 })),
            st === 'running' || st === 'preparing' ? h('span', { className: 'tlv-tile-ico-sweep' }) : null),
          h('span', { className: 'tlv-head-title' }, d.title),
          h('span', { className: cx('tlv-head-sum', d.mono && 'is-mono') }, d.sum || ''),
          cur.parallel > 1 && !pinned ? h(Pill, { tone: 'live' }, t('parallel', { n: cur.parallel - 1 })) : null,
          b ? h('span', { className: 'tlv-head-time' }, isSettled(b) ? (b.callTime ? fmtDur(b.time - b.callTime) : '') : h(Elapsed, { since: b.time })) : null,
          model.history.length > 1 ? h('div', { className: 'tlv-track', role: 'group', 'aria-label': t('history'), ref: trackRef },
            model.history.map((x) => {
              const dx = describe(x, t);
              const isCur = x.id === cur.id;
              return h('button', {
                key: x.id, type: 'button', className: 'tlv-tick', 'data-s': statusOf(x), 'data-cur': isCur ? '' : undefined,
                'aria-current': isCur ? 'true' : undefined, title: `${dx.title}${dx.sum ? ' · ' + dx.sum : ''}`, 'aria-label': `${dx.title} ${dx.sum || ''}`,
                onClick: () => setPin(x.id === model.live.id ? null : x.id),
              }, h('i'));
            })) : null,
          pinned ? h('button', { type: 'button', className: 'tlv-btn', onClick: () => setPin(null) }, h(Icon, { name: 'follow', size: 13 }), t('follow')) : null,
          h('button', { type: 'button', className: 'tlv-icon-btn', onClick: toggle, 'aria-label': collapsed ? t('expand') : t('collapse'), title: collapsed ? t('expand') : t('collapse'), 'aria-expanded': !collapsed },
            h(Icon, { name: collapsed ? 'chevronUp' : 'chevronDown', size: 14 }))),
        collapsed ? null : h('div', { className: 'tlv-body' },
          PanelHeight ? h(PanelHeight.Provider, { value: height }, stage) : stage));
    }

    // ==================================================================
    // Styles
    // ==================================================================
    const CSS = `
.tlv-root{--tlv-mono:var(--ds-font-family-code,"JetBrains Mono","Cascadia Code","SF Mono",Consolas),"Microsoft YaHei UI","Microsoft YaHei","PingFang SC","Noto Sans SC",monospace;--tlv-h:196px;
  --tlv-add:var(--dsw-alias-state-success-primary,#2da44e);--tlv-del:var(--dsw-alias-state-error-primary,#cf222e);--tlv-live:#4d6bfe;
  --tlv-code-bg:var(--dsw-alias-markdown-code-block,var(--dsw-alias-bg-layer-2,#f6f8fa));
  box-sizing:border-box;flex:none;margin:0 auto;overflow:hidden;
  width:calc(100% - var(--dsh-composer-side-clearance,0px)*2 - var(--dsh-composer-dock-inset,0px)*4);
  max-width:calc(var(--dsh-composer-card-max-width,880px) - var(--dsh-composer-dock-inset,0px)*4);
  border-radius:var(--dsw-radius-lg,12px);background:var(--dsw-specific-menu,var(--dsw-alias-bg-layer-1));
  backdrop-filter:var(--dsw-menu-backdrop-filter);box-shadow:var(--dsw-elevation-panel,0 0 0 .5px var(--dsw-alias-border-l1));
  color:var(--dsw-alias-label-primary);font-size:13px;animation:tlv-rise .28s cubic-bezier(.2,.8,.2,1);
  --dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2)}
.tlv-root{position:relative;container-type:inline-size}
.tlv-stage-host{position:relative;min-width:0;height:var(--tlv-h)}
.tlv-stage-host>.tlv-swap,.tlv-stage-host>.tlv-swap>.tlv-stage{height:100%;min-height:0}
.tlv-stage-host:has(.tlv-stage.tlv-agent){--tlv-rail-base:138px}
.tlv-rail-lane{position:absolute;z-index:4;inset:0 auto 0 0;width:var(--tlv-rail,var(--tlv-rail-base,124px));pointer-events:none}
.tlv-rail-grip{position:absolute;top:0;right:-5px;width:10px;height:100%;cursor:col-resize;touch-action:none;pointer-events:auto;display:grid;place-items:center;outline:none}
.tlv-rail-grip i{display:block;width:4px;height:36px;border-radius:2px;opacity:0;background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 45%,transparent);transition:opacity .15s ease,height .15s ease,background-color .15s ease}
.tlv-root:hover .tlv-rail-grip i{opacity:.7}
.tlv-rail-grip:hover i,.tlv-rail-grip:focus-visible i,.tlv-stage-host[data-rail-active] .tlv-rail-grip i{opacity:1;height:56px;background:var(--tlv-live)}
.tlv-stage-host[data-rail-active]{user-select:none;-webkit-user-select:none}
/* Resize grip: the top edge drags the panel taller or shorter. */
.tlv-grip{position:absolute;z-index:3;left:0;right:0;top:0;height:9px;cursor:ns-resize;touch-action:none;display:grid;place-items:center;outline:none}
.tlv-grip i{display:block;width:36px;height:4px;border-radius:2px;margin-top:-1px;background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 45%,transparent);
  opacity:0;transition:opacity .15s ease,width .15s ease,background-color .15s ease}
.tlv-root:hover .tlv-grip i{opacity:.7}
.tlv-grip:hover i,.tlv-grip:focus-visible i,.tlv-root[data-resizing] .tlv-grip i{opacity:1;width:56px;background:var(--tlv-live)}
.tlv-root[data-resizing]{user-select:none;-webkit-user-select:none;cursor:ns-resize}
.tlv-root[data-resizing] .tlv-swap{animation:none}
.tlv-root *{box-sizing:border-box}
.tlv-ico{display:block;flex:none}
body[data-ds-dark-theme] .tlv-root{--tlv-live:#7d95ff;--tlv-code-bg:var(--dsw-alias-markdown-code-block,var(--dsw-alias-bg-layer-2,#0d1117))}
.tlv-tool-frame[data-surface]{background-color:var(--tlv-code-bg)}
.tlv-root [data-acc=blue]{--tlv-acc:#4d6bfe}.tlv-root [data-acc=green]{--tlv-acc:#2f9e5b}.tlv-root [data-acc=amber]{--tlv-acc:#c98a12}
.tlv-root [data-acc=violet]{--tlv-acc:#7c5cd6}.tlv-root [data-acc=teal]{--tlv-acc:#1b98a6}.tlv-root [data-acc=rose]{--tlv-acc:#d1495b}.tlv-root [data-acc=slate]{--tlv-acc:#6b7a90}

/* Header */
.tlv-head{display:flex;align-items:center;gap:8px;height:36px;padding:0 6px 0 12px}
/* Accent tile: a glassy gradient chip carrying the tool glyph, with a light
   sweep while the call runs and a status ring for settle states. */
.tlv-tile-ico{position:relative;display:grid;place-items:center;flex:none;width:24px;height:24px;border-radius:8px;overflow:hidden;isolation:isolate;
  background:
    linear-gradient(150deg,color-mix(in srgb,var(--tlv-acc,var(--tlv-live)) 34%,transparent) 0%,color-mix(in srgb,var(--tlv-acc,var(--tlv-live)) 76%,#000 14%) 100%);
  color:#fff;
  box-shadow:0 0 0 .5px color-mix(in srgb,var(--tlv-acc,var(--tlv-live)) 70%,transparent),
    inset 0 .5px 0 rgba(255,255,255,.45),inset 0 -1px 0 rgba(0,0,0,.16),
    0 1px 2px color-mix(in srgb,var(--tlv-acc,var(--tlv-live)) 30%,transparent)}
.tlv-tile-ico::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:linear-gradient(180deg,rgba(255,255,255,.28),transparent 52%)}
.tlv-tile-ico-glyph{position:relative;display:grid;place-items:center;filter:drop-shadow(0 1px 1px rgba(0,0,0,.22))}
.tlv-tile-ico-glyph .tlv-ico{stroke-width:1.6}
.tlv-tile-ico-sweep{position:absolute;top:-60%;left:-70%;width:60%;height:220%;transform:rotate(18deg);pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:tlv-sweep 1.5s cubic-bezier(.4,0,.6,1) infinite}
.tlv-tile-ico[data-s=error]{background:linear-gradient(150deg,color-mix(in srgb,var(--tlv-del) 40%,transparent),var(--tlv-del));
  box-shadow:0 0 0 .5px color-mix(in srgb,var(--tlv-del) 75%,transparent),inset 0 .5px 0 rgba(255,255,255,.35)}
.tlv-tile-ico[data-s=error]::before{content:"";position:absolute;right:1.5px;bottom:1.5px;width:6px;height:6px;border-radius:50%;
  background:var(--tlv-del);box-shadow:0 0 0 1.5px var(--dsw-alias-bg-layer-1,#fff)}
.tlv-head-title{flex:none;font-weight:600;font-size:13px;letter-spacing:.01em;white-space:nowrap}
.tlv-head-sum{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:12.5px}
.tlv-head-sum.is-mono{font-family:var(--tlv-mono);font-size:12px}
.tlv-head-time{flex:none;font-variant-numeric:tabular-nums;font-family:var(--tlv-mono);font-size:11.5px;color:var(--dsw-alias-label-tertiary)}
.tlv-track{display:flex;align-items:flex-end;gap:0;flex:none;height:26px;padding:0 2px;max-width:38%;overflow-x:auto;overflow-y:hidden;
  scrollbar-width:none;-ms-overflow-style:none;scroll-behavior:smooth;
  -webkit-mask-image:linear-gradient(to right,transparent 0,#000 10px,#000 100%);mask-image:linear-gradient(to right,transparent 0,#000 10px,#000 100%)}
.tlv-track::-webkit-scrollbar{display:none}
.tlv-tick{display:grid;place-items:center;width:11px;height:26px;padding:0;border:0;background:transparent;cursor:pointer;flex:none;border-radius:3px}
.tlv-tick i{display:block;width:5px;height:12px;border-radius:2px;background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 40%,transparent);transition:height .18s ease,background-color .18s ease}
.tlv-tick:hover i{height:16px}
.tlv-tick[data-s=ok] i{background:color-mix(in srgb,var(--tlv-add) 70%,transparent)}
.tlv-tick[data-s=error] i{background:var(--tlv-del)}
.tlv-tick[data-s=running] i,.tlv-tick[data-s=preparing] i{background:var(--tlv-live);animation:tlv-breathe 1.2s ease-in-out infinite}
.tlv-tick[data-cur] i{height:18px;box-shadow:0 0 0 1.5px var(--dsw-alias-bg-layer-1,#fff),0 0 0 2.5px color-mix(in srgb,var(--dsw-alias-label-primary) 60%,transparent)}
.tlv-btn{display:inline-flex;align-items:center;gap:4px;flex:none;height:24px;padding:0 8px;border:0;border-radius:6px;background:color-mix(in srgb,var(--tlv-live) 12%,transparent);
  color:var(--tlv-live);font:inherit;font-size:12px;cursor:pointer}
.tlv-btn:hover{background:color-mix(in srgb,var(--tlv-live) 20%,transparent)}
.tlv-icon-btn{display:grid;place-items:center;flex:none;width:26px;height:26px;padding:0;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer}
.tlv-icon-btn:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.tlv-btn:focus-visible,.tlv-icon-btn:focus-visible,.tlv-tick:focus-visible,.tlv-seg button:focus-visible{outline:2px solid var(--tlv-live);outline-offset:1px}
.tlv-body{padding:0 8px 8px}
.tlv-swap{animation:tlv-in .22s cubic-bezier(.2,.8,.2,1)}
.tlv-stage{position:relative;display:flex;flex-direction:column;height:var(--tlv-h);border-radius:10px;overflow:hidden}
.tlv-tool-frame,.tlv-card{display:grid;grid-template-columns:var(--tlv-rail,124px) minmax(0,1fr)}
.tlv-tool-main,.tlv-card-main{min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.tlv-card-main{padding:12px 14px;overflow:auto}
.tlv-panel{background:var(--dsw-alias-bg-layer-2,transparent);box-shadow:inset 0 0 0 .5px var(--dsw-alias-border-l2)}

/* Shared atoms */
.tlv-pill{display:inline-flex;align-items:center;gap:5px;flex:none;height:20px;padding:0 8px;border-radius:10px;font-size:11px;line-height:1;white-space:nowrap;font-variant-numeric:tabular-nums;
  background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 14%,transparent);color:var(--dsw-alias-label-secondary)}
.tlv-pill[data-tone=live]{background:color-mix(in srgb,var(--tlv-live) 14%,transparent);color:var(--tlv-live)}
.tlv-pill[data-tone=good]{background:color-mix(in srgb,var(--tlv-add) 15%,transparent);color:var(--tlv-add)}
.tlv-pill[data-tone=bad]{background:color-mix(in srgb,var(--tlv-del) 15%,transparent);color:var(--tlv-del)}
.tlv-pill-sub{opacity:.75;margin-left:2px}
.tlv-dim{color:var(--dsw-alias-label-tertiary)}
.tlv-grow{flex:1}
.tlv-empty{display:flex;align-items:center;gap:6px;padding:14px;color:var(--dsw-alias-label-tertiary);font-size:12.5px}
.tlv-empty.is-tight{padding:4px 0}
.tlv-caret{display:inline-block;width:2px;height:1.05em;margin-left:1px;vertical-align:-.15em;background:var(--tlv-live);border-radius:1px;animation:tlv-blink 1.05s steps(1) infinite}
.tlv-spin{display:inline-block;flex:none;width:10px;height:10px;border-radius:50%;border:1.5px solid color-mix(in srgb,currentColor 25%,transparent);border-top-color:currentColor;animation:tlv-rot .8s linear infinite}
.tlv-chip{flex:none;max-width:40%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;height:20px;line-height:20px;padding:0 8px;border-radius:10px;
  background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);color:var(--dsw-alias-label-secondary);font-family:var(--tlv-mono);font-size:11px}
.tlv-raw{white-space:pre-wrap;word-break:break-word;font-family:var(--tlv-mono);font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.tlv-raw.is-small{font-size:11px;line-height:16px;max-height:64px;overflow:hidden}
.tlv-raw.is-err,.tlv-sec-b.is-err{color:var(--tlv-del)}
.tlv-json{font-family:var(--tlv-mono);font-size:11.5px;line-height:17px;white-space:pre;color:var(--shiki-foreground,var(--dsw-alias-label-primary))}
.tlv-more{padding:4px 12px 2px;font-family:var(--tlv-mono);font-size:11px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
.tlv-json .tlv-more,.tlv-raw .tlv-more,.tlv-doc .tlv-more,.tlv-sres .tlv-more{padding-left:0}
.tlv-skel-bar{display:block;height:8px;margin:5px 0;border-radius:4px;
  background:linear-gradient(90deg,color-mix(in srgb,var(--dsw-alias-label-tertiary) 14%,transparent) 0%,color-mix(in srgb,var(--dsw-alias-label-tertiary) 30%,transparent) 50%,color-mix(in srgb,var(--dsw-alias-label-tertiary) 14%,transparent) 100%);
  background-size:200% 100%;animation:tlv-shine 1.3s linear infinite}
.tlv-skel-bar.is-tall{height:11px}
.tlv-sec{margin-top:8px}
.tlv-sec:first-child{margin-top:0}
.tlv-sec-h{display:flex;align-items:center;gap:8px;font-size:10.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-tertiary);margin-bottom:4px}
.tlv-sec-b{font-size:12.5px;line-height:19px;white-space:pre-wrap;word-break:break-word;color:var(--dsw-alias-label-secondary)}
.tlv-sec-b.is-clamp{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;font-family:var(--tlv-mono);font-size:11.5px;line-height:17px}

/* Terminal */
/* A matching terminal uses the host palette. Override tokens locally only when
   the user selects the opposite mode; the rest of the conversation is untouched. */
.tlv-tool-frame[data-term-theme=light]{
  --tlv-code-bg:#f6f8fa;--dsw-alias-bg-layer-1:white;--dsw-alias-label-primary:#1f2328;--dsw-alias-label-secondary:#59636e;--dsw-alias-label-tertiary:#616b75;--dsw-alias-label-error:#b42331;
  --dsw-alias-markdown-code-block-banner:#eef1f4;--dsw-alias-border-l1:#d6dce2;--dsw-alias-state-success-primary:#176739;--tlv-add:#176739;--tlv-del:#b42331;--tlv-live:#415bc0;
  --shiki-token-function:#0969ad;--shiki-token-keyword:#6942ac;--shiki-token-string:#15577a;--shiki-token-constant:#953800;--shiki-token-parameter:#804b1f;--shiki-token-punctuation:#535e68}
.tlv-tool-frame[data-term-theme=dark]{
  --tlv-code-bg:#181c21;--dsw-alias-bg-layer-1:#20252b;--dsw-alias-label-primary:#e4e9ef;--dsw-alias-label-secondary:#b9c2cb;--dsw-alias-label-tertiary:#99a4af;--dsw-alias-label-error:#ffa29c;
  --dsw-alias-markdown-code-block-banner:#20252b;--dsw-alias-border-l1:#414951;--dsw-alias-state-success-primary:#83cc9a;--tlv-add:#83cc9a;--tlv-del:#ffa29c;--tlv-live:#a6b6ff;
  --shiki-token-function:#9cc5fa;--shiki-token-keyword:#c3a7f7;--shiki-token-string:#a4d7dc;--shiki-token-constant:#ffc299;--shiki-token-parameter:#efbf99;--shiki-token-punctuation:#c1c9d0}
.tlv-tool-frame[data-term-theme=auto]{color-scheme:inherit}
.tlv-tool-frame[data-term-theme=light]{color-scheme:light}
.tlv-tool-frame[data-term-theme=dark]{color-scheme:dark;background-image:repeating-linear-gradient(to bottom,rgba(255,255,255,.018) 0 1px,transparent 1px 3px)}
.tlv-term{color:var(--tlv-term-fg);font-family:var(--tlv-mono);
  --tlv-term-bar:var(--dsw-alias-markdown-code-block-banner,var(--dsw-alias-bg-layer-1));--tlv-term-fg:var(--dsw-alias-label-primary);--tlv-term-muted:var(--dsw-alias-label-secondary);--tlv-term-subtle:var(--dsw-alias-label-tertiary);
  --tlv-term-error:var(--dsw-alias-label-error,var(--tlv-del));--tlv-term-accent:var(--tlv-live);--tlv-term-command:var(--shiki-token-keyword,var(--tlv-term-fg));--tlv-term-string:var(--shiki-token-string,var(--tlv-term-fg));--tlv-term-variable:var(--shiki-token-constant,var(--tlv-term-fg));--tlv-term-flag:var(--shiki-token-parameter,var(--tlv-term-fg));--tlv-term-operator:var(--shiki-token-punctuation,var(--tlv-term-fg));--tlv-term-prompt:var(--tlv-add);
  --tlv-term-rule:color-mix(in srgb,var(--tlv-term-fg) 14%,transparent);--tlv-term-ink-share:72%}
[data-term-theme=dark]>.tlv-term{--tlv-term-ink-share:92%}
.tlv-term-switch{margin-left:auto}
[data-term-theme=dark] .tlv-term-switch::before{background:color-mix(in srgb,var(--tlv-term-fg) 18%,var(--tlv-term-bar));box-shadow:none}
.tlv-term-switch.tlv-seg button{height:21px;padding:0 6px}
 .tlv-term-bar{display:flex;align-items:center;gap:10px;flex:none;height:28px;padding:0 8px 0 11px;background:var(--tlv-term-bar);border-bottom:1px solid var(--tlv-term-rule);font-size:11px;color:var(--tlv-term-muted)}
.tlv-dots{display:inline-flex;gap:6px;flex:none}
.tlv-dots i{display:block;width:10px;height:10px;border-radius:50%;background:#ff5f57}
.tlv-dots i:nth-child(2){background:#febc2e}.tlv-dots i:nth-child(3){background:#28c840}
.tlv-dots.is-soft i{opacity:.8}
.tlv-term-title{flex:1;min-width:0;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;letter-spacing:.02em}
.tlv-term .tlv-pill{background:color-mix(in srgb,var(--tlv-term-muted) 16%,transparent);color:var(--tlv-term-muted)}
.tlv-term .tlv-pill[data-tone=live]{background:color-mix(in srgb,var(--tlv-term-accent) 16%,transparent);color:var(--tlv-term-accent)}
.tlv-term .tlv-pill[data-tone=good]{background:color-mix(in srgb,var(--dsw-alias-state-success-primary,#1a7f37) 18%,transparent);color:var(--dsw-alias-state-success-primary,#1a7f37)}
.tlv-term .tlv-pill[data-tone=bad]{background:color-mix(in srgb,var(--tlv-term-error) 18%,transparent);color:var(--tlv-term-error)}
.tlv-term-body{position:relative;z-index:1;flex:1;overflow:auto;padding:8px 13px 10px;font-size:12px;line-height:18px;white-space:pre-wrap;word-break:break-word;color:var(--tlv-term-fg);scrollbar-color:color-mix(in srgb,var(--tlv-term-muted) 55%,transparent) transparent;scrollbar-width:thin}
.tlv-term-body::-webkit-scrollbar{width:9px;height:9px}.tlv-term-body::-webkit-scrollbar-track{background:transparent}.tlv-term-body::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--tlv-term-muted) 48%,transparent);border:3px solid transparent;border-radius:9px;background-clip:content-box}.tlv-term-body::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--tlv-term-muted) 72%,transparent);background-clip:content-box}
.tlv-term-line{min-height:18px}.tlv-term .tlv-dim{color:var(--tlv-term-subtle)}
.tlv-term .tlv-prompt{--tlv-term-tint:var(--tlv-term-prompt);font-weight:600}
.tlv-term .sh-cmd{--tlv-term-tint:var(--tlv-term-command);font-weight:600}.tlv-term .sh-str{--tlv-term-tint:var(--tlv-term-string)}.tlv-term .sh-var{--tlv-term-tint:var(--tlv-term-variable)}.tlv-term .sh-flag{--tlv-term-tint:var(--tlv-term-flag)}.tlv-term .sh-op{--tlv-term-tint:var(--tlv-term-operator)}
.tlv-term :is(.tlv-prompt,.sh-cmd,.sh-str,.sh-var,.sh-flag,.sh-op){color:color-mix(in srgb,var(--tlv-term-tint) var(--tlv-term-ink-share),var(--tlv-term-fg))}
.tlv-term-out{color:var(--tlv-term-muted);margin-top:2px}.tlv-term-out.is-err{color:var(--tlv-term-error)}
.tlv-term-end{margin-top:4px}.tlv-cursor{display:inline-block;width:7px;height:14px;margin-left:1px;vertical-align:-2px;background:var(--tlv-term-fg);animation:tlv-blink 1s steps(1) infinite}.tlv-term .tlv-spin{color:var(--tlv-term-accent);vertical-align:-1px}

/* Editor */
.tlv-ed.tlv-diff{background:var(--tlv-code-bg);box-shadow:inset 0 0 0 .5px var(--dsw-alias-border-l2)}
.tlv-ed-tabs{display:flex;align-items:stretch;flex:none;height:30px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);border-bottom:.5px solid var(--dsw-alias-border-l1)}
.tlv-ed-tab{position:relative;display:flex;align-items:center;gap:7px;max-width:60%;padding:0 14px 0 12px;background:var(--tlv-code-bg);border-right:.5px solid var(--dsw-alias-border-l1);font-size:12px}
.tlv-ed-tab::before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:var(--tlv-live)}
.tlv-ed-tab::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--tlv-code-bg)}
.tlv-ext{flex:none;width:8px;height:8px;border-radius:2px}
.tlv-ed-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.tlv-ed-name.is-pending{font-style:italic;font-weight:400;color:var(--dsw-alias-label-tertiary)}
.tlv-dirty{flex:none;width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-label-secondary);animation:tlv-breathe 1.1s ease-in-out infinite}
.tlv-ro{display:grid;place-items:center;color:var(--dsw-alias-label-tertiary)}
.tlv-ed-crumb{flex:1;min-width:0;display:block;align-self:center;padding:0 12px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;text-align:right;
  font-family:var(--tlv-mono);font-size:11px;color:var(--dsw-alias-label-tertiary)}
.tlv-ed-tabs.has-full-path{height:auto;min-height:30px;flex-wrap:wrap}
.has-full-path>.tlv-ed-tab{min-height:29px;min-width:0}
.has-full-path>.tlv-ed-crumb{flex:1 1 max-content;max-width:100%;padding-block:3px;line-height:1.4;overflow-x:auto;overflow-y:hidden;white-space:nowrap;overflow-wrap:normal;text-overflow:clip;text-align:start;user-select:text;scrollbar-width:thin}
.tlv-ed-code{flex:1;overflow:auto;padding:6px 0;font-family:var(--tlv-mono);font-size:12px;line-height:19px;color:var(--shiki-foreground,var(--dsw-alias-label-primary))}
.tlv-ed-code.tlv-raw{padding:8px 12px}
.tlv-ln{display:flex;min-width:max-content}
.tlv-ln-no{position:sticky;left:0;z-index:1;flex:none;width:46px;padding-right:14px;text-align:right;color:var(--dsw-alias-label-tertiary);opacity:.9;user-select:none;
  background:var(--tlv-code-bg);font-variant-numeric:tabular-nums}
.tlv-ln-tx{flex:1;padding-right:16px;white-space:pre}
.tlv-ln .tlv-skel-bar{flex:none;align-self:center;margin:0;max-width:420px}
.tlv-ln[data-active]{background:color-mix(in srgb,var(--tlv-live) 8%,transparent)}
.tlv-ln[data-active] .tlv-ln-no{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--tlv-live) 8%,var(--tlv-code-bg))}
.tlv-ed-status{display:flex;align-items:center;gap:14px;flex:none;height:22px;padding:0 10px;border-top:.5px solid var(--dsw-alias-border-l1);
  font-size:11px;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
.tlv-ed-status [data-tone=live]{color:var(--tlv-live);font-weight:500}
.tlv-ed-status [data-tone=good]{color:var(--tlv-add);font-weight:500}
.tlv-ed-status [data-tone=bad]{color:var(--tlv-del);font-weight:500}
.tk-k{color:var(--shiki-token-keyword)}.tk-s{color:var(--shiki-token-string)}.tk-c{color:var(--shiki-token-comment);font-style:italic}
.tk-n{color:var(--shiki-token-constant)}.tk-f{color:var(--shiki-token-function)}.tk-p{color:var(--shiki-token-punctuation)}.tk-l{color:var(--shiki-token-link)}

/* Diff */
.tlv-diff{container:tlv-diff / inline-size}
.tlv-diff-head{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:start;gap:6px;flex:none;min-height:30px;padding-right:6px;border-bottom:.5px solid var(--dsw-alias-border-l1);font-size:12px;
  background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent)}
.tlv-diff-meta{display:flex;align-items:center;flex-wrap:wrap;gap:0 6px;min-width:0}
.tlv-diff-meta>.tlv-ed-tab{min-width:0;min-height:29px}
.tlv-diff-head>.tlv-seg{align-self:start;margin-block:2px}
.tlv-diff-head>.tlv-ed-crumb{grid-column:1/-1;align-self:start;min-width:0}
@container tlv-diff (max-width:440px){
  .tlv-diff-head{gap:4px;padding-right:4px}
  .tlv-diff-meta .tlv-stat-bar{display:none}
  .tlv-diff-head .tlv-seg button{padding-inline:6px}
}
.tlv-stat{display:inline-flex;align-items:center;gap:6px;flex:none;font-family:var(--tlv-mono);font-size:11.5px;font-weight:600}
.tlv-stat-add{color:var(--tlv-add)}.tlv-stat-del{color:var(--tlv-del)}
.tlv-stat-bar{display:inline-flex;gap:1.5px}
.tlv-stat-bar i{display:block;width:7px;height:7px;border-radius:1.5px;background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 30%,transparent)}
.tlv-stat-bar i[data-k=a]{background:var(--tlv-add)}.tlv-stat-bar i[data-k=d]{background:var(--tlv-del)}
.tlv-diff-state{display:inline-flex;align-items:center;gap:5px;flex:none;margin-left:auto;font-size:11px;color:var(--dsw-alias-label-tertiary)}
.tlv-diff-state[data-tone=live]{color:var(--tlv-live)}.tlv-diff-state[data-tone=good]{color:var(--tlv-add)}.tlv-diff-state[data-tone=bad]{color:var(--tlv-del)}
/* Both mode controls have two equal cells. Move one highlight; keep the text and hit targets still. */
.tlv-seg{position:relative;isolation:isolate;display:inline-grid;grid-template-columns:repeat(2,1fr);flex:none;gap:2px;padding:2px;border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent)}
.tlv-seg::before{content:"";position:absolute;pointer-events:none;inset:2px auto 2px 2px;width:calc(50% - 3px);border-radius:6px;background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:0 0 0 .5px var(--dsw-alias-border-l2),0 1px 2px rgba(0,0,0,.08);transform:translateX(0)}
.tlv-seg:has(>button:last-child[aria-pressed=true])::before{transform:translateX(calc(100% + 2px))}
.tlv-term-switch{grid-template-columns:repeat(3,1fr);min-width:172px}
.tlv-term-switch::before{width:calc(33.333% - 3px)}
.tlv-term-switch:has(>button:nth-child(2)[aria-pressed=true])::before{transform:translateX(calc(100% + 2px))}
.tlv-term-switch:has(>button:nth-child(3)[aria-pressed=true])::before{transform:translateX(calc(200% + 4px))}
.tlv-seg button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:3px;height:22px;padding:0 10px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11.5px;white-space:nowrap;cursor:pointer}
.tlv-seg button:hover,.tlv-seg button[aria-pressed=true]{color:var(--dsw-alias-label-primary)}
.tlv-seg button[aria-pressed=true]{font-weight:500}
@media (prefers-reduced-motion:no-preference){
  .tlv-seg::before{transition:transform .26s cubic-bezier(.22,1,.36,1),scale .16s ease-out}
  .tlv-seg:has(>button:active)::before{scale:.96 .92}
  .tlv-seg button{transition:color .14s ease-out}
}
@media (forced-colors:active){.tlv-seg button[aria-pressed=true]{outline:1px solid Highlight;outline-offset:-2px}}
.tlv-diff-note{display:flex;align-items:center;gap:6px;flex:none;padding:4px 12px;font-size:11.5px;color:var(--tlv-live);background:color-mix(in srgb,var(--tlv-live) 7%,transparent)}
.tlv-diff-body{flex:1;overflow:auto;padding:4px 0 6px;font-family:var(--tlv-mono);font-size:12px;line-height:19px;color:var(--shiki-foreground,var(--dsw-alias-label-primary))}
.tlv-dr{display:grid;grid-template-columns:38px 38px 20px minmax(max-content,1fr);min-width:100%;width:max-content}
.tlv-dr-no{text-align:right;padding-right:6px;color:var(--dsw-alias-label-tertiary);opacity:.9;user-select:none;font-variant-numeric:tabular-nums}
.tlv-dr-sg{text-align:center;color:var(--dsw-alias-label-tertiary);user-select:none}
.tlv-dr-tx{white-space:pre;padding-right:16px}
.tlv-dr[data-t="+"],.tlv-sr[data-t="+"]{background:color-mix(in srgb,var(--tlv-add) 12%,transparent)}
.tlv-dr[data-t="-"],.tlv-sr[data-t="-"]{background:color-mix(in srgb,var(--tlv-del) 11%,transparent)}
.tlv-dr[data-t="+"] .tlv-dr-sg{color:var(--tlv-add);font-weight:700}.tlv-dr[data-t="-"] .tlv-dr-sg{color:var(--tlv-del);font-weight:700}
.tlv-dr[data-t="+"]{box-shadow:inset 2px 0 0 var(--tlv-add)}.tlv-dr[data-t="-"]{box-shadow:inset 2px 0 0 var(--tlv-del)}
.tlv-chg-add{background:color-mix(in srgb,var(--tlv-add) 32%,transparent);border-radius:2px}
.tlv-chg-del{background:color-mix(in srgb,var(--tlv-del) 30%,transparent);border-radius:2px;text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--tlv-del) 55%,transparent)}
.tlv-dgap{margin:3px 0;padding:1px 12px;background:color-mix(in srgb,var(--tlv-live) 7%,transparent);color:var(--dsw-alias-label-tertiary);font-size:11px;white-space:pre}
.tlv-dgap[data-file]{margin-top:6px;padding:3px 12px;font-weight:600;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent)}
.tlv-split-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch}
.tlv-split-row>:nth-child(2){border-left:.5px solid var(--dsw-alias-border-l2)}
.tlv-split-lines{min-width:0}
.tlv-sr{display:grid;grid-template-columns:min(38px,24%) minmax(0,1fr);min-width:0;min-height:1lh;align-items:stretch}
.tlv-sr .tlv-dr-tx{white-space:pre-wrap;overflow-wrap:anywhere;padding-inline:4px}
.tlv-sr[data-t=void]{background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-label-tertiary) 16%,transparent) 0 4px,transparent 4px 8px)}

/* Context injection */
.tlv-ctx{display:grid;grid-template-columns:var(--tlv-rail,124px) minmax(0,1fr);--tlv-ctx:#1b98a6;
  background:radial-gradient(130% 160% at 0% 50%,color-mix(in srgb,var(--tlv-ctx) 12%,transparent),transparent 58%),var(--dsw-alias-bg-layer-2,transparent);
  box-shadow:inset 0 0 0 .5px var(--dsw-alias-border-l2)}
body[data-ds-dark-theme] .tlv-ctx{--tlv-ctx:#3cc4d2}
.tlv-inject-svg{overflow:visible;color:var(--tlv-ctx)}
.tlv-inject-sheet{stroke:currentColor;stroke-width:1.4;fill:var(--dsw-alias-bg-layer-1,#fff)}
.tlv-inject-sheet.s3{opacity:.35}.tlv-inject-sheet.s2{opacity:.6}
.tlv-inject-sheet.s1{fill:color-mix(in srgb,var(--tlv-ctx) 10%,var(--dsw-alias-bg-layer-1,#fff))}
.tlv-inject-line{stroke:currentColor;stroke-width:2;stroke-linecap:round;opacity:.55;animation:tlv-ctxline 2.4s ease-in-out infinite}
.tlv-inject-arrow path{stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.tlv-inject-arrow{animation:tlv-ctxin 1.6s cubic-bezier(.3,.7,.3,1) infinite}
@keyframes tlv-ctxin{0%{transform:translateX(-7px);opacity:0}35%{opacity:1}70%,100%{transform:translateX(0);opacity:1}}
@keyframes tlv-ctxline{0%,100%{opacity:.25}50%{opacity:.8}}
.tlv-ctx-list{min-width:0;overflow:auto;padding:10px 14px 12px;display:flex;flex-direction:column;gap:8px}
.tlv-ctx-list.is-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));align-content:start}
.tlv-ctx-list.is-grid .tlv-ctx-head{flex-wrap:wrap;height:auto;row-gap:3px}
.tlv-ctx-list.is-grid .tlv-ctx-title{flex-basis:100%}
.tlv-ctx-list.is-grid .tlv-ctx-row{flex-direction:column;align-items:stretch;gap:0}
.tlv-ctx-list.is-grid .tlv-ctx-row>span{max-width:100%;white-space:nowrap}
.tlv-ctx-list.is-grid .tlv-ctx-row .tlv-ctx-desc{display:none}
.tlv-ctx-list.is-grid .tlv-ctx-act{display:none}
.tlv-ctx-list.is-grid [data-k=recall] .tlv-ctx-name{display:none}
.tlv-ctx-list.is-grid [data-k=recall] .tlv-ctx-desc{display:block}
.tlv-ctx-entry{border-radius:9px;padding:7px 10px 8px;background:var(--dsw-alias-bg-layer-1,transparent);box-shadow:0 0 0 .5px var(--dsw-alias-border-l2);--k:var(--tlv-ctx)}
.tlv-ctx-entry[data-k=instructions]{--k:#4d6bfe}.tlv-ctx-entry[data-k=catalog]{--k:#7c5cd6}.tlv-ctx-entry[data-k=skill]{--k:#7c5cd6}
.tlv-ctx-entry[data-k=recall]{--k:#c98a12}.tlv-ctx-entry[data-k=notice]{--k:#d1495b}.tlv-ctx-entry[data-k=relay]{--k:#2f9e5b}.tlv-ctx-entry[data-k=tools]{--k:#6b7a90}
.tlv-ctx-head{display:flex;align-items:center;gap:8px;min-width:0;height:20px}
.tlv-ctx-kind{flex:none;height:18px;line-height:18px;padding:0 7px;border-radius:9px;font-size:11px;font-weight:600;color:var(--k);background:color-mix(in srgb,var(--k) 13%,transparent)}
.tlv-ctx-title{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
.tlv-ctx-meta{flex:none;font-size:11px;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
.tlv-ctx-body{margin-top:5px;display:flex;flex-direction:column;gap:2px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.tlv-ctx-row{display:flex;align-items:baseline;gap:8px;min-width:0;white-space:nowrap;overflow:hidden}
.tlv-ctx-act{flex:none;font-size:11px;font-weight:600;color:var(--k)}
.tlv-ctx-act[data-a="ctx.removed"]{color:var(--tlv-del)}
.tlv-ctx-path,.tlv-ctx-name{min-width:0;overflow:hidden;text-overflow:ellipsis;font-family:var(--tlv-mono);font-size:11.5px;color:var(--dsw-alias-label-primary)}
.tlv-ctx-name{flex:none;max-width:42%}
.tlv-ctx-desc{min-width:0;overflow:hidden;text-overflow:ellipsis;color:var(--dsw-alias-label-tertiary)}
.tlv-ctx-tool{font-family:var(--tlv-mono);font-size:11.5px}
.tlv-ctx-tool[data-sign=add]{color:var(--tlv-add)}.tlv-ctx-tool[data-sign=del]{color:var(--tlv-del)}
.tlv-ctx-text{white-space:pre-wrap;word-break:break-word;font-size:12px;line-height:18px;max-height:max(calc(18px * 8),calc(var(--tlv-h) - 72px));overflow:hidden}
.tlv-ctx-entry:not(:only-child) .tlv-ctx-text{max-height:calc(18px * 3)}
.tlv-ctx-more{font-size:11px;color:var(--dsw-alias-label-tertiary)}

/* Think */
.tlv-think{display:grid;grid-template-columns:var(--tlv-rail,124px) minmax(0,1fr);
  background:radial-gradient(130% 160% at 0% 50%,color-mix(in srgb,var(--tlv-live) 13%,transparent),transparent 58%),var(--dsw-alias-bg-layer-2,transparent);
  box-shadow:inset 0 0 0 .5px var(--dsw-alias-border-l2)}
.tlv-think-art{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border-right:.5px solid var(--dsw-alias-border-l1)}
.tlv-brain-svg{color:var(--tlv-live);overflow:visible}
.tlv-brain-shell{fill:color-mix(in srgb,var(--tlv-live) 10%,transparent);stroke:currentColor;stroke-width:1.6;stroke-linejoin:round}
.tlv-brain-fold{fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;opacity:.55}
.tlv-syn{stroke:currentColor;stroke-width:.9;opacity:.18;stroke-dasharray:3 3}
.tlv-neuron{fill:currentColor;opacity:.45}
.tlv-brain-svg.is-live .tlv-syn{animation:tlv-syn 1.8s ease-in-out infinite}
.tlv-brain-svg.is-live .tlv-neuron{animation:tlv-fire 1.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.tlv-brain-svg.is-live{animation:tlv-float 3.2s ease-in-out infinite}
.tlv-quill{color:var(--tlv-live);animation:tlv-write 1.6s ease-in-out infinite}
.tlv-think-label{font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary)}
.tlv-shimmer{background:linear-gradient(90deg,var(--dsw-alias-label-secondary) 0%,var(--dsw-alias-label-primary) 40%,var(--tlv-live) 55%,var(--dsw-alias-label-secondary) 100%);
  background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:tlv-shine 2s linear infinite}
.tlv-think-count{font-size:11px;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
.tlv-think-text{position:relative;min-width:0;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;padding:12px 18px 14px 16px;
  -webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 46%);mask-image:linear-gradient(to bottom,transparent 0,#000 46%)}
.tlv-think-flow{font-size:13px;line-height:21px;white-space:pre-wrap;word-break:break-word}
.tlv-think-old{color:var(--dsw-alias-label-tertiary)}
.tlv-think-new{color:var(--dsw-alias-label-primary)}
.tlv-think-wait{display:flex;flex-direction:column;gap:2px;font-size:12px}
.tlv-think.is-wait{background:radial-gradient(130% 160% at 0% 50%,color-mix(in srgb,var(--dsw-alias-label-tertiary) 10%,transparent),transparent 58%),var(--dsw-alias-bg-layer-2,transparent)}
.tlv-think.is-wait .tlv-think-label{color:var(--dsw-alias-label-secondary);font-weight:600}
.tlv-think-text.is-wait{justify-content:center;-webkit-mask-image:none;mask-image:none;gap:4px}
.tlv-wait-msg{font-size:13.5px;font-weight:500;color:var(--dsw-alias-label-primary)}
.tlv-wait-sub{font-size:12px;line-height:18px}
.tlv-wait-art{position:relative;display:grid;place-items:center;width:64px;height:64px}
.tlv-wait-ring{position:absolute;inset:8px;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--dsw-alias-label-tertiary) 55%,transparent);animation:tlv-waitring 2.4s ease-out infinite}
.tlv-wait-ring.r2{animation-delay:1.2s}
.tlv-wait-dots{display:flex;gap:4px}
.tlv-wait-dots i{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-label-secondary);animation:tlv-waitdot 1.2s ease-in-out infinite}
.tlv-wait-dots i:nth-child(2){animation-delay:.15s}.tlv-wait-dots i:nth-child(3){animation-delay:.3s}
@keyframes tlv-waitring{0%{opacity:.7;transform:scale(.55)}100%{opacity:0;transform:scale(1.25)}}
@keyframes tlv-waitdot{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}

/* Search */
.tlv-sbar{display:flex;align-items:center;gap:8px;flex:none;height:34px;margin:10px 12px 6px;padding:0 6px 0 12px;border-radius:17px;
  background:var(--dsw-alias-bg-layer-1,transparent);box-shadow:0 0 0 .5px var(--dsw-alias-border-l2),0 1px 3px rgba(0,0,0,.05);color:var(--dsw-alias-label-tertiary)}
.tlv-sbar-q{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--tlv-mono);font-size:12.5px;color:var(--dsw-alias-label-primary)}
.tlv-sres{flex:1;overflow:auto;padding:2px 14px 10px;font-family:var(--tlv-mono);font-size:12px;line-height:20px;color:var(--dsw-alias-label-secondary)}
.tlv-sline{display:flex;align-items:center;gap:6px;white-space:pre;min-width:max-content}
.tlv-sline.is-file{color:var(--dsw-alias-label-primary);font-weight:500;margin-top:3px}
.tlv-hit{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary,#d4a72c) 34%,transparent);color:var(--dsw-alias-label-primary);border-radius:2px;padding:0 1px}

/* Web */
.tlv-web-bar{display:flex;align-items:center;gap:10px;flex:none;height:40px;padding:0 8px 0 11px;border-bottom:.5px solid var(--dsw-alias-border-l1);
  background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent)}
.tlv-addr{position:relative;display:flex;align-items:center;gap:7px;flex:1;min-width:0;height:26px;padding:0 12px;border-radius:13px;overflow:hidden;
  background:var(--dsw-alias-bg-layer-1,transparent);box-shadow:0 0 0 .5px var(--dsw-alias-border-l2);color:var(--dsw-alias-label-tertiary)}
.tlv-addr-url{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;color:var(--dsw-alias-label-tertiary)}
.tlv-addr-url b{font-weight:500;color:var(--dsw-alias-label-primary)}
.tlv-addr-url.is-q{color:var(--dsw-alias-label-primary)}
.tlv-addr-load{position:absolute;left:0;bottom:0;height:2px;width:40%;background:var(--tlv-live);border-radius:1px;animation:tlv-load 1.2s ease-in-out infinite}
.tlv-web-body{flex:1;overflow:auto;padding:4px 14px 10px}
.tlv-res{padding:7px 0;border-bottom:.5px solid var(--dsw-alias-border-l1)}
.tlv-res:last-child{border-bottom:0}
.tlv-res-host{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--dsw-alias-label-tertiary)}
.tlv-fav{display:grid;place-items:center;width:15px;height:15px;border-radius:4px;background:color-mix(in srgb,var(--tlv-live) 16%,transparent);color:var(--tlv-live);font-size:9px;font-weight:700}
.tlv-res-title{margin-top:2px;font-size:13px;font-weight:500;color:var(--dsw-alias-link,var(--tlv-live));overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tlv-res-snip{margin-top:1px;font-size:12px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tlv-doc{padding-top:6px;font-size:12.5px;line-height:20px;white-space:pre-wrap;word-break:break-word;color:var(--dsw-alias-label-secondary)}

/* Agent */
.tlv-agent{display:grid;grid-template-columns:var(--tlv-rail,138px) minmax(0,1fr);
  background:radial-gradient(120% 150% at 0% 50%,color-mix(in srgb,#7c5cd6 12%,transparent),transparent 55%),var(--dsw-alias-bg-layer-2,transparent)}
.tlv-agent-side{min-width:0;min-height:0;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:6px;border-right:.5px solid var(--dsw-alias-border-l1);padding:8px}
.tlv-agent-side .tlv-pill{max-width:100%;height:auto;min-height:20px;white-space:normal;flex-wrap:wrap;justify-content:center;overflow-wrap:anywhere}
.tlv-agent-main .tlv-thread-h{text-transform:none;overflow-wrap:anywhere}
.tlv-agent-glyph{overflow:visible}
.tlv-ag-core{fill:url(#tlvAgCore);filter:drop-shadow(0 3px 6px rgba(76,51,168,.35))}
.tlv-ag-track{fill:none;stroke:color-mix(in srgb,#7c5cd6 30%,transparent);stroke-width:1;stroke-dasharray:2 3}
.tlv-ag-arc{fill:none;stroke:url(#tlvAgArc);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:46 160;transform-origin:48px 48px;opacity:0}
.tlv-ag-pulse{fill:none;stroke:#7c5cd6;stroke-width:1.4;opacity:0;transform-origin:48px 48px}
.tlv-ag-sat circle{fill:#a58bff}
.tlv-ag-sat{transform-origin:48px 48px}
.tlv-ag-eye{transform-box:fill-box;transform-origin:center}
.tlv-ag-badge circle{fill:var(--tlv-add)}.tlv-ag-badge.is-bad circle{fill:var(--tlv-del)}
.tlv-ag-badge{animation:tlv-pop .3s cubic-bezier(.2,.8,.2,1)}
.tlv-agent-glyph.is-live .tlv-ag-arc,.tlv-agent-glyph.is-bg .tlv-ag-arc{opacity:1;animation:tlv-rot 1.3s linear infinite}
.tlv-agent-glyph.is-bg .tlv-ag-arc{animation-duration:3.2s}
.tlv-agent-glyph.is-live .tlv-ag-pulse,.tlv-agent-glyph.is-bg .tlv-ag-pulse{animation:tlv-agpulse 2.2s ease-out infinite}
.tlv-agent-glyph.is-live .tlv-ag-sat,.tlv-agent-glyph.is-bg .tlv-ag-sat{animation:tlv-rot 2.8s linear infinite}
.tlv-agent-glyph.is-live .tlv-ag-sat.s2,.tlv-agent-glyph.is-bg .tlv-ag-sat.s2{animation-duration:4.6s;animation-direction:reverse}
.tlv-agent-glyph .tlv-ag-eye{animation:tlv-blinkeye 4s ease-in-out infinite}
.tlv-agent-name{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--tlv-mono);font-size:11px;color:#7c5cd6;font-weight:600}
.tlv-bg-dot{width:6px;height:6px;border-radius:50%;background:currentColor;animation:tlv-breathe 1.4s ease-in-out infinite}
.tlv-agent-main{min-width:0;overflow:auto;padding:10px 14px 12px}
.tlv-agent-head{display:flex;align-items:baseline;gap:10px;margin-bottom:8px}
.tlv-agent-desc{flex:1;min-width:0;font-size:14px;font-weight:650;line-height:20px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tlv-agent-len{flex:none;font-size:11px;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
.tlv-thread{position:relative;padding-left:14px}
.tlv-thread+.tlv-thread{margin-top:8px}
.tlv-thread::before{content:"";position:absolute;left:3px;top:14px;bottom:2px;width:1.5px;border-radius:1px;background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 25%,transparent)}
.tlv-thread-h{display:flex;align-items:center;gap:6px;margin-left:-14px;font-size:10.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-tertiary);line-height:16px}
.tlv-thread-dot{width:8px;height:8px;border-radius:50%;box-shadow:0 0 0 2px var(--dsw-alias-bg-layer-2,#fff)}
.tlv-thread-dot.is-out{background:#7c5cd6}.tlv-thread-dot.is-in{background:var(--tlv-add)}
.tlv-thread-n{margin-left:auto;font-family:var(--tlv-mono);font-size:10px;color:var(--dsw-alias-label-tertiary);letter-spacing:0;text-transform:none}
.tlv-msg{position:relative;margin-top:4px;padding:8px 11px;border-radius:4px 10px 10px 10px;font-size:12.5px;line-height:19px;white-space:pre-wrap;word-break:break-word;color:var(--dsw-alias-label-secondary);
  background:var(--dsw-alias-bg-layer-1,transparent);box-shadow:0 0 0 .5px var(--dsw-alias-border-l2)}
.tlv-msg.is-out{box-shadow:0 0 0 .5px color-mix(in srgb,#7c5cd6 35%,transparent);background:color-mix(in srgb,#7c5cd6 6%,var(--dsw-alias-bg-layer-1,transparent))}
.tlv-msg.is-in{box-shadow:0 0 0 .5px color-mix(in srgb,var(--tlv-add) 35%,transparent)}
.tlv-msg.is-err{color:var(--tlv-del);box-shadow:0 0 0 .5px color-mix(in srgb,var(--tlv-del) 45%,transparent)}
.tlv-msg-b{overflow-wrap:anywhere}
.tlv-msg-more{display:inline-block;margin-top:4px;padding:1px 7px;border-radius:9px;font-size:10.5px;line-height:15px;
  background:color-mix(in srgb,var(--dsw-alias-label-primary) 12%,var(--dsw-alias-bg-layer-1,#fff));color:var(--dsw-alias-label-secondary);
  box-shadow:0 0 0 .5px var(--dsw-alias-border-l2)}
@keyframes tlv-agpulse{0%{opacity:.55;transform:scale(.9)}100%{opacity:0;transform:scale(2.1)}}
@keyframes tlv-blinkeye{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}

/* Todo */
.tlv-todo-head{display:flex;align-items:center;gap:10px;flex:none;height:38px;padding:0 10px 0 14px;border-bottom:.5px solid var(--dsw-alias-border-l1)}
.tlv-todo-ring{--p:0;width:18px;height:18px;border-radius:50%;flex:none;
  background:conic-gradient(var(--tlv-add) calc(var(--p)*1%),color-mix(in srgb,var(--dsw-alias-label-tertiary) 22%,transparent) 0);
  -webkit-mask:radial-gradient(circle,transparent 5px,#000 5.5px);mask:radial-gradient(circle,transparent 5px,#000 5.5px)}
.tlv-todo-count{font-family:var(--tlv-mono);font-size:12px;font-weight:600}
.tlv-todo-list{flex:1;overflow:auto;padding:6px 14px 10px}
.tlv-todo-row{display:flex;align-items:flex-start;gap:10px;padding:4px 0;font-size:13px;line-height:19px;color:var(--dsw-alias-label-primary)}
.tlv-check{flex:none;display:grid;place-items:center;width:15px;height:15px;margin-top:2px;border-radius:4px;box-shadow:inset 0 0 0 1.3px var(--dsw-alias-label-tertiary);color:#fff}
.tlv-todo-row[data-s=completed] .tlv-check{background:var(--tlv-add);box-shadow:none}
.tlv-todo-row[data-s=completed] .tlv-todo-tx{color:var(--dsw-alias-label-tertiary);text-decoration:line-through}
.tlv-todo-row[data-s=in_progress] .tlv-check{box-shadow:inset 0 0 0 1.5px var(--tlv-live);background:radial-gradient(circle,var(--tlv-live) 0 3px,transparent 3.5px)}
.tlv-todo-row[data-s=in_progress] .tlv-todo-tx{font-weight:500}

/* Questions & files */
.tlv-q-head{display:flex;align-items:center;gap:8px;flex:none;height:38px;padding:0 10px 0 14px;border-bottom:.5px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary)}
.tlv-q-title{font-weight:600;font-size:13px;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tlv-file-grid{flex:1;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(210px,100%),1fr));gap:8px;padding:10px 12px;align-content:start}
.tlv-file{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:9px;background:var(--dsw-alias-bg-layer-1,transparent);box-shadow:0 0 0 .5px var(--dsw-alias-border-l2)}
.tlv-file-badge{flex:none;display:grid;place-items:center;width:34px;height:40px;border-radius:5px 9px 5px 5px;color:#fff;font-size:9px;font-weight:700;letter-spacing:.04em}
.tlv-file-meta{min-width:0}
.tlv-file-name{font-size:12.5px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tlv-file-desc{font-size:11.5px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* Image */
.tlv-image{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:0}
.tlv-photo{position:relative;margin:10px 0 10px 10px;border-radius:8px;display:grid;place-items:center;overflow:hidden;cursor:zoom-in;
  background-color:var(--dsw-alias-bg-layer-1,#fff);background-image:linear-gradient(45deg,color-mix(in srgb,var(--dsw-alias-label-tertiary) 10%,transparent) 25%,transparent 25%,transparent 75%,color-mix(in srgb,var(--dsw-alias-label-tertiary) 10%,transparent) 75%),
  linear-gradient(45deg,color-mix(in srgb,var(--dsw-alias-label-tertiary) 10%,transparent) 25%,transparent 25%,transparent 75%,color-mix(in srgb,var(--dsw-alias-label-tertiary) 10%,transparent) 75%);
  background-size:16px 16px;background-position:0 0,8px 8px;box-shadow:0 0 0 .5px var(--dsw-alias-border-l2)}
.tlv-photo-art{color:#1b98a6}
.tlv-photo-img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .25s ease,transform .3s cubic-bezier(.2,.8,.2,1)}
.tlv-photo-img[data-ready]{opacity:1}
.tlv-photo.has-img:hover .tlv-photo-img{transform:scale(1.03)}
.tlv-photo.is-loading::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,color-mix(in srgb,var(--dsw-alias-bg-layer-1,#fff) 70%,transparent) 50%,transparent 70%);background-size:200% 100%;animation:tlv-shine 1.4s linear infinite}
.tlv-photo-tag{position:absolute;left:6px;top:6px;padding:1px 6px;border-radius:4px;background:#d1495b;color:#fff;font-family:var(--tlv-mono);font-size:10px;font-weight:700;letter-spacing:.06em}
.tlv-photo-hint{position:absolute;right:6px;bottom:6px;padding:2px 7px;border-radius:4px;background:rgba(0,0,0,.55);color:#fff;font-size:10.5px;opacity:0;transition:opacity .2s}
.tlv-photo.has-img:hover .tlv-photo-hint{opacity:1}
.tlv-image-meta{display:flex;flex-direction:column;justify-content:safe center;overflow:auto;gap:7px;min-width:0;min-height:0;padding:8px 12px}
.tlv-image-title{display:flex;align-items:center;gap:9px;min-width:0}
.tlv-image-id{flex:1;min-width:0}
.tlv-file-badge.is-sm{width:26px;height:30px;font-size:8.5px}
.tlv-specs{display:grid;grid-template-columns:1fr 1fr;gap:5px}
.tlv-spec{min-width:0;padding:4px 8px 5px;border-radius:7px;background:var(--dsw-alias-bg-layer-1,transparent);box-shadow:0 0 0 .5px var(--dsw-alias-border-l2)}
.tlv-spec-l{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-tertiary);line-height:14px}
.tlv-spec-v{font-family:var(--tlv-mono);font-size:12.5px;font-weight:600;line-height:18px;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tlv-spec-s{margin-left:6px;font-family:inherit;font-size:10.5px;font-weight:400;color:var(--dsw-alias-label-tertiary)}
.tlv-palette{display:flex;flex-direction:column;gap:3px}
.tlv-swatches{display:flex;gap:3px;height:14px}
.tlv-swatch{flex-basis:0;min-width:8px;border-radius:3px;box-shadow:inset 0 0 0 .5px rgba(0,0,0,.18)}
.tlv-swatches.is-empty .tlv-skel-bar{width:100%;height:14px;margin:0}
.tlv-swatches.is-none{align-items:center;font-size:11px;color:var(--dsw-alias-label-tertiary)}
/* Hover preview: a centred lightbox that never takes pointer events. */
.tlv-zoom-layer{position:fixed;inset:0;z-index:2147483000;pointer-events:none;display:grid;place-items:center;
  background:rgba(12,14,20,.42);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);animation:tlv-fade .16s ease-out}
.tlv-zoom{margin:0;display:flex;flex-direction:column;align-items:center;gap:10px;animation:tlv-pop .2s cubic-bezier(.2,.8,.2,1)}
.tlv-zoom-frame{border-radius:12px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.14),0 24px 64px rgba(0,0,0,.45);
  background:#fff;background-image:linear-gradient(45deg,#eceef2 25%,transparent 25%,transparent 75%,#eceef2 75%),linear-gradient(45deg,#eceef2 25%,transparent 25%,transparent 75%,#eceef2 75%);
  background-size:16px 16px;background-position:0 0,8px 8px}
.tlv-zoom-frame img{display:block;width:100%;height:100%;object-fit:contain}
.tlv-zoom-cap{display:flex;align-items:center;gap:10px;padding:5px 12px;border-radius:999px;background:rgba(20,22,28,.72);color:#fff;font-size:12px}
.tlv-zoom-cap b{font-weight:600}
.tlv-zoom-cap span{opacity:.75;font-variant-numeric:tabular-nums}
.tlv-photo.is-zoomed{box-shadow:0 0 0 2px var(--tlv-live)}
@keyframes tlv-pop{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}
@keyframes tlv-fade{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.tlv-zoom-layer,.tlv-zoom{animation:none}}

/* Inspector card */
.tlv-card-side .tlv-pill{max-width:100%;height:auto;min-height:20px;padding:3px 5px;justify-content:center;flex-wrap:wrap;white-space:normal;overflow-wrap:anywhere}
.tlv-card-side{min-width:0;min-height:0;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px 8px;text-align:center;background:transparent;
  border-right:.5px solid var(--dsw-alias-border-l1)}
.tlv-card-side .tlv-think-label{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tlv-card-top{display:flex;align-items:center;gap:12px;flex:none}
@container (max-width:540px){
  .tlv-tool-frame,.tlv-card,.tlv-think,.tlv-ctx,.tlv-agent{grid-template-columns:minmax(0,1fr)}
  .tlv-card-side,.tlv-think-art,.tlv-agent-side,.tlv-rail-lane{display:none}
}
/* The rail tile only reserves space for its particle canvas or fallback glyph. */
.tlv-tile{position:relative;flex:none;display:grid;place-items:center;width:min(100%,var(--rail-art-size));aspect-ratio:1;color:var(--rail-ink)}

.tlv-card-side[data-rail]{--rail-hue:var(--tlv-acc);--rail-ink:color-mix(in srgb,var(--rail-hue) 76%,var(--dsw-alias-label-primary,#18222c));
  --rail-art-size:clamp(48px,calc(var(--tlv-h) - 76px),76px);background:transparent;justify-content:safe center}
body[data-ds-dark-theme] .tlv-card-side[data-rail]{--rail-ink:color-mix(in srgb,var(--rail-hue) 54%,var(--dsw-alias-label-primary,#eef1f4))}
.tlv-card-side[data-rail=terminal],.tlv-card-side[data-rail=todo]{--rail-hue:#288467}
.tlv-card-side[data-rail=read],.tlv-card-side[data-rail=image]{--rail-hue:#197d86}
.tlv-card-side[data-rail=diff]{--rail-hue:#b77b16}
.tlv-card-side[data-rail=search]{--rail-hue:#8257a6}
.tlv-card-side[data-rail=write],.tlv-card-side[data-rail=globe]{--rail-hue:#356ea7}
.tlv-card-side[data-rail] .tlv-tile > svg{width:84%;height:84%}
.tlv-card-side[data-rail] .tlv-tile > svg path{vector-effect:non-scaling-stroke;stroke-width:2.2px}
@media (prefers-reduced-motion:no-preference){
  /* A single quiet beat per icon; the status text and layout never move. */
  .tlv-card-side[data-rail] .tlv-tile:not(.is-live) .tlv-ico{animation:tlv-rail-land .32s ease-out both}
  .tlv-card-side:where([data-rail]:not([data-rail=terminal])) .tlv-tile.is-live .tlv-ico{animation:tlv-rail-beat 2.4s ease-in-out infinite}
  .tlv-card-side:is([data-rail=read],[data-rail=write],[data-rail=todo],[data-rail=globe]) .tlv-tile.is-live .tlv-ico{animation:none}
  .tlv-card-side[data-rail=read] .is-live path:last-child{animation:tlv-rail-look 2.2s ease-in-out infinite}
  .tlv-card-side[data-rail=write] .is-live path:last-child{animation:tlv-rail-pen 1.8s ease-in-out infinite}
  .tlv-card-side[data-rail=todo] .is-live path:nth-child(odd){animation:tlv-rail-check 2.2s ease-in-out infinite}
  .tlv-card-side[data-rail=todo] .is-live path:nth-child(3){animation-delay:.25s}
  .tlv-card-side[data-rail=globe] .is-live path:nth-child(n+3){transform-origin:8px 8px;animation:tlv-rail-meridian 2.8s ease-in-out infinite}
  .tlv-card-side[data-rail=diff] .tlv-tile.is-live .tlv-ico{animation:none}
  .tlv-card-side[data-rail=diff] .is-live path{animation:tlv-diff-mark 1.6s ease-in-out infinite alternate}
  .tlv-card-side[data-rail=diff] .is-live path:nth-child(n+3){animation-direction:alternate-reverse}
  .tlv-card-side[data-rail=search] .tlv-tile.is-live .tlv-ico{animation:tlv-rail-search 2.4s ease-in-out infinite}
}
@keyframes tlv-diff-mark{0%,15%{opacity:.4;transform:translateY(1px)}85%,100%{opacity:1;transform:none}}
@keyframes tlv-rail-look{0%,75%,100%{transform:translateX(0)}25%{transform:translateX(-1.6px)}50%{transform:translateX(1.6px)}}
@keyframes tlv-rail-pen{0%,70%,100%{transform:none}25%{transform:translate(-1.2px,1px)}48%{transform:translate(1px,-1.4px)}}
@keyframes tlv-rail-check{0%,20%{opacity:.42;transform:translateX(-.8px)}55%,100%{opacity:1;transform:none}}
@keyframes tlv-rail-meridian{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.48)}}
@keyframes tlv-rail-search{0%,75%,100%{transform:none}25%{transform:translate(2px,-1.5px)}50%{transform:translate(-1px,1.5px)}}
@keyframes tlv-rail-beat{0%,70%,100%{transform:none;opacity:1}35%{transform:translateY(-1.5px);opacity:.75}}
    .tlv-root .tlv-particle-native,.tlv-root [data-particle-native]{display:none!important}
.tlv-root .tlv-particles{display:block;width:min(100%,var(--rail-art-size,clamp(48px,calc(var(--tlv-h) - 76px),76px)));height:auto;aspect-ratio:1;flex:none;pointer-events:none}
.tlv-card-side .tlv-tile>.tlv-particles{width:100%;height:100%}
@keyframes tlv-rail-land{from{transform:translateY(-2px);opacity:.65}to{transform:none;opacity:1}}
.tlv-card-id{flex:1;min-width:0}
.tlv-card-kicker{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:600;letter-spacing:.04em;color:var(--tlv-acc)}
.tlv-card-tool{font-family:var(--tlv-mono);font-weight:400;letter-spacing:0;color:var(--dsw-alias-label-tertiary)}
.tlv-card-primary{margin-top:2px;font-size:14px;font-weight:600;line-height:20px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tlv-chips{display:flex;flex-wrap:wrap;gap:5px;flex:none;margin-top:10px;max-height:52px;overflow:hidden}
.tlv-kchip{display:inline-flex;align-items:center;gap:5px;max-width:260px;height:21px;padding:0 8px;border-radius:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;
  background:var(--dsw-alias-bg-layer-1,transparent);box-shadow:0 0 0 .5px var(--dsw-alias-border-l2);font-family:var(--tlv-mono);font-size:11px;color:var(--dsw-alias-label-primary)}
.tlv-kchip b{font-weight:400;color:var(--dsw-alias-label-tertiary)}
.tlv-card-body{flex:0 0 auto;min-height:0;margin-top:10px;border-top:.5px solid var(--dsw-alias-border-l1);padding-top:8px}

@keyframes tlv-sweep{0%{transform:translateX(-120%) rotate(18deg)}60%,100%{transform:translateX(320%) rotate(18deg)}}
@keyframes tlv-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@keyframes tlv-breathe{0%,100%{opacity:1}50%{opacity:.45}}
@keyframes tlv-blink{0%,49%{opacity:1}50%,100%{opacity:0}}
@keyframes tlv-rot{to{transform:rotate(360deg)}}
@keyframes tlv-shine{from{background-position:200% 0}to{background-position:-50% 0}}
@keyframes tlv-load{0%{transform:translateX(-100%)}100%{transform:translateX(260%)}}
@keyframes tlv-fire{0%,100%{opacity:.35;transform:scale(1)}40%{opacity:1;transform:scale(1.7)}}
@keyframes tlv-syn{0%,100%{opacity:.14;stroke-dashoffset:0}50%{opacity:.7;stroke-dashoffset:-6}}
@keyframes tlv-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes tlv-write{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(3px,1px) rotate(-6deg)}}
@media (prefers-reduced-motion:reduce){.tlv-root,.tlv-root *,.tlv-root *::before,.tlv-root *::after{animation-duration:0s!important;animation-iteration-count:1!important;transition:none!important}}
@media (forced-colors:active){.tlv-shimmer{background:none;color:CanvasText}}
@media (max-width:640px){.tlv-track{display:none}}
@container (max-width:640px){
   .tlv-card-side{padding:4px;gap:3px;justify-content:safe center}
   .tlv-tool-main.tlv-image{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(88px,calc(var(--tlv-h) * .65)) auto;overflow:auto}
   .tlv-image .tlv-photo{margin:6px 8px 2px}
   .tlv-image .tlv-image-meta{overflow:visible}
   .tlv-ed-status{overflow-x:auto;white-space:nowrap}
   .tlv-sbar .tlv-chip{max-width:22%}
 }
`;

    // ==================================================================
    // Transcript-follow guard helpers
    // ==================================================================
    function canScroll(el, axis) {
      const s = window.getComputedStyle(el);
      const ov = axis === 'x' ? s.overflowX : s.overflowY;
      if (ov !== 'auto' && ov !== 'scroll') return false;
      return axis === 'x' ? el.scrollWidth > el.clientWidth + 1 : el.scrollHeight > el.clientHeight + 1;
    }
    // Nearest pane inside the dock that can scroll at all.
    function scrollablePaneOf(target) {
      if (!(target instanceof Element)) return null;
      const root = target.closest('.tlv-root');
      if (!root) return null;
      for (let el = target; el && el !== root.parentElement; el = el.parentElement) {
        if (canScroll(el, 'y') || canScroll(el, 'x')) return el;
        if (el === root) break;
      }
      return null;
    }
    // Nearest pane inside the dock that will actually move for this wheel delta.
    function absorbingPane(target, dx, dy) {
      if (!(target instanceof Element)) return null;
      const root = target.closest('.tlv-root');
      if (!root) return null;
      const vertical = Math.abs(dy) >= Math.abs(dx);
      for (let el = target; el; el = el.parentElement) {
        if (vertical && canScroll(el, 'y')) {
          const atTop = el.scrollTop <= 0;
          const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
          if ((dy < 0 && !atTop) || (dy > 0 && !atEnd)) return el;
        }
        if (!vertical && canScroll(el, 'x')) {
          const atStart = el.scrollLeft <= 0;
          const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
          if ((dx < 0 && !atStart) || (dx > 0 && !atEnd)) return el;
        }
        if (el === root) break;
      }
      return null;
    }

    if (typeof window !== 'undefined' && window.__TLV_TEST__) {
      window.__TLV_TEST__.api = { buildModel, diffLines, hunkify, markPairs, splitRows, parsePatch, familyOf, describe, parseLinks, makeT, statusOf, shellExit, langOf, headLines, tailLines, clipText, parseReadResult, fmtDur, ICONS, normalizeTermTheme, shouldSnapLive, LiveDock, Stage, CSS };
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        localeSvc = ctx.locale;
        // Resolved on use, not at apply time: with few bundles installed this
        // plugin can apply before the conversation UI service is published.
        uiConversationSvc = {
          get svc() { try { return ctx.get('uiConversation') || null; } catch { return null; } },
          peekImageUrl(sessionId, attachment) { const s = this.svc; return s ? s.peekImageUrl(sessionId, attachment) : undefined; },
          imageUrl(sessionId, attachment) { const s = this.svc; return s ? s.imageUrl(sessionId, attachment) : Promise.reject(new Error('uiConversation unavailable')); },
        };
        ctx.effect(() => {
          const off = ctx.locale.register(NS, { zh: ZH, en: EN });
          const el = document.createElement('style');
          el.setAttribute('data-dsh-toolcast', '');
          el.textContent = CSS;
          document.head.appendChild(el);
          return () => { try { off(); } catch { /* already gone */ } el.remove(); };
        }, 'dsh-toolcast: styles and locale');
        ctx.effect(() => () => { localeSvc = null; uiConversationSvc = null; sawRunning.clear(); revealed.clear(); hlCache.clear(); rawCache.clear(); }, 'dsh-toolcast: reset');
        // The Chat transcript treats any wheel or touch gesture inside its
        // scroller as "the reader took over" and stops following the newest
        // message. A gesture that scrolls one of this dock's own panes (terminal
        // output, diff, editor...) is not reading the transcript, so it is kept
        // from reaching that capture listener. Gestures the dock cannot absorb
        // still reach the transcript and scroll it as usual.
        ctx.effect(() => {
          const onWheel = (e) => {
            const pane = absorbingPane(e.target, e.deltaX, e.deltaY);
            if (pane) e.stopPropagation();
          };
          const onTouch = (e) => {
            if (scrollablePaneOf(e.target)) e.stopPropagation();
          };
          window.addEventListener('wheel', onWheel, { capture: true, passive: true });
          window.addEventListener('touchstart', onTouch, { capture: true, passive: true });
          return () => {
            window.removeEventListener('wheel', onWheel, { capture: true });
            window.removeEventListener('touchstart', onTouch, { capture: true });
          };
        }, 'dsh-toolcast: keep transcript following');
        ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({
          name: 'conversation.input.dock', id: 'dsh-toolcast', order: 20, locale: NS,
        }, LiveDock));
      },
    };
  },
});
