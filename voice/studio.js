'use strict';
const tasks=[
 {name:'唇颤音', title:'唇颤音 · brrr', notes:[1,2,3,4,5,4,3,2,1],syllable:'brr', goal:'让气流和声音一起走',
  steps:['先不唱音。放松双唇，轻轻吹到嘴唇自由颤动，像模仿小马喷气。','再加一个舒服的音。能稳定一两秒，就试着用一次连续的颤唇带过几个音。','上行到 5 再回来。气不够时唱完 5 就松开，下行改在下一轮单练。'],
  tip:'嘴唇一停就休息。可轻托嘴角两侧的脸颊，仍然困难就换哼鸣。'},
 {name:'哼鸣',title:'哼鸣 · m',notes:[1,2,3,2,1],syllable:'m',goal:'从一声自然的「嗯」开始',
  steps:['双唇轻合，后牙留点空间。像轻声回应朋友一样哼 m，只拖长「妈」开头的鼻音，不加元音。','稳住 m，不换字、不重新起音，跟着五个音连起来哼。','第二轮到最后一个 1 时，慢慢开口接「啊」。听音量是否突然变化。'],
  tip:'唇鼻有一点振感就够了，感觉不明显也没关系。若鼻塞或喉咙发紧就先停。'},
 {name:'真声',title:'真声 · a',notes:[1,2,3,4,5],syllable:'a',goal:'把说话的清晰感带进旋律',
  steps:['用日常说话的音量说「妈」，把后面的 a 稍微延长。选个接近说话的主音。','先用「妈」起音，再把 a 连着唱过五个音。每个音一拍，下巴不跟着抬。','听最后一个音能否和第一个音一样清楚，停下后再自然说一次「妈」。'],
  tip:'越高越想喊时，先降调或只唱前三个音。别把厚重的声音硬推上去。'},
 {name:'假声',title:'假声探索 · hu',notes:[5,4,3,2,1],syllable:'u',goal:'试着让声音轻一点',
  steps:['先点 5 试听。这是本组第一个音。只在舒服的高度试，不用寻找自己的最高音。','像远处一声轻轻的「呜」，用很短的 h 起头，再把 u 连到下面四个音。','允许声音变轻或稍有转换。唱完用自然说话声回应一句「嗯，好」。'],
  tip:'气声很重就先哼 m 再接 u。找不到明显假声也没关系，先保留轻松的音色。'},
 {name:'唱一句歌',title:'短句 · 风轻轻吹过',notes:[1,2,3,2,1],lyrics:['风','轻','轻','吹','过'],goal:'把同一份轻松带进歌词',
  steps:['先说「风轻轻吹过」，计划在「风」前吸气，在「过」后补气。','跟练第一轮只哼 m，第二轮换回五个字。字头短一些，把主要时值留给元音。','停下琴声，再唱一次。想象风是从身边轻轻吹过，让最后的「过」自然收住。'],
  tip:'一加歌词就挤，试着在一个音上说唱这句话。保留平顺的起音，再加回旋律。'}
];
const whyTasks=[
 '颤唇让声道出口间歇性变窄，改变声带上方的压力和声学反馈，属于半闭合声道练习。上行再回到原点，可以听出转弯时有没有突然冲气或加力。嘴唇颤动能帮你观察气流，却不能单独证明发声正确。',
 '闭唇哼 m 减少了反复换字的动作。1 到 3 的跨度只有四个半音，适合先练连贯。再回到 1 接 a，可以比较打开嘴前后是否仍然平顺。',
 '五个相邻的音逐级上行，可以较容易地听出从哪个音开始想加大音量。只唱一个元音，能先排除咬字动作带来的影响。',
 '从自己舒服的稍高音开始，顺势下行，可以观察声音变低时有没有突然变重、变挤。下行不自动等于假声，重点是保留轻松、清楚的声音。',
 '与哼鸣共用同一条旋律，音高和节奏保持一致。如果加上字就变紧，可以定位是哪个字的辅音、舌位或口型变化打断了声音。'
];
let lyric='风轻轻吹过';
const noteName=n=>['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'][n%12]+(Math.floor(n/12)-1);
const degree=(t,n)=>t+[0,2,4,5,7][n-1];
const freq=n=>440*Math.pow(2,(n-69)/12);
let currentTask=0, tonic=48, bus=null, playMode='', animId=0, noteButtons=[];
const idleHelp='合成琴声给出音高。听一遍后，跟着亮起的音符唱两轮。';
$('tasks').innerHTML=tasks.map((t,i)=>'<button data-task="'+i+'">'+t.name+'</button>').join('');
function pickTask(i){
  stopMusic();endLab();
  currentTask=i;setSelected('tasks',i);
  const t=tasks[i];$('feedback').hidden=true;
  $('lyricsForm').hidden=i!==4;$('whyTask').textContent=whyTasks[i];
  $('whyTask').parentElement.open=false;
  if(i===4){
    t.title='短句 · '+lyric;t.lyrics=Array.from(lyric);
    t.steps[0]='先说「'+lyric+'」，计划在「'+t.lyrics[0]+'」前吸气，在「'+t.lyrics[4]+'」后补气。';
    t.steps[2]=lyric==='风轻轻吹过'?'停下琴声，再唱一次。想象风是从身边轻轻吹过，让最后的「过」自然收住。':'停下琴声，再唱一次。选一个想让人听清的词，像说话一样自然地强调它。';
  }
  $('songTitle').textContent=t.title;$('taskGoal').innerHTML=icon('ear')+t.goal;
  $('steps').innerHTML=t.steps.map(s=>'<li>'+s+'</li>').join('');
  $('correction').innerHTML='<b>卡住时</b>'+t.tip;drawScore();
}
function drawScore(){
 const t=tasks[currentTask];
 $('pitch').innerHTML=icon('volume')+noteName(tonic);$('pitch').setAttribute('aria-label','试听主音 '+noteName(tonic));
 $('up').disabled=tonic>=64;$('down').disabled=tonic<=45;
 $('score').style.setProperty('--n',t.notes.length);$('score').classList.toggle('many',t.notes.length>6);
 $('score').innerHTML=t.notes.map((n,j)=>{
    const word=t.lyrics?t.lyrics[j]:currentTask===3&&j===0?'hu':t.syllable;
    const label=noteName(degree(tonic,n));
    return '<button class="note" style="--deg:'+n+'" data-idx="'+j+'" title="试听 '+label+'" aria-label="试听 '+n+'，'+label+'"><b>'+n+'</b><span>'+word+'</span></button>';
 }).join('');
 noteButtons=Array.from($('score').children);
}
function stopMusic(done=false){
  if(bus)fadeOut(bus); bus=null;playMode='';cancelAnimationFrame(animId);
  noteButtons.forEach(b=>b.classList.remove('hit'));
  $('status').textContent=done?'本轮完成':'等待开始';
  $('elapsed').style.width=done?'100%':'0%';
  $('guide').innerHTML=icon('play')+'开始跟练';$('listen').innerHTML=icon('volume')+'听一遍';
  $('audioTip').textContent=done?'先歇一会儿，看看说话是否和平时一样轻松。':idleHelp;
}
// Schedule on the audio clock. Animation reads the same times, independent of frame rate.
function piano(ac,out,n,time,len,gain=1){
 const f=freq(n);
 [[1,1,1.1],[2.001,.39,.72],[3.004,.18,.55],[4.009,.095,.3],[5.02,.05,.27],[6.038,.035,.22]].forEach(([ratio,level,decay],i)=>{
   const tone=ac.createOscillator(),a=ac.createGain();
   const top=.145*level*gain, end=time+len;
   tone.frequency.value=f*ratio;
   const a0=time+.009;
   a.gain.setValueAtTime(0,time);a.gain.linearRampToValueAtTime(top,a0);
   a.gain.exponentialRampToValueAtTime(top*Math.exp(-len/decay),end);
   a.gain.exponentialRampToValueAtTime(.00001,end+.16);
   tone.connect(a).connect(out);tone.start(time);tone.stop(end+.18);
 });
}
function metronome(ac,out,time){
 const tick=ac.createOscillator(),g=ac.createGain();tick.frequency.value=880;
 g.gain.setValueAtTime(.058,time);g.gain.exponentialRampToValueAtTime(.00002,time+.052);
 tick.connect(g).connect(out);tick.start(time);tick.stop(time+.06);
}
function play(mode,idx=-1){
 const playing=playMode===mode;stopMusic();endLab();
 if(playing&&(mode==='guide'||mode==='listen'))return;
 const ac=audioContext();if(!ac)return;
 playMode=mode;bus=ac.createGain();bus.connect(ac.destination);
 const t0=ac.currentTime+.08,beat=60/Number($('speed').value),t=tasks[currentTask],total=t.notes.length;
 let end=t0,events=[];
 function noteRun(title,help){
   for(let j=0;j<total;j++){
     piano(ac,bus,degree(tonic,t.notes[j]),end,beat*.97);
     events.push({time:end,idx:j,title,help});end+=beat;
   }
 }
 function ready(r){
   const duration=beat;
   for(let i=0;i<2;i++){
    events.push({time:end,idx:-1,title:'准备 · '+(2-i),help:'听两拍提示音，准备第 '+r+' 轮。需要时轻轻吸一口气。'});
    metronome(ac,bus,end);end+=duration;
   }
 }
 if(mode==='single'){
   const n=idx<0?tonic:degree(tonic,t.notes[idx]);
   piano(ac,bus,n,t0,.85);
   events.push({time:t0,idx,title:'试听 · '+noteName(n),help:'只要这个音舒服就好。也可以点击其他数字，单独试听。'});
   end=t0+.98;
 }else{
   $('feedback').hidden=true;
   $(mode).innerHTML=icon('stop')+(mode==='guide'?'停止跟练':'停止试听');
   noteRun(mode==='listen'?'听一遍':'先听旋律','先听不唱，留意旋律的方向和第一个音的高度。');
   if(mode==='guide'){
     for(let r=1;r<=2;r++){
       events.push({time:end,idx:-1,title:'休息一下',help:r===1?'保持自然呼吸，等两声提示音再开始。':'放松下巴和肩颈，正常呼吸。感觉疲劳就停止。'});
       end+=r===1?1.7:4;
       ready(r);noteRun('跟唱 · '+r+' / 2',currentTask===4?(r===1?'这一遍先哼 m，把字换成连贯的声音。':'唱回歌词，在「'+t.lyrics[4]+'」字自然收住。'):currentTask===1&&r===2?'最后一个 1，慢慢打开嘴唇接「啊」。':'跟亮起的数字轻轻唱，有余气就收住。');
     }
   }
   end+=.16;
 }
 let j=-1;
 function frame(){
   const now=ac.currentTime;
   if(now>=end){
    const finished=mode==='guide';stopMusic(finished);
    if(finished)$('feedback').hidden=false;
    if(mode==='listen'){$('audioTip').textContent='如果两端的音都舒服，就可以开始跟练了。';$('status').textContent='试听结束';}
    return;
   }
   if(j+1<events.length && now>=events[j+1].time){
     while(j+1<events.length&&now>=events[j+1].time)j++;
     const ev=events[j];
     if($('status').textContent!==ev.title)$('status').textContent=ev.title;
     $('audioTip').textContent=ev.help;
     noteButtons.forEach((b,i)=>b.classList.toggle('hit',i===ev.idx));
   }
   if(mode!=='single')$('elapsed').style.width=(100*Math.max(0,(now-t0)/(end-t0)))+'%';
   animId=requestAnimationFrame(frame);
 }
 animId=requestAnimationFrame(frame);
}
$('score').onclick=e=>{const b=e.target.closest('button');if(b)play('single',+b.dataset.idx);};
$('listen').onclick=()=>play('listen');$('guide').onclick=()=>play('guide');
$('pitch').onclick=()=>play('single');
function transpose(inc){
  stopMusic();tonic=Math.max(45,Math.min(64,tonic+inc));$('feedback').hidden=true;drawScore();play('single');
}
$('up').onclick=()=>transpose(1);$('down').onclick=()=>transpose(-1);
$('speed').onchange=()=>{stopMusic();$('feedback').hidden=true;};
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopMusic();endLab();}});
window.addEventListener('pagehide',()=>{stopMusic();endLab()});
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')){endLab();stopMusic();}});
pickTask(0);
const cleanPhrase=s=>Array.from(String(s)).filter(x=>/\p{Script=Han}/u.test(x)).join('');
const validPhrase=s=>Array.from(cleanPhrase(s)).length===5;
function putLyric(s){
  lyric=s;$('lyricsInput').value=s==='风轻轻吹过'?'':s;
  pickTask(4);
  $('lyricsHelp').textContent='正在练「'+s+'」。仍用练习旋律，每个字一拍。保存练习记录时会在本机记下这五个字。';
}
$('lyricsForm').onsubmit=e=>{
  e.preventDefault();
  const raw=$('lyricsInput').value.trim().replace(/[，。、！·…？,.!?\s]/gu,'');
  if(!validPhrase(raw)||raw!==cleanPhrase(raw)){
    $('lyricsHelp').textContent='请填入五个汉字，例如「天边一朵云」。空格和常用标点会自动忽略。';$('lyricsInput').focus();return;
  }
  putLyric(raw);$('lyricsInput').blur();
};
$('defaultLyrics').onclick=()=>putLyric('风轻轻吹过');
const storageKey='voicelab.practice.v1';
let logs=[],hasStorage=true;
try{const raw=localStorage.getItem(storageKey);logs=raw?JSON.parse(raw):[];if(!Array.isArray(logs))logs=[];}catch{hasStorage=false;}
const feelings=['轻松','有些费力','不适，已停练'];
const advice=['下次用相同的调和速度再试。能轻松重复，再增加一个变化。','先休息。下次缩到三个音，减小音量，或换到更舒服的调。','今天先停练，让声音休息。若持续不适或突然失声，请及时就医。'];
function counter(){$('count').hidden=logs.length===0;$('count').textContent=String(logs.length);}
function storeLogs(){
 try{localStorage.setItem(storageKey,JSON.stringify(logs));hasStorage=true;}catch{hasStorage=false;}counter();
}
counter();
const modal=$('modal'),bodyEl=$('modal-body');
function showDialog(title,html){
 stopMusic();endLab();
 $('modal-title').textContent=title;bodyEl.innerHTML=html;
 if(!modal.open)modal.showModal();
 $('close').focus({preventScroll:true});modal.scrollTop=0;
}
$('close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}};
$('routine').onclick=()=>showDialog('第一次怎么练？',
 '<p>先用三到五分钟完成一次短练习。中间留出休息，时间和次数都可以缩短。今天只检查一件事，唱完一句还能不能自在地说话。</p>'+
 '<ol class="steps route"><li><b>先留个参照</b>自然说「风轻轻吹过」，记住自己的音量、下巴和喉咙的感觉。肩放松，头轻轻立在身体上方。</li>'+
 '<li><b>气息和起音</b>发两秒均匀的 s，再用说话时的音高哼一声「嗯」。不憋气，感觉轻松才继续。</li>'+
 '<li><b>跟一组 1 2 3 2 1</b>选哼鸣，试听主音和最高音。跟琴哼两轮，第二轮末尾接「啊」。唱完歇一会儿。</li>'+
 '<li><b>换回歌词</b>选「唱一句歌」，比较哼鸣和加词后的费力程度。再自然说一遍原句，记下最轻松的一次是怎么做到的。</li></ol>'+
 '<p class="fine">之后几次先重复这条路线。能稳定复现时再加唇颤音，最后探索真声和假声。出现疼痛、沙哑或明显疲劳就停。</p><button class="btn primary" data-task="1">'+icon('music')+'从哼鸣开始</button>');
function openRecord(){
 showDialog('记下这次练习','<p class="log-meta">'+(currentTask===4?lyric:tasks[currentTask].name)+'　主音 '+noteName(tonic)+'　'+Number($('speed').value)+' BPM</p>'+
 '<form id="memo"><fieldset><legend>练后说话的感觉</legend><div class="feels">'+feelings.map((f,j)=>'<label><input type="radio" name="feeling" required value="'+j+'"><span>'+f+'</span></label>').join('')+'</div></fieldset>'+
 '<div id="advice" aria-live="polite"></div><label class="memo-label" for="note">下次想记得的事（选填）</label><textarea id="note" maxlength="300" rows="3" placeholder="比如：最后一个音放轻后，不用抬下巴了。"></textarea>'+
 '<p class="fine">记录只保存在当前浏览器，清除站点数据后会消失。</p><button type="submit" class="btn primary">'+icon('check')+'保存记录</button></form>');
 $('memo').onchange=e=>{if(e.target.name==='feeling')$('advice').textContent=advice[+e.target.value];};
 $('memo').onsubmit=e=>{
  e.preventDefault();
  const idx=Number(new FormData($('memo')).get('feeling'));
  logs.unshift({at:Date.now(),task:currentTask,lyric:currentTask===4?lyric:null,tonic,bpm:Number($('speed').value),feeling:idx,note:$('note').value.trim()});
  storeLogs();$('feedback').hidden=true;openJournal();
 };
}
function openJournal(){
 showDialog('练习记录','<div class="log-meta"></div><div class="entries"></div><button class="btn primary" id="writeLog">'+icon('pen')+'记录当前练习</button>');
 bodyEl.querySelector('.log-meta').textContent=hasStorage?'共 '+logs.length+' 次，保存在这个浏览器中。':'浏览器没有开放本地存储。本次记录仅在页面关闭前可见。';
 const entries=bodyEl.querySelector('.entries');
 if(!logs.length)entries.innerHTML='<div class="empty">'+icon('note')+'<h3>还没有练习记录</h3><p>练完一组后，记下当时的音高和体感。下次打开，就知道从哪里开始。</p></div>';
 logs.forEach((log,i)=>{
   if(!log||!tasks[log.task]||!Number.isFinite(log.at))return;
   const item=document.createElement('article');
   item.innerHTML='<div class="entry-top"><b></b><span></span></div><small></small><p></p><div class="entry-bottom"><button class="text-btn" data-resume>用这个调练习</button><button class="remove">删除</button></div>';
   item.querySelector('b').textContent=(log.task===4&&validPhrase(log.lyric)?cleanPhrase(log.lyric):tasks[log.task].name)+' · '+noteName(Number(log.tonic))+' · '+Number(log.bpm)+' BPM';
   item.querySelector('span').textContent=feelings[log.feeling];
   item.querySelector('small').textContent=new Intl.DateTimeFormat('zh-CN',{dateStyle:'medium',timeStyle:'short'}).format(new Date(log.at));
   item.querySelector('p').textContent=log.note||advice[log.feeling];
   item.querySelector('[data-resume]').onclick=()=>{modal.close();tonic=Math.min(64,Math.max(45,+log.tonic||48));$('speed').value=[72,88,104].includes(log.bpm)?log.bpm:88;if(log.task===4&&validPhrase(log.lyric))putLyric(cleanPhrase(log.lyric));else pickTask(+log.task);goTo('practice');};
   item.querySelector('.remove').onclick=function(){if(this.dataset.sure){logs.splice(i,1);storeLogs();openJournal();}else{this.textContent='确认删除';this.dataset.sure='true';}};
   entries.appendChild(item);
 });
 $('writeLog').onclick=openRecord;
}
['record','reflect'].forEach(k=>$(k).onclick=openRecord);
document.querySelector('[data-journal]').onclick=openJournal;
