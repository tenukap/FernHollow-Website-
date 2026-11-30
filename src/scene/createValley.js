import * as THREE from 'three';

/* ============================================================================
   Fernhollow night valley: an original three.js scene.
   A ring-shaped valley; the camera flies a looping path along its floor.
   ========================================================================== */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

export function createValley(host, { onReady, onIntroDone }) {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setClearColor(0x02040a, 1);
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x03060c, 0.022);
  const camera = new THREE.PerspectiveCamera(58, 1, 0.05, 400);

  /* ---- terrain: a valley floor that rises into hills on both sides ---- */
  const R = 120;                                        // radius of the ring valley
  function height(x, z) {
    const r = Math.hypot(x, z), off = Math.abs(r - R);
    const roll = 0.9 * Math.sin(x * 0.06) * Math.cos(z * 0.05) + 0.5 * Math.sin(x * 0.17 + z * 0.11);
    const walls = Math.pow(smooth(14, 70, off), 1.4) * 26 + smooth(30, 70, off) * 9 * Math.sin(Math.atan2(z, x) * 7);
    return roll + walls;
  }
  {
    const g = new THREE.PlaneGeometry(420, 420, 220, 220); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position, col = [];
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), y = height(x, z); p.setY(i, y);
      const off = Math.abs(Math.hypot(x, z) - R), k = 1 - smooth(10, 60, off);
      col.push(0.008 + 0.014 * k, 0.02 + 0.032 * k, 0.03 + 0.03 * k);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true })));
  }

  /* ---- camera path: a gently winding loop along the valley floor ---- */
  const pathPts = [];
  for (let i = 0; i < 64; i++) {
    const a = i / 64 * Math.PI * 2, r = R + 5 * Math.sin(a * 5) + 3 * Math.sin(a * 11 + 1);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    pathPts.push(new THREE.Vector3(x, height(x, z) + 1.55, z));
  }
  const path = new THREE.CatmullRomCurve3(pathPts, true, 'catmullrom', 0.5);

  /* ---- flowers and leaves: one point cloud, drawn as procedural sprites ---- */
  const N = innerWidth < 820 ? 26000 : 52000;
  const rand = rng(7);
  const pos = new Float32Array(N * 3), info = new Float32Array(N * 4);
  const PAL = [[1, .90, .78], [1, .62, .80], [.74, .62, 1], [.52, .88, 1], [1, .78, .42], [1, .70, .62]];
  const pal = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const a = rand() * Math.PI * 2;
    const off = (rand() + rand() + rand() - 1.5) / 1.5 * 34;    // denser along the floor
    const r = R + off, x = Math.cos(a) * r, z = Math.sin(a) * r;
    const leaf = rand() < 0.34 ? 1 : 0;
    pos[i * 3] = x; pos[i * 3 + 1] = height(x, z) + (leaf ? 0.05 + rand() * 0.25 : 0.25 + rand() * 0.75); pos[i * 3 + 2] = z;
    info[i * 4] = leaf; info[i * 4 + 1] = rand(); info[i * 4 + 2] = 0.7 + rand() * 0.9; info[i * 4 + 3] = rand() * 6.283;
    const c = leaf ? [.30 + rand() * .2, .78 + rand() * .2, .58 + rand() * .25] : PAL[Math.floor(rand() * PAL.length)];
    pal.set(c, i * 3);
  }
  const fg = new THREE.BufferGeometry();
  fg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  fg.setAttribute('info', new THREE.BufferAttribute(info, 4));
  fg.setAttribute('tint', new THREE.BufferAttribute(pal, 3));
  const U = {
    uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(9, 9) }, uAspect: { value: 1 }, uPx: { value: 1 },
    uIntro: { value: 0 }, uDis: { value: 0 }, uFog: { value: 0.022 },
  };
  const flowerMat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec4 info; attribute vec3 tint;
      uniform float uTime,uAspect,uPx,uIntro,uDis; uniform vec2 uMouse;
      varying vec3 vCol; varying float vA, vLeaf, vRot, vGlow, vDis;
      void main(){
        float leaf=info.x, seed=info.y, sz=info.z; vRot=info.w; vLeaf=leaf; vDis=uDis;
        vec3 p=position;
        // flowers sway a little
        p.x+=sin(uTime*.9+seed*40.)*.04; p.z+=cos(uTime*.7+seed*31.)*.04;
        // dispersal: lift and drift outwards into floating motes
        float d0=uDis*(.6+seed*.8);
        p+=vec3(sin(seed*91.)*2.4, 1.2+seed*3.8, cos(seed*57.)*2.4)*d0;
        p+=vec3(sin(uTime*.6+seed*20.),cos(uTime*.5+seed*13.),sin(uTime*.4+seed*7.))*.35*uDis;
        vec4 mv=modelViewMatrix*vec4(p,1.); float dist=-mv.z;
        // flowers bloom as the camera comes near; leaves grow in further back
        float bloom = leaf>.5 ? 1.-smoothstep(16.,62.,dist) : 1.-smoothstep(5.,36.,dist);
        bloom = pow(bloom,1.3)*uIntro;
        vec4 clip=projectionMatrix*mv;
        vec2 ndc=clip.xy/clip.w, dv=(ndc-uMouse)*vec2(uAspect,1.); float md=length(dv);
        float push=.11*exp(-md*md*9.)*step(0.,clip.w);
        ndc+=normalize(dv+1e-5)/vec2(uAspect,1.)*push; clip.xy=ndc*clip.w;
        vGlow=exp(-md*md*34.);
        gl_Position=clip;
        float s=sz*(leaf>.5?.95:1.25)*mix(.18,1.,bloom)*mix(1.,.8,uDis);
        s*=smoothstep(.8,4.,dist);
        gl_PointSize=clamp(s*uPx*185./dist,0.,84.*uPx);
        float fog=exp(-dist*dist*.00042);
        vA=.72*(1.+uDis*1.3)*fog*smoothstep(.0,.15,bloom+uDis*.3)*(leaf>.5?.5:1.)*smoothstep(.6,3.,dist);
        vCol=tint;
      }`,
    fragmentShader: `
      varying vec3 vCol; varying float vA, vLeaf, vRot, vGlow, vDis;
      void main(){
        vec2 q=gl_PointCoord-.5; float c=cos(vRot), s=sin(vRot); q=mat2(c,-s,s,c)*q;
        float r=length(q), th=atan(q.y,q.x), shape;
        if(vLeaf>.5){ vec2 e=q*vec2(1.,2.6); shape=1.-smoothstep(.34,.48,length(e)); }
        else { float petal=.27+.17*cos(5.*th); shape=1.-smoothstep(petal-.05,petal+.03,r); }
        float mote=1.-smoothstep(0.,.5,r); mote=mote*mote*1.6;
        shape=mix(shape,mote,vDis);
        float halo=exp(-r*r*18.)*.4, core=exp(-r*r*160.)*(1.-vLeaf)*.7;
        vec3 col=mix(vCol,vec3(1.,.95,.86)*.6+vCol*.6,vDis)*(shape*.85+halo)+vec3(1.,.97,.9)*core*1.2;
        col*=1.+vGlow*2.4;
        float a=(shape*.8+halo*.6)*vA;
        if(a<.004) discard;
        gl_FragColor=vec4(col*a,a);
      }`,
  });
  const flowers = new THREE.Points(fg, flowerMat); flowers.frustumCulled = false; scene.add(flowers);

  /* ---- dust motes that hang in the air around the camera ---- */
  const DN = 1400, dpos = new Float32Array(DN * 3), dr = rng(19);
  for (let i = 0; i < DN * 3; i++) dpos[i] = (dr() - .5) * 40;
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
  const dustMat = new THREE.ShaderMaterial({
    uniforms: { uCam: { value: new THREE.Vector3() }, uTime: U.uTime, uPx: U.uPx, uIntro: U.uIntro },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform vec3 uCam; uniform float uTime,uPx,uIntro; varying float vA;
      void main(){ vec3 p=position+vec3(sin(uTime*.2+position.y),uTime*.25,cos(uTime*.17+position.x));
        p=mod(p-uCam+20.,40.)-20.+uCam; vec4 mv=modelViewMatrix*vec4(p,1.); float d=-mv.z;
        vA=smoothstep(.5,3.,d)*(1.-smoothstep(10.,20.,d))*uIntro; gl_Position=projectionMatrix*mv; gl_PointSize=uPx*22./max(d,.5); }`,
    fragmentShader: `varying float vA; void main(){ float r=length(gl_PointCoord-.5); float a=(1.-smoothstep(0.,.5,r))*vA*.5; gl_FragColor=vec4(vec3(1.,.95,.85)*a,a); }`,
  });
  const dust = new THREE.Points(dg, dustMat); dust.frustumCulled = false; scene.add(dust);

  /* ---- sky: stars, a low moon and soft light shafts, all following the camera ---- */
  const sky = new THREE.Group(); scene.add(sky);
  {
    const SN = 2200, sp = new Float32Array(SN * 3), sr = rng(3);
    for (let i = 0; i < SN; i++) { const a = sr() * 6.283, e = Math.asin(.06 + sr() * .94), d = 300;
      sp[i * 3] = Math.cos(a) * Math.cos(e) * d; sp[i * 3 + 1] = Math.sin(e) * d; sp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * d; }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    sky.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xcfd6ff, size: 1.3, sizeAttenuation: false, fog: false, transparent: true, opacity: .75, depthWrite: false })));
    const glowTex = (inner, outer) => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
      const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, inner); g.addColorStop(.18, inner); g.addColorStop(.22, outer); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); };
    const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,248,232,1)', 'rgba(170,190,255,.22)'), fog: false, depthWrite: false, blending: THREE.AdditiveBlending }));
    moon.scale.set(70, 70, 1); moon.position.set(-60, 95, -250); sky.add(moon);
    const rayTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d');
      const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(190,205,255,.0)'); g.addColorStop(.25, 'rgba(190,205,255,.16)'); g.addColorStop(1, 'rgba(190,205,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 256); const h = x.createLinearGradient(0, 0, 64, 0); h.addColorStop(0, 'rgba(0,0,0,1)'); h.addColorStop(.5, 'rgba(0,0,0,0)'); h.addColorStop(1, 'rgba(0,0,0,1)');
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = h; x.fillRect(0, 0, 64, 256); return new THREE.CanvasTexture(c); })();
    [[-40, 18, .14], [-8, 34, -.08], [26, 22, .22]].forEach(([x, w, rot]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 190), new THREE.MeshBasicMaterial({ map: rayTex, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, opacity: .8 }));
      m.position.set(x, 30, -190); m.rotation.z = rot; sky.add(m); });
  }

  /* ---- motion state ---- */
  let prog = 0.0, vel = 0, speedFlight = 1, hoverT = 0, hoverTarget = 0;
  const mouse = new THREE.Vector2(9, 9), mouseS = new THREE.Vector2(9, 9);
  let lastTouch = null;
  let active = true;                 // false while the scene is scrolled out of view
  // every window listener is tied to one AbortController, so destroy() removes them all
  const listeners = new AbortController();
  const { signal } = listeners;
  // passive: the page keeps scrolling normally, and the flight speeds up along with it
  addEventListener('wheel', e => { if (active) vel += clamp(e.deltaY, -120, 120) * 0.0000062; }, { passive: true, signal });
  addEventListener('touchstart', e => { lastTouch = e.touches[0].clientY; }, { passive: true, signal });
  addEventListener('touchmove', e => { if (lastTouch == null) return; const y = e.touches[0].clientY; vel += (lastTouch - y) * 0.0000062 * 20 / 8; lastTouch = y; }, { passive: true, signal });
  addEventListener('pointermove', e => { const b = host.getBoundingClientRect(); mouse.set((e.clientX - b.left) / b.width * 2 - 1, -((e.clientY - b.top) / b.height * 2 - 1)); }, { signal });
  document.addEventListener('pointerleave', () => mouse.set(9, 9), { signal });

  function resize() { const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    U.uAspect.value = w / h; U.uPx.value = renderer.getPixelRatio() * h / 900; }
  addEventListener('resize', resize, { signal }); resize();

  /* ---- the frame loop ---- */
  const camPos = new THREE.Vector3(), look = new THREE.Vector3(), tmp = new THREE.Vector3();
  const INTRO = RM ? 0.01 : 3.6;
  let t0 = null, last = 0, introDone = false, loaded = false, rafId = 0, destroyed = false;
  const vigEl = document.documentElement;
  function frame(now) {
    rafId = 0;
    if (t0 === null) t0 = now;
    const t = (now - t0) / 1000, dt = Math.min(.1, (now - last) / 1000 || .016); last = now;
    hoverT += (hoverTarget - hoverT) * (1 - Math.exp(-dt / .55));
    speedFlight = 1 - hoverT;
    const drift = (RM ? .0012 : .0042) * dt;                    // slow idle flight forward
    vel *= Math.exp(-dt / .45);
    const step = (drift + vel * 60 * dt) * speedFlight;
    prog = (prog + step + 1) % 1;
    const ip = smooth(0, 1, t / INTRO);                          // intro: drop from above into the valley
    path.getPointAt(prog, camPos); path.getPointAt((prog + .011) % 1, look); look.y -= .55;
    camPos.y += (1 - ip) * 16; look.y += (1 - ip) * 4;
    mouseS.lerp(mouse.x > 5 ? tmp.set(0, 0, 0) : mouse, 1 - Math.exp(-dt / .25));
    camera.position.copy(camPos);
    camera.lookAt(look);
    camera.rotateY(-mouseS.x * .045); camera.rotateX(mouseS.y * .03);
    sky.position.copy(camPos);
    U.uTime.value = t; U.uIntro.value = smooth(.15, 1, t / (INTRO * .9)); U.uDis.value = hoverT;
    U.uMouse.value.copy(mouse);
    dustMat.uniforms.uCam.value.copy(camPos);
    const sp = Math.abs(step) / dt;                               // tighten the vignette as the flight speeds up
    vigEl.style.setProperty('--vig', (0.5 + clamp(sp * 30) * .3).toFixed(3));
    renderer.render(scene, camera);
    if (!loaded) { loaded = true; document.fonts.ready.then(() => { if (!destroyed) onReady(); }); }
    if (!introDone && t > INTRO * .85) { introDone = true; onIntroDone(); }
    // keep going while visible (and always long enough to finish the intro)
    if (!destroyed && (active || !introDone)) rafId = requestAnimationFrame(frame);
  }
  rafId = requestAnimationFrame(frame);

  return {
    setHover(on) { hoverTarget = on ? 1 : 0; },
    setActive(on) {
      active = on;
      if (on && !rafId && !destroyed) { last = performance.now(); rafId = requestAnimationFrame(frame); }
    },
    // React runs effects twice in development, so everything created here must be released
    destroy() {
      destroyed = true;
      cancelAnimationFrame(rafId);
      listeners.abort();
      scene.traverse(o => {
        o.geometry?.dispose();
        const m = o.material;
        if (m) { m.map?.dispose(); m.dispose(); }
      });
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      vigEl.style.removeProperty('--vig');
    },
  };
}
