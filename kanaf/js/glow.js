/* الضوء بيدك: صورة الحوض الحقيقية، وضوء دافئ يتبع الإصبع ويحرّك ظلال الثنيات */
(function () {
  'use strict';
  const FS = `#version 300 es
precision highp float; uniform sampler2D uTex; uniform vec2 uRes,uFocus,uP; uniform float uT,uOn,uR; out vec4 o;
vec3 lin(vec3 c){return pow(c,vec3(2.2));} float lum(vec2 u){return dot(textureLod(uTex,u,2.2).rgb,vec3(.3,.5,.2));}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y); float br=uRes.x/uRes.y,pr=.75;
  vec2 sc=br>pr?vec2(1.,pr/br):vec2(br/pr,1.), c=clamp(uFocus,sc*.5,1.-sc*.5), uv=(p/uRes-.5)*sc+c;
  vec3 t=texture(uTex,uv).rgb, L=lin(t);
  vec2 px=sc/uRes, e=max(px*2.5,vec2(2.2/1200.,2.2/1600.));
  float gx=lum(uv+vec2(e.x,0))-lum(uv-vec2(e.x,0)), gy=lum(uv+vec2(0,e.y))-lum(uv-vec2(0,e.y));
  vec3 n=normalize(vec3(-gx*13.,-gy*7.,1.));
  vec2 q=(uv-vec2(.255,.105))/vec2(.185,.075); float shade=1.-smoothstep(.80,1.08,length(q));       // المصباح المنسوج
  float hot=shade*max(smoothstep(.10,.42,(t.r-t.b)/max(t.r,.03)),smoothstep(.62,.86,lum(uv)));
  vec3 lit=L*vec3(.058,.048,.092);
  float fl=.965+.035*sin(uT*2.1)*sin(uT*3.7);
  float pool=exp(-pow(length((uv-vec2(.42,.30))/vec2(.36,.30)),2.));
  lit+=L*vec3(1.,.70,.38)*(pool*.72+.05)*fl; lit+=L*hot*vec3(1.,.74,.42)*3.4*fl;
  vec2 d=(uP-p)/uR; float r=length(d); vec3 l=normalize(vec3(d,.34));
  float dif=pow(max(dot(n,l),0.),1.25), att=1./(1.+pow(r*1.55,2.7));
  lit+=L*vec3(1.,.735,.45)*att*(.20+3.0*dif)*uOn;
  lit+=vec3(1.,.74,.45)*exp(-r*r*130.)*.09*uOn;
  vec2 v=p/uRes-.5; lit*=1.-dot(v,v)*.55; lit*=1.-.62*(1.-smoothstep(0.,.13,p.y/uRes.y));
  vec3 col=(1.-exp(-lit*1.35))/(1.-exp(-1.35)); o=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy+fract(uT)*37.)-.5)*.012,1.);
}`;
  window.Glow = function (canvas, src, host) {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false }); if (!gl) return null;
    const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); return null; } return o; };
    const v = mk(gl.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'), f = mk(gl.FRAGMENT_SHADER, FS); if (!v || !f) return null;
    const pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const u = n => gl.getUniformLocation(pr, n), U = { r: u('uRes'), f: u('uFocus'), p: u('uP'), t: u('uT'), o: u('uOn'), R: u('uR') };
    const G = { running: false, ready: false, p: [.5, .5], q: [.5, .5], touched: false, still: matchMedia('(prefers-reduced-motion:reduce)').matches };
    const img = new Image(); G.load = new Promise(ok => { img.onload = () => { try { gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); G.ready = true; ok(); } catch (e) { const d = document.createElement('div'); d.id = canvas.id; d.style.background = `#120d18 url(${src}) center/cover`; canvas.replaceWith(d); } }; }); img.src = src;
    let W = 0, H = 0, d = 1, T = 0, last = 0, res = 0, shown = false; G.res = 1; const pace = window.Pace && Pace(q => { G.res = q; G.resize(); });
    G.resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (w === W && h === H && G.res === res) return; W = w; H = h; res = G.res; d = Math.min(devicePixelRatio || 1, w * h > 1.5e6 ? 1.2 : w < 700 ? 2 : 1.5) * res; canvas.width = w * d; canvas.height = h * d; gl.viewport(0, 0, canvas.width, canvas.height); };
    const draw = () => { gl.uniform2f(U.r, canvas.width, canvas.height); gl.uniform2f(U.f, .5, W > H ? .30 : .5); gl.uniform2f(U.p, G.p[0] * canvas.width, G.p[1] * canvas.height); gl.uniform1f(U.t, T); gl.uniform1f(U.o, 1); gl.uniform1f(U.R, Math.min(canvas.width, canvas.height) * (W > H ? .62 : .80)); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const loop = now => { if (!G.running) return; requestAnimationFrame(loop); if (pace && G.ready) pace(now - last); const dt = Math.min((now - last) / 1000 || .016, .05); last = now; if (!G.still) T += dt;
      if (!G.touched) G.q = W < 700 ? (G.still ? [.60, .25] : [.56 + .26 * Math.sin(T * .55), .25 + .10 * Math.sin(T * .83 + 1)]) : G.still ? [.62, .45] : [.60 + .25 * Math.sin(T * .55), .46 + .16 * Math.sin(T * .83 + 1)];
      for (const i of [0, 1]) G.p[i] += (G.q[i] - G.p[i]) * (1 - Math.exp(-dt * 7)); if (G.ready) { draw(); if (!shown) { shown = true; canvas.classList.add('on'); } } };
    G.start = () => { if (!G.running) { G.running = true; last = performance.now(); requestAnimationFrame(loop); } }; G.stop = () => { G.running = false; };
    host.addEventListener('pointermove', e => { const b = canvas.getBoundingClientRect(); G.touched = true; G.q = [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; });
    host.addEventListener('pointerdown', e => { const b = canvas.getBoundingClientRect(); G.touched = true; G.q = [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; });
    return G;
  };
})();
