const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const K='khidene2';let S={xp:0,streak:0,last:'',days:{},m:{},claimed:{},stars:{},mood:{},dark:null,snd:true};
try{Object.assign(S,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.toLocaleDateString('en-CA')},T=()=>day();
const M=()=>S.m[T()]||(S.m[T()]={play:0,calm:0,focus:0,mood:0});
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),rnd=n=>Math.random()*n|0;
let AC;function beep(f=520,d=.15){if(!S.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(.15,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n||20)}catch(e){}};
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),2200)}
function confetti(){const c=$('#cf'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const p=Array.from({length:90},()=>({x:innerWidth/2,y:innerHeight*.4,vx:(Math.random()-.5)*14,vy:-Math.random()*13-3,r:4+Math.random()*5,c:`hsl(${rnd(360)} 90% 65%)`}));let t=0;(function f(){x.clearRect(0,0,c.width,c.height);p.forEach(o=>{o.x+=o.vx;o.y+=o.vy;o.vy+=.4;x.fillStyle=o.c;x.fillRect(o.x,o.y,o.r,o.r*1.6)});++t<110?requestAnimationFrame(f):x.clearRect(0,0,c.width,c.height)})()}
function touch(){const t=T();if(S.last!==t){S.streak=S.last===day(-1)?S.streak+1:1;S.last=t}}
function addXP(n){touch();S.xp+=n;S.days[T()]=(S.days[T()]||0)+n;save();const e=document.createElement('div');e.className='xp';e.textContent='+'+n+' ⭐';document.body.appendChild(e);setTimeout(()=>e.remove(),1100);render()}
const MS=[{k:'play',t:3,i:'🎮',n:'เล่นเกม 3 รอบ',go:'games'},{k:'calm',t:60,i:'🧘',n:'หายใจ 1 นาที',go:'calm'},{k:'focus',t:300,i:'🎯',n:'โฟกัส 5 นาที',go:'focus'},{k:'mood',t:1,i:'😊',n:'เช็กอารมณ์',go:'home'}];
function check(){MS.forEach(m=>{const id=T()+m.k;if(M()[m.k]>=m.t&&!S.claimed[id]){S.claimed[id]=1;addXP(20);toast('ภารกิจสำเร็จ +20 ⭐');confetti();buzz([30,40,30])}});save();render()}
const GAMES=[{id:'mem',n:'จับคู่',i:'🧩',c:'--c1'},{id:'seq',n:'จำลำดับ',i:'🎹',c:'--c2'},{id:'mth',n:'เลขไว',i:'➕',c:'--c3'},{id:'odd',n:'หาตัวต่าง',i:'👀',c:'--c4'}];
const stars=n=>'⭐⭐⭐'.split('').map((s,i)=>`<span class="${i<n?'y':''}">⭐</span>`).join('');
function render(){
 const lv=Math.floor(S.xp/100)+1,p=S.xp%100,h=new Date().getHours(),gr=h<11?'อรุณสวัสดิ์ ☀️':h<17?'สวัสดี 👋':h<20?'สวัสดีตอนเย็น 🌇':'ราตรีสวัสดิ์ 🌙',mo=S.mood[T()];
 const nx=MS.find(m=>M()[m.k]<m.t);
 $('#v-home').innerHTML=`<div class="card hero"><div class="ring"><svg width="84" height="84"><circle cx="42" cy="42" r="36" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="9"/><circle cx="42" cy="42" r="36" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-dasharray="226" stroke-dashoffset="${226-226*p/100}"/></svg><b>${lv}</b></div><div><h2>${gr}</h2><small>เลเวล ${lv} · ${S.xp} XP</small><small>🔥 ${S.streak} วันติด</small></div></div>
 <button class="big" data-go="${nx?nx.go:'games'}" style="margin-bottom:14px">${nx?'▶ '+nx.n:'▶ เล่นต่อ'}</button>
 <div class="card"><h3>วันนี้รู้สึกยังไง?</h3><div class="moods">${['😢','😕','😐','🙂','😄'].map((e,i)=>`<button data-mood="${i}" class="${mo===i?'s':''}">${e}</button>`).join('')}</div></div>
 <div class="card"><h3>ภารกิจวันนี้</h3>${MS.map(m=>{const v=Math.min(M()[m.k],m.t),d=v>=m.t;return`<div class="ms" data-go="${m.go}"><i>${m.i}</i><div>${m.n}<div class="bar"><u style="width:${v/m.t*100}%"></u></div></div><em>${d?'✅':'›'}</em></div>`}).join('')}</div>`;
 $('#gg').innerHTML=GAMES.map(g=>`<button class="card g" data-g="${g.id}" style="background:var(${g.c})"><span>${g.i}</span>${g.n}<div class="st">${stars(S.stars[g.id]||0)}</div></button>`).join('');
 const ds=[6,5,4,3,2,1,0].map(o=>({d:day(-o),x:S.days[day(-o)]||0,l:new Date(day(-o)+'T12:00').toLocaleDateString('th-TH',{weekday:'short'})})),mx=Math.max(20,...ds.map(d=>d.x)),ts=Object.values(S.stars).reduce((a,b)=>a+b,0);
 const B=[['🌱','เริ่ม',S.xp>0],['🔥','3 วัน',S.streak>=3],['⭐','6 ดาว',ts>=6],['🏆','300 XP',S.xp>=300],['💎','12 ดาว',ts>=12]];
 $('#v-stats').innerHTML=`<div class="card"><h3>7 วันล่าสุด</h3><div class="bars">${ds.map((d,i)=>`<div class="${i==6?'t':''}"><u style="height:${d.x/mx*110}px"></u>${d.l}</div>`).join('')}</div></div>
 <div class="card nums"><div><b>${lv}</b><span>เลเวล</span></div><div><b>${S.streak}</b><span>🔥 วันติด</span></div><div><b>${ts}</b><span>⭐ ดาว</span></div></div>
 <div class="card"><h3>เหรียญ</h3><div class="bd">${B.map(b=>`<div class="${b[2]?'':'lk'}"><i>${b[0]}</i>${b[1]}</div>`).join('')}</div></div>`}
function go(v){$$('section').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));$$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.go===v));if(v!=='calm')calmStop();render();scrollTo(0,0)}
let gid=0;
function open(id){const g=GAMES.find(x=>x.id===id);$('#gt').textContent=g.i+' '+g.n;$('#sheet').classList.add('on');({mem,seq,mth,odd})[id]()}
function close(){gid++;$('#sheet').classList.remove('on');render()}
function end(id,n,msg){gid++;S.stars[id]=Math.max(S.stars[id]||0,n);M().play++;addXP(5+n*5);check();confetti();buzz([40,40,40]);beep(780,.4);
 $('#gb').innerHTML=`<div class="res"><div class="e">${['🙂','👏','🎉','🏆'][n]}</div><div class="st">${stars(n)}</div><p>${msg||'เก่งมาก!'}</p><button class="big" id="again">เล่นอีก</button><br><br><button class="big alt" id="gx2">กลับ</button></div>`;
 $('#again').onclick=()=>open(id);$('#gx2').onclick=close}
function mem(){const id=++gid,e=[...'🐶🌸🍎⭐🚀🎈'],c=shuf([...e,...e]);let op=[],mv=0,f=0,lock=false;
 $('#gb').innerHTML=`<div class="hud">จำนวนครั้ง <b id="mv">0</b></div><div class="grid g4">${c.map((x,i)=>`<button class="card c" data-i="${i}"><span>${x}</span></button>`).join('')}</div>`;
 $$('.c').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(lock||b.classList.contains('flip')||b.classList.contains('ok'))return;b.classList.add('flip');beep(400+i*20,.1);op.push(i);
  if(op.length==2){mv++;$('#mv').textContent=mv;const[a,z]=op,A=$$('.c')[a],Z=$$('.c')[z];
   if(c[a]==c[z]){A.className=Z.className='card c ok';op=[];f++;beep(900,.2);buzz();if(f==6)setTimeout(()=>gid===id&&end('mem',mv<=8?3:mv<=12?2:1,'จับคู่ครบ!'),600)}
   else{lock=true;setTimeout(()=>{if(gid!==id)return;A.classList.remove('flip');Z.classList.remove('flip');op=[];lock=false},800)}}})}
function seq(){const id=++gid;let s=[],u=0,busy=true;
 $('#gb').innerHTML=`<div class="hud">ด่าน <b id="rd">0</b></div><div class="grid g2">${[0,1,2,3].map(i=>`<button class="pad p${i}" data-i="${i}"></button>`).join('')}</div><p class="hint" id="hn">ดูให้ดี…</p>`;
 const lit=i=>{const p=$$('.pad')[i];if(!p)return;p.classList.add('on');beep(260+i*110,.3);setTimeout(()=>p.classList.remove('on'),350)};
 const play=async()=>{busy=true;u=0;s.push(rnd(4));$('#hn').textContent='ดูให้ดี…';await wait(700);for(const i of s){if(gid!==id)return;lit(i);await wait(650)}if(gid!==id)return;$('#hn').textContent='ตาคุณ! 👆';busy=false};
 $$('.pad').forEach(p=>p.onclick=()=>{if(busy)return;const i=+p.dataset.i;lit(i);if(i!==s[u]){busy=true;const r=s.length-1;return setTimeout(()=>end('seq',r>=6?3:r>=4?2:1,'ถึงด่าน '+r),500)}
  if(++u===s.length){busy=true;$('#rd').textContent=s.length;buzz();setTimeout(()=>gid===id&&play(),800)}});play()}
function mth(){const id=++gid;let n=0,ok=0;
 const q=()=>{if(gid!==id)return;if(n>=8)return end('mth',ok>=7?3:ok>=5?2:1,`ถูก ${ok}/8`);n++;let A=2+rnd(8),B=2+rnd(8),o=rnd(3),t,a;
  if(o==0){t=`${A} + ${B}`;a=A+B}else if(o==1){t=`${A+B} − ${B}`;a=A}else{A=2+rnd(5);B=2+rnd(5);t=`${A} × ${B}`;a=A*B}
  const s=new Set([a]);while(s.size<3){const v=a+rnd(7)-3;if(v>0)s.add(v)}
  $('#gb').innerHTML=`<div class="dots">${Array.from({length:8},(_,i)=>`<i class="${i<n?'d':''}"></i>`).join('')}</div><div class="q">${t} = ?</div>${shuf([...s]).map(v=>`<button class="opt" data-v="${v}">${v}</button>`).join('')}`;
  $$('.opt').forEach(b=>b.onclick=()=>{$$('.opt').forEach(x=>x.disabled=true);const v=+b.dataset.v;if(v===a){ok++;b.classList.add('good');beep(800);buzz()}else{b.classList.add('bad');beep(200,.3);$$('.opt').find(x=>+x.dataset.v===a).classList.add('good')}setTimeout(q,850)})};q()}
function odd(){const id=++gid,P=[['🍎','🍅'],['😀','🙂'],['🐱','🐶'],['🌕','🌝'],['⭐','🌟'],['🔵','🟣']];let n=0,ok=0;
 const q=()=>{if(gid!==id)return;if(n>=8)return end('odd',ok>=7?3:ok>=5?2:1,`ถูก ${ok}/8`);n++;const big=n>3,sz=big?16:9,p=P[rnd(P.length)],t=rnd(sz);
  $('#gb').innerHTML=`<div class="dots">${Array.from({length:8},(_,i)=>`<i class="${i<n?'d':''}"></i>`).join('')}</div><p class="hint">แตะตัวที่ไม่เหมือน</p><div class="grid ${big?'g4':'g3'}">${Array.from({length:sz},(_,i)=>`<button class="tile" data-i="${i}">${i===t?p[1]:p[0]}</button>`).join('')}</div>`;
  $$('.tile').forEach(b=>b.onclick=()=>{if(+b.dataset.i===t){ok++;beep(800);buzz()}else beep(200,.3);$$('.tile').forEach(x=>x.disabled=true);setTimeout(q,400)})};q()}
// calm
let cd=1,ct=null,cs=null,ph=null,amb=true,nz=null;
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function noise(on){try{if(!on){nz&&nz.stop();nz=null;return}AC=AC||new(window.AudioContext||window.webkitAudioContext)();const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}const s=AC.createBufferSource();s.buffer=b;s.loop=true;const g=AC.createGain();g.gain.value=.5;s.connect(g);g.connect(AC.destination);s.start();nz=s}catch(e){}}
function calmStop(){clearInterval(cs);clearInterval(ph);cs=null;noise(false);$('#orb').style.transform='scale(.8)';$('#bt').textContent='พร้อม';$('#cgo').textContent='เริ่มหายใจ';$('#ct').textContent=cd+':00'}
function calmGo(){if(cs)return calmStop();let left=cd*60,inh=true;$('#cgo').textContent='หยุด';if(amb&&S.snd)noise(true);
 const br=()=>{$('#orb').style.transform=inh?'scale(1.5)':'scale(.8)';$('#bt').textContent=inh?'หายใจเข้า':'หายใจออก';inh=!inh};br();ph=setInterval(br,4000);
 cs=setInterval(()=>{left--;M().calm++;$('#ct').textContent=fmt(left);check();if(left<=0){calmStop();addXP(10+cd*5);toast('สงบมาก 🌿');confetti()}},1000)}
// focus
let fd=5,ft=null;
function focusStop(f){clearInterval(ft);ft=null;$('#fgo').textContent='เริ่มโฟกัส';$('#fc').style.strokeDashoffset=0;if(f){$('#fp').firstChild.textContent='🥀';toast('ออกจากหน้านี้ ต้นไม้เหี่ยว');}else{$('#fp').firstChild.textContent='🌱';$('#ft').textContent=fd+':00'}}
function focusGo(){if(ft)return focusStop();let tot=fd*60,left=tot;$('#fgo').textContent='ยอมแพ้';$('#fp').firstChild.textContent='🌱';
 ft=setInterval(()=>{left--;M().focus++;const p=1-left/tot;$('#ft').textContent=fmt(left);$('#fc').style.strokeDashoffset=691*p;$('#fp').firstChild.textContent=p<.33?'🌱':p<.66?'🌿':'🌳';
  if(left<=0){focusStop();$('#fp').firstChild.textContent='🌸';addXP(15+fd);confetti();toast('โฟกัสสำเร็จ 🎉')}check()},1000)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ft)focusStop(true)});
document.addEventListener('click',e=>{const t=e.target.closest('[data-go],[data-mood],[data-g],[data-d]');if(!t)return;
 if(t.dataset.go)go(t.dataset.go);
 else if(t.dataset.g)open(t.dataset.g);
 else if(t.dataset.mood!==undefined){S.mood[T()]=+t.dataset.mood;M().mood=1;beep(600);buzz();check()}
 else if(t.dataset.d){const box=t.parentElement;if(box.id==='cd'&&!cs){cd=+t.dataset.d;$('#ct').textContent=cd+':00'}else if(box.id==='fd'&&!ft){fd=+t.dataset.d;$('#ft').textContent=fd+':00'}else return;$$('.chip',box).forEach(c=>c.classList.toggle('s',c===t))}});
$('#gx').onclick=close;$('#cgo').onclick=calmGo;$('#fgo').onclick=focusGo;
$('#amb').onclick=function(){amb=!amb;this.classList.toggle('s',amb);if(cs)noise(amb&&S.snd)};
$('#bs').onclick=()=>{S.snd=!S.snd;$('#bs').textContent=S.snd?'🔊':'🔇';if(!S.snd)noise(false);save()};
function theme(){const d=S.dark||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');document.documentElement.dataset.theme=d;$('#bd').textContent=d==='dark'?'☀️':'🌙'}
$('#bd').onclick=()=>{S.dark=document.documentElement.dataset.theme==='dark'?'light':'dark';theme();save()};
$('#bs').textContent=S.snd?'🔊':'🔇';theme();render();
