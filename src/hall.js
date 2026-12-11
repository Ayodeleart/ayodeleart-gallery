import * as THREE from 'three'
const SB='https://lvjatrpupssmpftutkzt.supabase.co',KEY='sb_publishable_bBRcgMMq0uGGNdJTrdxdyQ_oOY9y6_s'
const $=id=>document.getElementById(id)
const get=async q=>{try{const r=await fetch(`${SB}/rest/v1/${q}`,{headers:{apikey:KEY}});const d=await r.json();return Array.isArray(d)?d:[]}catch(e){return[]}}
const R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'})
R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.toneMapping=THREE.ACESFilmicToneMapping;R.outputColorSpace=THREE.SRGBColorSpace
const S=new THREE.Scene();S.background=new THREE.Color(0x140c09);S.fog=new THREE.Fog(0x140c09,9,46)
const cam=new THREE.PerspectiveCamera(50,1,.1,100),TAN=Math.tan(THREE.MathUtils.degToRad(25))
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.85,...o})
S.add(new THREE.HemisphereLight(0x8a6a50,0x120806,.55))
const W=3,GAP=8,FY=2.3,RAD=5.6
let works=[],K=[]
function room(L){
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(14,L+30),M(0x2a1b14,{roughness:.6}));floor.rotation.x=-Math.PI/2;floor.position.z=-L/2;S.add(floor)
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(L+30,7),M(0x8f7458));wall.rotation.y=-Math.PI/2;wall.position.set(W,3.5,-L/2);S.add(wall)
  const led=new THREE.Mesh(new THREE.BoxGeometry(.06,.05,L+30),new THREE.MeshBasicMaterial({color:0xffe2b0}));led.position.set(W-.05,RAD,-L/2);S.add(led)
  const tg=new THREE.TorusGeometry(RAD,.22,8,40,Math.PI/2),gg=new THREE.TorusGeometry(RAD-.24,.03,6,40,Math.PI/2.2),rib=M(0x3a120a),glow=new THREE.MeshBasicMaterial({color:0xffd9a0})
  const n=Math.ceil((L+10)/3.2),ti=new THREE.InstancedMesh(tg,rib,n),gi=new THREE.InstancedMesh(gg,glow,n),o=new THREE.Object3D()
  for(let k=0;k<n;k++){const z=2-k*3.2;o.position.set(W,0,z);o.rotation.set(0,0,Math.PI/2);o.updateMatrix();ti.setMatrixAt(k,o.matrix);o.position.z=z+.05;o.rotation.z=Math.PI/2+.05;o.updateMatrix();gi.setMatrixAt(k,o.matrix)}
  S.add(ti,gi)
}
/* three real spotlights follow the visitor and light the nearest works; the art itself is shown unlit and untouched */
const spots=[0,1,2].map(()=>{const l=new THREE.SpotLight(0xfff0dc,14,11,.5,.55,1.3);S.add(l,l.target);return l})
let litAt=-9
function light(n){n=Math.max(0,Math.min(n,works.length-1));if(n===litAt||!works.length)return;litAt=n
  spots.forEach((l,k)=>{const i=Math.min(Math.max(n-1+k,0),works.length-1),z=-6-i*GAP,top=FY+(works[i]._h||1.6)/2;l.position.set(W-1.7,5.4,z);l.target.position.set(W,FY,z);l.intensity=i===n-1+k?14:0})}
function glowTex(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,40,0,64,64,64);g.addColorStop(0,'rgba(255,220,170,.9)');g.addColorStop(1,'rgba(255,220,170,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
const frameM=M(0xd8cbb8),lipM=M(0x6b5644),matM=M(0xf5efe6,{roughness:1}),seat=M(0xcbb79c),base=M(0x1c120d),gt=glowTex()
const brass=M(0xb08d57,{metalness:.8,roughness:.35}),bulbM=new THREE.MeshBasicMaterial({color:0xfff4dc})
const seatG=new THREE.BoxGeometry(.7,.2,2.6),baseG=new THREE.BoxGeometry(.6,.45,2.4),armG=new THREE.CylinderGeometry(.015,.015,.32,8),hoodG=new THREE.CylinderGeometry(.06,.07,1,16,1,false),bulbG=new THREE.BoxGeometry(.012,.02,.9)
function hang(w,i,tex){
  const ar=tex?tex.image.width/tex.image.height:.75
  let h=1.2,iw=h*ar;if(iw>1){iw=1;h=iw/ar}
  const z=-6-i*GAP,g=new THREE.Group()
  g.add(new THREE.Mesh(new THREE.BoxGeometry(iw+.44,h+.44,.12),frameM))
  g.add(new THREE.Mesh(new THREE.BoxGeometry(iw+.3,h+.3,.13),lipM))
  const mt=new THREE.Mesh(new THREE.PlaneGeometry(iw+.26,h+.26),matM);mt.position.z=.07;g.add(mt)
  const a=new THREE.Mesh(new THREE.PlaneGeometry(iw,h),tex?new THREE.MeshBasicMaterial({map:tex,toneMapped:false,fog:false}):M(0x4a3a30));a.position.z=.075;g.add(a)
  const top=h/2+.22,hw=Math.max(iw*.7,.5)
  ;[-1,1].forEach(sd=>{const ar_=new THREE.Mesh(armG,brass);ar_.rotation.x=Math.PI/2.6;ar_.position.set(sd*hw*.4,top+.1,.14);g.add(ar_)})
  const hood=new THREE.Mesh(hoodG,brass);hood.scale.set(1,hw,1);hood.rotation.z=Math.PI/2;hood.position.set(0,top+.2,.3);g.add(hood)
  const bulb=new THREE.Mesh(bulbG,bulbM);bulb.scale.z=1;bulb.rotation.y=Math.PI/2;bulb.scale.x=1;bulb.position.set(0,top+.14,.3);bulb.scale.set(1,1,hw/.9);g.add(bulb)
  g.position.set(W-.08,FY,z);g.rotation.y=-Math.PI/2;S.add(g)
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(hw*3.2,h+1.6),new THREE.MeshBasicMaterial({map:gt,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.set(W-.02,FY+.15,z);gl.rotation.y=-Math.PI/2;S.add(gl)
  const s=new THREE.Mesh(seatG,seat);s.position.set(W-1.2,.55,z+.3);const b=new THREE.Mesh(baseG,base);b.position.set(W-1.2,.23,z+.3);S.add(s,b)
  w._h=h+.44;w._w=iw+.44
}
function keys(){
  const asp=innerWidth/innerHeight
  K=[{p:[-.4,1.7,6],l:[1.2,1.8,-30]}].concat(works.map((w,i)=>{const z=-6-i*GAP,d=Math.min(4.2,Math.max((w._h+.5)/(.55*2*TAN),w._w/(.8*2*TAN*asp)));return{p:[W-d,FY,z+.15],l:[W,FY-d*.14,z]}}))
  $('scroll').style.height=`${Math.max(K.length,2)*110}svh`
}
const v=(a,b,t)=>a.map((x,j)=>x+(b[j]-x)*t),ease=t=>t*t*(3-2*t)
let cur=-1,pr=0,tgt=0,dirty=true
const target=()=>{const max=$('scroll').offsetHeight-innerHeight;tgt=Math.min(Math.max(scrollY/Math.max(max,1),0),1)*(K.length-1);dirty=true}
function tick(){
  requestAnimationFrame(tick)
  if(!dirty&&Math.abs(tgt-pr)<1e-4)return
  pr+=(tgt-pr)*.14;if(Math.abs(tgt-pr)<1e-4)pr=tgt;dirty=false
  const i=Math.min(Math.floor(pr),Math.max(K.length-2,0)),f=pr-i,hold=Math.min(Math.max((f-.15)/.7,0),1),a=K[i],b=K[i+1]||a
  cam.position.set(...v(a.p,b.p,ease(hold)));cam.lookAt(...v(a.l,b.l,ease(Math.min(hold*1.4,1))))
  $('hero').style.opacity=Math.max(0,1-pr*3);$('hero').style.pointerEvents=pr<.2?'auto':'none'
  const n=Math.round(pr)-1,show=works.length&&Math.abs(pr-Math.round(pr))<.15&&n>=0
  light(Math.round(pr)-1)
  if(show&&n!==cur)fill(n);$('card').classList.toggle('on',!!show)
  R.render(S,cam)
}
let contact=''
function fill(i){
  cur=i;const w=works[i]
  $('cName').textContent=w.title||'Untitled'
  $('cPrice').textContent=w.price?(/^\d/.test(String(w.price))?'₦'+Number(w.price).toLocaleString():w.price):''
  $('cMeta').textContent=[w.artist||'Ayodele',w.year,w.medium,w.dimensions].filter(Boolean).join(', ')
  $('cDesc').textContent=w.description||'';$('cDesc').classList.remove('on')
  const mail=(contact.match(/[\w.+-]+@[\w-]+\.[\w.]+/)||[])[0]
  $('enq').href=mail?`mailto:${mail}?subject=${encodeURIComponent('Enquiry: '+(w.title||'a piece'))}`:'#'
  $('enq').onclick=e=>{if(!mail){e.preventDefault();$('about').classList.add('on')}}
}
$('more').onclick=()=>$('cDesc').classList.toggle('on')
$('enter').onclick=()=>scrollTo({top:($('scroll').offsetHeight-innerHeight)/Math.max(K.length-1,1),behavior:'smooth'})
$('home').onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})}
$('aboutBtn').onclick=()=>$('about').classList.add('on');$('aboutClose').onclick=()=>$('about').classList.remove('on')
$('about').onclick=e=>{if(e.target.id==='about')$('about').classList.remove('on')}
const resize=()=>{R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();if(works.length)keys();target()}
addEventListener('resize',resize);addEventListener('scroll',target,{passive:true});resize()
;(async()=>{
  const [w,ab]=await Promise.all([get('gallery_works?select=*&order=sort_order.asc,created_at.asc'),get('gallery_about?select=*&id=eq.1')])
  works=w
  if(ab[0]){$('ah').textContent=ab[0].heading||'About';$('abio').textContent=ab[0].bio||'';$('acon').textContent=contact=ab[0].contact||''}
  room(Math.max(works.length,1)*GAP+6)
  const ld=new THREE.TextureLoader();ld.crossOrigin='anonymous'
  await Promise.all(works.map((wk,i)=>new Promise(res=>{if(!wk.image_url){hang(wk,i);return res()}
    ld.load(wk.image_url,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;hang(wk,i,t);res()},undefined,()=>{hang(wk,i);res()})})))
  keys();if(!works.length)$('sub').textContent='New work is being hung. Check back soon.'
  target();$('loader').classList.add('gone');tick()
})()
