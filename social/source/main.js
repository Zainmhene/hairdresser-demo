import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
const Q=new URLSearchParams(location.search), AR=Q.get('lang')==='ar', POST=Q.get('fmt')==='post';
const L=AR?1:0, tr=(e,a)=>L?a:e, FF=AR?'Al':'Fr, In';
const W=1080,H=1920;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), seg=(t,a,b)=>cl((t-a)/(b-a)), mix=(a,b,k)=>a+(b-a)*k;
const eo=x=>1-Math.pow(1-x,4), eio=x=>x<.5?8*x**4:1-Math.pow(-2*x+2,4)/2, back=x=>1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2);
const rnd=(s=>()=>{s=(s*16807)%2147483647;return s/2147483647})(4242);
const BR=0xb07c48;
for(const f of ['300 40px Fr','800 40px Fr','600 40px In','300 40px Al','800 40px Al','800 40px Sh']) await Promise.all([document.fonts.load(f,'aA1'),document.fonts.load(f,'سؤال'),document.fonts.load(f,'次')]);

const st=document.getElementById('stage');
st.style.height=(POST?1350:1920)+'px';
st.style.setProperty('--head',POST?'64px':'190px');
st.style.setProperty('--txt',POST?'158px':'300px');
st.style.setProperty('--foot',POST?'1296px':'1815px');
const PZ=[[.75,-325],[1,-290],[.77,-325],[.92,-245],[.66,-318],[.84,-262]];

const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;
const env=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;

function mk(envI=.6){const s=new T.Scene();s.environment=env;s.environmentIntensity=envI;const c=new T.PerspectiveCamera(30,W/H,.1,200);c.position.z=18.66;return{s,c}}
function key(s,x,y,z,i,col=0xffffff,ext=9){const l=new T.DirectionalLight(col,i);l.position.set(x,y,z);l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.radius=9;l.shadow.bias=-.0006;l.shadow.normalBias=.03;Object.assign(l.shadow.camera,{left:-ext,right:ext,top:ext,bottom:-ext,near:.1,far:60});s.add(l);return l}
const mat=(c,r=.5,m=0,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,...o});
const mesh=(g,m,p)=>{const x=new T.Mesh(g,m);x.castShadow=x.receiveShadow=true;p&&p.add(x);return x};
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(AR)g.direction='rtl';draw(g,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.g=g;t.redraw=d=>{g.clearRect(0,0,w,h);d(g,w,h);t.needsUpdate=true};return t}
function rrShape(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,1.5*Math.PI);return s}
const dd=sh=>{const p=sh.getPoints(20).filter((q,i,a)=>i==0||q.distanceTo(a[i-1])>1e-4);if(p[0].distanceTo(p[p.length-1])<1e-3)p.pop();return new T.Shape(p)};
const ext=(sh,d,b=.04)=>new T.ExtrudeGeometry(dd(sh),{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:5,curveSegments:20});
function decal(w,h,t,o={}){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,...o}));return m}
// volumetric-looking beams: additive gradient planes
const beamT=tex(256,1024,(g,w,h)=>{const im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=y/h,half=mix(.07,.48,v),u=Math.abs(x/w-.5)/half;let a=Math.max(0,1-u*u);a*=a*Math.pow(1-v,1.25);a*=.72+.28*Math.sin((x/w-.5)/half*9+1);const i=(y*w+x)*4;im.data[i]=255;im.data[i+1]=226;im.data[i+2]=188;im.data[i+3]=a*255}g.putImageData(im,0,0)});
function beams(s){const g=new T.Group();[[0,6.4,.55],[-.5,4.2,.28],[.6,4.6,.3]].forEach(([x,w,a],i)=>{const m=decal(w,11.5,beamT,{blending:T.AdditiveBlending,depthWrite:false,opacity:a});m.position.set(x,.6,-1.5+i*.2);m.userData.a=a;g.add(m)});s.add(g);
 const n=70,p=new Float32Array(n*3);for(let i=0;i<n;i++)p.set([(rnd()-.5)*5,(rnd()-.5)*10,(rnd()-.5)*3],i*3);const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(p,3));const dust=new T.Points(pg,new T.PointsMaterial({color:0xffe2b8,size:.035,transparent:true,opacity:.55,depthWrite:false}));g.add(dust);
 return (t,k=1)=>{g.children.forEach((m,i)=>{if(m.isMesh)m.material.opacity=m.userData.a*k*(.9+.1*Math.sin(t*1.7+i*2))});dust.position.set(Math.sin(t*.3)*.3,t*.12,0);dust.material.opacity=.5*k}}
const wood=(g,w,h)=>{};

/* ---------- 1. phone filling with unanswered messages ---------- */
function sPhone(){const {s,c}=mk(.75);key(s,-5,8,10,2.6);
 const disc=new T.Mesh(new T.CircleGeometry(2.45,96),new T.MeshBasicMaterial({color:0xa06d3d,toneMapped:false}));disc.position.set(0,-1.45,-2.2);s.add(disc);
 const wall=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:.2}));wall.receiveShadow=true;wall.position.z=-2.15;s.add(wall);
 const G=new T.Group();s.add(G);
 const body=mesh(ext(rrShape(2.75,5.6,.46),.22,.05),mat(0x33302d,.28,.9),G);
 const scr=tex(810,1680,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#2b2622');q.addColorStop(1,'#0f0d0c');g.fillStyle=q;g.beginPath();g.roundRect(0,0,w,h,120);g.fill();g.fillStyle='#000';g.beginPath();g.roundRect(w/2-120,36,240,64,32);g.fill();g.fillStyle='#f7f5f4';g.textAlign='center';g.font='300 150px Fr';g.direction='ltr';g.fillText('14:30',w*.33,330)});
 const sc=decal(2.68,5.52,scr);sc.position.z=.285;G.add(sc);
 const msgs=tr(['Are you open today?','How much is it?','Free Saturday?','Can I move my 3pm?','Hello??'],['فاتحين اليوم؟','كم السعر؟','في موعد السبت؟','ممكن أغيّر موعدي؟','ألو؟؟']);
 const cards=msgs.map((m,i)=>{const g=new T.Group();const b=mesh(ext(rrShape(3.0,.66,.2),.07,.03),mat(i==4?BR:0xf4efe7,.45,i==4?.35:0),g);
  const tx=tex(960,211,(g,w,h)=>{const cx=AR?w-98:98,ink=i==4?'#fff':'#1f1e1c';g.fillStyle=i==4?'#f7f5f4':'#cfc6b8';g.beginPath();g.arc(cx,h/2,52,0,7);g.fill();g.fillStyle=i==4?'#a06d3d':'#8d8375';g.beginPath();g.arc(cx,h/2-14,19,0,7);g.fill();g.beginPath();g.ellipse(cx,h/2+36,34,22,0,Math.PI,0);g.fill();g.fillStyle=ink;g.font=`600 ${AR?62:60}px ${AR?'Al':'In'}`;g.textBaseline='middle';g.textAlign=AR?'right':'left';g.fillText(m,AR?w-182:182,h/2+4)});
  const d=decal(3.0,.66,tx);d.position.z=.115;g.add(d);G.add(g);return g});
 const badge=new T.Group();G.add(badge);const bs=mesh(new T.CylinderGeometry(.78,.78,.2,72),mat(0x9b2f22,.35,.1,{clearcoat:.7}),badge);bs.rotation.x=Math.PI/2;
 const bt=tex(512,512,()=>{});const bd=decal(1.5,1.5,bt);bd.position.z=.12;badge.add(bd);let last=-1;
 return{s,c,up(t){G.scale.setScalar(.9);G.position.set(-.1,-1.55-(1-eo(seg(t,-.3,.7)))*3,0);G.rotation.set(-.06+.03*Math.sin(t),-.42+.2*eo(seg(t,-.3,3))+t*.03,.05);
  cards.forEach((g,i)=>{const k=seg(t,.35+i*.3,.8+i*.3),e=k?back(k):0;g.visible=k>0;g.scale.setScalar(Math.max(.001,mix(.5,1,e)));g.position.set((i%2?1:-1)*.2,.72-i*.79,mix(.3,.75+.12*(i%3),e));g.rotation.z=(i%2?-1:1)*.025});
  const k=seg(t,.5,2.1),n=Math.max(1,Math.round(1+36*(1-Math.pow(1-k,2.2))));const p=seg(t,.4,.7);badge.visible=p>0;badge.scale.setScalar(Math.max(.001,(p?back(p):0)*mix(.75,1.12,eo(k))));badge.position.set(1.3,2.2,.62);
  if(n!==last){last=n;bt.redraw((g,w,h)=>{g.direction='ltr';g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`750 270px ${FF}`;g.fillText(n,w/2,h/2+(AR?14:6))})}
 }}}

/* ---------- 2. shop shutter comes down, sign stays lit ---------- */
function sShop(){const {s,c}=mk(.16);
 const k1=key(s,-6,9,9,.55,0xcfd6e6,10);
 const plaster=tex(1024,1024,(g,w,h)=>{g.fillStyle='#8a8784';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${rnd()>.5?'255,255,255':'0,0,0'},${rnd()*.06})`;g.beginPath();g.ellipse(rnd()*w,rnd()*h,rnd()*22,rnd()*7,rnd()*3,0,7);g.fill()}});plaster.wrapS=plaster.wrapT=T.RepeatWrapping;
 const wm=mat(0x6a6662,.95,0,{map:plaster,bumpMap:plaster,bumpScale:4});
 const bx=(w,h,d,x,y,z,m)=>{const b=mesh(new T.BoxGeometry(w,h,d),m,s);b.position.set(x,y,z);return b};
 // opening: x -2.15..2.15, y -3.9..0.25
 bx(5,14,.6,-4.65,0,-.3,wm);bx(5,14,.6,4.65,0,-.3,wm);bx(4.3,7,.6,0,3.75,-.3,wm);
 const fr=mat(0x24211f,.4,.6);bx(.16,4.3,.7,-2.1,-1.8,-.1,fr);bx(.16,4.3,.7,2.1,-1.8,-.1,fr);bx(4.9,.52,.62,0,.42,.1,fr);
 const inn=tex(1024,1024,(g,w,h)=>{const q=g.createRadialGradient(w/2,h*.3,30,w/2,h*.45,w*.8);q.addColorStop(0,'#ffe4b4');q.addColorStop(.45,'#d99a55');q.addColorStop(1,'#4b2b14');g.fillStyle=q;g.fillRect(0,0,w,h);
  // mirror, shelf, chair silhouette
  g.fillStyle='rgba(255,246,225,.75)';g.beginPath();g.roundRect(330,190,364,360,180);g.fill();g.lineWidth=14;g.strokeStyle='#3a2414';g.stroke();
  g.fillStyle='#2a1a10';g.fillRect(230,600,564,20);[270,310,345,640,690,730].forEach((x,i)=>{g.beginPath();g.roundRect(x,600-60-(i%3)*18,24,60+(i%3)*18,6);g.fill()});
  g.fillStyle='#160e09';g.beginPath();g.roundRect(420,430,184,250,40);g.fill();g.beginPath();g.roundRect(462,376,100,80,24);g.fill();g.beginPath();g.roundRect(372,660,280,74,24);g.fill();g.beginPath();g.roundRect(352,570,40,110,14);g.fill();g.beginPath();g.roundRect(632,570,40,110,14);g.fill();g.fillRect(486,730,52,130);g.beginPath();g.ellipse(512,872,130,24,0,0,7);g.fill();
  g.fillStyle='rgba(20,10,4,.55)';g.fillRect(0,880,w,144)});
 const room=new T.Mesh(new T.PlaneGeometry(4.3,4.3),new T.MeshBasicMaterial({map:inn}));room.position.set(0,-1.85,-.55);s.add(room);
 const N=26,sm=mat(0x77726c,.42,.75),slats=[];for(let i=0;i<N;i++){const b=mesh(new T.CylinderGeometry(.1,.1,4.06,20,1,false),sm,s);b.rotation.z=Math.PI/2;b.scale.set(1,1,.55);slats.push(b)}
 const bar=bx(4.08,.16,.26,0,0,.02,fr);
 const fl=mesh(new T.PlaneGeometry(30,12),mat(0x2c2927,.55,.1),s);fl.rotation.x=-Math.PI/2;fl.position.set(0,-3.95,4);
 const warm=new T.PointLight(0xffb464,60,14,1.8);warm.position.set(0,-1.8,2.2);s.add(warm);
 // barber pole
 const pt=tex(256,512,(g,w,h)=>{g.fillStyle='#efe9df';g.fillRect(0,0,w,h);for(let i=-3;i<6;i++){g.fillStyle=i%2?'#a06d3d':'#23201e';g.beginPath();const y=i*128;g.moveTo(0,y+128);g.lineTo(w,y);g.lineTo(w,y+58);g.lineTo(0,y+186);g.fill()}});pt.wrapS=pt.wrapT=T.RepeatWrapping;
 const pole=mesh(new T.CylinderGeometry(.17,.17,1.35,40),mat(0xffffff,.2,0,{map:pt,emissiveMap:pt,emissive:0xffffff,emissiveIntensity:.35,clearcoat:1}),s);pole.position.set(2.62,-1.3,.35);
 [-.76,.76].forEach(y=>{const q=mesh(new T.SphereGeometry(.21,32,20),mat(BR,.25,.95),s);q.position.set(2.62,-1.3+y,.35);q.scale.y=.75});
 // neon
 const word=tr('OPEN 24/7','مفتوح 24/7');
 const neonT=(on)=>tex(1500,420,(g,w,h)=>{g.textAlign='center';g.textBaseline='middle';g.font=`700 ${AR?205:200}px Al`;g.lineJoin='round';if(on){for(const [b,a] of [[90,.9],[45,.9],[16,1]]){g.shadowColor=`rgba(255,160,70,${a})`;g.shadowBlur=b;g.fillStyle='#ffc98a';g.fillText(word,w/2,h/2)}g.shadowBlur=0;g.fillStyle='#fff3df';g.fillText(word,w/2,h/2)}else{g.fillStyle='#3a342e';g.fillText(word,w/2,h/2)}});
 const off=decal(4.6,1.29,neonT(0)),on=decal(4.6,1.29,neonT(1));off.position.set(0,-1.75,.42);on.position.set(0,-1.75,.44);s.add(off,on);
 const nl=new T.PointLight(0xff9d4a,0,11,1.6);nl.position.set(0,-1.7,1.4);s.add(nl);
 return{s,c,up(t){const k=seg(t,.35,1.15),d=k<1?k*k*k:1-.018*Math.abs(Math.sin((t-1.15)*16))*Math.exp(-(t-1.15)*9);const yb=mix(.05,-3.82,d);bar.position.y=yb;
  slats.forEach((b,i)=>{const y=yb+.12+i*.155;b.position.set(0,y,-.02);b.visible=y<.3});
  const lit=1-seg(t,.7,1.15);room.material.color.setScalar(.25+.85*lit);warm.intensity=75*lit;
  const fk=t<1.5?0:t<1.56?1:t<1.66?.1:t<1.72?.8:t<1.8?.2:1;on.material.opacity=fk;on.visible=fk>0;off.visible=t>1.1;nl.intensity=48*fk;
  pt.offset.y=t*.55;c.position.set(Math.sin(t*.4)*.5-.1,.1,mix(23.4,21.6,t/3.4));c.lookAt(.22,.1,0)}}}

/* ---------- 3. booking tiles flip to booked ---------- */
function sCal(){const {s,c}=mk(.8);key(s,-6,10,9,2.7);
 const wall=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:.24}));wall.receiveShadow=true;wall.position.z=-.9;
 const G=new T.Group();s.add(G);G.add(wall);
 const g0=ext(rrShape(1.12,1.12,.2),.12,.04),tiles=[];const hrs=[9,10,11,12,13,14,15,16];let n=0;
 const chk=tex(256,256,(g,w,h)=>{g.strokeStyle='#fffaf0';g.lineWidth=26;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(72,134);g.lineTo(112,174);g.lineTo(186,88);g.stroke()});
 const COL=4,ROW=5;
 for(let r=0;r<ROW;r++)for(let q=0;q<COL;q++){const g=new T.Group(),m0=n++;const h=9+Math.floor(m0/2),lab=String(h).padStart(2,'0')+(m0%2?':30':':00');
  const a=mesh(g0,mat(0x2b2826,.42,.15,{clearcoat:.3}),g);a.position.z=-.16;const bm=mesh(new T.ShapeGeometry(rrShape(1.18,1.18,.23),20),mat(BR,.32,.55,{clearcoat:.5}),g);bm.rotation.y=Math.PI;bm.position.z=-.205;bm.castShadow=false;
  const e=mesh(g0,mat(BR,.32,.55,{clearcoat:.5}),g);e.position.z=-.17;e.scale.set(.995,.995,.5);
  const d=decal(1.1,1.1,tex(256,256,(g,w,h)=>{g.direction='ltr';g.fillStyle='#f0e9dd';g.textAlign='center';g.textBaseline='middle';g.font='500 74px In';g.fillText(lab,w/2,h/2+4)}));d.position.z=.01;g.add(d);
  const b=decal(1.1,1.1,chk);b.rotation.y=Math.PI;b.position.z=-.225;g.add(b);
  const X=AR?(COL-1)/2-q:q-(COL-1)/2;g.position.set(X*1.36,((ROW-1)/2-r)*1.36,0);G.add(g);tiles.push({g,z:rnd()})}
 const ord=tiles.map((_,i)=>i).sort((a,b)=>tiles[a].z-tiles[b].z);const tm=[];ord.forEach((i,k)=>tm[i]=.75+1.55*Math.pow(k/19,.8));
 return{s,c,tm:[...tm].sort((a,b)=>a-b),up(t){G.position.set(.05,-1.35,0);G.rotation.set(-.5+.06*eo(seg(t,0,3)),AR?.12:.2,AR?.04:.07);G.scale.setScalar(.84);
  tiles.forEach((o,i)=>{const en=eo(seg(t,-.25+i*.018,.45+i*.018));const k=eio(seg(t,tm[i]-.12,tm[i]+.36));o.g.rotation.y=k*Math.PI;o.g.position.z=(1-en)*-3+Math.sin(k*Math.PI)*.95;o.g.scale.setScalar(Math.max(.001,en))})}}}

/* ---------- 4. questions swarm, one bronze answer ---------- */
function sAI(){const {s,c}=mk(.32);key(s,-3,10,7,2.4,0xfff0dc);const bm=beams(s);
 const sh=(w,h,r)=>{const p=rrShape(w,h,r);return p};
 const mkB=(w,h,m,tx)=>{const g=new T.Group();mesh(ext(rrShape(w,h,Math.min(w,h)*.32),.22,.07),m,g);const tl=new T.Shape();tl.moveTo(-.02,0);tl.lineTo(.5,0);tl.lineTo(-.12,-.42);tl.closePath();const q=mesh(ext(tl,.22,.05),m,g);q.position.set(-w*.28,-h/2+.03,0);const d=decal(w,h,tx);d.position.z=.31;g.add(d);return g};
 const qt=tex(256,256,(g,w,h)=>{g.fillStyle='#f3ece0';g.textAlign='center';g.textBaseline='middle';g.font=`700 170px ${AR?'Al':'Fr'}`;g.fillText(AR?'؟':'?',w/2,h/2+10)});
 const gm=[mat(0x4b4744,.3,.25,{clearcoat:.6}),mat(0x6d6863,.35,.3,{clearcoat:.6}),mat(0x2f2c2a,.3,.3,{clearcoat:.6})];
 const pos=[[-1.9,1.0,-1],[0,1.25,-1.6],[1.9,.9,-.8],[-2.35,-.55,.2],[-.75,-.2,-.4],[.95,-.05,-.2],[2.4,-.75,.1],[-1.5,-1.9,.5],[.25,-1.6,.6],[1.75,-2.2,.4],[-2.4,-3.1,-.4],[-.6,-3.2,.1],[1.0,-3.5,-.3],[2.6,-3.5,-.8]];
 const B=pos.map((p,i)=>{const g=mkB(1.18,1.02,gm[i%3],qt);s.add(g);g.userData={p,f:rnd()*6};return g});
 const at=tex(1240,440,(g,w,h)=>{g.fillStyle='#fffaf0';g.textAlign='center';g.textBaseline='middle';const l=tr(['Yes! We’re open','until 6 today.'],['أهلاً! نعم فاتحين','اليوم حتى الساعة 6']);g.font=`650 ${AR?116:122}px ${FF}`;g.fillText(l[0],w/2,h*.33);g.fillText(l[1],w/2,h*.70)});
 const A=mkB(4.4,1.75,mat(0xb67f48,.34,.4,{clearcoat:.6,emissive:0x8a4f1c,emissiveIntensity:.38}),at);s.add(A);
 const pl=new T.PointLight(0xffab5c,0,12,1.6);pl.position.set(0,-1.2,-.7);s.add(pl);
 return{s,c,up(t){bm(t,1);const k=eo(seg(t,1.95,2.6)),kb=seg(t,1.95,2.5);
  B.forEach((g,i)=>{const{p,f}=g.userData,e=seg(t,-.1+i*.085,.35+i*.085),dx=p[0],dy=p[1]+1.25,d=Math.hypot(dx,dy)||1;const push=k*Math.max(.5,2.5-d*.35);g.visible=e>0;g.scale.setScalar(Math.max(.001,(e?back(e):0)*(1-.1*k)));g.position.set(p[0]+dx/d*push*1.05,p[1]-.35+dy/d*push*(dy>0?.35:.8)+Math.sin(t*1.5+f)*.07-.0*k,p[2]-k*2.4);g.rotation.set(.1*Math.sin(t+f),.3*Math.sin(t*.8+f)+k*dx*.12,.12*Math.sin(f*3+t*.6))});
  A.visible=kb>0;A.scale.setScalar(Math.max(.001,kb?back(kb):0));A.position.set(0,-1.2,.9);A.rotation.set(-.04,AR?.16-.05*t*.5:-.16+.05*t*.5,-.03);pl.intensity=34*k;c.position.x=Math.sin(t*.5)*.35;c.lookAt(0,0,0)}}}

/* ---------- 5. dominoes: automation ---------- */
function sDom(){const {s,c}=mk(.75);key(s,-6,12,5,2.7,0xffffff,9);
 const fl=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.34}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;s.add(fl);
 const pts=[[-.6,-7.2],[1.5,-6],[1.9,-4.2],[0,-2.9],[-1.75,-1.6],[-1.8,.5],[0,1.7],[.55,3.2]].map(([x,z])=>new T.Vector3(AR?-x:x,0,z));const cv=new T.CatmullRomCurve3(pts);const N=27,D=[];
 const hh=1.5,g0=new RoundedBoxGeometry(.8,hh,.17,4,.05);g0.translate(0,hh/2,-.085);
 for(let i=0;i<N;i++){const u=i/(N-1),p=cv.getPointAt(u),tn=cv.getTangentAt(u);const a=new T.Group(),b=new T.Group();a.position.copy(p);a.rotation.y=Math.atan2(tn.x,tn.z);const L=i==0||i==N-1;mesh(g0,L?mat(0xb07a45,.28,.6,{clearcoat:.6}):mat(i%2?0x2a2725:0x3a3633,.33,.2,{clearcoat:.5}),b);a.add(b);s.add(a);
  if(!L){const d=mesh(new T.CylinderGeometry(.09,.09,.03,24),mat(BR,.3,.7),b);d.rotation.x=Math.PI/2;d.position.set(0,hh/2,.005);d.castShadow=false}D.push(b)}
 const hit=i=>.55+i*.062;
 return{s,c,hit,up(t){D.forEach((b,i)=>{const T0=hit(i),x=Math.max(0,t-T0),last=i==N-1,mx=last?Math.PI/2:1.13;const fast=Math.min(mx,x*x*26+x*1.6);b.rotation.x=fast});
  c.position.set(AR?1.1:-1.1,16.4-.4*t,15.6-.3*t);c.lookAt(0,1.3,-3.1)}}}

/* ---------- 6. the bronze 次 ---------- */
function sKan(){const {s,c}=mk(.55);const bm=beams(s);const k=key(s,-4,9,8,2.6,0xffe9cc);
 const sp=new T.SpotLight(0xffd7a0,420,30,.36,.8,1.6);sp.position.set(0,11,3);sp.target.position.set(0,-3,0);s.add(sp,sp.target);
 const G=new T.Group();s.add(G);
 return fetch('kanji.txt').then(r=>r.text()).then(d=>{const sh=new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths.flatMap(p=>SVGLoader.createShapes(p));
  const g=new T.ExtrudeGeometry(sh,{depth:150,bevelEnabled:true,bevelThickness:14,bevelSize:9,bevelSegments:5,curveSegments:18});g.center();g.scale(.0044,.0044,.0044);const m=mesh(g,mat(0xc79055,.34,.82,{clearcoat:.4,emissive:0x5a3412,emissiveIntensity:.35}),G);
  const fl=mesh(new T.CircleGeometry(9,64),mat(0x1b1714,.38,.35),s);fl.rotation.x=-Math.PI/2;fl.position.y=-3.35;
  const rim=new T.PointLight(0xffb566,22,14,1.7);rim.position.set(2.5,1.5,-2.6);s.add(rim);const fr=new T.DirectionalLight(0xffe0b0,1.7);fr.position.set(-7,2.5,14);s.add(fr);
  return{s,c,up(t){const e=eo(seg(t,.0,1.3));bm(t,mix(.35,1.05,e));G.position.set(0,mix(-3.0,-1.1,e)+Math.sin(t*1.1)*.05,0);G.rotation.y=mix(-1.9,-.32,eo(seg(t,0,1.7)))+.09*Math.max(0,t-1);const z=eio(seg(t,3,3.7));G.scale.setScalar(mix(1,.7,z));G.position.y+=z*1.0;c.position.set(0,.3,18.66);c.lookAt(0,0,0)}}})}

const S=[sPhone(),sShop(),sCal(),sAI(),sDom(),await sKan()];
/* text: [class, start, words]; *word* = bronze */
const cam=(i)=>tr(['What we do','ماذا نقدّم']);
const C=[
 {bg:'cream',st:0,en:3.2,go:tr('missed','ضاع'),lines:tr([['lead',-.2,'How many customers'],['big',.45,'did you *miss* today?',112]],[['lead',-.2,'كم زبون'],['big',.35,'*ضاع* منك اليوم؟',102]])},
 {bg:'dark',st:3.2,en:6.4,lines:tr([['lead',.15,'Your shop closes.'],['big',1.45,'Your website *doesn’t.*',98]],[['lead',.15,'محلك يقفل'],['big',1.45,'موقعك *ما يقفل*',104]])},
 {bg:'cream',st:6.4,en:9.6,go:tr('booked','حجز'),lines:tr([['lead',.1,'While you work,'],['big',.7,'they *book.*',156]],[['lead',.1,'وأنت تشتغل'],['big',.7,'زباينك *يحجزون*',116]])},
 {bg:'dark',st:9.6,en:13.6,lines:tr([['lead',.1,'Same questions, every day?'],['big',2.05,'*AI* answers them.',118]],[['lead',.1,'نفس الأسئلة كل يوم؟'],['big',2.05,'*الذكاء الاصطناعي* يرد',84]])},
 {bg:'cream',st:13.6,en:16.8,go:tr('auto','تلقائي'),lines:tr([['lead',.1,'One tap.'],['big',.75,'The rest *runs itself.*',104]],[['lead',.1,'ضغطة وحدة'],['big',.75,'والباقي *تلقائي*',118]])},
 {bg:'dark',st:16.8,en:23.2,lines:tr([['lead',.35,'Your problem',0,3.0],['big',.95,'becomes *our* problem.',98,3.0]],[['lead',.35,'مشكلتك',0,3.0],['big',.95,'صارت *مشكلتنا*',116,3.0]])},
];
const trans=['','L','R','U','L','U'];// whip direction into scene i
C.forEach((o,i)=>{const p=document.createElement('div');p.className=`panel ${o.bg} ${AR?'ar':'en'}`;p.dir=AR?'rtl':'ltr';
 let h=o.go?`<div class=ghost>${o.go}</div>`:'';h+=`<canvas width=${W} height=${H} style="top:${POST?PZ[i][1]:0}px"></canvas>`;
 h+=`<div class=head><b dir=ltr><i>次</i>TSUGI</b><span>${tr('What we do','ماذا نقدّم')}</span><span dir=ltr>${i+1}/6</span></div>`;
 h+='<div class=txt>'+o.lines.map(l=>`<span class="l ${l[0]}" ${l[3]?`style="font-size:${l[3]}px"`:''}>`+(()=>{let b=false;return l[2].split(' ').map(w=>{const s=w[0]=='*';if(s)b=true;const e=w.endsWith('*');const x=`<span class="w ${b?'br':''}">${w.replaceAll('*','')}</span>`;if(e)b=false;return x}).join(' ')})()+'</span>').join('')+'</div>';
 h+=`<div class=foot dir=ltr>tsugidigital.com</div>`;
 if(i==5)h+=`<div class="end txt" id=e1><span class="l big" style="font-size:${AR?84:92}px"><span class=w>${tr('Let’s fix what’s','خلّنا نحل')}</span></span><span class="l big br" style="font-size:${AR?94:98}px"><span class="w br">${tr('holding you back.','اللي يعطّل شغلك')}</span></span></div>
 <div class=end id=e2 style="top:${POST?985:1300}px"><div class=w style="font-size:${AR?36:36}px;font-weight:400;opacity:.9;margin-bottom:30px">${tr('Websites · Booking · AI · Automation','مواقع · حجوزات · ذكاء اصطناعي · أتمتة')}</div><br><div class="pill w">${tr('Free 30-minute conversation','أول 30 دقيقة مجاناً')}</div><br><div class=w dir=ltr style="font-size:44px;font-weight:600;margin-top:30px;letter-spacing:.01em">tsugidigital.com</div></div>`;
 p.innerHTML=h;st.append(p);o.p=p;o.x=p.querySelector('canvas').getContext('2d');o.txt=[...p.querySelectorAll('.txt:not(.end) .l')];o.gh=p.querySelector('.ghost')});
C[5].p.querySelector('.foot').style.display='none';
const vig=document.createElement('div');vig.id='vig';st.append(vig);
const gr=document.createElement('canvas');gr.id='grain';gr.width=W;gr.height=H;st.append(gr);const gx=gr.getContext('2d');
const nz=document.createElement('canvas');nz.width=nz.height=640;{const g=nz.getContext('2d'),im=g.createImageData(640,640);for(let i=0;i<im.data.length;i+=4){const v=128+(rnd()+rnd()+rnd()-1.5)*120;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}g.putImageData(im,0,0)}
const mbg=document.getElementById('mbg');
function word(w,t,t0,t1,big){const k=eo(seg(t,t0,t0+.5));let o=k,b=(1-k)*(big?26:15),y=(1-k)*26;if(t1!=null){const q=seg(t,t1,t1+.3);o*=1-q;b+=q*20;y-=q*30}w.style.opacity=o;w.style.filter=b>.3?`blur(${b.toFixed(2)}px)`:'none';w.style.transform=`translateY(${y.toFixed(2)}px)`}
const TR=.46;
window.TOTAL=23.2;window.meta={cuts:C.map(c=>c.st),cal:S[2].tm,dom:[...Array(27)].map((_,i)=>S[4].hit(i))};
window.seek=t=>{
 C.forEach((o,i)=>{const a=o.st,b=o.en,first=i==0,last=i==5;const vis=(first||t>a-TR/2)&&(last||t<b+TR/2);o.p.style.visibility=vis?'visible':'hidden';if(!vis)return;const l=t-a;
  S[i].up(l);if(POST){S[i].c.zoom=PZ[i][0];S[i].c.updateProjectionMatrix()}R.render(S[i].s,S[i].c);o.x.clearRect(0,0,W,H);o.x.drawImage(R.domElement,0,0);
  o.txt.forEach((e,j)=>{const d=o.lines[j];[...e.querySelectorAll('.w')].forEach((w,n)=>word(w,l,d[1]+n*.17,d[4],d[0]=='big'))});
  if(o.gh)o.gh.style.transform=`translateX(calc(-50% + ${((AR?1:-1)*(l-1.6)*45).toFixed(1)}px))`;
  if(last){const q=l;[...o.p.querySelectorAll('#e1 .w')].forEach((w,n)=>word(w,q,3.35+n*.3,null,1));[...o.p.querySelectorAll('#e2 .w')].forEach((w,n)=>word(w,q,3.95+n*.28,null,0))}
  let dx=0,dy=0,v=0;const go=(T0,dir,inn)=>{const k=seg(t,T0-TR/2,T0+TR/2),e=eio(k),sp=Math.pow(Math.sin(k*Math.PI),2);const m=inn?1-e:-e;if(dir=='L')dx=m*W;if(dir=='R')dx=-m*W;if(dir=='U')dy=m*H;v=sp};
  if(!first&&t<a+TR/2)go(a,trans[i],1);else if(!last&&t>b-TR/2)go(b,trans[i+1],0);
  const z=1+.018*cl(l/3.4,0,2);o.p.style.transform=`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`;
  const hz=dx!=0;o.p.style.filter=v>.02?'url(#mb)':'none';if(v>.02)mbg.setAttribute('stdDeviation',hz?`${(v*46).toFixed(1)} 0`:`0 ${(v*60).toFixed(1)}`)});
 const f=Math.round(t*30);const ox=(f*197)%640,oy=(f*331)%640;for(let x=-ox;x<W;x+=640)for(let y=-oy;y<H;y+=640)gx.drawImage(nz,x,y);
 return true};
window.ready=true;
