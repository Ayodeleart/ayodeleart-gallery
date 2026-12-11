import * as THREE from 'three'
const SB='https://lvjatrpupssmpftutkzt.supabase.co',KEY='sb_publishable_bBRcgMMq0uGGNdJTrdxdyQ_oOY9y6_s'
const $=id=>document.getElementById(id)
const get=async q=>{try{const r=await fetch(`${SB}/rest/v1/${q}`,{headers:{apikey:KEY}});const d=await r.json();return Array.isArray(d)?d:[]}catch(e){return[]}}
const R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true})
R.setPixelRatio(Math.min(devicePixelRatio,2));R.toneMapping=THREE.ACESFilmicToneMapping;R.outputColorSpace=THREE.SRGBColorSpace
const S=new THREE.Scene();S.background=new THREE.Color(0xf4ece6);S.fog=new THREE.Fog(0xf4ece6,14,60)
const cam=new THREE.PerspectiveCamera(60,1,.1,120)
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o})
S.add(new THREE.HemisphereLight(0xffffff,0x7b2d2a,1.4))
const W=3,GAP=7
let works=[],L=40,K=[]
function room(){
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(14,L+30),M(0x7b2d2a,{roughness:.45}));floor.rotation.x=-Math.PI/2;floor.position.z=-L/2;S.add(floor)
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(L+30,6),M(0xffffff,{roughness:.95}));wall.rotation.y=-Math.PI/2;wall.position.set(W,3,-L/2);S.add(wall)
  const lw=wall.clone();lw.position.x=-W;lw.rotation.y=Math.PI/2;S.add(lw)
  const rib=M(0xefb3a3),strip=new THREE.MeshBasicMaterial({color:0xfff3e6})
  for(let z=4;z>-L-10;z-=2.6){const b=new THREE.Mesh(new THREE.BoxGeometry(W*2,.25,.9),rib);b.position.set(0,6,z);S.add(b);const s=new THREE.Mesh(new THREE.BoxGeometry(W*2,.02,.08),strip);s.position.set(0,5.87,z+.3);S.add(s)}
}
function plaque(w){
  const c=document.createElement('canvas');c.width=320;c.height=120;const x=c.getContext('2d')
  x.fillStyle='#fbf8f3';x.fillRect(0,0,320,120);x.fillStyle='#2a1714';x.font='600 30px system-ui';x.fillText((w.title||'Untitled').slice(0,20),16,44)
  x.font='22px system-ui';x.fillStyle='#6d5a52';x.fillText([w.artist||'Ayodele',w.year].filter(Boolean).join(', '),16,80);x.fillText((w.medium||'').slice(0,26),16,108)
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t
}
const wood=M(0x6b4423,{roughness:.55}),lip=M(0x3f2614,{roughness:.5}),mat=M(0xf7f1e6,{roughness:1})
function hang(w,i,tex){
  const ar=tex?tex.image.width/tex.image.height:.75,h=Math.min(2.1,1.7/ar>2.1?2.1:1.7/Math.max(ar,.55)),iw=h*ar
  const g=new THREE.Group(),z=-6-i*GAP
  const outer=new THREE.Mesh(new THREE.BoxGeometry(iw+.62,h+.62,.12),wood);g.add(outer)
  const inner=new THREE.Mesh(new THREE.BoxGeometry(iw+.44,h+.44,.14),lip);g.add(inner)
  const m=new THREE.Mesh(new THREE.PlaneGeometry(iw+.4,h+.4),mat);m.position.z=.075;g.add(m)
  const a=new THREE.Mesh(new THREE.PlaneGeometry(iw,h),tex?new THREE.MeshStandardMaterial({map:tex,roughness:.9}):M(0xd9cfc4));a.position.z=.08;g.add(a)
  g.position.set(W-.09,2.35,z);g.rotation.y=-Math.PI/2;S.add(g)
  const p=new THREE.Mesh(new THREE.PlaneGeometry(.48,.18),new THREE.MeshBasicMaterial({map:plaque(w)}));p.position.set(W-.02,1.35,z-(iw/2+.6));p.rotation.y=-Math.PI/2;S.add(p)
  const sp=new THREE.SpotLight(0xfff1dc,14,10,.5,.7,1.5);sp.position.set(W-1.8,5.6,z);sp.target.position.set(W,2.3,z);S.add(sp,sp.target)
}
const v=(a,b,t)=>a.map((x,j)=>x+(b[j]-x)*t),ease=t=>t*t*(3-2*t)
let cur=-1
function tick(){
  const max=$('scroll').offsetHeight-innerHeight,pr=Math.min(Math.max(scrollY/Math.max(max,1),0),1)*(K.length-1)
  const i=Math.min(Math.floor(pr),Math.max(K.length-2,0)),f=pr-i,hold=Math.min(Math.max((f-.15)/.7,0),1)
  const a=K[i],b=K[i+1]||a,pos=v(a.p,b.p,ease(hold)),lk=v(a.l,b.l,ease(Math.min(hold*1.4,1)))
  cam.position.set(...pos);cam.lookAt(...lk)
  $('hero').style.opacity=Math.max(0,1-pr*3);$('hero').style.pointerEvents=pr<.2?'auto':'none'
  const n=Math.round(pr)-1,show=works.length&&Math.abs(pr-Math.round(pr))<.18&&n>=0
  if(show&&n!==cur)fill(n);$('card').classList.toggle('on',!!show)
  R.render(S,cam);requestAnimationFrame(tick)
}
let contact=''
function fill(i){
  cur=i;const w=works[i]
  $('cName').textContent=w.title||'Untitled';$('cPrice').textContent=w.price?(String(w.price).match(/^\d/)?'₦'+Number(w.price).toLocaleString():w.price):''
  $('cMeta').textContent=[w.artist||'Ayodele',w.year,w.medium,w.dimensions].filter(Boolean).join(', ')
  $('cDesc').textContent=w.description||'';$('cDesc').classList.remove('on')
  const mail=(contact.match(/[\w.+-]+@[\w-]+\.[\w.]+/)||[])[0]
  $('enq').href=mail?`mailto:${mail}?subject=${encodeURIComponent('Enquiry: '+(w.title||'a piece'))}`:'#';$('enq').onclick=e=>{if(!mail){e.preventDefault();$('about').classList.add('on')}}
}
$('more').onclick=()=>$('cDesc').classList.toggle('on')
$('enter').onclick=()=>scrollTo({top:($('scroll').offsetHeight-innerHeight)/Math.max(K.length-1,1),behavior:'smooth'})
$('home').onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})}
$('aboutBtn').onclick=()=>$('about').classList.add('on');$('aboutClose').onclick=()=>$('about').classList.remove('on')
$('about').onclick=e=>{if(e.target.id==='about')$('about').classList.remove('on')}
const resize=()=>{R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize()
;(async()=>{
  const [w,ab]=await Promise.all([get('gallery_works?select=*&order=sort_order.asc,created_at.asc'),get('gallery_about?select=*&id=eq.1')])
  works=w;L=Math.max(works.length,1)*GAP+6
  if(ab[0]){$('ah').textContent=ab[0].heading||'About';$('abio').textContent=ab[0].bio||'';$('acon').textContent=contact=ab[0].contact||''}
  room()
  const ld=new THREE.TextureLoader();ld.crossOrigin='anonymous'
  await Promise.all(works.map((wk,i)=>new Promise(res=>{if(!wk.image_url){hang(wk,i);return res()}
    ld.load(wk.image_url,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;hang(wk,i,t);res()},undefined,()=>{hang(wk,i);res()})})))
  K=[{p:[-.8,1.7,6],l:[1.2,1.9,-30]}].concat(works.map((_,i)=>({p:[-.4,1.75,-6-i*GAP+.2],l:[W,2.2,-6-i*GAP]})))
  if(!works.length)$('hero').querySelector('.sub').textContent='New work is being hung. Check back soon.'
  $('loader').classList.add('gone');tick()
})()
