import * as THREE from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
const SB='https://lvjatrpupssmpftutkzt.supabase.co',KEY='sb_publishable_bBRcgMMq0uGGNdJTrdxdyQ_oOY9y6_s'
const $=id=>document.getElementById(id)
const get=async q=>{try{const r=await fetch(`${SB}/rest/v1/${q}`,{headers:{apikey:KEY}});const d=await r.json();return Array.isArray(d)?d:[]}catch(e){return[]}}
const R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'})
R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.toneMapping=THREE.ACESFilmicToneMapping;R.outputColorSpace=THREE.SRGBColorSpace
const S=new THREE.Scene();S.background=new THREE.Color(0x140c09);S.fog=new THREE.Fog(0x140c09,9,46)
const cam=new THREE.PerspectiveCamera(50,1,.1,100),TAN=Math.tan(THREE.MathUtils.degToRad(25))
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.85,...o})
S.add(new THREE.HemisphereLight(0xd9b892,0x2a160e,1.25))
const ENV=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture
const W=3,GAP=8,FY=2.3,RAD=5.6
let works=[],K=[]
function room(L){
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(14,L+30),M(0x2a1b14,{roughness:.6}));floor.rotation.x=-Math.PI/2;floor.position.z=-L/2;S.add(floor)
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(L+30,7),M(0xa88a6b));wall.rotation.y=-Math.PI/2;wall.position.set(W,3.5,-L/2);S.add(wall)
  const led=new THREE.Mesh(new THREE.BoxGeometry(.06,.05,L+30),new THREE.MeshBasicMaterial({color:0xffe2b0}));led.position.set(W-.05,RAD,-L/2);S.add(led)
  const tg=new THREE.TorusGeometry(RAD,.22,8,40,Math.PI/2),gg=new THREE.TorusGeometry(RAD-.24,.03,6,40,Math.PI/2.2),rib=M(0x3a120a),glow=new THREE.MeshBasicMaterial({color:0xffd9a0})
  const n=Math.ceil((L+10)/3.2),ti=new THREE.InstancedMesh(tg,rib,n),gi=new THREE.InstancedMesh(gg,glow,n),o=new THREE.Object3D()
  for(let k=0;k<n;k++){const z=2-k*3.2;o.position.set(W,0,z);o.rotation.set(0,0,Math.PI/2);o.updateMatrix();ti.setMatrixAt(k,o.matrix);o.position.z=z+.05;o.rotation.z=Math.PI/2+.05;o.updateMatrix();gi.setMatrixAt(k,o.matrix)}
  S.add(ti,gi)
}
/* three real spotlights follow the visitor and light the nearest works; the art itself is shown unlit and untouched */
const spots=[0,1,2].map(()=>{const l=new THREE.SpotLight(0xfff2e0,34,12,.55,.5,1.2);S.add(l,l.target);return l})
let litAt=-9
function light(n){n=Math.max(0,Math.min(n,works.length-1));if(n===litAt||!works.length)return;litAt=n
  spots.forEach((l,k)=>{const i=Math.min(Math.max(n-1+k,0),works.length-1),z=-6-i*GAP,top=FY+(works[i]._h||1.6)/2;l.position.set(W-1.7,5.4,z);l.target.position.set(W,FY,z);l.intensity=i===n-1+k?34:0})}
function glowTex(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,40,0,64,64,64);g.addColorStop(0,'rgba(255,220,170,.9)');g.addColorStop(1,'rgba(255,220,170,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
const seat=M(0xcbb79c),base=M(0x1c120d),gt=glowTex()
const brass=M(0xb08d57,{metalness:.8,roughness:.35,envMap:ENV}),bulbM=new THREE.MeshBasicMaterial({color:0xfff4dc})
const seatG=new THREE.BoxGeometry(.7,.2,2.6),baseG=new THREE.BoxGeometry(.6,.45,2.4),hoodG=new THREE.CylinderGeometry(.05,.065,1,16),armG=new THREE.CylinderGeometry(.012,.012,.3,8)
const FR={
  gold:{rings:[[.2,.05,.035,new THREE.MeshStandardMaterial({color:0xc99a3c,metalness:1,roughness:.32,envMap:ENV,envMapIntensity:1.3})],[.05,.09,.012,new THREE.MeshStandardMaterial({color:0xe2bf6a,metalness:1,roughness:.22,envMap:ENV,envMapIntensity:1.4})]]},
  black:{rings:[[.055,.07,.006,new THREE.MeshStandardMaterial({color:0x121212,roughness:.45,envMap:ENV,envMapIntensity:.4})]]},
  oak:{rings:[[.05,.07,.006,new THREE.MeshStandardMaterial({color:0xd4b487,roughness:.7,envMap:ENV,envMapIntensity:.5})]]}
}
function ring(w,h,t,depth,bv,mat){
  const o=new THREE.Shape();o.moveTo(-w/2-t,-h/2-t);o.lineTo(w/2+t,-h/2-t);o.lineTo(w/2+t,h/2+t);o.lineTo(-w/2-t,h/2+t);o.lineTo(-w/2-t,-h/2-t)
  const hw=w/2+bv,hh=h/2+bv,hole=new THREE.Path();hole.moveTo(-hw,-hh);hole.lineTo(-hw,hh);hole.lineTo(hw,hh);hole.lineTo(hw,-hh);hole.lineTo(-hw,-hh);o.holes.push(hole)
  return new THREE.Mesh(new THREE.ExtrudeGeometry(o,{depth,bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:3,curveSegments:1}),mat)
}
function shadowTex(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.filter='blur(10px)';x.fillStyle='rgba(0,0,0,.75)';x.fillRect(26,26,76,76);return new THREE.CanvasTexture(c)}
const sht=shadowTex()
function hang(w,i,tex){
  const ar=tex?tex.image.width/tex.image.height:.75
  let h=1.4,iw=h*ar;if(iw>1.2){iw=1.2;h=iw/ar}
  const st=FR[w.frame]||FR[['gold','black','oak'][i%3]],z=-6-i*GAP,g=new THREE.Group()
  let pad=0;st.rings.forEach(([t,d,bv,m])=>{pad=Math.max(pad,t+bv)})
  /* the artwork sits at its exact proportions; frame rings start right at its edge, nothing cropped, no mat */
  let inner=0;[...st.rings].reverse().forEach(([t,d,bv,m])=>{const r=ring(iw+inner*2,h+inner*2,t,d,bv,m);g.add(r);inner+=t})
  const a=new THREE.Mesh(new THREE.PlaneGeometry(iw,h),tex?new THREE.MeshBasicMaterial({map:tex,toneMapped:false,fog:false}):M(0x4a3a30));a.position.z=.004;g.add(a)
  const fw=iw+inner*2,fh=h+inner*2
  const sh=new THREE.Mesh(new THREE.PlaneGeometry(fw*1.35,fh*1.3),new THREE.MeshBasicMaterial({map:sht,transparent:true,opacity:.6,depthWrite:false}));sh.position.set(.06,-.08,-.03);g.add(sh)
  const top=fh/2+.06,lw=Math.max(fw*.55,.45)
  ;[-1,1].forEach(sd=>{const m=new THREE.Mesh(armG,brass);m.rotation.x=-Math.PI/3;m.position.set(sd*lw*.35,top+.13,.12);g.add(m)})
  const hood=new THREE.Mesh(hoodG,brass);hood.scale.set(1,lw,1);hood.rotation.z=Math.PI/2;hood.position.set(0,top+.26,.26);g.add(hood)
  const bulb=new THREE.Mesh(new THREE.BoxGeometry(lw*.92,.018,.02),bulbM);bulb.position.set(0,top+.21,.27);g.add(bulb)
  g.position.set(W-.04,FY,z);g.rotation.y=-Math.PI/2;S.add(g)
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(fw*2.6,fh+1.8),new THREE.MeshBasicMaterial({map:gt,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.set(W-.02,FY+.2,z);gl.rotation.y=-Math.PI/2;S.add(gl)
  const s=new THREE.Mesh(seatG,seat);s.position.set(W-1.2,.55,z+.3);const b=new THREE.Mesh(baseG,base);b.position.set(W-1.2,.23,z+.3);S.add(s,b)
  w._h=fh+.6;w._w=fw
}
function keys(){
  const asp=innerWidth/innerHeight
  K=[{p:[-.4,1.7,6],l:[1.2,1.8,-30]}].concat(works.map((w,i)=>{const z=-6-i*GAP,d=Math.min(5,Math.max(w._h/(.5*2*TAN),w._w/(.74*2*TAN*asp))),cy=FY+.15-.3*d*TAN;return{p:[W-d,cy,z],l:[W,cy,z]}}))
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
  $('cPrice').textContent=w.price?(/^\d/.test(String(w.price))?'$'+Number(w.price).toLocaleString():w.price):''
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
