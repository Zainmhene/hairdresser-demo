const Q=new URLSearchParams(location.search),AR=Q.get('lang')==='ar',POST=Q.get('fmt')==='post',W=1080,H=POST?1350:1920;
const tr=(e,a)=>AR?a:e,P=(r,p)=>POST?p:r;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const eo=x=>1-Math.pow(1-x,4),eio=x=>x<.5?8*x**4:1-Math.pow(-2*x+2,4)/2,back=x=>1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2);
const st=document.getElementById('stage');st.style.height=H+'px';
const TOP=P(200,56),dir=AR?'rtl':'ltr';
const head=(col,box,ink,mid)=>`<div class=bar dir=${dir} style="top:${TOP}px;color:${col}"><div class=logo><i style="background:${box};color:${ink}">次</i>TSUGI</div><div>${mid}</div></div>`;
const words=(s)=>s.split(' ').map(w=>`<span class=w>${w}</span>`).join(' ');
// T: positioned text. fit = target width
const T=(id,txt,o)=>`<div class="t ${o.c===0?'':'c'}" id=${id} dir=${dir} ${o.fit?`data-fit=${o.fit}`:''} style="top:${o.y}px;font:${o.f};color:${o.k};letter-spacing:${AR?0:(o.ls??'-.02em')};${o.s||''}">${words(txt)}</div>`;
const img=(id,src,s,cls='sh')=>`<img id=${id} class="${cls}" src="i/${src}" style="${s}">`;
const jit=(t,n,a=1)=>{const f=Math.floor(t*9)+n*17;const r=k=>{const x=Math.sin(f*12.9898+k*78.233)*43758.5453;return(x-Math.floor(x)-.5)*2};return[r(1)*a,r(2)*a,r(3)*a*.12]};
const TF=(e,x,y,s=1,r=0)=>e.style.transform=`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${s.toFixed(4)})`;
const slap=(e,t,t0,r,n=1)=>{const k=seg(t,t0,t0+.16),j=jit(t,n,1.2);e.style.opacity=k>0?1:0;TF(e,j[0],j[1],mix(1.55,1,k*k*(3-2*k)),r+mix(9,0,k)+j[2])};
const wd=(root,t,t0,o={})=>{[...root.querySelectorAll('.w')].forEach((w,n)=>{const k=eo(seg(t,t0+n*(o.d??.14),t0+n*(o.d??.14)+.48)),b=(1-k)*(o.b??22);w.style.opacity=k;w.style.filter=b>.3?`blur(${b.toFixed(1)}px)`:'none';w.style.transform=`translateY(${((1-k)*(o.y??34)).toFixed(1)}px) scale(${mix(o.s??1.06,1,k).toFixed(4)})`})};
const S=[];
/* 1 ─ newspaper, phone */
{const y0=P(318,150);
S.push({bg:'#ece3d2',d:3.2,html:`
 <div id=disc style="left:${P(130,190)}px;top:${P(830,470)}px;width:${P(820,700)}px;height:${P(820,700)}px;border-radius:50%;background:#d8261c"></div>
 <div class=paper style="background-image:url(i/paper2.jpg);opacity:.75"></div>
 ${head('#1b1917','#1b1917','#ece3d2',tr('Missed calls','مكالمات فائتة'))}
 <div style="left:64px;right:64px;top:${TOP+62}px;height:3px;background:#1b1917"></div>
 ${T('l1',tr('How many customers','كم زبون'),{y:y0,f:tr(`400 ${P(92,80)}px Ins`,`500 ${P(84,70)}px Taj`),k:'#1b1917'})}
 ${T('l2',P(tr('did you miss','ضاع منك'),tr('did you miss today?','ضاع منك اليوم؟')),{y:y0+P(tr(80,84),tr(82,74)),fit:tr(P(950,950),P(900,930)),f:tr('italic 400 200px Ins','900 200px Taj'),k:'#1b1917',ls:'-.035em'})}
 ${img('ph','phone.png',`left:${P(-30,-30)}px;top:${P(850,455)}px;width:${P(1040,860)}px`)}
 <div class="a slip" id=s1 style="left:${P(90,60)}px;top:${P(1450,990)}px;padding:18px 26px" dir=${dir}>${tr('14:02 &nbsp; Missed call','14:02 &nbsp; مكالمة فائتة')}</div>
 <div class="a slip" id=s2 style="left:${P(500,600)}px;top:${P(1520,1090)}px;padding:18px 26px" dir=${dir}>${tr('14:09 &nbsp; Missed call','14:09 &nbsp; مكالمة فائتة')}</div>
 <div class="a slip" id=s3 style="left:${P(190,130)}px;top:${P(1592,1180)}px;padding:18px 26px;background:#1b1917;color:#f8f3e8" dir=${dir}>${tr('14:31 &nbsp; They called someone else','14:31 &nbsp; اتصل بغيرك')}</div>
 
 ${POST?'':T('l4',tr('today?','اليوم؟'),{y:tr(618,668),f:tr('italic 400 170px Ins','900 140px Taj'),k:'#d8261c'})}`,
 up($,t){wd($.l1,t,-.1);wd($.l2,t,.3,{b:30});if(POST)$.l2.lastElementChild.style.color='#d8261c';else wd($.l4,t,.8,{b:30});
  const k=eo(seg(t,-.25,.7));TF($.disc,0,0,mix(.2,1,k)+t*.012);const ring=Math.max(0,Math.sin(t*2*Math.PI/1.6+.4))>.25&&t>.25?1:0;TF($.ph,Math.sin(t*95)*5*ring,mix(500,0,k)-t*0,1+t*.012,mix(-16,0,k)+Math.sin(t*88)*1.1*ring);
  slap($.s1,t,1.15,-5,1);slap($.s2,t,1.55,4,2);slap($.s3,t,2.0,-2.5,3)}})}
/* 2 ─ neon night */
S.push({bg:'#050505',d:3.2,html:`
 <div class=a id=nw style="left:0;top:${P(95,-55)}px;width:1080px;height:1621px;-webkit-mask-image:linear-gradient(transparent 60px,#000 190px)">${`<img id=off src=i/neon.jpg style="position:absolute;width:1080px;filter:brightness(.16) grayscale(1)"><img id=on src=i/neon.jpg style="position:absolute;width:1080px;filter:contrast(1.08) brightness(1.08)">`}</div>
 <div id=glow style="left:-200px;top:${P(150,0)}px;width:1480px;height:1000px;background:radial-gradient(closest-side,rgba(255,60,25,.33),transparent)"></div>
 <div style="left:0;right:0;bottom:0;height:${P(1000,760)}px;background:linear-gradient(transparent,rgba(5,5,5,.88) 45%,#050505 75%)"></div>
 ${head('#f4efe6','#f4efe6','#0b0a09',tr('Websites','مواقع إلكترونية'))}
 ${T('l1',tr('Your shop closes.','محلك يقفل.'),{y:P(1010,800),f:tr(`300 ${P(76,68)}px Arc`,`300 ${P(78,70)}px Cai`),k:'#cfc8bd'})}
 ${T('l2',tr('YOUR WEBSITE','موقعك'),{y:P(tr(1125,1105),tr(905,875)),fit:tr(930,P(700,560)),f:tr('900 170px Arc','1000 200px Cai'),k:'#fff',s:tr('font-stretch:112%;','')})}
 ${T('l3',tr('DOESN’T.','ما يقفل.'),{y:P(tr(1260,1335),tr(1035,1062)),fit:tr(930,P(860,700)),f:tr('900 170px Arc','1000 200px Cai'),k:'#ff4326',s:tr('font-stretch:112%;','')})}`,
 up($,t){const f=t<1.05?0:t<1.1?1:t<1.2?.08:t<1.26?.85:t<1.36?.15:1-.05*Math.sin(t*37)*Math.sin(t*11);$.on.style.opacity=f;$.glow.style.opacity=f;TF($.nw,0,0,1.0+t*.018);wd($.l1,t,.1);wd($.l2,t,1.05,{b:30});wd($.l3,t,1.35,{b:34})}});
/* 3 ─ cobalt magazine cover */
{const tk=(id,x,y,h,n)=>`<div class="a slip" id=${id} dir=${dir} style="left:${x}px;top:${y}px;width:300px;padding:20px 26px 18px"><div style="font:500 21px Int,Alx;opacity:.6">${tr('Booking','حجز جديد')}</div><div dir=ltr style="font:900 62px/1.05 Arc;letter-spacing:-.03em;text-align:${AR?'right':'left'}">${h}</div><div style="font:600 24px Int,Alx;border-top:3px dashed #1b191755;margin-top:10px;padding-top:10px">✓ ${n}</div></div>`;
S.push({bg:'#1a35ff',d:3.2,html:`
 <div class=paper style="background-image:url(i/paper0.jpg);opacity:.55"></div>
 ${head('#f6f1e4','#f6f1e4','#1a35ff',tr('Online booking','حجز أونلاين'))}
 ${T('l1',tr('BOOKED','محجوز'),{y:P(tr(292,225),tr(140,48)),fit:tr(980,960),f:tr('400 400px Ant','400 400px Lal'),k:'#f6f1e4',ls:'-.01em'})}
 ${img('ba','barber_s.png',`left:${P(75,185)}px;top:${P(tr(520,775),tr(340,575))}px;width:${P(960,740)}px`)}
 ${tk('s1',P(56,40),P(1130,tr(760,800)),'10:30',tr('Confirmed','تم التأكيد'))}
 ${tk('s2',P(700,745),P(tr(690,960),tr(500,640)),'13:00',tr('Confirmed','تم التأكيد'))}
 ${tk('s3',P(650,735),P(1220,tr(850,880)),'16:45',tr('Confirmed','تم التأكيد'))}
 <div class=a id=st style="left:-20px;right:-20px;top:${P(1440,1085)}px;height:${P(210,190)}px;background:#ffd21f;box-shadow:0 -10px 30px rgba(0,0,0,.25)"></div>
 ${T('l2',tr('While you work, they book.','وأنت تشتغل، زباينك يحجزون'),{y:P(tr(1482,1490),tr(1123,1130)),fit:940,f:tr('400 100px Ant','400 90px Lal'),k:'#14120f',ls:'-.005em',s:'transform-origin:50% 50%;'})}`,
 up($,t){const k=eo(seg(t,-.2,.6));TF($.l1,0,mix(300,0,k)-t*4,1);const b=eo(seg(t,.05,.85));TF($.ba,0,mix(900,0,b)-t*8,1+t*.014,mix(5,0,b));slap($.s1,t,.95,-7,1);slap($.s2,t,1.3,6,2);slap($.s3,t,1.65,4,3);
  const q=eo(seg(t,1.15,1.6));TF($.st,mix(AR?1200:-1200,0,q),0,1,-1.6);$.l2.style.rotate='-1.6deg';wd($.l2,t,1.35,{d:.1,b:14})}})}
/* 4 ─ acid lime, statue at 3am */
{const bb=(id,x,y,w,txt,me)=>`<div class="a" id=${id} dir=${dir} style="left:${x}px;top:${y}px;max-width:${w}px;padding:24px 34px;border-radius:38px;${me?'border-bottom-right-radius:6px;background:#0f0f0d;color:#d6ff3f':'border-bottom-left-radius:6px;background:#fff;color:#0f0f0d'};font:600 ${P(37,33)}px/1.35 Bri,Alx;white-space:nowrap">${txt}</div>`;
S.push({bg:'#d3fb3c',d:4,html:`
 <div class=paper style="background-image:url(i/paper3.jpg);opacity:.5"></div>
 ${head('#0f0f0d','#0f0f0d','#d3fb3c',tr('AI assistant','مساعد ذكي'))}
 <div class="t c" id=ck dir=ltr style="top:${P(265,95)}px;font:800 ${P(480,410)}px Bri;letter-spacing:-.05em;color:#0f0f0d">3:07</div>
 ${img('bu','bust_h.png',`left:${P(170,275)}px;top:${P(600,385)}px;width:${P(740,530)}px`)}
 <div class=a id=br style="left:${P(265,340)}px;top:${P(808,543)}px;width:${P(500,365)}px;height:${P(98,72)}px;background:#0f0f0d;color:#d3fb3c;display:flex;align-items:center;justify-content:center;gap:16px;font:800 ${P(42,31)}px Bri,Alx" dir=${dir}><b style="width:18px;height:18px;border-radius:9px;background:#d3fb3c"></b>${tr('ONLINE NOW','متصل الآن')}</div>
 ${bb('b1',P(56,44),P(1215,815),600,tr('Free tomorrow at 5?','في موعد بكرا الساعة 5؟'))}
 ${bb('b2',P(tr(420,400),tr(530,520)),P(1335,925),640,tr('Yes! Booked for 5pm ✓','أكيد! حجزتلك الساعة 5 ✓'),1)}
 <div class=a style="left:0;right:0;bottom:0;height:${P(470,290)}px;background:#0f0f0d"></div>
 ${T('l1',tr('3 in the morning.','الساعة 3 الفجر'),{y:P(1484,1090),f:tr(`500 ${P(50,46)}px Bri`,`400 ${P(50,46)}px Alx,Int`),k:'#d3fb3c'})}
 ${T('l2',tr('Still answering.','ولسّا يرد عنك'),{y:P(tr(1548,1555),tr(1150,1152)),fit:P(860,840),f:tr('800 130px Bri','800 110px Alx'),k:'#fff',ls:'-.05em'})}`,
 up($,t){const v=t<.55?'3:05':t<1.1?'3:06':'3:07';$.ck.textContent=v;TF($.ck,0,mix(-60,0,eo(seg(t,-.2,.5)))-t*5,1);const b=eo(seg(t,-.1,.75));TF($.bu,0,mix(1000,0,b)-t*6,1+t*.01,mix(-7,0,b));slap($.br,t,1.15,-3,1);
  for(const[e,a,o]of[[$.b1,1.55,'0% 100%'],[$.b2,2.35,'100% 100%']]){const k=seg(t,a,a+.3);e.style.transformOrigin=o;e.style.opacity=k>0?1:0;e.style.transform=`scale(${(k?back(k):0).toFixed(3)})`}
  wd($.l1,t,.25);wd($.l2,t,2.5,{b:28})}})}
/* 5 ─ pink swiss */
{const X=P(700,640),Y=P(850,575),B=P(340,270),aw=P(800,700);const tasks=tr(['Booking confirmed','Reminder sent','Follow-up sent','Review requested'],['تأكيد الحجز','تذكير الزبون','رسالة متابعة','طلب تقييم']);
S.push({bg:'#ffb6d3',d:3.2,html:`
 <div class=paper style="background-image:url(i/paper0.jpg);opacity:.45"></div>
 ${[1,2,3].map(i=>`<div style="top:0;bottom:0;left:${i*270}px;width:2px;background:#15101322"></div>`).join('')}
 ${[0,1,2,3].map(i=>`<div class=a id=r${i} style="left:${X-430}px;top:${Y-430}px;width:860px;height:860px;border-radius:50%;border:5px solid #f0320f"></div>`).join('')}
 <div id=btn style="left:${X-B/2}px;top:${Y-B/2}px;width:${B}px;height:${B}px;border-radius:50%;background:#f0320f"></div>
 ${img('am','arm.png',`left:${X-aw*.862}px;top:${Y-6}px;width:${aw}px`)}
 ${POST?'':`<div class=a style="left:0;bottom:0;"></div>`}
 ${head('#151013','#151013','#ffb6d3',tr('Automation','أتمتة'))}
 <div style="left:64px;right:64px;top:${TOP+62}px;height:8px;background:#151013"></div>
 ${T('l1',tr('One tap.','ضغطة.'),{c:0,y:P(300,142),f:tr(`900 ${P(168,140)}px Arc`,`900 ${P(140,100)}px Kuf`),k:'#151013',ls:'-.06em',s:AR?'right:64px;line-height:1.35;':'left:58px;'})}
 ${T('l2',tr('Done.','وخلص.'),{c:0,y:P(tr(450,470),tr(266,262)),f:tr(`900 ${P(168,140)}px Arc`,`900 ${P(140,100)}px Kuf`),k:'#f0320f',ls:'-.06em',s:AR?'right:64px;line-height:1.35;':'left:58px;'})}
 ${tasks.map((x,i)=>`<div class=a id=k${i} dir=${dir} style="left:${P(555,560)}px;width:${P(440,456)}px;top:${P(1265,905)+i*P(100,98)}px;height:${P(88,86)}px;background:#fff;color:#151013;display:flex;align-items:center;gap:20px;padding:0 24px;font:700 ${P(33,33)}px Arc,Kuf"><span id=c${i} style="flex:none;width:44px;height:44px;border-radius:50%;background:#151013;color:#fff;display:grid;place-items:center;font:700 26px Int">✓</span>${x}</div>`).join('')}`,
 up($,t){wd($.l1,t,-.05,{b:26});const hit=.95,p=seg(t,.3,hit),a=p<1?p*p*p:1,rl=seg(t,hit+.05,hit+.5);TF($.am,mix(-160,0,a)-12*eo(rl),mix(300,0,a)+34*eo(rl)+Math.sin(t*2)*4);const sq=t>hit?Math.exp(-(t-hit)*9):0;TF($.btn,0,0,1-.16*sq);
  for(let i=0;i<4;i++){const q=seg(t,hit+i*.17,hit+i*.17+1.5);if(POST){$['r'+i].style.opacity=.75-i*.17;TF($['r'+i],0,0,.48+i*.2);continue}$['r'+i].style.opacity=q>0?(1-q)*.9:0;TF($['r'+i],0,0,mix(.38,1.55,eo(q)))}
  wd($.l2,t,hit+.05,{b:30,s:1.3});for(let i=0;i<4;i++){const k=eo(seg(t,1.2+i*.27,1.6+i*.27));$['k'+i].style.opacity=k;TF($['k'+i],(1-k)*(AR?-260:260),0);$['c'+i].style.transform=`scale(${back(seg(t,1.42+i*.27,1.65+i*.27))||0})`;$['c'+i].style.opacity=seg(t,1.42+i*.27,1.45+i*.27)}}})}
/* 6 ─ red, Zain */
S.push({bg:'#dc2318',d:5.6,html:`
 <div class=paper style="background-image:url(i/paper2.jpg);opacity:.5"></div>
 ${head('#fff6ea','#fff6ea','#dc2318',tr('Zain, TSUGI','زين، TSUGI'))}
 ${T('l1',tr('YOUR PROBLEM','مشكلتك'),{y:P(tr(300,215),tr(140,55)),fit:tr(1000,900),f:tr('400 300px Ant','400 300px Lal'),k:'#16100e',ls:'-.01em'})}
 ${img('za','zain.png',`left:${P(-10,120)}px;top:${P(tr(450,475),tr(285,290))}px;width:${P(1100,840)}px;-webkit-mask-image:linear-gradient(#000 ${P(74,72)}%,transparent ${P(97,90)}%)`)}
 <div class=a id=fd style="left:0;right:0;bottom:0;height:${P(860,520)}px;background:linear-gradient(transparent,rgba(16,8,6,.8) 42%,#100806 72%)"></div>
 ${T('l2',tr('IS OUR PROBLEM','صارت مشكلتنا'),{y:P(tr(1278,1278),tr(903,880)),fit:tr(980,960),f:tr('400 300px Ant','400 300px Lal'),k:'#fff6ea',ls:'-.01em'})}
 <div class=a id=ct dir=${dir} style="left:64px;right:64px;top:${P(1520,1120)}px;height:${P(104,96)}px;background:#fff6ea;color:#16100e;display:flex;align-items:center;justify-content:center;font:800 ${P(42,42)}px Arc,Kuf">${tr('First 30-minute chat is free','أول 30 دقيقة استشارة مجاناً')}</div>
 <div class="t c" id=ur dir=ltr style="top:${P(1652,1240)}px;font:700 ${P(46,46)}px Arc;color:#fff6ea">tsugidigital.com</div>`,
 up($,t){const k=eo(seg(t,-.1,.6));wd($.l1,t,.0,{b:30,y:120});const z=eo(seg(t,.1,1.0));TF($.za,0,mix(1100,0,z)-t*5,1+t*.012);$.fd.style.opacity=seg(t,.25,.9);wd($.l2,t,1.25,{b:34,s:1.35,d:.18});const c=eo(seg(t,2.5,3));TF($.ct,mix(AR?1200:-1200,0,c),0);wd2($.ur,t,3.0)}});
function wd2(e,t,a){const k=eo(seg(t,a,a+.5));e.style.opacity=k;e.style.filter=k<.98?`blur(${(1-k)*18}px)`:'none'}
let acc=0;S.forEach((s,i)=>{s.st=acc;acc+=s.d;s.en=acc;const e=document.createElement('div');e.className='sc';e.style.background=s.bg;e.innerHTML=s.html;st.append(e);s.e=e;s.$={};e.querySelectorAll('[id]').forEach(n=>{s.$[n.id]=n})});
const gr=document.createElement('canvas');gr.id='gr';gr.width=W;gr.height=H;st.append(gr);const gx=gr.getContext('2d');const nz=document.createElement('canvas');nz.width=nz.height=640;{const g=nz.getContext('2d'),im=g.createImageData(640,640);let s=99;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<im.data.length;i+=4){const v=128+(r()+r()+r()-1.5)*120;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}g.putImageData(im,0,0)}
const TR=.44,dirs=['','L','U','R','U','L'],mbg=document.getElementById('mbg');
window.TOTAL=acc;
window.seek=t=>{S.forEach((o,i)=>{const a=o.st,b=o.en,first=i==0,last=i==S.length-1,vis=(first||t>a-TR/2)&&(last||t<b+TR/2);o.e.style.visibility=vis?'visible':'hidden';if(!vis)return;o.up(o.$,t-a);
  let dx=0,dy=0,v=0;const go=(T0,d,inn)=>{const k=seg(t,T0-TR/2,T0+TR/2),e=eio(k),m=inn?1-e:-e;v=Math.pow(Math.sin(k*Math.PI),2);if(d=='L')dx=m*W;if(d=='R')dx=-m*W;if(d=='U')dy=m*H};
  if(!first&&t<a+TR/2)go(a,dirs[i],1);else if(!last&&t>b-TR/2)go(b,dirs[i+1],0);
  o.e.style.transform=`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`;o.e.style.filter=v>.02?'url(#mb)':'none';if(v>.02)mbg.setAttribute('stdDeviation',dx?`${(v*46).toFixed(1)} 0`:`0 ${(v*60).toFixed(1)}`)});
 const f=Math.round(t*30),ox=(f*197)%640,oy=(f*331)%640;for(let x=-ox;x<W;x+=640)for(let y=-oy;y<H;y+=640)gx.drawImage(nz,x,y);return true};
(async()=>{S.forEach(s=>s.e.style.visibility='visible');await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));await document.fonts.ready;
 document.querySelectorAll('[data-fit]').forEach(e=>{const r=document.createRange();r.selectNodeContents(e);const w=[...e.querySelectorAll('.w')];const L=Math.min(...w.map(x=>x.getBoundingClientRect().left)),R=Math.max(...w.map(x=>x.getBoundingClientRect().right));const fs=parseFloat(getComputedStyle(e).fontSize);e.style.fontSize=(fs*e.dataset.fit/(R-L)).toFixed(1)+'px'});window.ready=true})();
