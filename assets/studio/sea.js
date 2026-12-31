'use strict';
(() => {
  const root = document.documentElement;
  const hero = document.querySelector('.sea');
  const canvas = hero.querySelector('.sea-water');
  const image = hero.querySelector('.sea-bg');
  const button = document.getElementById('motion');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(pointer: coarse), (max-width: 760px)');
  const labels = {
    zh: ['开启动效', '暂停动效'], en: ['Enable motion', 'Pause motion'],
    ja: ['演出を有効にする', '演出を止める'], ko: ['효과 켜기', '효과 끄기']
  };

  let enabled = !reduce.matches;
  try { enabled &&= localStorage.getItem('tys-motion') !== 'off'; } catch {}
  let visible = true, frame = 0, last = 0, time = 0, render = null;
  let attempted = false, pixels = 1, slowFrames = 0;
  const target = [.68, .52], pointer = [...target];
  const wakes = new Float32Array([0,0,-10, 0,0,-10, 0,0,-10]);
  let wake = 0;
  function touch(x, y) {
    wakes.set([x,y,time],wake);
    wake = (wake+3) % wakes.length;
  }
  function position(e) {
    const r = hero.getBoundingClientRect();
    target[0] = (e.clientX - r.left) / r.width;
    target[1] = 1 - (e.clientY - r.top) / r.height;
  }
  hero.addEventListener('pointermove', e => { if (enabled) position(e); }, {passive:true});
  hero.addEventListener('pointerleave', () => { target[0] = .68; target[1] = .52; });
  hero.addEventListener('pointerdown', e => {
    if (!enabled || e.target.closest('a,button')) return;
    position(e);
    touch(...target);
  }, {passive:true});
  hero.addEventListener('sea-change', () => { if (enabled) touch(.7,.48); });

  function resize() {
    const w = hero.clientWidth, h = hero.clientHeight;
    if (!w || !h) return;
    const budget = (compact.matches ? 540000 : 1800000) * pixels;
    const dpr = Math.min(devicePixelRatio, 1.6, Math.sqrt(budget / (w*h)));
    canvas.width = Math.round(w*dpr);
    canvas.height = Math.round(h*dpr);
  }

  // The original illustration stays under the canvas during initialization and context loss.
  function ocean() {
    const gl = canvas.getContext('webgl2', {alpha:false, antialias:false, depth:false,
      stencil:false, powerPreference:'low-power'});
    if (!gl) return null;
    const program = gl.createProgram();
    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    compile(gl.VERTEX_SHADER, `#version 300 es
      out vec2 uv;
      void main(){
        uv = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
        gl_Position = vec4(uv * 2. - 1., 0., 1.);
      }`);
    compile(gl.FRAGMENT_SHADER, `#version 300 es
      precision highp float;
      in vec2 uv;
      out vec4 result;
      uniform sampler2D scene;
      uniform vec2 mouse, scale;
      uniform float aspect, t;
      uniform vec3 impulses[3];
      float hash(vec2 p){
        vec3 a = fract(p.xyx*vec3(.1031,.1030,.0973));
        a += dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      // Particles occupy jittered cells in two independent layers of moving water.
      float drift(vec2 p, float n){
        p = p*n - vec2(.096*t, t*.24);
        p.x += .23*sin(p.y*.31+t*.26);
        vec2 cell = floor(p);
        float a = hash(cell);
        vec2 offset = fract(p)-(.18+.64*vec2(a,hash(cell+31.)));
        float d = dot(offset,offset);
        return (.15+.85*a*a)*(.65+.35*sin(23.*a+t*.86))*
          (1.-smoothstep(.0,.002,d)+.13*(1.-smoothstep(.0,.022,d)));
      }
      void main(){
        vec2 ar = vec2(aspect,1.);
        vec2 q = (uv-mouse)*ar;
        float dist = length(q);
        float glow = exp(-5.*dist);
        vec2 bend = vec2(sin(uv.y*13.+t*.37),cos(uv.x*9.-t*.32))*.0012;
        bend += q*glow*.032*sin(dist*37.-t*1.8);
        float light = 0.;
        for (int i=0;i<3;i++) {
          float age = t-impulses[i].z;
          if (age < 2.7) {
            vec2 v = (uv-impulses[i].xy)*ar;
            float r = length(v), x = r-.32*age;
            float wave = cos(x*82.)*exp(-abs(x)*25.-age*1.7);
            bend += v/max(.012,r)*wave*.019;
            light += max(wave,0.)*.085;
          }
        }
        vec2 p = uv*ar;
        float beam = (uv.x-.93)*aspect+(1.-uv.y)*.56+.02*sin(uv.y*3.+t*.22);
        float a = beam/(1.35-uv.y);
        float shafts = pow(.5+.5*sin(a*23.+sin(a*9.+t*.32)+t*.18),6.);
        shafts += .4*pow(.5+.5*cos(a*47.-t*.31),11.);
        float falloff = exp(-beam*beam*4.)*uv.y;
        light += (.038+shafts*.068)*falloff+.06*glow;
        vec2 coord = (uv-.5+bend/ar+(mouse-.5)*.011)*scale*.975+.5;
        vec3 color = texture(scene,coord).rgb;
        color += vec3(.62,.95,.90)*light;
        color += vec3(.87,1.,.95)*(.58*drift(p,11.)+.27*drift(p+mouse*.016,18.));
        result = vec4(color,1.);
      }`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    if (gl.getError() !== gl.NO_ERROR) return null;
    const loc = name => gl.getUniformLocation(program,name);
    const mouse = loc('mouse'), scale = loc('scale'), aspect = loc('aspect');
    const clock = loc('t'), hits = loc('impulses[0]');
    const ratio = image.naturalWidth/image.naturalHeight;
    resize();
    return () => {
      const ar = canvas.width/canvas.height;
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.uniform2f(scale, Math.min(1,ar/ratio), Math.min(1,ratio/ar));
      gl.uniform1f(aspect,ar);
      gl.uniform1f(clock,time);
      gl.uniform2fv(mouse,pointer);
      gl.uniform3fv(hits,wakes);
      gl.drawArrays(gl.TRIANGLES,0,3);
      canvas.hidden = false;
    };
  }

  function draw(now) {
    const delta = now-last;
    frame = requestAnimationFrame(draw);
    if (delta < (compact.matches ? 32 : 16)) return;
    if (last && delta > 47) slowFrames++;
    else slowFrames = Math.max(0,slowFrames-1);
    if (slowFrames > 20 && pixels > .45) { pixels *= .65; slowFrames = 0; resize(); }
    const dt = Math.min(delta/1000,.08);
    time += dt;
    last = now;
    for (let i=0;i<2;i++) pointer[i] += (target[i]-pointer[i])*(1-Math.exp(-dt*5));
    hero.style.setProperty('--px', (pointer[0]-.5).toFixed(3));
    hero.style.setProperty('--py', (.5-pointer[1]).toFixed(3));
    if (render) render();
  }
  function schedule() {
    const active = enabled && visible && !document.hidden && !document.querySelector('dialog[open]');
    hero.classList.toggle('asleep',!active);
    if (!active) {
      cancelAnimationFrame(frame);
      frame = last = 0;
      return;
    }
    // Browsers expose the intrinsic size before the entire texture is available.
    if (!attempted && image.complete && image.naturalWidth) {
      attempted = true;
      try { render = ocean(); } catch { render = null; }
      hero.dataset.renderer = render ? 'webgl2' : 'static';
    }
    if (!frame && (render || hero.querySelector('.specimen'))) frame = requestAnimationFrame(draw);
  }
  function label() {
    const words = labels[root.lang.slice(0,2)] || labels.en;
    button.title = words[Number(enabled)];
    button.setAttribute('aria-label',button.title);
    button.setAttribute('aria-pressed',String(enabled));
  }
  function sync() {
    root.dataset.motion = enabled ? 'on' : 'off';
    if (!enabled) {
      canvas.hidden = true;
      hero.style.removeProperty('--px');
      hero.style.removeProperty('--py');
    }
    label();
    document.body.dispatchEvent(new CustomEvent('studio-motion',{detail:{enabled}}));
    schedule();
  }
  button.addEventListener('click', () => {
    enabled = !enabled;
    try { localStorage.setItem('tys-motion',enabled?'on':'off'); } catch {}
    sync();
  });
  reduce.addEventListener('change',e => {
    enabled = !e.matches;
    try { enabled &&= localStorage.getItem('tys-motion') !== 'off'; } catch {}
    sync();
  });
  new MutationObserver(label).observe(root,{attributes:true,attributeFilter:['lang']});
  const modals = new MutationObserver(schedule);
  document.querySelectorAll('dialog').forEach(d=>modals.observe(d,{attributes:true,attributeFilter:['open']}));
  image.addEventListener('load',schedule);
  canvas.addEventListener('webglcontextlost',e => {
    e.preventDefault();
    render = null;
    canvas.hidden = true;
    hero.dataset.renderer = 'static';
    schedule();
  });
  canvas.addEventListener('webglcontextrestored',() => { attempted = false; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  new ResizeObserver(() => { if (render) resize(); }).observe(hero);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(hero);
  sync();
})();
