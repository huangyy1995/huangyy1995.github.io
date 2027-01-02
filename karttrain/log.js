'use strict';
const $=q=>document.querySelector(q);
const icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(id,caption=id)=>`<a href="#/experiment/${id}">${esc(caption)}</a>`;
const num=value=>Number(value).toLocaleString('en-US');
const ms=t=>Math.floor(t/60000)+':'+((t%60000)/1000).toFixed(3).padStart(6,'0');
const table=rows=>`<div class="sheet" tabindex="0"><table><thead><tr>${rows[0].map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const badge=r=>`<span class="id">${r.id}</span><span class="tag" data-topic="${r.topic}">${r.topic}</span>`;
const download=(file,name)=>`<a class="dl" href="${file}" download>${icon('down')}${name}</a>`;
const topics=['全部','搜索','模型','恢复','数据','规划','复盘'];
const root=$('#screen'),dialog=$('#finder'),input=$('#finder input');
let records=[],historyRows=[],budget=[],chosen='全部',lastY=0,prev='';
const entry=r=>`<a class="entry" href="#/experiment/${r.id}"><div><div class="meta">${badge(r)}<span class="mode">${r.mode}</span><time>${r.date.replaceAll('-','.')}</time></div><h3>${esc(r.title)}</h3><p>${esc(r.summary)}</p></div>${icon('right')}</a>`;
function logPage(){
  return `<div class="columns">
  <section><div class="title"><h2>实验记录</h2><span id="count"></span></div>
  <div class="filters" aria-label="按主题筛选">${topics.map(t=>`<button aria-pressed="${chosen===t}">${t}</button>`).join('')}</div>
  <div id="list"></div><p class="note">选录自本地实验档案。日期采用报告修订日，同日记录按主题编排。</p></section>
  <aside>
  <a class="panel trend" href="#/data"><div class="panelhead">${icon('clock')} 城镇高速公路 <span>双圈 · 按键重放</span></div>
  <div class="time">${ms(historyRows.at(-1)[5])}<small>−${historyRows[0][5]-historyRows.at(-1)[5]} ms</small></div>
  ${plot(false)}<div class="axis"><span>HL61</span><span>40 轮搜索</span><span>HL101</span></div>
  <div class="panelbottom">查看计算成本与逐轮数据 ${icon('arrow')}</div></a>
  <section class="panel focus"><div class="panelhead">${icon('flag')} 当前研究</div><h3>只给四次机会，先试哪种操作？</h3>
  <p>按固定顺序试四种动作，864 个入口中有 421 个合格。下一步检验模型选动作，在相同计算预算下能否做得更好。</p>
  <a href="#/plan">查看研究计划 ${icon('arrow')}</a></section>
  <section class="panel jump"><h3>延伸阅读</h3>
  <a href="driving-critic/">Driving Critic · 驾驶评价 ${icon('out')}</a>
  <a href="first-run/">第一篇手记 · 新城镇环道 ${icon('out')}</a>
  <a href="records.json" download>下载全部摘要 · JSON ${icon('down')}</a></section>
  </aside></div>`;
}
function filter(){
 const rows=records.filter(r=>chosen==='全部'||r.topic===chosen);
 $('#count').textContent=rows.length;
 $('#list').innerHTML=rows.map(entry).join('');
 document.querySelectorAll('.filters button').forEach(b=>{
  b.setAttribute('aria-pressed',chosen===b.textContent);
  b.onclick=()=>{chosen=b.textContent;filter()};
 });
}
function plot(large){
 const w=large?750:300,h=large?232:82,pad=large?105:5,top=large?22:7,base=h-top;
 const x=r=>pad+(w-pad-10)*(large?r[3]/historyRows.at(-1)[3]:(r[0]-61)/40);
 const y=r=>top+(base-top)*(90144-r[5])/160;
 const path=historyRows.map((r,i)=>i?'H'+x(r)+'V'+y(r):'M'+x(r)+' '+y(r)).join('');
 const labs=large?[90144,90104,90064,90024,89984]:[90144,90064,89984];
 return `<svg class="plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="高速双圈客户端最佳用时由 90.144 秒阶梯降至 89.992 秒">
 <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".18"/><stop offset="1" stop-color="currentColor" stop-opacity=".01"/></linearGradient></defs>
 ${labs.map(t=>`<path class="grid" d="M${pad} ${y({5:t})}H${w-10}"/>${large?`<text text-anchor="end" x="90" y="${y({5:t})+5}">${(t/1000).toFixed(3)}</text>`:''}`).join('')}
 <path d="${path}V${base}H${pad}Z" fill="url(#area)"/>
 <path d="${path}" stroke="currentColor" stroke-linejoin="round" stroke-width="${large?3:2.5}" fill="none"/>
 ${[0,40].map(i=>`<circle cx="${x(historyRows[i])}" cy="${y(historyRows[i])}" r="4" fill="currentColor"/>`).join('')}
 ${large?`<g id="cursor"><path d="M0 ${top}V${base}" stroke="currentColor" stroke-dasharray="4 4"/><circle id="point" r="6" fill="currentColor" stroke="var(--surface)" stroke-width="2"/></g>`:''}</svg>`;
}
function detail(r){
 const i=records.indexOf(r);
 const rel={AQ02:['AQ01','FR01'],ROI01:['SG27','SG28','SG05'],HL101:['HL89','SG22'],SG28:['ROI01','SG27'],SG19:['SG22','SG23'],SG22:['SG19','HL101']};
 const other=rel[r.id]||records.filter(s=>s.topic===r.topic&&s!==r).slice(0,3).map(s=>s.id);
 return `<article class="paper">
 <div class="meta">${badge(r)}<span class="mode">${r.mode}</span><time>${r.date}</time></div>
 <h1>${esc(r.title)}</h1><p class="lead">${esc(r.summary)}</p>
 <h2>方法与对照</h2><p>${esc(r.method)}</p>
 <h2>实验结果</h2>${table(r.table)}<p>${esc(r.result)}</p>
 <h2>局限与决定</h2><p>${esc(r.lesson)}</p>
 ${['ROI01','SG28','SG27','HL101'].includes(r.id)?`<a class="dl" href="#/data">查看汇总图表与 CSV ${icon('arrow')}</a>`:''}
 <div class="source">本地档案编号　${r.id} · ${r.mode} <button id="copy">${icon('link')}复制链接</button></div>
 ${other.length?`<div class="related"><h3>相关实验</h3>${other.map(id=>link(id,id+'　'+records.find(x=>x.id===id).title)).join('')}</div>`:''}
 <div class="neighbors">${i>0?link(records[i-1].id,'← '+records[i-1].id):'<span></span>'}${i<records.length-1?link(records[i+1].id,records[i+1].id+' →'):''}</div>
 </article>`;
}
function plan(){
 return `<article class="paper"><div class="kicker">RESEARCH PLAN　/　待验证</div>
 <h1>同样的预算，能多救回多少次失误？</h1>
 <p class="lead">只允许尝试四种动作，模型能否比固定顺序选得更好？优先解决最快方案交还控制后失效的问题。</p>
 <h2>为什么先做这个实验</h2>
 <p>${link('ROI01')} 中，最后 12 轮高速搜索用了 19.28 亿候选物理步，改善 8 ms。另一批驾考实验里，只学最快方案第一步会丢掉 77 个合格入口。25 个能靠换动作挽回，52 个需要更长的干预或更好的续驾能力。</p>
 <p>本轮先验证动作排序。设定上限为 <strong>2 小时机时、4 小时人工、2 GiB 新增数据</strong>。本机 Apple M3，8 核 CPU、24 GiB 内存。三个阶段均为计划，不计入已完成实验。</p>
 <h2>A　先量上限</h2><div class="cost">20 分钟机时　·　1 小时人工</div>
 <p>在训练池按连续路段分组，排除近重复前缀。比较原车手、编号顺序、固定表、车手得分前四、随机和 13 路穷举。若穷举比最佳固定四路方案高不到 3 个百分点，停止研究首动作排序。</p>
 <h2>B　只试一个小网络</h2><div class="cost">40 分钟机时　·　1 小时人工</div>
 <p>以线性模型作对照，试 74 → 64 → 13 的选择器，种子 3101、3102、3103。固定表只用各折训练样本计算。直接挑前三与依次覆盖先前失败入口作对照。如果开发集上无法超过最佳固定表，就公开失败分解，暂停训练。</p>
 <h2>C　锁定方法，再做一次确认</h2><div class="cost">60 分钟机时　·　2 小时人工</div>
 <p>三张图各取 4 条新的无碰撞父路线，每条选 10 个时点，各做 8 次干预，目标 960 个入口。每条路线分配 40 万候选物理步，先跑原车手，再给未解决的入口追加尝试。若独立路线不足或超预算，只报告探索结果。</p>
 <h2>什么结果值得继续？</h2>
 <ul><li>各图等权，平均合格率比最强简单对照至少提高 2 个百分点。</li><li>图内按父路线配对重采样 5,000 次，95% 区间下界大于零，最差图下降不超过 1 个百分点。</li><li>限制真实运行时间后仍有增益。计入载入、特征、推理、物理、调度、复验与写盘。</li></ul>
 <p>若不满足，优先研究交还时刻，比较持键 16 拍和 32 拍。即使选择器失败，仍可报告什么状态需要延长接管，以及为此付出的计算量。</p>
 <div class="neighbors"><a href="#/design">← 车手设计</a><a href="#/data">查看基线数据 →</a></div></article>`;
}
function data(){
 return `<article class="paper"><div class="kicker">EXPERIMENT DATA　/　ROI01</div><h1>实验数据</h1>
 <p class="lead">在高速公路上再快一拍要算多久？换到驾考，把同样的计算量用来挽救失误，又能覆盖多少入口？</p>
 <h2>高速公路的最后 152 毫秒</h2>
 <p>低音炮 V1，国服速度 7，标准发车、自动双喷、无飞宠。以零墙零救援的双圈客户端按键重放为准。横轴按累计候选物理步计，纵轴为已核验的最佳用时，单位为秒。</p>
 <div class="figure"><output id="reading"></output>${plot(true)}<div class="axis"><span>0</span><span>累计候选物理步</span><span>155.48 亿</span></div>
 <input aria-label="查看高速轮次" type="range" min="0" max="40" value="40" id="round"><div class="axis"><span>HL61</span><span>拖动查看每轮</span><span>HL101</span></div></div>
 ${table([['归档轮次','候选物理步','节时','每十亿步节时'],['HL62–75','6,717,500,722','96 ms','14.29 ms'],['HL76–89','6,902,627,481','48 ms','6.95 ms'],['HL90–101','1,927,788,607','8 ms','4.15 ms']])}
 <p>40 轮共有 197,202 项归档任务。按每轮末累计，未验收的轮次沿用之前的纪录。各轮搜索方法和种子不同，未计入未归档尝试、复跑和人工，不能据此预测再快一拍所需的时间。</p>
 <details><summary>查看起点与全部 40 轮</summary>${table([['编号','任务数','本轮候选步','累计候选步','最佳用时'],...historyRows.map(([i,n,c,t,_,b])=>['HL'+i,num(n),num(c),num(t),ms(b)])])}</details>
 ${download('highway.csv','高速逐轮数据 CSV')}　${link('HL101','末弯实验 →')}
 <h2>少试几个动作，会丢多少次机会？</h2>
 <p>固定 ${link('SG05')} 车手，在 ${link('SG27')} 的 864 个训练入口上回算。每次都先试原车手，随后按 SG21 训练池得到的固定顺序追加候选。找到首个合格解即停止。选择尝试上限查看变化。</p>
 <div class="figure"><div class="options">${budget.map(r=>`<button data-k="${r[0]}">${r[0]} 路</button>`).join('')}</div><div id="estimate"></div></div>
 ${table([['上限','固定顺序合格数','编号顺序','随机期望','固定顺序候选步'],...budget.map(([k,n,t,b,m])=>[k,n,b,m.toFixed(2),num(t)])])}
 <p>四路固定表比编号顺序多通过 4 例，差 0.46 个百分点。按图内接管时刻配对重采样 5,000 次，种子 270102，描述性 95% 区间为 [−1.62, 2.43] 个百分点。没有证据表明固定表能稳定胜出。随机列为保留原车手后无放回抽取的期望值。表中候选步为归档回算，实际运行加速仍待测量。</p>
 ${download('budget.csv','候选上限对照 CSV')}　${link('ROI01','交还实验 →')}
 <h2>有多条走线，起手就不同吗？</h2>
 <p>${link('SG28')} 的训练分区里，参考余程超过 8 秒的 11,386 个多解入口，只有 1,011 个在前 192 ms 就出现不同操作，占 8.88%。共享操作前缀的中位数为 4.472 秒。多条可行走线未必能提供多种接管动作。</p>
 <p class="note">表中 long 为 1 表示余程超过 8 秒，0 表示其余。n 是入口数，median_tick 为共享前缀拍数中位数，lt_N 为前 N 拍内发生分歧的入口数。每拍 8 ms。</p>
 ${download('divergence.csv','操作分歧汇总 CSV')}
 <h2>本机计时</h2><p>Apple M3 单进程，SG27 的 36 个训练入口、900 条候选，共 1,382,170 拍。三次分别耗时 4.430、4.473、4.489 秒。含启动、载图、权重、前缀与写出，不含训练、JS 和客户端。仅供估算同一程序的成本。</p>
 <p class="note">公开表可复核聚合统计，完整物理复跑仍需本地环境。摘要中的 source 对应原报告相对路径，便于核对档案编号。</p>${download('records.json','全部实验摘要 JSON')}</article>`;
}
function initData(){
 const range=$('#round');
 function update(){
  const [i,n,c,t,_,b]=historyRows[range.value];
  $('#reading').innerHTML=`<b>HL${i}　${ms(b)}</b><span>本轮 ${num(n)} 项 · 累计 ${num(t)} 步</span>`;
  $('#cursor').setAttribute('transform','translate('+(105+635*t/historyRows.at(-1)[3])+',0)');
  $('#point').setAttribute('cy',22+188*(90144-b)/160);
 }
 range.oninput=update; update();
 const plot=$('.plot');
 plot.onclick=e=>{
  const box=plot.getBoundingClientRect(),t=((e.clientX-box.left)*750/box.width-105)/635*historyRows.at(-1)[3];
  range.value=historyRows.reduce((a,b,i)=>Math.abs(b[3]-t)<Math.abs(historyRows[a][3]-t)?i:a,0);
  update();
 };
 const buttons=document.querySelectorAll('[data-k]');
 buttons.forEach((b,i)=>b.onclick=()=>{
  const [k,n,t]=budget[i],gain=(n-budget[0][1])/(budget.at(-1)[1]-budget[0][1]),work=t/budget.at(-1)[2];
  buttons.forEach(c=>c.setAttribute('aria-pressed',c===b));
  $('#estimate').innerHTML=`<strong>${n} / 864 个合格入口</strong>　${num(t)} 候选步
  <label>相对 13 路的计算量　${(100*work).toFixed(1)}%<meter value="${work}"></meter></label>
  <label>保留的额外合格入口比例　${(100*gain).toFixed(1)}%<meter value="${gain}"></meter></label>`;
 });
 $('[data-k="4"]').click();
}
function route(){
 if(dialog.open)dialog.close();
 const page=location.hash.slice(2),r=records.find(x=>'experiment/'+x.id===page);
 const chapter=chapters.findIndex((_,i)=>chapterPath(i)==='#/'+page);
 const pages={plan:[plan,'研究计划'],data:[data,'实验数据']};
 const section=Object.hasOwn(pages,page)?pages[page]:null;
 const home=chapter<0&&!r&&!section;
 const active=chapter>=0?'design':section?page:'';
 if(!prev&&page)lastY=scrollY;
 document.querySelectorAll('nav a').forEach(a=>{
  if(a.hash==='#/'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 $('#hero').hidden=!home;
 document.title=(chapter>=0?chapters[chapter][1]+' · 车手设计':r?r.id+' · '+r.title:section?section[1]:'KartTrain 研究日志')+(home?' · Xingyao':' · KartTrain');
 root.innerHTML=chapter>=0?manual(chapter):home?logPage():`<div class="inside"><a class="back" href="#/">← 返回研究日志</a>${r?detail(r):section[0]()}</div>`;
 if(home)filter();
 if(chapter>=0)initManual(chapter);
 if(page==='data')initData();
 if(r)$('#copy').onclick=async e=>{
  const btn=e.currentTarget;
  try{await navigator.clipboard.writeText(location.href);btn.textContent='链接已复制'}catch{btn.textContent=location.href}
 };
 $('#main').focus({preventScroll:true});
 scrollTo(0,home&&prev.startsWith('experiment/')?lastY:0);
 prev=page;
}
function results(){
 const terms=input.value.trim().toLowerCase().split(/\s+/);
 const out=records.filter(r=>terms.every(t=>JSON.stringify(Object.values(r)).toLowerCase().includes(t))).sort((a,b)=>Number(b.id.toLowerCase()===terms[0])-Number(a.id.toLowerCase()===terms[0]));
 const docs=out.some(r=>r.id.toLowerCase()===terms.join(' '))?'':manualSearch(terms);
 $('#matches').innerHTML=docs+(out.length?out.map(r=>`<a href="#/experiment/${r.id}"><span class="id">${r.id}</span><span>${esc(r.title)}</span></a>`).join(''):docs?'':'<p>没有匹配的记录。试试「高速」或「SG27」。</p>');
 $('#matches').scrollTop=0;
}
$('#open').onclick=()=>{input.value='';results();dialog.showModal();input.focus()};
input.oninput=results;
input.onkeydown=e=>{if(e.key==='Enter')$('#matches a')?.click();if(e.key==='ArrowDown'){e.preventDefault();$('#matches a')?.focus()}};
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog||e.target.closest('a'))dialog.close()};
document.addEventListener('keydown',e=>{
 if((e.key==='/'&&!dialog.open&&!e.target.matches('input,textarea,select'))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){
  e.preventDefault();if(!dialog.open)$('#open').click();
 }
});
const theme=document.documentElement.dataset;
function toggleIcon(){$('#theme').innerHTML=icon(theme.theme==='dark'?'sun':'moon')}
toggleIcon();
$('#theme').onclick=()=>{
 theme.theme=theme.theme==='dark'?'light':'dark';
 try{localStorage.setItem('kt-theme',theme.theme)}catch{}
 toggleIcon();
};
async function read(path){
 const res=await fetch(path,{cache:'no-cache'});
 if(!res.ok)throw Error(path);
 return res.text();
}
const csv=txt=>txt.trim().split(/\r?\n/).slice(1).map(line=>line.split(',').map(Number));
(async()=>{
 try{
  const [json,a,b]=await Promise.all(['records.json','highway.csv','budget.csv'].map(read));
  records=JSON.parse(json);historyRows=csv(a);budget=csv(b);
  $('#updated').textContent=records[0].date.replaceAll('-','.');
  history.scrollRestoration='manual';
  window.addEventListener('hashchange',route);
  route();
 }catch(e){
  console.error(e);root.innerHTML='<p>读取日志失败，请刷新重试，或<a href="records.json">下载实验摘要</a>。</p>';
 }
})();
