'use strict';
(() => {
 const content = [
  {
   tag:'喉部俯视 · 上方为前，下方为后', title:'先分清两层「声带」',
   captions:['两侧留有空间','上层组织向中间靠'],
   alts:['从喉部上方向下看，下方的两条真声带已经靠近，假声带位于外侧。','橙色箭头指向中线。两侧假声带往里靠，从上方看，真声带有一部分被遮住。'],
   look:'米白色的<strong>真声带</strong>在下层，发声时本来就会靠近、振动。上层两侧还有一对<strong>假声带</strong>。看右图，它们向里靠，遮住了部分真声带。',
   feel:'你可能觉得喉咙两边往里夹，声音听着紧，想轻一点就断。仅凭这种感觉，没法判断是哪一层在用力。',
   note:'假声带是解剖名称，唱假声时仍由真声带振动。健康歌手也可能出现图中的收拢，不能靠这张图诊断自己。',
   keys:[['ivory','真声带'],['sage','假声带'],['dash','原来位置']]
  },
  {
   tag:'喉部俯视 · 上方为前，下方为后', title:'从前后看，也可能挤在一起',
   captions:['前后距离较大','前后组织相互靠近'],
   alts:['会厌根部在图上方，杓区在下方，二者之间可看见真声带。','会厌根部和杓区相互靠近，橙色区域从前后两端遮挡部分真声带。'],
   look:'注意上端的<strong>会厌根部</strong>和下端的<strong>杓区</strong>（喉后方两处小隆起）。它们相互靠近时，从上方能看到的真声带会变短。',
   feel:'有些人形容像喉咙里“卡了一下”，持续一个音也得一直使劲。体感无法区分前后和左右收紧，两者也可能同时出现。',
   note:'图里变短的是视野中能看见的部分。健康歌手也有这种变化，具体情况需结合发声任务和喉镜检查判断。',
   keys:[['ivory','真声带'],['amber','会厌根部'],['sage','杓区'],['dash','原来位置']]
  },
  {
   tag:'镜中侧面 · 留意下巴和肩膀',title:'音往上走，下巴也跟着走了吗？',
   captions:['下巴能自由活动','抬头、伸下巴、耸肩'],
   alts:['短发男生自然说话般的侧面，头在躯干上方，肩膀放松，下巴能活动。','同一位男生的头向前上方抬起，下巴超过原来高度。颈侧、下颌下方和肩部以橙色标出。'],
   look:'回想冲高音的前一刻，或看自己以前的侧面录像。对比<strong>下巴有没有先抬、颈侧有没有突然绷起、肩膀有没有一起往上提</strong>。',
   feel:'唱完一个字，下巴还僵着，后牙像咬住了，脖子前面有牵扯感。这些比镜子里某个角度更值得留意。',
   note:'橙色标出观察位置。抬头本身不能说明夹嗓，重点是你是否得靠这个动作才能唱出来。不要把下巴用力往回压。',
   keys:[['orange','留意的部位'],['dash','原来的下巴高度']]
  },
  {
   tag:'起音听辨 · 同一音高，同一峰值',title:'第一个字有没有突然冲出来？',
   captions:['声音逐渐建立','先停顿，再突然变响'],
   alts:['音量随时间平滑上升，维持片刻后回落。','短暂静音后，音量迅速达到同样的峰值，然后平稳回落。'],
   look:'把设备音量调小，依次点两个试听。只听声音开头。右边先空了一下，声音随后突然出现。留意平常唱第一个字时，有没有<strong>先憋住，再把字顶出来</strong>的感觉。',
   feel:'如果平时能轻松说「妈」，一唱第一个字却要先锁住喉咙，先停下来。等说话舒服后，可以用短短的 m 带出 a，留意开口时有没有第二次用力。',
   note:'这里只合成了音量随时间的变化，不是真人夹嗓录音。起音干脆也可能是演唱选择，声音的开头不能证明声带受力大小。',
   keys:[]
  }
 ];
 const steps=[
   ['把「妈」开头的 m 留长一点','像平常说话那样轻声说「妈」。第二次先轻合双唇，哼一声短短的 m，再顺着打开到 a，中间不憋气。','第一个字有没有更容易出来？有没有少一次喉头突然顶住的感觉？'],
   ['让 m 和 a 连成同一个音','在说话舒服的高度轻哼 m，双唇慢慢分开，接一个短 a。只改口形，不需要再吸气，也不用把下巴撑到底。','唇边的振感淡了很正常。听音量有没有突然跳大，感受下巴还能不能自然动。'],
   ['把最高的音先拿掉','用「呜」只唱两个相邻的舒服音，再回到第一个音。照镜子观察下巴，让头随身体自然放松。不要立刻重试原来的高音。','第二个音能否不用仰头、加大音量就轻松唱出？如果仍要使劲，今天就停在这里。'],
   ['把收尾提前一点','把原来那句歌缩短两三个字，在意思合适的地方提前换气。用说话般的音量唱短句，趁还有余气就收住。','最后一个字能否自然结束？下一口气能否安静吸入？不用靠挤出最后一点气证明自己气息长。']
 ];
 const palette={ink:'#264b42',body:'#a6c4ad',green:'#69a18a',ivory:'#fff4d7',ochre:'#efc483',orange:'#e48758',rust:'#ac4324'};
 const {ink,body,green,ivory,ochre,orange,rust}=palette;
 const path=(d,fill='none',stroke=ink,width=1.85,attrs='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" '+attrs+'/>';
 const dash=d=>path(d,'none','#514438',1.9,'stroke-dasharray="4 5"');
 const arrow=(x,y,rot,len=34)=>'<g transform="translate('+x+' '+y+') rotate('+rot+')">'+
    path('M-'+len+' 0H0M-10 -8L0 0L-10 8','none','#fff6de',8)+path('M-'+len+' 0H0M-10 -8L0 0L-10 8','none',rust,4.2)+'</g>';
 const chart=(svg,alt,n,box='0 0 260 226')=>'<svg viewBox="'+box+'" role="img" aria-label="'+alt+'" fill="none" stroke-linejoin="round" stroke-linecap="round"><defs>'+
   '<pattern id="texture'+n+'" patternUnits="userSpaceOnUse" width="4.2" height="4.2" patternTransform="rotate(32)"><circle cx="2" cy="2" r=".65" fill="#331b13" opacity=".34"/></pattern>'+
   '<pattern id="stripes'+n+'" patternUnits="userSpaceOnUse" width="3.8" height="3.8" patternTransform="rotate(48)"><path d="M1 0V4" stroke="#533927" stroke-width="1.1" opacity=".32"/></pattern></defs>'+svg+'</svg>';
 const paper=(d,n,stripe=false)=>path(d,'url(#'+(stripe?'stripes':'texture')+n+')','none');
 const mirror=(fn)=>[0,1].map(j=>'<g transform="'+(j?'translate(260 0) scale(-1 1)':'')+'">'+fn(j)+'</g>').join('');
 // Both plates show phonation. Only the supraglottic layer changes between views.
 function larynx(index,amount,right){
   const s=index===0?amount:0, h=index===1?amount:0;
   const n=right?'R':'L';
   const surround='M130 8C83 7 41 45 34 98Q24 150 60 186Q83 211 130 214Q175 212 201 184C235 150 237 96 208 51Q183 9 130 8Z';
   const folds='M130 42Q108 46 94 73C76 99 80 139 91 164Q95 185 130 186Q166 186 170 164C180 126 184 99 166 73Q153 46 130 42Z';
   let a=path(surround,body,ink,2.5)+paper(surround,n)+
    path('M130 27C80 24 46 78 54 133Q65 188 130 197Q197 188 206 133C214 78 180 24 130 27Z','#204e43')+
    path(folds,ivory,'#5b5343',1.7)+
    path('M130 49Q123 109 129 171H131Q137 109 130 49Z','#173f38','#173f38',1);
   const margin=x=>'M114 45C'+(91+40*x)+' 74 '+(85+34*x)+' 114 '+(89+28*x)+' 140Q'+(93+30*x)+' 161 88 170';
   a+=mirror(()=>{
      const falseFold=margin(s)+'Q64 165 58 134Q45 80 84 48Q103 33 114 45Z';
      return path('M104 73Q89 121 107 153M113 65Q103 107 117 160','none','#e2b075',1.5)+
       path(falseFold,green)+paper(falseFold,n)+
       (s>0?
          path(margin(s)+' Q93 161 89 140C85 114 91 74 114 45Z',orange,rust,1.6)+dash(margin(0)):'')+
       path('M98 52Q55 81 69 132M44 108Q47 70 74 50M46 125Q47 146 62 157','none','#dce7bf',2.6);
   });
   const back=dy=>'M61 '+(159-dy*.45)+'Q70 '+(139-dy*.65)+' 98 '+(152-dy)+'Q118 '+(145-dy)+' 128 '+(175-dy)+'Q128 '+(190-dy)+' 109 '+(197-dy*.45)+'C91 201 58 187 61 '+(159-dy*.45)+'Z';
   const front=dy=>'M59 57Q87 10 130 16Q176 11 201 57C174 42 156 '+(47+dy)+' 130 '+(54+dy)+'C103 '+(47+dy)+' 81 42 59 57Z';
   const f=front(34*h);
   a+=path(f,ochre,'#6e5538',2.1)+paper(f,n);
   if(h>0)a+=path('M59 57C81 42 103 47 130 54C156 47 174 42 201 57C174 42 156 '+(47+34*h)+' 130 '+(54+34*h)+'C103 '+(47+34*h)+' 81 42 59 57Z',orange,'none')+dash('M62 56C81 42 103 47 130 54C156 47 174 42 198 56');
   a+=path('M82 39Q130 8 179 39','none','#fff1ba',3);
   a+=mirror(()=>{
     const ary=back(34*h);
     return path(ary,green,ink,2)+paper(ary,n)+
       (h>0?path('M61 '+(159-15.3*h)+'Q70 '+(139-22.1*h)+' 98 '+(152-34*h)+'Q118 '+(145-34*h)+' 128 '+(175-34*h)+'L128 175Q118 145 98 152Q70 139 61 159Z',orange,rust,1.45)+dash('M61 159Q70 139 98 152Q118 145 128 175'):'')+
       path('M71 162Q78 155 96 177Q102 189 89 183Q68 176 71 162Z','#94bba4','#3c6a59',1.6);
   });
   if(s>.04)a+=mirror(()=>arrow(75+s*34,111,0,17+s*19));
   if(h>.04)a+=arrow(130,44+h*31,90,20+h*21)+arrow(130,171-h*32,-90,21+h*21);
   return chart(a,content[index].alts[Number(right&&amount>0)],n);
 }
 function profile(amount,right){
  const n=right?'R':'L',t=amount;
  const neck='M80 97Q100 132 78 '+(180-t*20)+'L42 '+(204-t*22)+'L167 206Q151 188 '+(157+6*t)+' '+(173-7*t)+'L'+(161+8*t)+' '+(165-8*t)+'Q'+(151+9*t)+' '+(156-12*t)+' '+(158+17*t)+' '+(127-t*21)+'Z';
  const shirt='M23 220Q25 '+(199-21*t)+' 62 '+(191-25*t)+'Q76 '+(185-27*t)+' 88 '+(177-21*t)+'Q120 '+(203-18*t)+' 151 '+(181-12*t)+'Q177 '+(189-13*t)+' 185 220Z';
  const head='M91 126C70 111 64 86 73 59Q86 22 132 24Q176 22 186 58L184 74C190 84 204 90 204 95Q202 98 193 100L192 107L196 110L189 114L194 119Q195 123 189 125Q188 129 191 137L186 148L140 142L110 126L91 126Z';
  const hair='M83 138Q79 119 67 110L68 114Q47 90 55 67L49 75Q49 45 73 28L64 28Q84 11 111 15L102 10C130 4 138 24 164 11Q162 17 157 20Q172 23 182 14Q177 24 174 25Q193 23 194 39L186 36Q195 48 182 54Q174 46 157 43L148 64L128 67L121 88L115 94Q110 81 97 89Q88 100 105 111Z';
  let a=path(neck,'#f7cb98')+paper(neck,n)+path(shirt,'#317766',ink,2.3)+paper(shirt,n,true)+
     path('M46 '+(211-t*21)+'Q77 '+(204-t*23)+' 90 '+(187-t*20)+'Q124 '+(213-t*19)+' 149 '+(191-t*13),'none','#afd3ac',2.8);
  a+=path('M105 '+(110-5*t)+'Q113 '+(144-8*t)+' 137 '+(185-16*t)+'Q128 '+(184-16*t)+' 120 '+(181-17*t)+'L96 '+(113-4*t)+'Z',t>.03?'#e88552':'#e4ae7d',t>.03?'#af5528':'#bd865c',1.6,'opacity="'+(.38+.62*t)+'"');
  a+='<g transform="translate('+(14*t)+' '+(-5*t)+') rotate('+(-19*t)+' 111 102)">'+path(head,'#ffdbac','#624e34',2)+paper(head,n)+
    path('M87 50Q100 34 124 32Q90 43 95 83Q84 79 87 50Z','#dc9264','none')+
    path(hair,'#1d5147',ink,2.3)+paper(hair,n,true)+
    path('M67 76Q68 31 118 23M86 99Q87 54 129 35M109 65Q130 59 143 36M65 86Q66 95 77 106','none','#5a8b75',2)+
    path('M116 90Q106 80 101 89Q95 101 108 110Q117 115 118 103','#ffce94','#78503b',2)+
    path('M107 94Q113 90 112 100M158 70Q170 62 180 69L177 71Q170 68 158 70M161 77Q171 82 178 76M188 98L194 97','none','#64442e',2.1)+
    path('M194 109Q169 106 180 118L193 119Z','#873e2b','#ab512f',1.4)+
    path('M187 106Q180 103 172 109M181 122Q188 125 193 122','none','#ce582f',2.5)+
    path('M112 113L135 140L178 147','none','#975438',1.7);
  if(t>0)a+=path('M111 110L135 135L178 146L137 142Z','#ed7949','#bd4e26',1.3,'opacity="'+t+'"');
  a+='</g>';
  a+=dash('M152 149H237');
  if(t>.05)a+=arrow(232,149-31*t,-90,12+20*t)+arrow(38,191-26*t,-90,11+21*t);
  return chart(a,content[2].alts[Number(right&&amount>0)],n,'0 -18 260 244');
 }
 function drawOnset(right){
   const color=right?rust:'#146557',s=right?90:37,attack=right?3:46;
   let a=path('M12 106H248','none','#837e6c',1.1)+path('M'+s+' 30V182','none',color,1.8,'stroke-dasharray="3 5"');
   const envelope=x=>Math.min(1,Math.max(0,(x-s)/attack),Math.max(0,(241-x)/46));
   for(let x=s;x<242;x+=3.5){
     const height=(54+4*Math.sin(x*.7))*envelope(x);
     a+=path('M'+x+' '+(106-height)+'v'+(height*2),'none',color,2.2);
   }
   a+=path('M15 107H'+s+'L'+(s+attack)+' 43H195L241 106','none',color,2.1);
   a+='<line class="onsetNeedle" x1="15" x2="15" y1="16" y2="194" stroke="#1c342f" stroke-width="2.5" opacity="0"/>';
   return chart(a,content[3].alts[Number(right)],right?'R':'L');
 }
 let active=0, motion=0, liveTone=-1, toneBus=null,toneFrame=0;
 const motionButton=$('motionDemo'),slider=$('compareSlider'),toneButtons=[...$('onsetControl').querySelectorAll('button')];
 function picture(d,right){
   if(active<2)return larynx(active,d,right);
   if(active===2)return profile(d,right);
   return drawOnset(right);
 }
 function renderRight(pct){
   const d=pct/100;
   $('tensionView').innerHTML=picture(d,true);
   $('pressedTag').textContent=d<.02?'参考起点':active===3?'突然起音':active===2?'费力的例子':'可能的挤压';
   $('tensionCaption').textContent=content[active].captions[d<.02?0:1];
   slider.value=pct;
   slider.setAttribute('aria-valuetext',d<.02?'参考起点':d>.98?'示例终点':'图示变化中');
 }
 function cancelMotion(){
   cancelAnimationFrame(motion);motion=0;
   motionButton.innerHTML=icon('play')+'看变化';
 }
 function showMotion(){
   if(motion){cancelMotion();return;}
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){renderRight(+slider.value>50?0:100);return;}
   const start=performance.now();
   motionButton.innerHTML=icon('stop')+'暂停';
   const step=now=>{
     const p=Math.max(0,Math.min(1,(now-start-190)/1900));
     renderRight(Math.round(50-50*Math.cos(Math.PI*p)));
     if(p<1)motion=requestAnimationFrame(step);else cancelMotion();
   };
   motion=requestAnimationFrame(step);
 }
 slider.oninput=()=>{cancelMotion();renderRight(+slider.value)};
 motionButton.onclick=showMotion;
 function openComparison(i){
   cancelMotion();endLab();stopMusic();
   active=i;
   const d=content[i];
   setSelected('compareChoices',i);
   $('regularTag').textContent=i===3?'平顺起音':'轻松发声';
   $('baselineView').innerHTML=picture(0,false);
   $('baselineCaption').textContent=d.captions[0];
   renderRight(100);
   $('diagramKey').innerHTML=i===3?'横向表示时间，线条高度示意音量大小。仅供听辨。':d.keys.map(([type,name])=>'<span><i class="sample-'+type+'"></i>'+name+'</span>').join('');
   $('compareControl').hidden=i===3;$('onsetControl').hidden=i!==3;
   $('compareReading').innerHTML='<div class="eyebrow"><i></i>'+d.tag+'</div><h3>'+d.title+'</h3><p>'+d.look+'</p><p><strong>体感线索</strong>　'+d.feel+'</p><p class="fine compare-note">'+d.note+'</p>';
 }
 [...$('compareChoices').children].forEach((el,i)=>el.onclick=()=>openComparison(i));
 document.addEventListener('click',e=>{
   const el=e.target.closest('[data-open-compare]');
   if(!el)return;
   openComparison(+el.dataset.openCompare);
   if(!el.matches('a'))goTo('tension');
 });
 function guidance(i){
   setSelected('whenTight',i);
   const [title,how,check]=steps[i];
   $('releasePrompt').innerHTML='<strong>'+title+'</strong><p>'+how+'</p><p><b>留意</b>　'+check+'</p>';
 }
 [...$('whenTight').children].forEach((b,i)=>b.onclick=()=>{stopMusic();endLab();guidance(i)});
 // Same harmonic spectrum and peak amplitude in both samples. Only onset timing differs.
 window.cancelOnsetPreview=()=>{
   if(liveTone<0)return;
   cancelAnimationFrame(toneFrame);fadeOut(toneBus);toneBus=null;
   toneButtons[liveTone].innerHTML=icon('volume')+(liveTone?'听突然起音':'听平顺起音');
   const marker=document.querySelector('.onsetNeedle[opacity="1"]');if(marker)marker.setAttribute('opacity','0');
   liveTone=-1;
 };
 function playOnset(i){
   const wasPlaying=liveTone===i;stopMusic();endLab();if(wasPlaying)return;
   const ac=audioContext();if(!ac)return;
   const start=ac.currentTime+.055,duration=1.45;
   const at=x=>start+duration*(x-15)/226;
   const osc=ac.createOscillator(),env=ac.createGain();
   toneBus=ac.createGain();toneBus.connect(ac.destination);
   const harmonics=amplitudes(2);
   osc.setPeriodicWave(ac.createPeriodicWave(new Float32Array(harmonics.length+1),Float32Array.from([0,...harmonics]),{disableNormalization:true}));
   osc.frequency.value=196;
   const peak=.093/Math.hypot(...harmonics);
   env.gain.setValueAtTime(0,start);env.gain.setValueAtTime(0,at(i?90:37));
   env.gain.linearRampToValueAtTime(peak,at(i?93:83));env.gain.setValueAtTime(peak,at(195));env.gain.linearRampToValueAtTime(0,at(241));
   osc.connect(env).connect(toneBus);osc.start(start);osc.stop(start+duration+.02);
   liveTone=i;toneButtons[i].innerHTML=icon('stop')+'停止试听';
   const line=$(i?'tensionView':'baselineView').querySelector('.onsetNeedle');line.setAttribute('opacity','1');
   const frame=()=>{
     const fraction=Math.max(0,(ac.currentTime-start)/duration);
     if(fraction>=1){window.cancelOnsetPreview();return}
     line.setAttribute('transform','translate('+(226*fraction)+' 0)');toneFrame=requestAnimationFrame(frame);
   };
   frame();
 }
 toneButtons.forEach((el,i)=>el.onclick=()=>playOnset(i));
 openComparison(0);guidance(0);
})();
