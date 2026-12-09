import * as THREE from "three";

const emit=(n,d)=>window.dispatchEvent(new CustomEvent("g:"+n,{detail:d}));const $=s=>document.querySelector(s),TAU=Math.PI*2,mq=matchMedia("(max-width:819px),(orientation:portrait) and (max-width:1100px),(orientation:landscape) and (max-height:500px)"),RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const SB="https://lvjatrpupssmpftutkzt.supabase.co",KEY="sb_publishable_bBRcgMMq0uGGNdJTrdxdyQ_oOY9y6_s";
let P=[];/* [title,artist,year,price,description,image_url,medium,dimensions] */
const money=v=>v==null?"Enquire":`$ ${v}.00`;
function demo(i){const c=document.createElement("canvas");c.width=600;c.height=800;const g=c.getContext("2d"),pal=[["#E9573F","#F7D9A8"],["#2F5D8A","#F4C95D"],["#7A2E4D","#F7B7A3"],["#3C6E57","#F2D58B"],["#8E1F2F","#F6C667"],["#D9822B","#2E4A7A"],["#1F2A52","#F5D77A"],["#4A2C5E","#F29C6B"],["#C9392A","#FFFFFF"]][i%9];g.fillStyle=pal[0];g.fillRect(0,0,600,800);g.fillStyle=pal[1];g.beginPath();g.arc(300,330,170,0,TAU);g.fill();g.fillRect(250,330,100,300);return c.toDataURL("image/jpeg",.8)}
const loadWorks=async()=>{try{const r=await fetch(`${SB}/rest/v1/gallery_works?select=*&order=sort_order.asc,created_at.asc`,{headers:{apikey:KEY}});const d=await r.json();if(Array.isArray(d)&&d.length)P=d.map(w=>[w.title,w.artist||"Ayodele",w.year,w.price,w.description,w.image_url,w.medium,w.dimensions])}catch(e){}
if(!P.length)P=Array.from({length:9},(_,i)=>["Sample work "+(i+1),"Ayodele",2024,null,"Sample piece. Upload your works in admin.html and they replace these.",demo(i),"Mixed media",""])};
function setCrop(el){const p=P[+el.dataset.i];if(!p)return;el.style.backgroundImage=`url("${p[5]}")`;el.style.backgroundSize="cover";el.style.backgroundPosition="center";el.style.backgroundRepeat="no-repeat"}
const refreshCrops=()=>document.querySelectorAll(".img[data-i]").forEach(setCrop);
// ===== three =====
const el=$("#gallery"),R=18,RIN=12.2,H=6.2,PY=1.95,PW=1.36,PH=1.36*763/567,STEP=TAU/36;
const ren=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.outputColorSpace=THREE.SRGBColorSpace;el.prepend(ren.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color("#FFFFFF");scene.fog=new THREE.Fog("#FFFFFF",10,46);
const cam=new THREE.PerspectiveCamera(56,1,.05,100);
const cv=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return[c,c.getContext("2d")]};
const tex=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
function vgrad(st){const[c,g]=cv(4,256),gr=g.createLinearGradient(0,0,0,256);st.forEach(s=>gr.addColorStop(s[0],s[1]));g.fillStyle=gr;g.fillRect(0,0,4,256);return tex(c)}
const bm=(o)=>new THREE.MeshBasicMaterial(o);
let m=new THREE.Mesh(new THREE.CylinderGeometry(R,R,H,160,1,true),bm({map:vgrad([[0,"#F1F1F1"],[.2,"#FFFFFF"],[.6,"#FFFFFF"],[.86,"#F6F6F6"],[1,"#E4E4E4"]]),side:THREE.BackSide}));m.position.y=H/2;scene.add(m);
m=new THREE.Mesh(new THREE.CylinderGeometry(RIN,RIN,H,120,1,true),bm({map:vgrad([[0,"#F3F3F3"],[.3,"#FFFFFF"],[.8,"#FFFFFF"],[1,"#E9E9E9"]])}));m.position.y=H/2;scene.add(m);
{const[c,g]=cv(1024,1024),gr=g.createRadialGradient(512,512,512*RIN/R,512,512,512);gr.addColorStop(0,"#7A2D29");gr.addColorStop(.55,"#853531");gr.addColorStop(1,"#782B27");g.fillStyle=gr;g.fillRect(0,0,1024,1024);
m=new THREE.Mesh(new THREE.CircleGeometry(R,160),bm({map:tex(c)}));m.rotation.x=-Math.PI/2;scene.add(m)}
{const[c,g]=cv(1024,1024);for(let i=0;i<48;i++){g.fillStyle=i%2?"#F1BBA8":"#FFFFFF";g.beginPath();g.moveTo(512,512);g.arc(512,512,740,i*TAU/48,(i+1)*TAU/48);g.fill()}
m=new THREE.Mesh(new THREE.CircleGeometry(R,160),bm({map:tex(c),side:THREE.BackSide}));m.rotation.x=-Math.PI/2;m.position.y=H;scene.add(m)}
const rad=(a)=>{const[c,g]=cv(256,256),gr=g.createRadialGradient(128,128,0,128,128,128);gr.addColorStop(0,a[0]);gr.addColorStop(a[1],a[0]);gr.addColorStop(1,a[0].replace(/[\d.]+\)$/,"0)"));g.fillStyle=gr;g.fillRect(0,0,256,256);return tex(c)};
const SHM=.8,SHW=PW+.2+2*SHM,SHH=PH+.2+2*SHM,SK=140;
const shadTex=(()=>{const[c,g]=cv(Math.round(SHW*SK),Math.round(SHH*SK)),off=3000,x=SHM*SK,y=SHM*SK,w=(PW+.2)*SK,h=(PH+.2)*SK;g.fillStyle="#000";
for(const[b,dy,a]of[[44,16,.30],[14,5,.28]]){g.shadowColor=`rgba(25,10,8,${a})`;g.shadowBlur=b;g.shadowOffsetX=-off;g.shadowOffsetY=dy;g.fillRect(x+off,y,w,h)}return tex(c)})();
const prints=[],hit=[];let ptex=[];
const wood=(()=>{const[c,g]=cv(256,256);g.fillStyle="#7b4a25";g.fillRect(0,0,256,256);for(let i=0;i<90;i++){g.fillStyle=`rgba(${Math.random()<.5?"40,20,8":"210,150,90"},${.05+Math.random()*.12})`;g.fillRect(Math.random()*256,0,1+Math.random()*3,256)}const gr=g.createLinearGradient(0,0,256,256);gr.addColorStop(0,"rgba(255,220,160,.28)");gr.addColorStop(1,"rgba(0,0,0,.32)");g.fillStyle=gr;g.fillRect(0,0,256,256);return tex(c)})();
const IA=(PW-.3)/(PH-.3);
const loadImg=u=>new Promise(r=>{const im=new Image();im.crossOrigin="anonymous";im.onload=()=>r(im);im.onerror=()=>r(null);im.src=u});
async function makeTextures(){const ims=await Promise.all(P.map(p=>loadImg(p[5])));
ptex=ims.map((im,i)=>{const t=new THREE.Texture(im||document.createElement("canvas"));t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ren.capabilities.getMaxAnisotropy();
if(im){const a=im.width/im.height;if(a>IA){t.repeat.x=IA/a;t.offset.x=(1-t.repeat.x)/2}else{t.repeat.y=a/IA;t.offset.y=(1-t.repeat.y)/2}}t.needsUpdate=true;return t});
return P.map((p,i)=>{const[c,g]=cv(640,260);g.fillStyle="#2E120D";g.font="500 58px Newsreader,serif";g.fillText(p[1],30,82);g.font="italic 400 54px Newsreader,serif";g.fillText(p[0],30,150);g.globalAlpha=.7;g.font="400 30px 'DM Mono',monospace";g.fillText(((p[2]||"")+" · "+(p[6]||"")).replace(/^ · /,""),30,215);return tex(c)})}
function build(labels){const n=P.length;const add=(i,pos,look,th,r,yaw)=>{const G=new THREE.Group();G.position.copy(pos);G.lookAt(look);scene.add(G);
const mk=(w,h,mat,x,y,z)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);q.position.set(x,y,z);G.add(q);return q};
mk(SHW,SHH,bm({map:shadTex,transparent:true,depthWrite:false}),0,PY,.004);
const f=new THREE.Mesh(new THREE.BoxGeometry(PW+.2,PH+.2,.09),bm({map:wood}));f.position.set(0,PY,.05);G.add(f);mk(PW,PH,bm({color:0xF6F1E7}),0,PY,.096);
const pl=mk(PW-.3,PH-.3,bm({map:ptex[i]}),0,PY,.1);pl.userData={i,th,r,yaw};hit.push(pl);prints.push(pl.userData);
mk(.92,.92*260/640,bm({map:labels[i],transparent:true}),-PW/2+.46,PY-PH/2-.52,.02)};
for(let s=0;s<36;s++){const a=s*STEP;add(s%n,new THREE.Vector3(17.98*Math.cos(a),0,17.98*Math.sin(a)),new THREE.Vector3(0,0,0),a,R-(mq.matches?5.2:4.26),Math.PI/2)}
for(let k=0;k<24;k++){const a=(k+.5)*TAU/24,p=new THREE.Vector3(12.22*Math.cos(a),0,12.22*Math.sin(a));add((k+4)%n,p,p.clone().multiplyScalar(2),a,RIN+(mq.matches?5.2:4.26),-Math.PI/2)}}
// camera model
const D=()=>.14+(innerWidth<innerHeight&&mq.matches?.9*STEP:0);
const walkPose=th=>mq.matches&&innerWidth<innerHeight?{th,r:15.4,yaw:-.42,y:1.9,pitch:-.1}:{th,r:15.6,yaw:-.3,y:1.92,pitch:-.12};
const focusPose=u=>({th:u.th,r:u.r,yaw:u.yaw,y:PY-(mq.matches?1.05:.52),pitch:0});
let cur=walkPose(D()),target=D(),glide=null,mode="room",focused=null,last=0;
function applyCam(p){const c=Math.cos(p.th),s=Math.sin(p.th);cam.position.set(p.r*c,p.y,p.r*s);const tx=s,tz=-c,nx=c,nz=s,cy=Math.cos(p.yaw),sy=Math.sin(p.yaw);
cam.lookAt(cam.position.x+cy*tx+sy*nx,p.y+p.pitch,cam.position.z+cy*tz+sy*nz)}
const e4=t=>1-Math.pow(1-t,4),e2=t=>1-Math.pow(1-t,2),e3=t=>1-Math.pow(1-t,3);
function go(to,dur=.95,ease=true){if(RM)dur=0;if(!dur){cur={...to};glide=null;return}glide={t:0,d:dur,f:{...cur},to}}
function resize(){const w=el.clientWidth||innerWidth,h=innerHeight;ren.setSize(w,h);cam.aspect=w/h;cam.fov=w>=h?56:70;cam.updateProjectionMatrix();placeEnt();refreshCrops()}
function setHint(f){$("#h1").textContent=f?"Click the painting to open it":"Scroll or drag to walk round";$("#h2").textContent=f?"Esc or click away to step back":"Click a painting to see its details"}
function stepBack(){if(mode!=="focus")return;mode="room";focused=null;setHint(false);target=cur.th+D();go(walkPose(target));$("#pill").style.opacity=0}
function focusOn(u){mode="focus";focused=u;setHint(true);const to=focusPose(u);to.th+=TAU*Math.round((cur.th-to.th)/TAU);target=to.th;go(to)}
function snap(d){if(mode==="focus"){stepBack();return}const d0=D();target=(Math.round((target-d0)/STEP)-d)*STEP+d0}
// input
const ray=new THREE.Raycaster(),mv=new THREE.Vector2();
function pick(e){const r=el.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mv,cam);const h=ray.intersectObjects(hit)[0];return h&&h.object.userData}
let down=null,drag=false;
el.addEventListener("wheel",e=>{e.preventDefault();if(mode==="focus"){stepBack();return}if(mode!=="room")return;target+=-e.deltaY*(e.deltaMode?33:1)*.0016;if(RM)cur.th=target},{passive:false});
el.addEventListener("pointerdown",e=>{down={x:e.clientX,y:e.clientY,t:target};drag=false;el.setPointerCapture(e.pointerId)});
el.addEventListener("pointermove",e=>{if(down){const dx=e.clientX-down.x,dy=e.clientY-down.y;if(!drag&&Math.hypot(dx,dy)>6){drag=true;el.classList.add("dg");if(mode==="focus")stepBack()}
if(drag&&mode==="room"){target=down.t+(Math.abs(dx)>Math.abs(dy)?dx:dy)*(mq.matches?.0042:.0022);if(RM)cur.th=target}}
const u=!down&&(mode==="focus"||mode==="room")?pick(e):null,on=mode==="focus"&&u&&u===focused;el.classList.toggle("ov",!!u);const p=$("#pill");p.style.opacity=on?1:0;if(on){p.style.left=e.clientX+"px";p.style.top=e.clientY+"px"}});
el.addEventListener("pointerup",e=>{el.classList.remove("dg");const was=drag;down=null;drag=false;if(was||mode==="page")return;const u=pick(e);
if(mode==="room"){if(u)focusOn(u)}else if(mode==="focus"){if(u===focused)openPage(u.i);else if(u)focusOn(u);else stepBack()}});

addEventListener("keydown",e=>{if(e.key==="Escape"){if($("#drawer").classList.contains("on"))closeBag();else if(mode==="page"||mode==="list"||mode==="about")toRoom();else stepBack()}
else if(mode==="room"||mode==="focus"){if(e.key==="ArrowRight"||e.key==="ArrowDown")snap(1);if(e.key==="ArrowLeft"||e.key==="ArrowUp")snap(-1)}});
// views
function show(which){["page","list","about"].forEach(k=>$("#"+k).classList.toggle("on",k===which));$("#gui").classList.toggle("off",!!which);$("#nav").classList.toggle("solid",!!which);ren.domElement.style.opacity=which?0:1;
emit("view",which||"room")}
let curPrint=0;
function toRoom(){if(mode==="room")return;show(null);const f=focused;mode="room";focused=null;setHint(false);if(f){target=cur.th+D();go(walkPose(target))}else target=cur.th}
function toList(){show("list");mode="list";$("#list").scrollTop=0}
function toAbout(){show("about");mode="about";$("#about").scrollTop=0}
document.addEventListener("click",e=>{const a=e.target.closest("[data-go]");if(!a)return;e.preventDefault();const g=a.dataset.go;g==="list"?toList():g==="about"?toAbout():toRoom()});
// page
const sel={frame:"Framed"},qty=[1];
const OPT=[["Frame","frame",["Unframed","Framed"]]];
function drawOpts(){}
const AC=[];
$("#acc").innerHTML=AC.map(a=>`<button class="ah">${a[0]}<i>+</i></button><div class="ab"><p>${a[1]}</p></div>`).join("");
$("#acc").onclick=e=>{const h=e.target.closest(".ah");if(!h)return;const b=h.nextElementSibling,o=h.classList.toggle("on");b.style.height=o?b.scrollHeight+"px":0};
const card=i=>`<div class="card" data-open="${i}"><div class="img" data-i="${i}"></div><b>${P[i][0]}</b><em>${P[i][1]}</em><span>${money(P[i][3])}</span></div>`;

let tm;
function openPage(i){curPrint=i;mode="page";$("#pill").style.opacity=0;const p=P[i];show("page");$("#page").scrollTo({top:0,behavior:RM?"auto":"smooth"});$("#pimg").dataset.i=i;
$("#pt").textContent=p[0];$("#pa").textContent=p[1];$("#pd").textContent=[p[4],p[6],p[7]].filter(Boolean).join(" · ");$("#pp").textContent=money(p[3]);
qty[0]=1;$("#qv").textContent=1;sel.frame="Framed";$("#pimg").classList.remove("nofr");drawOpts();$("#pm").textContent=[p[2],p[6],p[7]].filter(Boolean).join(" · ");emit("print",{i,enquire:p[3]==null});document.querySelector(".qt").style.display=p[3]==null?"none":"flex";$("#bc").innerHTML=[0,1,2,3].slice(0,P.length).map(k=>card((i+k)%P.length)).join("");
$("#rc").classList.remove("on");$("#band").classList.remove("on");clearTimeout(tm);requestAnimationFrame(refreshCrops);tm=setTimeout(()=>{$("#rc").classList.add("on");$("#band").classList.add("on")},RM?0:1000)}
document.addEventListener("click",e=>{const c=e.target.closest("[data-open]");if(c)openPage(+c.dataset.open)});
$("#qm").onclick=()=>$("#qv").textContent=qty[0]=Math.max(1,qty[0]-1);$("#qp").onclick=()=>$("#qv").textContent=qty[0]=Math.min(9,qty[0]+1);
// bag
const bag=[];
function drawBag(){const n=bag.reduce((a,b)=>a+b.q,0);emit("cart",n);
$("#items").innerHTML=bag.length?bag.map((b,j)=>`<div class="it" ${b.old?'style="animation:none"':""}><div class="img" data-i="${b.i}"></div><div><b>${P[b.i][0]}</b><em>${P[b.i][1]}</em><small>${b.size}</small><div class="qt" style="width:84px;height:30px"><button data-d="${j}:-1">−</button>${b.q}<button data-d="${j}:1">+</button></div></div><button data-rm="${j}" style="margin-left:auto;font:11px var(--mono);text-decoration:underline">Remove</button></div>`).join(""):'<div class="empty">YOUR CART IS EMPTY</div>';
bag.forEach(b=>b.old=true);$("#sub").textContent="$ "+bag.reduce((a,b)=>a+(P[b.i][3]||0)*b.q,0)+".00";refreshCrops()}
const openBag=()=>{$("#drawer").classList.add("on");drawBag()},closeBag=()=>$("#drawer").classList.remove("on");

$("#items").onclick=e=>{const d=e.target.closest("[data-d]"),r=e.target.closest("[data-rm]");if(d){const[j,s]=d.dataset.d.split(":");bag[j].q=Math.max(1,Math.min(9,bag[j].q+ +s))}if(r)bag.splice(+r.dataset.rm,1);if(d||r)drawBag()};
async function addToCart(){if(P[curPrint][3]==null){toAbout();return}const l=bag.find(b=>b.i===curPrint&&b.size===sel.frame);if(l)l.q=Math.min(9,l.q+qty[0]);else bag.push({i:curPrint,size:sel.frame,q:qty[0]});drawBag();setTimeout(openBag,800)}
// entrance + loop
function placeEnt(){if(mq.matches){$(".ent").style.left="";return}const h=$("h1").getBoundingClientRect();$(".ent").style.left=(h.right-$(".cap").getBoundingClientRect().left+26)+"px"}
let t0=performance.now(),intro=null;
function start(){if(intro)return;intro={t:0};const vl=$("#veil");vl.animate([{opacity:1},{opacity:0}],{duration:RM?0:900,easing:"ease-out",fill:"forwards"});
if(!RM){const w=walkPose(D());cur={...w,th:w.th+.16,r:w.r-.35};glide={t:0,d:1.4,f:{...cur},to:w,expo:true}}
const items=[...document.querySelectorAll(".m>span")];items.forEach((s,i)=>s.animate([{transform:"translateY(105%)"},{transform:"none"}],{duration:RM?0:1000,delay:RM?0:250+i*60,easing:"cubic-bezier(.2,.7,.2,1)",fill:"backwards"}));
[...$("#nav").children].forEach((s,i)=>s.animate([{opacity:0},{opacity:1}],{duration:RM?0:1000,delay:RM?0:250+(items.length+i)*60,easing:"cubic-bezier(.2,.7,.2,1)",fill:"backwards"}))}
let lastTh=0,lastPing=0,wasMoving=false;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-t0)/1000);t0=now;
if(glide){glide.t+=dt;const k=Math.min(1,glide.t/glide.d),f=glide.f,o=glide.to;
if(glide.expo){const e=1-Math.pow(2,-10*k);for(const q of["th","r","yaw","y","pitch"])cur[q]=f[q]+(o[q]-f[q])*e}
else{cur.th=f.th+(o.th-f.th)*e4(k);cur.yaw=f.yaw+(o.yaw-f.yaw)*e2(k);for(const q of["r","y","pitch"])cur[q]=f[q]+(o[q]-f[q])*e3(k)}
if(k>=1){glide=null;if(mode==="room"||mode==="focus")target=cur.th}}
else if(mode==="room"){cur.th+=(target-cur.th)*(1-Math.exp(-dt/.36));cur.r=walkPose().r;cur.yaw=walkPose().yaw;cur.y=walkPose().y;cur.pitch=walkPose().pitch}
applyCam(cur);if(mode!=="page"&&mode!=="list")ren.render(scene,cam)
const moving=!!glide||Math.abs(cur.th-lastTh)>1e-4;lastTh=cur.th;if((moving&&now-lastPing>110)||(!moving&&wasMoving)){lastPing=now;document.dispatchEvent(new Event("scroll"))}wasMoving=moving}
addEventListener("resize",resize);
async function loadAbout(){try{const r=await fetch(`${SB}/rest/v1/gallery_about?select=*&id=eq.1`,{headers:{apikey:KEY}});const d=await r.json();if(d&&d[0]){$("#ah").textContent=d[0].heading;$("#abio").textContent=d[0].bio;$("#acon").textContent=d[0].contact}}catch(e){}}
let ready=false;
async function init(){if(ready)return;ready=true;await Promise.all([loadWorks(),loadAbout(),document.fonts.ready]);const labels=await makeTextures();build(labels);$("#lc2").innerHTML=P.map((_,i)=>card(i)).join("");resize();refreshCrops();drawBag();start()}
init();setTimeout(()=>{if(!prints.length&&!ready)init()},6000);
resize();requestAnimationFrame(frame);
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

export const api={go:g=>g==="list"?toList():g==="about"?toAbout():toRoom(),next:()=>snap(1),prev:()=>snap(-1),openBag,closeBag,addToCart,setFramed:b=>{sel.frame=b?"Framed":"Unframed";$("#pimg").classList.toggle("nofr",!b)}};
