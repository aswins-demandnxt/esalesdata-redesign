const PIXEL_BUDGET = 2.4e6;
const MAX_RIPPLES = 4;

const VERTEX = `#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uPixel;
uniform float uTime;
uniform float uLines;
uniform float uWidth;
uniform float uGlow;
uniform float uBrightness;
uniform float uHighlight;
uniform float uHighlightWidth;
uniform float uWarp;
uniform float uScale;
uniform float uRotation;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uCycle;
uniform float uEdge;
uniform vec4 uMouse;
uniform vec4 uRipples[${MAX_RIPPLES}];
uniform float uReveal;
uniform float uLight;
uniform float uOpacity;
out vec4 fragColor;

vec2 rotate(vec2 p, float a) {
  float c = cos(a);
  float s = sin(a);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), w.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), w.x), w.y);
}

float smootherstep(float edge0, float edge1, float x) {
  float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float bend(vec2 p, float t) {
  vec2 q = p * 2.0 / uScale;
  float w = 0.6 * sin(q.x * 0.55 + t * 0.4 + 0.6 * sin(q.y * 0.9 - t * 0.28));
  w += 0.21 * sin(q.x * 1.3 - t * 0.33 + q.y * 0.8 + 1.3);
  w += 0.12 * sin(q.y * 2.3 + q.x * 0.9 - t * 0.37 + 0.4);
  return w * uWarp * uScale * 0.46;
}

float river(vec2 p, float y, float t) {
  float drift = 0.7 * (0.18 * sin(p.x * 1.6 - t * 0.33 + 0.7) + 0.1 * sin(p.x * 3.1 + t * 0.21));
  float center = 0.5 * (0.2 * sin(t * 0.17) + 0.08 * sin(t * 0.29 + 1.3));
  float width = 0.13 * uHighlightWidth;
  float near = (y - center - drift) / width;
  float far = (y + 0.22 * sin(t * 0.13 + 2.0) - drift * 0.6 + 0.3) / (width * 0.55);
  return max(exp(-near * near), exp(-far * far) * 0.7);
}

vec3 palette(float x) {
  x = fract(x) * 3.0;
  if (x < 1.0) return mix(uColor1, uColor2, smoothstep(0.0, 1.0, x));
  if (x < 2.0) return mix(uColor2, uColor3, smoothstep(1.0, 2.0, x));
  return mix(uColor3, uColor1, smoothstep(2.0, 3.0, x));
}

void main() {
  float aspect = uResolution.x / uResolution.y;
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = rotate((gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y, uRotation);
  float t = uTime;

  vec2 mouse = rotate(uMouse.xy, uRotation);
  vec2 toMouse = p - mouse;
  float lens = exp(-dot(toMouse, toMouse) / (uMouse.w * uMouse.w));
  p.y -= (p.y - mouse.y) * lens * uMouse.z;

  float ring = 0.0;
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    vec4 ripple = uRipples[i];
    if (ripple.w <= 0.0) continue;
    float x = (length(p - rotate(ripple.xy, uRotation)) - ripple.z * 0.6) / 0.08;
    float fade = exp(-ripple.z * 1.3) * smoothstep(0.0, 0.12, ripple.z);
    float bump = exp(-x * x);
    p.y -= x * bump * 0.07 * fade;
    ring += bump * fade;
  }

  float w = bend(p, t);
  float y = p.y + w;
  float phi = y * uLines;
  float fw = max(fwidth(phi), 1e-5);
  float crowd = smoothstep(0.18, 0.5, fw);

  float fold = smoothstep(1.3, 2.2, fw * uResolution.y / uLines);
  float shimmer = mix(1.0, smoothstep(0.15, 0.85, noise(vec2(y * 1.6 + t * 0.07, p.x * 0.55 - t * 0.22))), 0.5);
  float lit = max(river(p, y, t), fold * 0.9) * shimmer;
  float light = mix(1.0, 0.07 + 0.93 * lit, uHighlight);
  light += (1.0 - light) * min(lens * step(0.0001, uMouse.z) * 0.9 + ring * 0.6, 1.0);

  float dist = abs(fract(phi + 0.5) - 0.5) / fw;
  float width = uWidth * uPixel * (1.0 + mix(1.5, 0.6, uLight) * lit * uHighlight);
  float cover = clamp(min(dist + width * 0.5, 0.5) - max(dist - width * 0.5, -0.5), 0.0, 1.0);
  cover = mix(cover, min(width * fw, 1.0), crowd);
  float halo = exp(-dist / (2.2 * uPixel)) * (1.0 - crowd) * uGlow;
  float thread = mix(1.0, 0.55 + 0.45 * hash(vec2(floor(phi + 0.5), 7.3)), 0.45 * (1.0 - crowd));

  float span = 0.5 * sqrt(aspect * aspect + 1.0);
  float sweep = -span + (2.0 * span + 0.6) * uReveal;
  float reveal = 1.0 - smoothstep(sweep - 0.6, sweep, p.x);

  float edge = 1.0;
  if (uEdge > 0.0) {
    float ex = min(uv.x, 1.0 - uv.x) * aspect;
    float ey = min(uv.y, 1.0 - uv.y);
    edge = smootherstep(0.0, uEdge * 0.5, ex) * smootherstep(0.0, uEdge * 0.5, ey);
  }

  vec3 tint = palette(y * 0.3 + p.x * 0.2 + uCycle);
  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;

  if (uLight > 0.5) {
    float low = min(tint.r, min(tint.g, tint.b));
    float chroma = max(tint.r, max(tint.g, tint.b)) - low;
    vec3 hue = (tint - low) / max(chroma, 1e-3);
    vec3 ink = mix(vec3(0.08), hue * 0.56 + 0.06, smoothstep(0.04, 0.2, chroma));
    float alpha = (cover + halo * 0.35) * thread * light * uBrightness * reveal * edge * 0.78 * uOpacity;
    alpha = clamp(alpha + grain, 0.0, 1.0);
    fragColor = vec4(ink * alpha, alpha);
    return;
  }

  float strength = (cover + halo) * thread * light * uBrightness * reveal * edge;
  vec3 color = clamp(tint * strength * uOpacity, 0.0, 1.0);
  float alpha = max(color.r, max(color.g, color.b));
  color = clamp(color + grain, 0.0, 1.0);
  fragColor = vec4(min(color, vec3(alpha)), alpha);
}`;


const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const parseColor = value => {
  const text = String(value || '').trim();
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if (hex) {
    const full = hex[1].length === 3 ? hex[1].replace(/./g, digit => digit + digit) : hex[1];
    return [0, 2, 4].map(index => parseInt(full.slice(index, index + 2), 16) / 255);
  }
  const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(text);
  if (rgb) return [rgb[1], rgb[2], rgb[3]].map(channel => clamp(parseFloat(channel) / 255, 0, 1));
  return [1, 1, 1];
};

const compile = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

const link = gl => {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = vertex && fragment ? gl.createProgram() : null;
  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    return null;
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  const uniforms = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let index = 0; index < count; index++) {
    const info = gl.getActiveUniform(program, index);
    if (info) uniforms[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(program, info.name);
  }
  return { program, uniforms };
};


const container = document.querySelector("[data-line-waves]");
if (container) {
  const canvas = container.querySelector("canvas");
  const gl = canvas?.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });

  if (!gl) {
    container.classList.add("line-waves-fallback");
  } else {
    const programInfo = link(gl);
    if (!programInfo) {
      container.classList.add("line-waves-fallback");
    } else {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const vao = gl.createVertexArray();
      const uniforms = programInfo.uniforms;
      const ripples = [];
      const rippleData = new Float32Array(MAX_RIPPLES * 4);
      const colors = [
        [0.36, 0.025, 0.07],
        [0.52, 0.055, 0.1],
        [0.68, 0.09, 0.13],
      ];
      const settings = {
        lines: 56,
        width: 0.9,
        glow: 0.28,
        brightness: 0.72,
        highlight: 0.62,
        highlightWidth: 0.75,
        warp: 0.72,
        scale: 1.25,
        rotation: (-33 * Math.PI) / 180,
        edge: 0.55,
        opacity: 0.3,
        maxRatio: 1.5,
      };
      const size = { width: 1, height: 1, ratio: 1 };
      const pointer = { x: 0, y: 0, inside: false };
      const lens = { x: 0, y: 0, presence: 0, ready: false };
      let time = 0;
      let cycle = 0;
      let reveal = reducedMotion.matches ? 1 : 0;
      let raf = 0;
      let last = 0;
      let visible = true;
      let pageVisible = document.visibilityState !== "hidden";
      let resizePending = true;
      let lost = false;

      const resize = () => {
        resizePending = true;
        wake();
      };

      const applyResize = () => {
        const bounds = container.getBoundingClientRect();
        const width = Math.max(1, bounds.width);
        const height = Math.max(1, bounds.height);
        const ratio = Math.min(
          window.devicePixelRatio || 1,
          settings.maxRatio,
          Math.sqrt(2.4e6 / (width * height)),
        );
        canvas.width = Math.max(1, Math.round(width * ratio));
        canvas.height = Math.max(1, Math.round(height * ratio));
        size.width = width;
        size.height = height;
        size.ratio = canvas.width / width;
      };

      const toField = (x, y) => [
        (x - size.width / 2) / size.height,
        (size.height / 2 - y) / size.height,
      ];

      const draw = (now) => {
        raf = 0;
        if (resizePending) {
          resizePending = false;
          applyResize();
        }
        if (lost) return;

        const dt = Math.min((now - last) / 1000 || 0, 0.05);
        last = now;
        time += dt * 0.36 * (reducedMotion.matches ? 0.15 : 1);
        cycle += dt * 0.002;
        reveal = Math.min(1, reveal + dt / 1.8);

        const tracking = pointer.inside && !reducedMotion.matches;
        if (tracking) {
          const [x, y] = toField(pointer.x, pointer.y);
          if (!lens.ready) {
            lens.x = x;
            lens.y = y;
            lens.ready = true;
          }
          const follow = 1 - Math.exp(-dt * 10);
          lens.x += (x - lens.x) * follow;
          lens.y += (y - lens.y) * follow;
        }
        lens.presence +=
          ((tracking ? 1 : 0) - lens.presence) * (1 - Math.exp(-dt * 5));
        if (lens.presence < 0.002 && !tracking) lens.ready = false;

        for (let index = ripples.length - 1; index >= 0; index -= 1) {
          ripples[index].age += dt;
          if (ripples[index].age > 2.6) ripples.splice(index, 1);
        }
        rippleData.fill(0);
        ripples.forEach((ripple, index) => {
          rippleData[index * 4] = ripple.x;
          rippleData[index * 4 + 1] = ripple.y;
          rippleData[index * 4 + 2] = ripple.age;
          rippleData[index * 4 + 3] = 1;
        });

        const easedReveal = 1 - Math.pow(1 - reveal, 3);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(programInfo.program);
        gl.bindVertexArray(vao);
        gl.uniform2f(uniforms.uResolution, canvas.width, canvas.height);
        gl.uniform1f(uniforms.uPixel, size.ratio);
        gl.uniform1f(uniforms.uTime, time);
        gl.uniform1f(uniforms.uLines, settings.lines);
        gl.uniform1f(uniforms.uWidth, settings.width);
        gl.uniform1f(uniforms.uGlow, settings.glow);
        gl.uniform1f(uniforms.uBrightness, settings.brightness);
        gl.uniform1f(uniforms.uHighlight, settings.highlight);
        gl.uniform1f(uniforms.uHighlightWidth, settings.highlightWidth);
        gl.uniform1f(uniforms.uWarp, settings.warp * (0.25 + 0.75 * easedReveal));
        gl.uniform1f(uniforms.uScale, settings.scale);
        gl.uniform1f(uniforms.uRotation, settings.rotation);
        gl.uniform3fv(uniforms.uColor1, colors[0]);
        gl.uniform3fv(uniforms.uColor2, colors[1]);
        gl.uniform3fv(uniforms.uColor3, colors[2]);
        gl.uniform1f(uniforms.uCycle, cycle);
        gl.uniform1f(uniforms.uEdge, settings.edge);
        gl.uniform4f(uniforms.uMouse, lens.x, lens.y, lens.presence * 0.13, 0.2);
        gl.uniform4fv(uniforms.uRipples, rippleData);
        gl.uniform1f(uniforms.uReveal, easedReveal);
        gl.uniform1f(uniforms.uLight, 1);
        gl.uniform1f(uniforms.uOpacity, settings.opacity);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        const settling = Math.abs((tracking ? 1 : 0) - lens.presence) > 0.002;
        if (
          visible &&
          pageVisible &&
          (!reducedMotion.matches || reveal < 1 || settling || ripples.length)
        ) {
          raf = requestAnimationFrame(draw);
        }
      };

      function wake() {
        if (raf || lost || !visible || !pageVisible) return;
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }

      const locate = (event) => {
        const bounds = container.getBoundingClientRect();
        return {
          x: event.clientX - bounds.left,
          y: event.clientY - bounds.top,
          inside:
            event.clientX >= bounds.left &&
            event.clientX <= bounds.right &&
            event.clientY >= bounds.top &&
            event.clientY <= bounds.bottom,
        };
      };
      const onPointerMove = (event) => {
        const spot = locate(event);
        pointer.x = spot.x;
        pointer.y = spot.y;
        pointer.inside = spot.inside;
        if (spot.inside && !reducedMotion.matches) wake();
      };
      const onPointerDown = (event) => {
        if (reducedMotion.matches) return;
        const spot = locate(event);
        if (!spot.inside) return;
        const [x, y] = toField(spot.x, spot.y);
        ripples.push({ x, y, age: 0 });
        if (ripples.length > MAX_RIPPLES) ripples.shift();
        wake();
      };
      const onPointerLeave = () => {
        pointer.inside = false;
        wake();
      };
      const onVisibility = () => {
        pageVisible = document.visibilityState !== "hidden";
        if (pageVisible) wake();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      };
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) wake();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      });
      const onContextLost = (event) => {
        event.preventDefault();
        lost = true;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      };
      const onContextRestored = () => window.location.reload();

      observer.observe(container);
      new ResizeObserver(resize).observe(container);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      canvas.addEventListener("webglcontextlost", onContextLost);
      canvas.addEventListener("webglcontextrestored", onContextRestored);
      resize();
      wake();
    }
  }
}
