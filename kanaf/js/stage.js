/* المسرح: ستارة قماش وصالة كنف الحقيقية بإضاءة حية، مرسومة بـ WebGL2.
   Stage(canvas, opts) يرجع كائن تحكم، أو null إذا الجهاز ما يدعم. */
(function () {
  'use strict';
  const VS = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;

  const FS = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uT, uMir, uFolds, uNight, uWordA, uZoom, uFade, uCove, uCalm, uDpr;
uniform sampler2D uRoom, uMaps, uWord;
uniform vec4 uBox; uniform vec2 uFocus, uEdge, uPar; uniform vec3 uLight, uBg; uniform float uWave[40];
out vec4 o;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
vec3 tone(vec3 c){ c=(1.-exp(-c*1.35))/(1.-exp(-1.35)); return pow(clamp(c,0.,1.),vec3(1./2.2)); }
float mapAt(vec2 uv,float i){ float m=texture(uMaps,vec2((clamp(uv.x,.004,.996)+i)/3.,uv.y)).r; return m*m*2.; }
vec3 room(vec2 p){
  vec2 b=(p-uBox.xy)/uBox.zw; float br=uBox.z/uBox.w, pr=.75;
  vec2 sc=(br>pr?vec2(1.,pr/br):vec2(br/pr,1.))/uZoom;
  vec2 c=clamp(uFocus+uPar,sc*.5,1.-sc*.5), uv=(b-.5)*sc+c;
  vec3 L=pow(texture(uRoom,uv).rgb,vec3(2.2));
  float g=mix(.32,1.,uNight);
  vec3 amb=mix(vec3(1.02,1.,1.),vec3(.070,.059,.104),uNight);
  vec3 lit=L*amb;
  lit+=L*mapAt(uv,0.)*vec3(1.,.72,.42)*2.2*uLight.x*g;
  lit+=L*mapAt(uv,1.)*vec3(1.,.68,.36)*2.0*uLight.y*g;
  lit+=L*mapAt(uv,2.)*vec3(1.,.72,.40)*1.6*uLight.z*g;
  return mix(lit,uBg,smoothstep(.70,.985,b.y)*uFade);
}
float wave(float s){ float f=clamp(s,0.,1.)*39.; int i=int(floor(f)); return mix(uWave[i],uWave[min(i+1,39)],fract(f)); }
void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y); float y=p.y/uRes.y;
  float x=(uMir>.5?uRes.x-p.x:p.x)/uRes.x;
  float e=mix(uEdge.x,uEdge.y,pow(y,1.4))+(sin(y*5.2+uT*1.05)*.0026+sin(y*12.-uT*.8)*.0011)*(.25+y)*step(.001,uEdge.x);
  vec3 col=room(p);
  float gap=(e-x)*uRes.x;                                   // ظل الستارة على الغرفة
  col*=1.-.62*exp(-max(gap,0.)/(46.*uDpr))*step(0.,gap);
  float al=smoothstep(-.8,.8,-gap);
  if(al>0.){
    float w=max(1.-e,.015), s=clamp((1.-x)/w,0.,1.);
    float ww=wave(s), hang=.12+y*.95;
    float ph=6.28318*uFolds*s+.55*sin(s*17.+1.3)+.34*sin(s*41.)
            +(sin(s*9.+y*2.3+uT*.22)*.46+sin(s*24.-y*3.6-uT*.13)*.26)*hang+ww*2.6*hang;
    float g=clamp((1./w-1.)/2.2,0.,1.);
    float c=cos(ph), h=sin(ph)*.5+.5, h2=sin(ph*2.+1.1+s*31.)*.5+.5;
    float A=mix(1.15,1.95,g)*mix(1.,.50,uCalm);
    vec3 n=normalize(vec3(A*c+.22*cos(ph*2.+1.1+s*31.)+ww*.5,-.05,1.));
    float dif=max(dot(n,normalize(vec3(uMir>.5?-.58:.58,.22,.78))),0.);
    float occ=mix(mix(.30,.74,uCalm),1.,smoothstep(.02,.72,h*.86+h2*.14));
    float sh=(.30+.82*dif)*occ;
    vec2 m=vec2(s*uRes.x,p.y)/uDpr;                          // إحداثيات القماش: النسيج يتحرك معه
    float lin=(vn(m*vec2(1.35,.10))-.5)*.10+(vn(m*vec2(.16,1.55))-.5)*.075+(vn(m*2.1)-.5)*.05;
    vec3 cloth=vec3(.600,.503,.452)*(1.+lin);
    float cv=exp(-p.y/(70.*uDpr))*1.15+exp(-y*2.5)*.86+.035;
    vec3 amb=mix(vec3(.90,.885,.90),vec3(.098,.074,.128),uNight);
    vec3 lit=cloth*(amb*sh*1.16+vec3(1.,.715,.42)*cv*uCove*mix(.30,1.30,uNight)*(.20+.95*dif)*occ);
    lit+=cloth*vec3(1.,.70,.40)*.30*(uLight.x+uLight.y)*exp(-(1.-s)*w*uRes.x/(60.*uDpr))*uNight*smoothstep(0.,.2,uEdge.x);
    vec2 wu=vec2(uMir>.5?s:1.-s,y); wu.x+=c*.0024; wu.y+=(h-.5)*.0062*(uRes.x/uRes.y<1.?.6:1.);
    float a=texture(uWord,wu).a*uWordA; lit=mix(lit,lit*vec3(.105,.075,.10),a);
    lit*=1.-.5*exp(-(1.-s)*w*uRes.x/(5.*uDpr))*step(.002,uEdge.x);
    col=mix(col,lit,al);
  }
  col=tone(col)+(hash(gl_FragCoord.xy+fract(uT)*61.)-.5)*.011;
  o=vec4(col,1.);
}`;

  const lin = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
  const untone = L => -Math.log(1 - Math.min(L, .9999) * (1 - Math.exp(-1.35))) / 1.35;
  const hexLin = h => [1, 3, 5].map(i => untone(lin(parseInt(h.slice(i, i + 2), 16))));

  function Stage(canvas, opt) {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const pr = gl.createProgram();
    try {
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    } catch (e) { console.warn('stage:', e.message); return null; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const U = {}; for (const n of ['uRes', 'uT', 'uMir', 'uFolds', 'uNight', 'uWordA', 'uZoom', 'uFade', 'uCove', 'uCalm', 'uDpr', 'uRoom', 'uMaps', 'uWord', 'uBox', 'uFocus', 'uEdge', 'uPar', 'uLight', 'uBg', 'uWave']) U[n] = gl.getUniformLocation(pr, n);
    const tex = (unit, src) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      put(unit, src); return t; };
    const put = (unit, src) => { gl.activeTexture(gl.TEXTURE0 + unit); if (src) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([40, 30, 38, 0])); };
    tex(0); tex(1); tex(2); gl.uniform1i(U.uRoom, 0); gl.uniform1i(U.uMaps, 1); gl.uniform1i(U.uWord, 2);

    const S = {
      ready: false, W: 1, H: 1, dpr: 1, mirror: false,
      edge: 0, edgeB: 0, v: 0, vB: 0, target: 0, grab: false,           // حافة الستارة: 0 مسكرة، 1 مفتوحة بالكامل
      night: 1, nightT: 1, light: [0, 0, 0], lightT: [0, 0, 0], bg: hexLin('#221722'), bgT: hexLin('#221722'),
      box: [0, 0, 1, 1], focus: [.44, .44], par: [0, 0], parT: [0, 0], fade: 0, folds: 22, word: 1, wordT: 1, calm: 0,
      wave: new Float32Array(40), wv: new Float32Array(40), onframe: null, running: false
    };
    const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
    S.load = Promise.all([load(opt.room), load(opt.maps)]).then(([r, m]) => { put(0, r); put(1, m); S.ready = true; draw(0); });

    // الكلمة المنسوجة على القماش
    function word() {
      const c = document.createElement('canvas'), W = c.width = Math.min(1600, Math.round(S.W * S.dpr)), H = c.height = Math.round(W * S.H / S.W), x = c.getContext('2d');
      const k = S.W > S.H ? Math.min(W * .56 / 660, H * .50 / 340) : W * .80 / 660;
      x.translate(W / 2 - 330 * k, H * (S.W > S.H ? .50 : .44) - 180 * k); x.scale(k, k);
      x.strokeStyle = x.fillStyle = '#000'; x.lineJoin = 'round';
      for (const [d, w] of opt.logo.strokes) { x.lineWidth = w; x.stroke(new Path2D(d)); }
      for (const d of opt.logo.fills) x.fill(new Path2D(d));
      put(2, c);
    }
    S.resize = function (W, H) {
      const dpr = Math.min(window.devicePixelRatio || 1, W * H > 1.6e6 ? 1.25 : W < 700 ? 2 : 1.6) * (S.q || 1);
      const same = S.W === W && S.H === H && S.dpr === dpr; S.W = W; S.H = H; S.dpr = dpr;
      if (!same) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); word(); }
    };
    S.poke = function (px, vel) {                                         // هواء يمر على الثنيات
      const x = S.mirror ? 1 - px / S.W : px / S.W; if (x < S.edge) return;
      const s = (1 - x) / Math.max(1 - S.edge, .02), k = s * 39;
      for (let i = 0; i < 40; i++) S.wv[i] += Math.exp(-((i - k) ** 2) / 7) * Math.max(-1, Math.min(1, vel / 26)) * .13;
    };
    S.setBg = h => { S.bgT = hexLin(h); };
    // موقع نقطة من الصورة على الشاشة (u,v من 0 إلى 1)
    S.toScreen = function (u, v) {
      const [bx, by, bw, bh] = S.box, br = bw / bh, pr = .75; let sx = br > pr ? 1 : br / pr, sy = br > pr ? pr / br : 1; const z = S.zoom || 1; sx /= z; sy /= z;
      const cx = Math.max(sx / 2, Math.min(1 - sx / 2, S.focus[0] + S.par[0])), cy = Math.max(sy / 2, Math.min(1 - sy / 2, S.focus[1] + S.par[1]));
      return [bx + ((u - cx) / sx + .5) * bw, by + ((v - cy) / sy + .5) * bh];
    };
    let last = 0, T = 0; const pace = window.Pace && Pace(q => { S.q = q; S.resize(S.W, S.H); });
    function step(dt) {
      const k = S.grab ? 190 : 34, c = S.grab ? 24 : 9.2;                 // زنبرك علوي، والسفلي يلحقه
      S.v += ((S.target - S.edge) * k - S.v * c) * dt; S.edge += S.v * dt;
      S.vB += ((S.edge - S.edgeB) * 46 - S.vB * 7.5) * dt; S.edgeB += S.vB * dt;
      const w = S.wave, v = S.wv;
      for (let i = 0; i < 40; i++) { const l = w[Math.max(i - 1, 0)], r = w[Math.min(i + 1, 39)]; v[i] += ((l + r - 2 * w[i]) * 60 - w[i] * 26 - v[i] * 2.6) * dt; }
      for (let i = 0; i < 40; i++) w[i] += v[i] * dt;
      if (Math.abs(S.v) > .05) for (let i = 30; i < 40; i++) v[i] += S.v * .22 * dt * (i - 29);
      const e = (q, t, r) => q + (t - q) * (1 - Math.exp(-dt * r));
      S.night = e(S.night, S.nightT, 2.6); S.word = e(S.word, S.wordT, 5); S.calm = e(S.calm, S.wordT ? 0 : 1, 2);
      for (let i = 0; i < 3; i++) { S.light[i] = e(S.light[i], S.lightT[i], S.lightT[i] > S.light[i] ? 5 : 9); S.bg[i] = e(S.bg[i], S.bgT[i], 2.6); }
      for (let i = 0; i < 2; i++) S.par[i] = e(S.par[i], S.parT[i], 3);
    }
    function draw(t) {
      const d = S.dpr; S.zoom = 1 + .10 * Math.pow(1 - Math.min(1, Math.max(0, S.edge / .5)), 2);
      gl.uniform2f(U.uRes, canvas.width, canvas.height); gl.uniform1f(U.uT, t); gl.uniform1f(U.uMir, S.mirror ? 1 : 0); gl.uniform1f(U.uFolds, S.folds);
      gl.uniform1f(U.uNight, S.night); gl.uniform1f(U.uWordA, S.word); gl.uniform1f(U.uZoom, S.zoom); gl.uniform1f(U.uFade, S.fade); gl.uniform1f(U.uCove, 1); gl.uniform1f(U.uCalm, S.calm); gl.uniform1f(U.uDpr, d);
      gl.uniform4f(U.uBox, S.box[0] * d, S.box[1] * d, S.box[2] * d, S.box[3] * d); gl.uniform2f(U.uFocus, S.focus[0], S.focus[1]);
      gl.uniform2f(U.uEdge, S.edge, S.edgeB); gl.uniform2f(U.uPar, S.par[0], S.par[1]); gl.uniform3f(U.uLight, S.light[0], S.light[1], S.light[2]);
      gl.uniform3f(U.uBg, S.bg[0], S.bg[1], S.bg[2]); gl.uniform1fv(U.uWave, S.wave);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function loop(now) {
      if (!S.running) return; requestAnimationFrame(loop);
      if (pace) pace(now - last); let dt = Math.min((now - last) / 1000 || .016, .05); last = now; T += dt;
      for (let n = 0; n < 2; n++) step(dt / 2);
      draw(T); if (S.onframe) S.onframe(S, dt);
    }
    S.start = () => { if (!S.running) { S.running = true; last = performance.now(); requestAnimationFrame(loop); } };
    S.stop = () => { S.running = false; };
    S.settle = () => { for (let i = 0; i < 400; i++) step(.016); draw(T); if (S.onframe) S.onframe(S, .016); };
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); S.stop(); document.documentElement.classList.add('no-stage'); });
    return S;
  }
  window.Stage = Stage;
  window.KANAF_LOGO = {
    strokes: [['M150 36C190 70 210 78 260 78H556a54 54 0 0 1 54 54V246a54 54 0 0 1-54 54H120c-46 0-70-26-70-66', 30], ['M438 300V210', 30], ['M246 202a48 48 0 1 1-.1 0', 30], ['M438 78V128M246 78V112', 6]],
    fills: ['M407 158a31 31 0 0 1 62 0z', 'M215 142a31 31 0 0 1 62 0z']
  };
})();
