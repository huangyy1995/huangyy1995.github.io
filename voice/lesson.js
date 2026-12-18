'use strict';
const labs=[
 {name:'气息支撑',cue:'把一口气用得均匀',ic:'air',title:'吸足了气，为什么句尾还得挤？',
 intro:'如果第一个字就冲出很多气，剩下的气很快就不够用。先暂时拿掉音高和歌词，只听呼气的强弱。',
 do:'站稳或坐直，松开肩和下巴。用平时说话的气量，轻轻吸气。接着只延长「丝」开头的 s，不加后面的元音。把手背放在嘴前一小段距离，感受气流。放松休息，再用同样的节奏哼 m。',
 expect:'起头没有猛冲，末尾不用挤，下一口气也能安静吸入。若最后两秒变得费劲，下一遍缩短到两秒即可。',
 why:'s 的阻力主要来自舌尖附近的狭缝，可以先听气流是否均匀。换成 m 后，声带也参与调节气流。如果 s 很稳而 m 很费力，下一步可以观察起音，没必要继续加大吸气量。',
 action:'用唇颤音接上旋律',task:0},
 {name:'轻松起音',cue:'听见振动从哪开始',ic:'wave',title:'从 f 到 v，什么开始振动了？',
 intro:'保持嘴形，先感受没有音高的摩擦声，再加上能哼出旋律的声音。这能帮助你找到气和声音接上的瞬间。',
 do:'上门牙轻触下唇，先发短短的 fff。保持唇齿位置，接出英语 very 开头的 vvv，像给 f 加一点嗡声。用舒服的音，别咬下唇。也可以直接从轻声的 m 接到「咪」。',
 expect:'f 主要是气流摩擦，v 多了可听出音高的振动。换成 v 时不需要猛推腹部，喉咙也无需先锁紧。发不出 v 就改用「嗯——咪」。',
 why:'f 和 v 都有唇齿间的气流摩擦，v 通常还伴随声带振动。这个对比让你辨认“有声”从何时出现。真正的起音需要气压和声带靠近的时机配合，单靠振感不能判断闭合程度。',
 action:'用哼鸣找起音',task:1},
 {name:'共鸣与音色',cue:'同一个音，换个元音',ic:'ear',title:'音高没动，声音为什么变亮了？',
 intro:'试听时基频固定为 196 Hz，约等于 G3。每次只改变不同谐波的相对强弱。先听声源，再比较咿、啊、乌。',
 do:'找自己舒服的音，不必和示范一样高。先用「乌」把嘴唇收圆，再换成「咿」让舌面向前、向上，最后放松下巴唱「啊」。每次切换都尽量不重新起音。',
 expect:'即使音高稳定，也能听出三个元音。换元音时音量突然冲大，就减小下巴动作，先在同一音上唱「咪—妈」。',
 why:'声源包含基频及其整数倍频率。声道形状改变时，共振峰也会移动，靠近这些峰的谐波往往更突出。图中每根线代表一个谐波，左右间距不变，高度表示相对振幅。这里用简化的合成声分离变量，真人唱歌时声道和声源会相互影响。',
 action:'练开口元音',task:2},
 {name:'真假声衔接',cue:'换音高时保留余力',ic:'music',title:'往上唱时，可以不跟着加大音量吗？',
 intro:'老师说的真声常接近日常说话的质感，假声通常较轻。这些词在不同唱法里用法有差别。先辨认一种你能轻松重复的变化。',
 do:'用小而清楚的「呜」模仿疑问语气，只往上滑一点，再滑回来。第二遍让声音稍轻，比较两次。高处允许声音变薄，听见小断点也不要一遍遍用力冲过去。',
 expect:'转弯时头不用仰，音量没有随音高突然增大。如果一上行就卡，缩到两个相邻音，或者只做轻松的下行。没有明显换声点也很正常。',
 why:'喉内的环甲肌和甲杓肌等共同调节声带的长度、刚度和厚度。声带接触方式、参与振动的部分和声道形状也会变。听感上的“轻”和“厚”描述了这些变化的综合结果，胸口或头部的振动感并不能定位声源。',
 action:'试试轻声下行',task:3}
];
const faq=[
 ['唱到后半句总没气，是肺活量不够吗？','先按平时的语速说一遍歌词，在语义允许的位置做个换气记号。再用 m 哼同样的旋律，最后才加回歌词。若哼得完、唱词就断，先减小开头的音量，把辅音说短一点，在元音上延长。气息消耗还和声门调节、句长有关，单凭一句歌无法判断肺活量。','找均匀的呼气','lab',0],
 ['起音漏气，应该让声带更用力闭合吗？','先轻说「嗯，好」，把「嗯」自然地接成「嗯—啊」。如果开口后只剩气声，先缩短元音，或改唱「咪」。若开头总有一声撞击，试试让 m 持续得更顺一些。听到漏气声不能确定声带状态，别憋气后冲出第一个字。','对比 f 和 v','lab',1],
 ['一开口喉咙就紧，怎样才算“打开”？','先停下，等喉部恢复舒服。松开磨牙，舌尖轻靠下门牙后方，像闻到淡淡的花香一样吸一小口气。保留这份轻松，小声说「好」。只在说话不费力时试着延长元音。不要刻意撑大咽腔、按压喉结或把舌根往下压。若说话也紧或持续不适，先就医。','看夹嗓对照图','open-compare',0],
 ['哼鸣时鼻子不振，或一开口振感就没了？','m 时嘴唇合拢，声音主要从鼻腔出来。开口唱元音时通路和振感自然会变。换成「咪—妈」，先听声音能否连续、字能否听清。若鼻塞、哼起来费力，可以跳过哼鸣，别用更大音量追求鼻梁振动。','听一听元音的差别','lab',2],
 ['嘴唇颤不起来，能不能跳过唇颤音？','可以。先不带音，让嘴唇松松接触，像小马轻轻喷气。也可用指腹轻托嘴角两边的脸颊，别夹紧嘴唇。只要颤一两秒就停，再试着带一个舒服的音。仍然困难就用 m 哼同一条音阶。','换成哼鸣','task',1],
 ['高音总要抬下巴，真假声之间还会破音？','把旋律降一两个半音，用「呜」轻轻滑过原来最难的两个音，允许音色变轻。若还是费力，只唱其中更舒服的音。换声区的稳定需要逐渐协调，出现断点并不意味着你应该加大气压。突然丢失原有音域、持续沙哑或疼痛时先停练。','试试小滑音','lab',3],
 ['跟琴会唱，一换成歌词就紧、跑调或咬字不清？','把一句歌拆成三遍。先轻声按节奏念词，接着只用一个元音唱，最后加回短而清楚的字头。比如「风」的 f 只占开头一点，主要时值留给韵腹，ng 在收尾时再接上。如果只唱元音也找不到音高，点简谱逐个听，再连两个音。','练一句「风轻轻吹过」','task',4],
 ['怎样判断已经练稳，可以增加难度？','先看三件事。能在舒适音区轻松重复，换成歌词后仍然清楚，练完和第二天说话没有比平时更累。连续几次都能做到，再只改一个变量，比如多唱两个音、换一个元音或升半音。若一改就挤，退回上一步。音域和时长都不用当作考核指标。']
];
$('faq').innerHTML=faq.map(([title,detail,link,k,id])=>'<details><summary>'+title+'</summary><p>'+detail+'</p>'+(link?'<button class="text-btn" data-'+k+'="'+id+'">'+icon(k==='lab'?'ear':'music')+link+'</button>':'')+'</details>').join('');
$('labs').innerHTML=labs.map((d,i)=>'<button data-lab="'+i+'" aria-controls="experiment">'+icon(d.ic)+'<span><b>'+d.name+'</b><small>'+d.cue+'</small></span></button>').join('');
const breathingUI='<div class="breath-demo"><div class="breathe-ring"><div id="ball"></div><strong id="seconds">2 + 4</strong></div><div class="timer-intro"><b id="breathStage" role="status">吸气 2 秒，发 s 约 4 秒</b><span id="breathHelp">先发 s，再哼 m。中间自然呼吸 6 秒，随时可停。</span><button class="text-btn" id="breathe">'+icon('play')+'开始计时</button></div></div>';
const vowelUI='<div class="vowels"><div class="harmonic-header"><b id="which-sound">声源 · 196 Hz</b><span>谐波相对振幅</span></div><div id="harmonics" aria-hidden="true"></div><div id="vowel-buttons" role="group" aria-label="试听固定音高的不同元音">'+['声源','咿 i','啊 a','乌 u'].map((t,i)=>'<button data-vowel="'+i+'">'+icon('play')+t+'</button>').join('')+'</div><div class="fine">合成听辨示意，音量请调低。每段约 1.6 秒。</div></div>';
const demoUI=[
 breathingUI,
 '<div class="contrast"><div><b>fff</b><span>先只有气流摩擦声</span></div><i></i><div><b>vvv</b><span>轻轻加上嗡鸣声</span></div></div>',
 vowelUI,
 '<div class="gliss"><svg viewBox="0 0 275 75" aria-hidden="true"><path d="M6 59H270" stroke="#668779" stroke-dasharray="3 6"/><path d="M8 59C53 59 85 13 135 13S216 59 265 59" fill="none" stroke="#257462" stroke-width="2.5"/><g fill="#d46233"><circle cx="8" cy="59" r="5"/><circle cx="135" cy="13" r="5"/><circle cx="265" cy="59" r="5"/></g></svg><button class="text-btn" id="glide">'+icon('volume')+'听小滑音</button><div class="fine">合成滑音示意，只模仿起伏，起点自选。</div></div>'
];
let exerciseIndex=0;
function openLab(i){
  endLab();if(typeof stopMusic==='function')stopMusic();
  exerciseIndex=i;setSelected('labs',i);
  const item=labs[i];
  $('experiment').innerHTML='<h3>'+item.title+'</h3><p>'+item.intro+'</p>'+demoUI[i]+
    '<section class="experience"><b>怎么做</b><p>'+item.do+'</p><b>听与感受</b><p>'+item.expect+'</p></section>'+
    '<details><summary>为什么这个对比有用？</summary><p>'+item.why+'</p></details>'+
    '<button class="text-btn" data-task="'+item.task+'">'+icon('music')+item.action+'</button>';
  if(i===0)$('breathe').onclick=breathTimer;
  if(i===2){showHarmonics(0);$('vowel-buttons').onclick=e=>{const b=e.target.closest('button');if(b)demoAudio(+b.dataset.vowel);};}
  if(i===3)$('glide').onclick=()=>demoAudio(4);
}
function goTo(id){$(id).scrollIntoView({block:'start'});}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-lab],[data-task]');
  if(!el)return;
  if($('modal').open)$('modal').close();
  if(el.hasAttribute('data-lab')){
   openLab(+el.dataset.lab);
   if(!el.closest('#labs'))goTo('sense');
  }else{
   pickTask(+el.dataset.task);
   if(!el.closest('#tasks'))goTo('practice');
  }
});
let toastClock;
function say(s){$('toast').hidden=false;$('toast').textContent=s;clearTimeout(toastClock);toastClock=setTimeout(()=>$('toast').hidden=true,3800);}
let ctx=null;
function audioContext(){
 try{
  if(!ctx){const C=window.AudioContext||window.webkitAudioContext;ctx=new C();}
  if(ctx.state!=='running')ctx.resume().catch(()=>say('音频暂不可用，请允许浏览器播放声音。'));
  return ctx;
 }catch{say('当前浏览器不支持合成音频，仍可按简谱和图示练习。');return null;}
}
function fadeOut(amp){
 if(!amp||!ctx)return;
 const t=ctx.currentTime; amp.gain.cancelScheduledValues(t); amp.gain.setTargetAtTime(0,t,.009);
 setTimeout(()=>{try{amp.disconnect()}catch{}},90);
}
let demoBus=null, demoClock=0, playingSound=-1, timerId=0;
function endLab(){
  if(typeof window.cancelOnsetPreview==='function')window.cancelOnsetPreview();
  if(demoBus)fadeOut(demoBus);
  demoBus=null;playingSound=-1;
  clearTimeout(demoClock);cancelAnimationFrame(timerId);
  if(timerId && $('breathe')){
    $('breathStage').textContent='已停止，恢复自然呼吸';
    $('seconds').textContent='2 + 4';$('ball').style.transform='scale(.6)';$('breathe').innerHTML=icon('play')+'重新计时';
  }
  timerId=0;
  if($('glide'))$('glide').innerHTML=icon('volume')+'听小滑音';
  if($('vowel-buttons'))document.querySelectorAll('[data-vowel] use').forEach(use=>use.setAttribute('href','#icon-play'));
}
function breathTimer(){
 if(timerId){endLab();return;}
 stopMusic();endLab();
 const start=performance.now();
 $('breathe').innerHTML=icon('stop')+'停止计时';
 function frame(now){
   const t=(now-start)/1000;
   if(t>=18){
     endLab();$('seconds').textContent='完成';$('breathStage').textContent='回到自然呼吸';$('breathHelp').textContent='和发 s 相比，哼 m 时气流还均匀吗？';return;
   }
   const round=t>=12?2:1, u=t>=12?t-12:t;
   const phase=u<2?0:u<6?1:2;
   const msg=phase===2?'休息，正常呼吸':(round===2?'第二次 · ':'第一次 · ')+(phase?(round===2?'轻哼 m——':'轻发 s——'):'自然吸气');
   if($('breathStage').textContent!==msg)$('breathStage').textContent=msg;
   $('seconds').textContent=Math.ceil([2,6,12][phase]-u)+' 秒';
   $('breathHelp').textContent=phase===2?'不屏气，舒服了再继续。':'时间只作提示，气不够就提前停。';
   $('ball').style.transform='scale('+(phase===0?.6+u*.2:phase===1?1-(u-2)*.1:.6)+')';
   timerId=requestAnimationFrame(frame);
 }
 timerId=requestAnimationFrame(frame);
}
// Additive source-filter model. Each bar uses the same coefficient as the audible harmonic.
function amplitudes(i){
 const formants=[[],[[290,75,1.25],[2280,130,1.1],[3010,170,.55]],[[800,95,1.35],[1190,120,1],[2650,160,.55]],[[320,80,1.5],[845,105,.53],[2200,155,.06]]][i];
 const series=Array.from({length:24},(_,k)=>{
  const n=k+1, hz=196*n;
  if(i===0)return 1/Math.pow(n,1.12);
  const amp=formants.reduce((sum,[f,w,g])=>sum+g/(1+((hz-f)/w)**2),.009);
  return amp/Math.pow(n,.52);
 });
 const peak=Math.max(...series);
 return series.map(v=>v/peak);
}
function showHarmonics(i){
 setSelected('vowel-buttons',i);
 $('which-sound').textContent=['声源','咿 i','啊 a','乌 u'][i]+' · 196 Hz';
 $('harmonics').innerHTML=amplitudes(i).map(v=>'<i style="height:'+Math.max(1,v*100)+'%"></i>').join('');
}
function demoAudio(i){
 const same=playingSound===i;endLab();stopMusic();if(same)return;
 const ac=audioContext(); if(i<4)showHarmonics(i);if(!ac)return;
 const t=ac.currentTime+.035, dur=i===4?2.1:1.6;
 playingSound=i;demoBus=ac.createGain();demoBus.connect(ac.destination);
 const osc=ac.createOscillator(),env=ac.createGain();
 const a=amplitudes(i===4?3:i);
 const wave=ac.createPeriodicWave(new Float32Array(25),Float32Array.from([0,...a]),{disableNormalization:true});
 osc.setPeriodicWave(wave);osc.frequency.value=196;
 if(i===4){
   const shape=Float32Array.from({length:101},(_,j)=>196*Math.pow(2,(1-Math.cos(Math.PI*2*j/100))*2/12));
   osc.frequency.setValueCurveAtTime(shape,t,dur);
   $('glide').innerHTML=icon('stop')+'停止试听';
 }else $('vowel-buttons').children[i].querySelector('use').setAttribute('href','#icon-stop');
 const vol=.115/Math.hypot(...a);
 env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(vol,t+.12);
 env.gain.setValueAtTime(vol,t+dur-.22);env.gain.linearRampToValueAtTime(0,t+dur);
 osc.connect(env).connect(demoBus);osc.start(t);osc.stop(t+dur+.03);
 demoClock=setTimeout(endLab,(dur+.1)*1000);
}
function menuOpen(v){$('nav').classList.toggle('show',v);$('menu').setAttribute('aria-expanded',v);$('menu').querySelector('use').setAttribute('href',v?'#icon-close':'#icon-menu');}
$('menu').onclick=()=>menuOpen(!$('nav').classList.contains('show'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menuOpen(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuOpen(false)});
const nav=[...$('nav').querySelectorAll('a')];
let last=-1;
function activeNav(){
 let j=0;nav.forEach((a,i)=>{if(document.querySelector(a.hash).getBoundingClientRect().top<=Math.min(200,innerHeight*.3))j=i;});
 if(j===last)return;last=j;
 nav.forEach((a,i)=>{a.classList.toggle('current',i===j);if(i===j)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
}
window.addEventListener('scroll',activeNav,{passive:true});window.addEventListener('resize',activeNav);activeNav();
openLab(0);
