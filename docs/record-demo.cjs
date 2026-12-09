// Development-only capture. See docs/README.md; no dependencies are shipped with the plugin.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const repo = path.resolve(__dirname, '..');
const modules = process.env.TOOLCAST_CAPTURE_MODULES;
const styleDir = process.env.TOOLCAST_THEME_STYLES;
if (!modules || !styleDir) throw Error('Set TOOLCAST_CAPTURE_MODULES and TOOLCAST_THEME_STYLES (see docs/README.md)');
const { chromium } = require(require.resolve('playwright', { paths: [path.dirname(modules)] }));
const frames = fs.mkdtempSync(path.join(os.tmpdir(), 'toolcast-frames-'));
const shots = path.join(repo, 'docs/screenshots'), media = path.join(repo, 'docs/media');
const body = fs.readFileSync(path.join(repo, 'client.js'), 'utf8');
const digest = crypto.createHash('sha256').update(body).digest('hex');
const version = require('../package.json').version;
const fps = 16;
const chapters = [
  ['read','读取源文件','read'], ['context','载入项目上下文','inject'], ['think','梳理折扣边界','brain'],
  ['todo','规划实现与验收','todo'], ['search','定位折扣函数','search'], ['diff','统一 / 并排对比','diff'],
  ['editor','写入边界测试','write'], ['terminal','执行单元测试','terminal'], ['terminal-dark','切换终端配色','terminal'],
  ['web-search','浏览资料索引','globe'], ['web-fetch','阅读参考文档','globe'], ['image','检查生成的色卡','image'],
  ['image-hover','悬停查看原图','image'], ['subagent','委派视觉复核','agent-active'], ['agent-incoming','收到复核反馈','agent-incoming'],
  ['agent-failed','识别失败通知','agent-failed'], ['agent-done','确认复核完成','agent-done'], ['reply','整理交付摘要','quill']
];
const escapeHtml = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;');
async function main() {
 const browser = await chromium.launch({channel:process.env.TOOLCAST_BROWSER_CHANNEL || undefined,headless:true});
 try {
  const p=await browser.newPage({viewport:{width:1024,height:400},deviceScaleFactor:1,reducedMotion:'no-preference',locale:'zh-CN'});
  const errors=[]; p.on('pageerror', e=>errors.push(e.message));
  await p.route('http://toolcast.invalid/', r=>r.fulfill({contentType:'text/html; charset=utf-8',body:`<!doctype html><html lang="zh"><meta charset="utf-8"><title>Toolcast showcase</title><style>*{box-sizing:border-box}html,body{margin:0;height:100%}body{font:14px/1.45 system-ui,'Microsoft YaHei UI',sans-serif;background:#edf1f4;color:#28343b;padding:0 28px}header{height:60px;display:flex;gap:12px;align-items:center}strong{font:650 19px ui-monospace,Consolas,monospace}header span{color:#5f6e75;font-size:12px}#chapter{margin-left:auto;color:#215e59;font-weight:600}main{--dsh-composer-card-max-width:968px}footer{height:35px;display:flex;align-items:center;justify-content:space-between;color:#58646b;font:12px/1.4 system-ui,sans-serif}#counter{font-family:Consolas,monospace}body[data-ds-dark-theme]{background:#202429;color:#ecf2f1}body[data-ds-dark-theme] :is(header span,footer){color:#b6c3c7}body[data-ds-dark-theme] #chapter{color:#87dcc7}</style><header><strong>dsh-toolcast</strong><span>v${escapeHtml(version)}</span><span id="chapter"></span></header><main id="mount"></main><footer><span>示例回放 · 阶梯折扣与色卡复核</span><span id="counter"></span></footer></html>`}));
  await p.goto('http://toolcast.invalid/');
  for(const file of ['design-platform.css','shiki.css'])await p.addStyleTag({path:path.join(styleDir,file)});
  for(const file of ['react/umd/react.production.min.js','react-dom/umd/react-dom.production.min.js'])await p.addScriptTag({path:path.join(modules,file)});
  await p.evaluate(()=>{window.__TLV_TEST__={};window.__ModuleLoader__={load(m){window.toolcast=m.factory(n=>n==='react'?React:n==='react-dom'?ReactDOM:null)}}});
  await p.addScriptTag({content:body});
  await p.clock.install({time:new Date('2026-12-08T08:00:00Z')});
  await p.clock.pauseAt(new Date('2026-12-08T08:00:01Z'));
  await p.evaluate(()=>{
   // A generated coupon card stands in for an attachment supplied by the host.
   const img=document.createElement('canvas');img.width=480;img.height=240;const g=img.getContext('2d');g.fillStyle='#18342f';g.fillRect(0,0,480,240);g.fillStyle='#234c43';for(let x=260;x<520;x+=18){g.beginPath();g.moveTo(x,0);g.lineTo(x-130,240);g.lineWidth=5;g.strokeStyle='#286151';g.stroke()}g.fillStyle='#e3f493';g.fillRect(18,21,48,5);g.font='bold 14px monospace';g.fillText('FIELD NOTES   /   COUPON STUDY',20,54);g.font='bold 79px sans-serif';g.fillText('30 OFF',16,143);g.fillStyle='#e4ece1';g.font='15px monospace';g.fillText('TIER 02     ORDER >= 200',20,202);g.strokeStyle='#638375';g.lineWidth=1;g.beginPath();g.moveTo(20,170);g.lineTo(460,170);g.stroke();const picture=img.toDataURL('image/png');
   localStorage.setItem('dsh-toolcast:height','256');const root=ReactDOM.createRoot(document.querySelector('#mount'));let dock,chat;
   toolcast.apply({locale:{register:()=>()=>{},getLocale:()=>({active:'zh',revision:1}),bind:()=>k=>k,subscribe:()=>()=>{}},get:k=>k==='uiConversation'?{peekImageUrl:()=>picture,imageUrl:async()=>picture}:null,effect:f=>{f()},slots:{inject:(k,f)=>f(),register:(opt,C)=>{dock=C}}});
   const props={sessionId:'public-demo',useSession:fn=>fn({running:true}),useConversation:fn=>fn({views:new Map([['chat',chat]])})};
   const coupon=`export function discount(subtotal) {\n  if (subtotal >= 200) return 30;\n  if (subtotal >= 100) return 10;\n  return 0;\n}`;
   const now=()=>Date.now(),c=s=>[{type:'text',text:s}],loc={kind:'step',turn:{turn:1},step:{step:1}};let seq=0,entries=[];
   window.showScene=(id,chapter,number,total)=>{const at=now();let partial=null;
    const append=(kind,data)=>{const key=`demo-${++seq}`;entries.push([key,{key,kind,data,location:loc}])};
    const tool=(name,args,output,extra={})=>{const argsRaw=JSON.stringify(args);append('tool-call',{root:{kind:'tool-result',name,callId:`tool-${seq}`,turn:1,time:at,callTime:at-360,argsRaw,call:{name,argsRaw},content:c(output),...extra}})};
    const event=(source,txt)=>append('context',{kind:'context',seq:seq+1,time:at,source,content:c(txt)});
    if(id==='read')tool('read',{file_path:'src/pricing/discount.js'},`1: export function discount(subtotal) {\n2:   if (subtotal >= 100) return 10;\n3:   return 0;\n4: }\n(End of file - total 4 lines)`);
    if(id==='context')event({kind:'skill-catalog',form:'catalog',entries:[{name:'pricing-rules',description:'阶梯折扣与边界约定'},{name:'visual-check',description:'复核优惠券色卡'}]},'catalog');
    if(id==='think'||id==='reply'){entries=[];partial={turn:1,step:seq+1,blocks:[{kind:id==='think'?'reasoning':'text',text:id==='think'?'先检查 100 和 200 两个边界。\n高档折扣应先判断，再检查低档，避免遮住第二个分支。':'已补充第二档折扣和边界测试。\n100 元减 10 元，200 元减 30 元；色卡与规则保持一致。'}]}}
    if(id==='todo')tool('todo_write',{todos:[{content:'确认已有优惠规则',status:'completed'},{content:'实现第二档折扣',status:'in_progress'},{content:'验证临界金额与色卡',status:'pending'}]},'ok');
    if(id==='search')tool('grep',{pattern:'discount',include:'*.js',path:'src'},'Found 3 matches\nsrc/pricing/discount.js:\n  Line 1: export function discount(subtotal) {\nsrc/checkout.js:\n  Line 24: const savings = discount(subtotal);\n  Line 25: return { subtotal, discount: savings };');
    if(id==='diff')tool('edit',{file_path:'src/pricing/discount.js',old_string:'  return subtotal >= 100 ? 10 : 0;',new_string:'  if (subtotal >= 200) return 30;\n  if (subtotal >= 100) return 10;\n  return 0;'},'ok');
    if(id==='editor')tool('write',{file_path:'test/discount.test.js',content:"import assert from 'node:assert/strict';\nimport { discount } from '../src/pricing/discount.js';\n\nfor (const [amount, expected] of [[99, 0], [100, 10], [199, 10], [200, 30]]) {\n  assert.equal(discount(amount), expected);\n}"},'ok');
    if(id==='terminal')tool('pwsh',{command:'node --test test/discount.test.js',description:'验证折扣边界'},'✔ discount at 99 / 100\n✔ discount at 199 / 200\n\ntests 2   pass 2   fail 0\n[exit code: 0]');
    if(id==='web-search')tool('web_search',{queries:['JavaScript comparison operators']},JSON.stringify({results:[{title:'Greater than or equal (>=)',url:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Greater_than_or_equal',snippet:'比较金额是否达到对应折扣阈值。'},{title:'Strict equality (===)',url:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality',snippet:'使用严格相等核对预期结果。'}]}));
    if(id==='web-fetch')tool('web_fetch',{url:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Greater_than_or_equal'},'Greater than or equal (>=)\n\n示例笔记：subtotal >= 200 包含临界值 200。\n先判断较高阈值，再处理其他档位。');
    if(id==='image')tool('read_image',{file_path:'assets/tier-02.png'},'',{content:[{type:'text',text:'480 × 240'},{type:'image',attachment:{attachmentId:'coupon',width:480,height:240,mediaType:'image/png',bytes:Math.floor((picture.split(',')[1]||'').length*3/4)}}]});
    if(id==='subagent'){const argsRaw=JSON.stringify({name:'reviewer',description:'复核优惠券色卡',prompt:'核对面额、适用档位和状态标识。'});append('tool-call',{root:{kind:'tool-result',name:'subagent',callId:'review',argsRaw,call:{name:'subagent',argsRaw},time:at,callTime:at-420,content:c('reviewer：面额和规则已对齐。')}})}
    if(id==='agent-incoming')event({kind:'agent-message',form:'relay',senderSessionId:'reviewer'},'Agent reviewer sent a message: 已核对两档金额，建议确认 200 元边界和色卡文字。');
    if(id==='agent-failed'||id==='agent-done')event({kind:'subagent-settled',summary:id==='agent-done'?'reviewer · 色卡复核完成':'reviewer · 色卡草稿校验失败',stopReason:id==='agent-done'?'completed':'failed'},id==='agent-done'?'已对齐色卡文字。金额、门槛和两组边界测试均已复核。':'草稿中的门槛仍为 100 元，请与第二档规则核对。');
    chat={order:entries.map(([k])=>k),nodes:new Map(entries),timeline:{turnOrder:[1]},legacy:{runningCalls:[],partial}};document.querySelector('#chapter').textContent=chapter;document.querySelector('#counter').textContent=`${String(number).padStart(2,'0')} / ${total}`;ReactDOM.flushSync(()=>root.render(React.createElement(dock,props)));
   };
  });
  const cdp=await p.context().newCDPSession(p);let n=0;const renders=[];
  const raw=async clip=>Buffer.from((await cdp.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false,fromSurface:true,...(clip?{clip:{...clip,scale:1}}:{})})).data,'base64');
  const particleFrame = () => p.evaluate(() => {
   const rail=document.querySelector('.tlv-stage :is(.tlv-card-side,.tlv-agent-side,.tlv-think-art)');
   const c=rail?.querySelector('canvas.tlv-particles'), fallback=rail?.querySelector('.tlv-particle-native');
   if (!c || !fallback || getComputedStyle(fallback).display!=='none' || !c.getBoundingClientRect().width) return false;
   return c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3 && v>32);
  });
  for(let i=0;i<chapters.length;i++){
   const [id,label,icon]=chapters[i];await p.evaluate(v=>showScene(...v),[id,label,i+1,chapters.length]);
   if(i===0){assert(await particleFrame(),'cold mount exposed the fallback or an empty canvas');await p.clock.runFor(900);await p.waitForSelector(`.tlv-particles[data-icon="${icon}"]`,{timeout:10000})}
   if(id==='terminal-dark'){await p.locator('.tlv-term-switch button:last-child').evaluate(el=>el.click())}
   if(id==='image-hover'){await p.locator('.tlv-photo.has-img').hover({force:true});}
   const frameCount=id==='diff'?54:36;
   for(let k=0;k<frameCount;k++){
    if(id==='diff'&&k===28)await p.locator('.tlv-diff-head .tlv-seg button:last-child').evaluate(el=>el.click());
    await p.clock.runFor(k%2?63:62);
    assert(await particleFrame(), `${id}: fallback or empty canvas on frame ${k}`);
    fs.writeFileSync(path.join(frames,`${String(n++).padStart(5,'0')}.png`),await raw());
   }
   const canvas=p.locator(`.tlv-particles[data-icon="${icon}"][data-formed="true"]`);assert.equal(await canvas.count(),1,id+' did not form '+icon+' / '+await p.locator('.tlv-head-title').textContent());
   const s=await canvas.evaluate(c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let sum=0;for(let i=3;i<d.length;i+=4)sum+=d[i];return sum});assert(s>3000,id+' has an empty rail');
   if(id==='image'||id==='image-hover')await p.waitForSelector('.tlv-photo-img[data-ready]',{timeout:6000});
   if(id==='image-hover')assert.equal(await p.locator('.tlv-zoom-layer').count(),1);
   const rect=await p.locator('.tlv-root').boundingBox();fs.writeFileSync(path.join(shots,id+'.png'),await raw(id==='image-hover'?null:{x:Math.floor(rect.x-2),y:Math.floor(rect.y-2),width:Math.ceil(rect.width+4),height:Math.ceil(rect.height+4)}));renders.push({id,icon});console.log('captured',id,n);
   if(id==='image-hover')await p.mouse.move(1,1);
  }
  assert.deepEqual(errors,[]);
  const common=['-hide_banner','-loglevel','error','-y'];const mp4=path.join(media,'toolcast-demo.mp4');
  execFileSync('ffmpeg',[...common,'-framerate',String(fps),'-start_number','0','-i',path.join(frames,'%05d.png'),'-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','fast','-movflags','+faststart',mp4],{stdio:'inherit'});
  execFileSync('ffmpeg',[...common,'-i',mp4,'-vf','fps=10,scale=760:-2:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=128:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle','-loop','0',path.join(media,'toolcast.gif')],{stdio:'inherit'});
  console.log(JSON.stringify({version,digest,browser:browser.version(),seconds:n/fps,frames:n,renders,frameDirectory:frames}));
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
