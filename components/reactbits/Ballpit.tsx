'use client';
/* Ballpit — vendored from reactbits.dev/backgrounds/ballpit (MIT)
 * Source: github.com/DavidHDev/react-bits
 * Requires: three, three/examples/jsm/environments/RoomEnvironment.js
 * Converted to TypeScript; internal logic unchanged.
 */
import { useEffect, useRef } from 'react';
import { Vector3 as a, MeshPhysicalMaterial as c, InstancedMesh as d, Timer as e, AmbientLight as f, SphereGeometry as g, ShaderChunk as h, Scene as i, Color as l, Object3D as m, SRGBColorSpace as n, MathUtils as o, PMREMGenerator as p, Vector2 as r, WebGLRenderer as s, PerspectiveCamera as t, PointLight as u, ACESFilmicToneMapping as v, Plane as w, Raycaster as y } from 'three';
import { RoomEnvironment as z } from 'three/examples/jsm/environments/RoomEnvironment.js';

const b = new Map<Element, Record<string, unknown>>();
const A = new r();
let R = false;
function S(el: { domElement: HTMLCanvasElement; onMove: (s: Record<string, unknown>) => void; onLeave: (s: Record<string, unknown>) => void }) {
  const t2: Record<string, unknown> = { position: new r(), nPosition: new r(), hover: false, touching: false, onEnter() {}, onMove() { el.onMove(t2); }, onClick() {}, onLeave() { el.onLeave(t2); } };
  if (!b.has(el.domElement)) {
    b.set(el.domElement, t2);
    if (!R) { document.body.addEventListener('pointermove', M); document.body.addEventListener('pointerleave', L); R = true; }
  }
  t2['dispose'] = () => { b.delete(el.domElement); if (b.size === 0) { document.body.removeEventListener('pointermove', M); document.body.removeEventListener('pointerleave', L); R = false; } };
  return t2;
}
function M(e2: PointerEvent) { A.set(e2.clientX, e2.clientY); for (const [elem, t2] of b) { const rc = (elem as HTMLElement).getBoundingClientRect(); if (D(rc)) { P(t2, rc); if (!t2['hover']) { t2['hover'] = true; (t2['onEnter'] as () => void)(); } (t2['onMove'] as () => void)(); } else if (t2['hover'] && !t2['touching']) { t2['hover'] = false; (t2['onLeave'] as () => void)(); } } }
function L() { for (const t2 of b.values()) { if (t2['hover']) { t2['hover'] = false; (t2['onLeave'] as () => void)(); } } }
function P(t2: Record<string, unknown>, rc: DOMRect) { const pos = t2['position'] as r; const np = t2['nPosition'] as r; pos.set(A.x - rc.left, A.y - rc.top); np.set((pos.x / rc.width) * 2 - 1, (-pos.y / rc.height) * 2 + 1); }
function D(rc: DOMRect) { return A.x >= rc.left && A.x <= rc.left + rc.width && A.y >= rc.top && A.y <= rc.top + rc.height; }

const { randFloat: k, randFloatSpread: E } = o;
const F = new a(), I = new a(), O = new a(), V = new a(), B = new a(), N = new a(), _ = new a(), j = new a(), H = new a(), T = new a();

interface Cfg { count: number; colors: (number|string)[]; ambientColor: number; ambientIntensity: number; lightIntensity: number; materialParams: object; minSize: number; maxSize: number; size0: number; gravity: number; friction: number; wallBounce: number; maxVelocity: number; maxX: number; maxY: number; maxZ: number; controlSphere0: boolean; followCursor: boolean; }
const DEF: Cfg = { count: 200, colors: [0], ambientColor: 0xffffff, ambientIntensity: 1, lightIntensity: 200, materialParams: { metalness: 0.5, roughness: 0.5, clearcoat: 1, clearcoatRoughness: 0.15 }, minSize: 0.5, maxSize: 1, size0: 1, gravity: 0.5, friction: 0.9975, wallBounce: 0.95, maxVelocity: 0.15, maxX: 5, maxY: 5, maxZ: 2, controlSphere0: false, followCursor: true };

class W { positionData: Float32Array; velocityData: Float32Array; sizeData: Float32Array; center = new a(); config: Cfg;
  constructor(cfg: Cfg) { this.config = cfg; this.positionData = new Float32Array(3*cfg.count).fill(0); this.velocityData = new Float32Array(3*cfg.count).fill(0); this.sizeData = new Float32Array(cfg.count).fill(1); this.center.toArray(this.positionData,0); for(let i=1;i<cfg.count;i++){const b2=3*i;this.positionData[b2]=E(2*cfg.maxX);this.positionData[b2+1]=E(2*cfg.maxY);this.positionData[b2+2]=E(2*cfg.maxZ);} this.sizeData[0]=cfg.size0; for(let i=1;i<cfg.count;i++) this.sizeData[i]=k(cfg.minSize,cfg.maxSize); }
  update(clk: {delta:number}) { const {config:cfg,positionData:pos,sizeData:sz,velocityData:vel}=this; const start=cfg.controlSphere0?1:0; if(cfg.controlSphere0){F.fromArray(pos,0);F.lerp(this.center,0.1).toArray(pos,0);V.set(0,0,0).toArray(vel,0);} for(let idx=start;idx<cfg.count;idx++){const b2=3*idx;I.fromArray(pos,b2);B.fromArray(vel,b2);B.y-=clk.delta*cfg.gravity*sz[idx];B.multiplyScalar(cfg.friction).clampLength(0,cfg.maxVelocity);I.add(B);I.toArray(pos,b2);B.toArray(vel,b2);} for(let idx=start;idx<cfg.count;idx++){const b2=3*idx;I.fromArray(pos,b2);B.fromArray(vel,b2);const ri=sz[idx];for(let jdx=idx+1;jdx<cfg.count;jdx++){const ob=3*jdx;O.fromArray(pos,ob);N.fromArray(vel,ob);const rj=sz[jdx];_.copy(O).sub(I);const dist=_.length(),sum=ri+rj;if(dist<sum){const ov=sum-dist;j.copy(_).normalize().multiplyScalar(0.5*ov);H.copy(j).multiplyScalar(Math.max(B.length(),1));T.copy(j).multiplyScalar(Math.max(N.length(),1));I.sub(j);B.sub(H);I.toArray(pos,b2);B.toArray(vel,b2);O.add(j);N.add(T);O.toArray(pos,ob);N.toArray(vel,ob);}} if(cfg.controlSphere0){F.fromArray(pos,0);_.copy(F).sub(I);const d0=_.length(),sum0=ri+sz[0];if(d0<sum0){const diff=sum0-d0;j.copy(_.normalize()).multiplyScalar(diff);H.copy(j).multiplyScalar(Math.max(B.length(),2));I.sub(j);B.sub(H);}} if(Math.abs(I.x)+ri>cfg.maxX){I.x=Math.sign(I.x)*(cfg.maxX-ri);B.x=-B.x*cfg.wallBounce;} if(cfg.gravity===0){if(Math.abs(I.y)+ri>cfg.maxY){I.y=Math.sign(I.y)*(cfg.maxY-ri);B.y=-B.y*cfg.wallBounce;}}else if(I.y-ri<-cfg.maxY){I.y=-cfg.maxY+ri;B.y=-B.y*cfg.wallBounce;} const mz=Math.max(cfg.maxZ,cfg.maxSize);if(Math.abs(I.z)+ri>mz){I.z=Math.sign(I.z)*(cfg.maxZ-ri);B.z=-B.z*cfg.wallBounce;} I.toArray(pos,b2);B.toArray(vel,b2);} } }

/* Material — uses built-in MeshPhysicalMaterial transmission/sheen instead of
 * fragile onBeforeCompile shader patching (which broke in Three.js ≥0.170). */

const U = new m();
class Z extends d { config:Cfg; physics:W; ambientLight:f; light:u;
  constructor(renderer: s, opts: Partial<Cfg>={}) { const cfg={...DEF,...opts}; const env=new z(); const tex=new p(renderer).fromScene(env).texture; const mat=new c({ envMap:tex, metalness: 0.2, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1, transmission: 0.4, thickness: 1.5, ior: 1.5, sheen: 0.5, sheenRoughness: 0.4, sheenColor: new l(0xffffff), envMapIntensity: 1.2, ...(cfg.materialParams as Record<string, unknown>) }); (mat as unknown as {envMapRotation:{x:number}}).envMapRotation.x=-Math.PI/2; super(new g(),mat,cfg.count); this.config=cfg; this.physics=new W(cfg); this.ambientLight=new f(cfg.ambientColor,cfg.ambientIntensity); this.light=new u(0xffffff,cfg.lightIntensity); this.add(this.ambientLight,this.light); this.setColors(cfg.colors); }
  setColors(colors:(number|string)[]){if(!Array.isArray(colors)||colors.length<2)return;const objs=colors.map(cc=>new l(cc as string|number));for(let idx=0;idx<this.count;idx++){const t2=idx/this.count;const sc=Math.max(0,Math.min(1,t2))*(objs.length-1);const fl=Math.floor(sc);const al=sc-fl;const st=objs[fl],en=objs[Math.min(fl+1,objs.length-1)];const col=new l(st.r+al*(en.r-st.r),st.g+al*(en.g-st.g),st.b+al*(en.b-st.b));this.setColorAt(idx,col);if(idx===0)this.light.color.copy(col);}this.instanceColor!.needsUpdate=true;}
  update(clk:{delta:number}){this.physics.update(clk);for(let idx=0;idx<this.count;idx++){U.position.fromArray(this.physics.positionData,3*idx);U.scale.setScalar(idx===0&&!this.config.followCursor?0:this.physics.sizeData[idx]);U.updateMatrix();this.setMatrixAt(idx,U.matrix);if(idx===0)this.light.position.copy(U.position);}this.instanceMatrix.needsUpdate=true;} }

function createBallpit(canvas: HTMLCanvasElement, opts: Partial<Cfg>={}) {
  // Pre-check: verify WebGL context is available before Three.js tries to use it.
  // Three.js's WebGLRenderer constructor crashes with a cryptic TypeError on `precision`
  // if getContext returns null (zero-size canvas, GPU unavailable, context limit hit).
  const testCtx = canvas.getContext('webgl2', { alpha: true }) || canvas.getContext('webgl', { alpha: true });
  if (!testCtx) {
    console.info('Ballpit: WebGL context not available — skipping');
    return { dispose() {} };
  }

  // Minimal Three shell
  const scene = new i();
  const camera = new t(); camera.fov=75; camera.position.set(0,0,20); camera.lookAt(0,0,0);
  let renderer: s;
  try {
    renderer = new s({canvas,powerPreference:'high-performance',antialias:true,alpha:true});
    renderer.outputColorSpace=n; renderer.toneMapping=v;
  } catch (err) {
    console.warn('Ballpit: WebGL renderer init failed', err);
    return { dispose() {} };
  }
  let w2=0,h2=0;
  function resize(){w2=canvas.parentElement?.offsetWidth||window.innerWidth;h2=canvas.parentElement?.offsetHeight||window.innerHeight;renderer.setSize(w2,h2);renderer.setPixelRatio(Math.min(devicePixelRatio,2));camera.aspect=w2/h2;camera.updateProjectionMatrix();const fovR=(camera.fov*Math.PI)/180;const wH=2*Math.tan(fovR/2)*camera.position.length();const wW=wH*camera.aspect;balls.config.maxX=wW/2;balls.config.maxY=wH/2;}
  let balls = new Z(renderer,opts);
  scene.add(balls);
  const ro=new ResizeObserver(()=>resize()); ro.observe(canvas.parentElement||document.body);
  resize();
  const raycaster=new y(); const plane=new w(new a(0,0,1),0); const hit=new a();
  const ptr=S({domElement:canvas,onMove(st){raycaster.setFromCamera(st['nPosition'] as r,camera);camera.getWorldDirection(plane.normal);raycaster.ray.intersectPlane(plane,hit);balls.physics.center.copy(hit);balls.config.controlSphere0=true;},onLeave(){balls.config.controlSphere0=false;}});
  let paused=false; let last=0;
  const io=new IntersectionObserver(en=>{paused=!en[0].isIntersecting;},{threshold:0});
  io.observe(canvas);
  function tick(ts:number){raf=requestAnimationFrame(tick);if(paused||document.hidden)return;const delta=Math.min((ts-last)/1000,0.05);last=ts;balls.update({delta});renderer.render(scene,camera);}
  let raf=requestAnimationFrame(tick);
  return {dispose(){cancelAnimationFrame(raf);io.disconnect();ro.disconnect();(ptr['dispose'] as ()=>void)();renderer.dispose();renderer.forceContextLoss();}};
}

export interface BallpitProps { className?:string; followCursor?:boolean; count?:number; colors?:(string|number)[]; minSize?:number; maxSize?:number; gravity?:number; }
export default function Ballpit({className='',followCursor=true,...props}:BallpitProps){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const c2=ref.current;if(!c2)return;
    // Defer by one frame so canvas has proper layout dimensions inside absolute-positioned wrapper
    let inst:{dispose():void}|null=null;
    const raf=requestAnimationFrame(()=>{inst=createBallpit(c2,{followCursor,...props as Partial<Cfg>});});
    return ()=>{cancelAnimationFrame(raf);inst?.dispose();};
  },[]);// eslint-disable-line
  return <canvas ref={ref} className={className} style={{width:'100%',height:'100%',display:'block'}}/>;
}
