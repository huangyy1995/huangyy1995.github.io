'use strict';
const $ = id => document.getElementById(id);
const icon = name => '<svg class="ic" aria-hidden="true"><use href="#icon-'+name+'"/></svg>';
const times = (n, draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
const systems = [
  {
    name:'呼吸与支撑', sub:'肺、膈肌与肋间肌', role:'提供气流', tag:'breath',
    label:['吸气时','唱出时'],
    desc:['吸气时膈肌收缩下移，胸廓扩大，气流进入肺内。','唱出时胸廓逐渐回收，膈肌整体趋向上移，气流离开肺。'],
    title:'为什么吸气时，小腹也会动？',
    how:'空气沿气管进入肺。吸气时，肺下方像穹顶一样的<strong>膈肌</strong>收缩下降，肋间肌也帮助胸廓展开。腹腔内的器官受到推移，所以你可能感到下肋向外、小腹略微隆起。空气一直留在呼吸道和肺里。',
    do:'把手掌轻放在两侧下肋，像准备说一句话那样吸气。只发「丝」开头的 s，轻轻拖长，让手随肋骨自然回收。还有气时就停。',
    check:'肩颈不用抢着抬，气声从头到尾比较匀，小腹可以随呼气逐渐回收。别把肚子顶住，也别突然猛收。',
    more:'“核心微微用力”到底用了什么力？',
    detail:'唱一句话要调节声带下方的气压。肺里气多时，胸肺的弹性回缩就能提供一部分压力，吸气肌可以减缓回缩。气量减少后，腹肌等呼气肌会按需要参与。老师说的“支撑”可以理解成这套持续变化的协调。力度取决于音高、响度和句长，腹部不必全程绷紧。',lab:0,link:'试试均匀呼气'
  },
  {
    name:'声带与振动', sub:'喉、声带与声门', role:'产生声音', tag:'folds',
    label:['安静呼吸','发声慢放'],
    desc:['从上向下看，左右声带分开，中间的空隙叫声门。','声带靠近后，在气流作用下反复振动。图中只示意一个简化周期。'],
    title:'一口气，怎么就有了音高？',
    how:'在气管顶端的喉里，有左右两条柔软的<strong>声带</strong>。安静吸气时它们分开。发声时肌肉使它们靠近，声门上下的压差、气流与组织弹性共同维持振动，把连续的气流切成一串脉冲。',
    do:'轻说「嗯，好」，第二次只把开头的「嗯」拉长一点。不要先憋气，也不要先吹掉一大口气。听声音从哪里开始变清楚。',
    check:'声音起得平顺，能轻松停下，再说话也一样自在。耳朵能分辨漏气声或突兀的起音，却不能据此判断声带有没有完全闭合。',
    more:'音高、响度和“闭合力度”有什么区别？',
    detail:'每秒振动 220 次，基频就是 220 Hz，听起来约为 A3。升高八度时，频率变成 440 Hz。喉内肌肉会调节声带的长度、刚度和参与振动的质量。响度还受声门下压、振动方式和声道影响。别靠加大音量冲高音，也不必用挤喉去换取“闭合”。',lab:1,link:'比较 f 和 v'
  },
  {
    name:'声道与共鸣', sub:'咽腔、口腔与鼻腔', role:'塑造音色', tag:'tract',
    label:['闭口哼 m','开口唱 a'],
    desc:['哼 m 时双唇合拢，软腭放低，声音主要从鼻腔传出。','唱口元音 a 时嘴唇打开，软腭通常抬起，声音主要从口腔传出。'],
    title:'同一个音，为什么能唱出不同的字？',
    how:'声带振动提供基频和许多倍频成分，叫作<strong>谐波</strong>。声波经过咽腔、口腔和与之连通的鼻腔时，有些频率更突出。改变舌位、唇形、下巴开度和软腭位置，就改变了声音的频谱和听到的音色。',
    do:'哼「mmm」，慢慢放开嘴唇，接成「妈——」。保持音高大致不变，再连起来唱「咿、啊、乌」。感受舌头和嘴唇在换位置。',
    check:'音色和振感可以变，音高与音量尽量平稳。哼鸣时唇鼻可能发麻，打开唱 a 后减弱很正常。没明显振感也可以唱得轻松。',
    more:'“打开喉咙”和“鼻腔共鸣”怎么理解？',
    detail:'试着安静吸一小口气，留意舌根、下巴没有卡住的感觉，然后像说话一样唱一个短音。可以保留这种活动余地，不用把哈欠做到最大或固定压低喉头。哼 m 确实需要鼻腔通路，唱不同元音时软腭会调整。面部振感和经鼻腔辐射的声音是两件事。',lab:2,link:'听同一个音换元音'
  }
];
// Labeled plates share the same simplified geometry with the three chapter illustrations.
function plate(i, key, state=0, mini=false) {
 const p = (d,fill='none',stroke='#244d47',width=1.7,other='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" '+other+'/>';
 const label=(name,x,y,px,py,side='left')=>{
  const s=side==='left'?-1:1, ax=s===1?325:-65, tx=ax-s*name.length*14.4;
  return '<g class="part-label" fill="#264f46"><text x="'+ax+'" y="'+(y+5)+'" text-anchor="'+(s===1?'end':'start')+'">'+name+'</text>'+p('M'+(tx-5*s)+' '+y+'H'+x+'L'+px+' '+py,'none','#62736c',1.2)+'<circle cx="'+px+'" cy="'+py+'" r="3.5" fill="#21564a" stroke="#faf7ef" stroke-width="1"/></g>';
 };
 const flow=(d,reverse=false,c='#147767')=>p(d,'none',c,3.2,'stroke-dasharray="4 8" class="airflow '+(reverse?'back':'')+'"');
 const dots='url(#'+key+'dots)', shade='url(#'+key+'shade)', hatch='url(#'+key+'hatch)';
 let art='', txt='';
 if(i===0){
   let lungs='M112 38C102 26 87 30 71 45C42 71 23 120 21 173Q20 195 30 196C55 178 78 179 101 166Q114 157 115 129Q115 104 122 88C120 69 123 50 112 38ZM148 38C157 25 174 31 190 46C224 80 240 139 239 174Q239 198 230 196Q206 183 182 178C154 172 148 170 158 154Q166 138 154 122Q139 103 138 88C141 69 137 50 148 38Z';
   let dia=state?'M12 209Q35 161 76 160Q102 159 133 179Q194 143 225 184L248 208L247 221Q201 175 154 192Q131 206 110 195Q55 172 12 221Z':'M12 209Q31 175 77 173C108 170 119 182 135 182C154 182 162 172 189 177Q226 183 248 208L247 221Q210 192 177 195C160 197 145 202 130 202C107 201 93 191 73 192Q35 193 12 221Z';
   let wind='M120 9L120 69C118 82 108 88 92 99L97 108L130 87L163 107L168 97C147 86 140 78 140 68L140 9Z';
   let branch='M101 98Q75 112 53 141M86 108L78 81L82 60M78 84L66 75M79 89L60 94M74 119L48 115M66 128L65 147L53 168M65 146L74 159M66 130L45 137M82 110L93 123L91 142M93 124L101 133M58 136L43 156M81 116L76 132L78 143M65 148L44 156M90 108L101 114';
   let fine='M81 62l-6 8M66 75l-5 5M75 98l-13 8M54 117l-7-5M53 141l-11 2M49 152l-1 11M47 155l-12 3M50 134l-9-7M73 160l-3 8M84 117l3 15M95 137l8 2M98 130l8-3M69 149l11-5M98 108l11 3M79 80l7-7M75 130l-6-2M86 100l-13-4M54 168l-12 5M61 157l2 11';
   art='<g transform="'+(state?'translate(14 6) scale(.894 .845)':'')+'">'+p(lungs,'#ef9974','#724836',2.1)+p(lungs,dots,'none')+
    p('M30 185Q32 105 77 50Q55 107 54 146Q93 140 114 115Q116 156 95 164Q52 176 30 185M182 43Q228 83 231 184L214 171C194 151 209 100 182 43',shade,'none')+
    p('M35 175Q54 124 104 111M36 123Q51 122 68 127M226 178Q215 135 153 107','none','#894c3d',1.8)+
    p('M27 161Q38 80 82 47M48 101Q57 77 71 63M193 60Q223 104 226 138','none','#ffe1c0',3);
   for(let j=0;j<2;j++)art+='<g transform="'+(j?'translate(260 0) scale(-1 1)':'')+'">'+p(branch,'none','#854637',5.5)+p(branch,'none','#ffe1af',3.15)+p(fine,'none','#88412d',1.45)+'</g>';
   art+=p(wind,'#ffdfac','#754c38',1.9)+p('M124 10V70Q124 80 107 94M136 10V70Q136 80 154 94','none','#f9b081',3)+times(9,n=>p('M120 '+(10+n*7)+'q10 4 20 0','none','#855841',1.25))+
    times(4,n=>p('M'+(119-n*6)+' '+(77+n*5)+'l7 9M'+(141+n*6)+' '+(77+n*5)+'l-7 9','none','#855841',1.25))+
    p(dia,'#e0673e','#77442b',2)+p(dia,hatch,'none')+'</g>';
   if(!mini){
    art+=flow('M130 -4V70L95 96',!!state)+flow('M130 70L165 96',!!state);
    const y=state?149:183;
    txt=label('气管',86,17,120,31)+label('肺',1,108,state?55:49,state?90:92)+label('支气管',236,64,158,state?87:99,'right')+ label('膈肌',236,211,190,y+4,'right');
    art+=p(state?'M131 224V187m-7 8 7-8 7 8':'M131 209V235m-7-8 7 8 7-8','none','#146657',2.7);
   }
 }
 if(i===1){
   const shell='M130 9C85 9 49 46 38 92Q24 151 62 187Q74 201 97 207Q130 216 163 207C189 200 214 179 222 142C236 78 190 9 130 9Z';
   const open='M130 47Q115 94 92 151Q90 166 103 171Q132 184 157 171Q169 165 168 151Q145 94 130 47Z';
   const slit='M130 47Q125 90 126 151Q126 166 128 171Q130 174 132 171Q134 166 134 151Q135 92 130 47Z';
   const shut='M130 47Q129.5 90 129.5 151Q129.5 166 129.5 171Q130 171 130.5 171Q130.5 166 130.5 151Q130.5 92 130 47Z';
   const lining='M130 43C105 35 84 71 78 101Q75 119 76 148Q71 173 99 182Q130 196 161 182Q189 173 184 148Q189 114 182 101C174 66 153 35 130 43Z';
   const side='M129 38C83 37 54 87 63 132C68 161 90 144 89 126C89 94 100 71 129 38Z';
   art=p(shell,'#8db6a5','#214d47',2.5)+p(shell,dots,'none')+p('M42 93Q56 37 108 20Q58 60 62 109L75 165L57 167Q30 136 42 93M161 23Q207 51 217 115L199 155Q213 73 161 23Z',shade,'none')+
   p('M74 43Q130 1 186 43Q151 26 130 45Q107 27 74 43Z','#b6cdac','#31685b')+
   p(lining,'#fff2d5','#345448',2.5);
   for(let j=0;j<2;j++){
    art+='<g transform="'+(j?'translate(260 0) scale(-1 1)':'')+'">'+p(side,'#539582','#224f46',2.2)+p(side,hatch,'none')+
    p('M110 49Q68 88 76 134M90 43Q64 55 55 90M48 105Q44 134 60 148','none','#cbe0b6',2.4)+
    p('M69 151C49 146 47 161 64 182C85 209 113 204 112 181C112 170 100 170 95 175C87 161 85 154 69 151Z','#a1c1a5','#285647',2)+
    p('M63 166Q79 161 86 183Q76 191 63 166M114 191Q123 194 130 194','none','#467f70',2.1)+
    p('M96 146Q105 100 126 56','none','#d9a775',1.65)+'</g>';
   }
   art+=p('M116 183Q130 188 144 183Q140 207 130 206Q120 207 116 183Z','#468875','none');
   if(!state)art+=p(open,'#163d39','#21493e',2.5)+p('M128 60Q129 85 106 155Q129 168 153 155L130 60Z','#102f30','none');
   else art+='<path d="'+slit+'" fill="#153832" stroke="#1b403c" stroke-width="1.5">'+(matchMedia('(prefers-reduced-motion: reduce)').matches?'':'<animate attributeName="d" dur="1.1s" repeatCount="indefinite" values="'+slit+';'+shut+';'+shut+';'+slit+'"/>')+'</path>';
   if(!mini)txt=label('声带',49,62,state?107:106,97)+label('声门',236,128,130,129,'right')+label('杓状软骨',43,204,83,182)+'<text class="orientation" x="130" y="0">前</text><text class="orientation" x="130" y="233">后</text>';
 }
 if(i===2){
   const face='M74 223Q82 181 64 149C44 117 35 83 55 48Q81 3 143 10Q189 16 199 47Q205 60 201 70C203 84 228 100 226 106Q223 113 211 114L209 125Q219 130 214 135L210 139Q220 145 209 151L208 157L207 177L201 182L169 180Q157 185 160 196L164 204L158 211L160 223';
   const nose='M116 115Q115 80 148 64Q174 50 192 72Q198 87 211 103L194 109Q166 101 136 112L134 120Z';
   const tongue=state?'M145 186Q134 164 144 150Q155 138 174 145L197 151Q195 160 179 164L171 174Q158 175 157 186Z':'M145 186Q137 164 144 142Q145 126 166 125Q179 124 196 140Q194 149 181 156L168 173Q157 176 156 187Z';
   art=p(face,'#f3ce8a','#695134',2.5)+p(face,dots,'none')+p('M75 149Q34 94 64 50Q96 4 159 18Q98 28 83 59Q67 98 94 146L98 216H81Q87 174 75 149Z',shade,'none')+
   p('M92 223Q104 184 96 136Q93 110 104 80L114 86Q102 132 109 162L107 223','#e2ac67','#89613a',1.5)+
   times(7,n=>p('M'+(n<3?91+n:94)+' '+(136+n*12)+'l12-2','none','#89613a',1.2))+
   p('M116 217Q122 179 114 146L115 109L135 111L135 124Q149 111 189 114L203 127L206 138L196 154L145 165L140 206L140 217','#eaf3dc','#745632',1.8)+p(nose,'#eaf3dc','#745632',1.8)+p('M116 102H134V132H116Z','#eaf3dc','none')+
   p('M137 94C145 80 174 81 184 87Q156 85 149 95Q142 101 137 94ZM144 78Q154 64 180 74L159 74Z','#d89951','#865438',1.3)+
   p('M148 105Q188 98 201 117L198 127Q179 111 151 117Z','#fff2cc','#866440')+
   p(state?'M155 105Q139 106 115 106Q111 111 119 116L154 116':'M155 105Q133 108 127 126Q123 140 131 139Q141 121 155 116','#dd8050','#874527',1.8)+p(tongue,'#e58051','#974a32')+p(tongue,hatch,'none')+
   p('M147 175Q148 164 157 168Q160 172 165 172M147 187L141 188L141 213M188 77Q192 81 198 79M204 109l8-2M128 190l11 2-10 3','#bd613c','#815535',1.8)+
   p('M200 123l-1 11 6 1 1-7M199 154l-1-10 6-1 1 8','#fff9e8','#765633',1.25)+
   p(state?'M202 136L210 134L215 134L225 139L216 143L205 146L198 144L198 135':'M199 136L210 136L211 141L199 141','#eaf3dc','none')+
   p(state?'M205 127Q216 127 215 133L205 135ZM204 147L214 144Q217 153 205 152Z':'M205 127Q218 130 214 136L205 139Z M205 139L214 136Q222 145 207 150Z','#c05838','#7f462c',1.3);
   if(!mini){
    art+=state?flow('M130 190Q118 145 141 134T206 139L244 139'):flow('M130 190Q118 148 124 108Q132 81 169 98T218 107L239 117');
    txt=label('鼻腔',233,36,169,81,'right')+label('口腔',249,84,171,state?134:121,'right')+label('舌',232,184,161,157,'right')+label('软腭',65,66,137,115)+label('咽腔',55,144,123,153)+label('声带',57,197,130,192);
   }
 }
 return '<svg class="plate '+(mini?'mini':'large')+'" viewBox="'+(mini?'0 0 260 232':'-75 -12 410 260')+'" '+(mini?'aria-hidden="true"':'role="img" aria-label="'+systems[i].desc[state]+'"')+' fill="none" stroke-linejoin="round" stroke-linecap="round"><defs><pattern id="'+key+'dots" width="3.8" height="3.8" patternUnits="userSpaceOnUse" patternTransform="rotate(26)"><circle cx="1.7" cy="1.7" r=".64" fill="#362c1f" opacity=".35"/></pattern><pattern id="'+key+'hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M1 0V4" stroke="#473724" stroke-width=".88" opacity=".43"/></pattern><pattern id="'+key+'shade" width="2.8" height="2.8" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><path d="M1 0V3" stroke="#372622" stroke-width=".88" opacity=".46"/></pattern></defs>'+art+txt+'</svg>';
}
const setSelected=(container,i)=>Array.from($(container).children).forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
function openPlate(i) {
  const d=systems[i];setSelected('systems',i);
  $('atlas').innerHTML='<figure><div class="plate-controls" id="plateControls" role="group" aria-label="切换结构状态">'+d.label.map((t,j)=>'<button data-mode="'+j+'">'+t+'</button>').join('')+'</div><div id="schematic"></div><figcaption id="plateExplain" aria-live="polite"></figcaption><a href="#tension" class="compare-bridge" data-open-compare="'+[3,0,2][i]+'">'+icon('book')+['憋住再出声？听起音对照','夹嗓时，喉内可能有什么变化？','越唱越仰头？看下巴和颈部'][i]+'</a></figure>'+
    '<div class="atlas-text"><h3>'+d.title+'</h3><p>'+d.how+'</p><section class="experience"><b>试一试</b><p>'+d.do+'</p><b>留意</b><p>'+d.check+'</p></section><details><summary>'+d.more+'</summary><p>'+d.detail+'</p></details><button class="text-btn" data-lab="'+d.lab+'">'+icon(i===2?'ear':'wave')+d.link+'</button></div>';
  const change=j=>{setSelected('plateControls',j);$('schematic').innerHTML=plate(i,'big',j);$('plateExplain').textContent=d.desc[j];};
  $('plateControls').onclick=e=>{const b=e.target.closest('button');if(b)change(Number(b.dataset.mode))};
  change(0);
}
$('systems').innerHTML=systems.map((d,i)=>'<button class="system '+d.tag+'" data-system="'+i+'" aria-controls="atlas"><span class="system-copy"><small>'+d.role+'</small><b>'+d.name+'</b><span>'+d.sub+'</span></span>'+plate(i,'thumb'+i,0,true)+'</button>').join('');
$('systems').onclick=e=>{const b=e.target.closest('button'); if(b)openPlate(Number(b.dataset.system)); };
openPlate(0);
