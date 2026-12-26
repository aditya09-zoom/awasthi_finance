'use client';

import { memo, useEffect, useRef } from 'react';

// AWASTHI FINANCE approved Navy & Gold palette (linear-ish subtle intensities)
const BRAND_PALETTE = [
  { r: 0.831, g: 0.686, b: 0.216 }, // Premium Gold #D4AF37
  { r: 0.953, g: 0.89, b: 0.675 }, // Soft Champagne Gold #F3E3AC
  { r: 0.145, g: 0.29, b: 0.56 }, // Royal Navy Highlight #254A8F
  { r: 0.71, g: 0.573, b: 0.149 }, // Antique Gold #B59226
  { r: 0.075, g: 0.165, b: 0.361 }, // Navy Light #132A5C
];

const QUALITY_MAP = {
  low: { sim: 64, dye: 384, iterations: 10 },
  medium: { sim: 96, dye: 640, iterations: 14 },
  high: { sim: 128, dye: 896, iterations: 18 },
};

function lerpColor(a, b, t) {
  return {
    r: a.r + (b.r - a.r) * t,
    g: a.g + (b.g - a.g) * t,
    b: a.b + (b.b - a.b) * t,
  };
}

function hsvToRgb(h, s, v) {
  const i = Math.floor(h * 6);
  const f = h * 6 - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);
  switch (i % 6) {
    case 0:
      return { r: v, g: t, b: p };
    case 1:
      return { r: q, g: v, b: p };
    case 2:
      return { r: p, g: v, b: t };
    case 3:
      return { r: p, g: q, b: v };
    case 4:
      return { r: t, g: p, b: v };
    default:
      return { r: v, g: p, b: q };
  }
}

/**
 * Interactive WebGL Navier-Stokes fluid cursor effect (`SplashCursor`).
 *
 * Designed for safe Next.js App Router integration:
 * - Hydration-safe: initializes WebGL strictly inside `useEffect`.
 * - Section-contained when `contained={true}` (or `containerRef` provided):
 *   listens only inside the target section and renders behind content with `pointer-events: none`.
 * - Brand-safe when `rainbow={false}`: uses subtle AWASTHI FINANCE navy & gold hues.
 * - Respects `prefers-reduced-motion` and avoids intercepting touch scrolling.
 * - Cleans up all listeners, RAF handles, and GPU resources on unmount.
 */
function SplashCursor({
  rainbow = false,
  size = 1,
  force = 1,
  swirl = 3,
  trail = 1,
  clickSplash = true,
  colorSpeed = 1,
  intensity = 1,
  momentum = 1,
  shading = 1,
  glow = 0,
  quality = 'high',
  intro = true,
  contained = true,
  containerRef = null,
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    // Respect prefers-reduced-motion strictly
    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motionQuery?.matches) return;

    // Resolve target element for pointer listeners
    const targetEl =
      contained && containerRef?.current
        ? containerRef.current
        : contained
          ? canvas.parentElement?.parentElement || canvas.parentElement
          : window;

    if (!targetEl) return;

    const qualityCfg = QUALITY_MAP[quality] || QUALITY_MAP.high;

    // Configure simulation parameters (restrained & refined for finance brand)
    const config = {
      SIM_RESOLUTION: qualityCfg.sim,
      DYE_RESOLUTION: qualityCfg.dye,
      PRESSURE_ITERATIONS: qualityCfg.iterations,
      PRESSURE: 0.78,
      DENSITY_DISSIPATION: Math.max(0.8, 3.2 / Math.max(0.25, trail)),
      VELOCITY_DISSIPATION: Math.max(0.4, 2.0 / Math.max(0.25, momentum)),
      CURL: Math.max(0, swirl * 8),
      SPLAT_RADIUS: Math.max(0.05, 0.22 * size),
      SPLAT_FORCE: Math.max(1000, 4600 * force),
      DYE_STRENGTH: Math.max(0.15, 0.42 * intensity),
      SHADING: shading > 0,
      SHADING_STRENGTH: Math.min(1.5, Math.max(0, shading)),
      GLOW: Math.min(1, Math.max(0, glow)),
    };

    const getWebGLContext = (el) => {
      const params = {
        alpha: true,
        depth: false,
        stencil: false,
        antialias: false,
        preserveDrawingBuffer: false,
        powerPreference: 'default',
      };

      let gl = el.getContext('webgl2', params);
      const isWebGL2 = Boolean(gl);
      if (!gl) {
        gl = el.getContext('webgl', params) || el.getContext('experimental-webgl', params);
      }
      if (!gl) return null;

      let halfFloat;
      let supportLinearFiltering;
      if (isWebGL2) {
        gl.getExtension('EXT_color_buffer_float');
        supportLinearFiltering = Boolean(gl.getExtension('OES_texture_float_linear'));
      } else {
        halfFloat = gl.getExtension('OES_texture_half_float');
        supportLinearFiltering = Boolean(gl.getExtension('OES_texture_half_float_linear'));
      }

      gl.clearColor(0.0, 0.0, 0.0, 0.0);

      const halfFloatTexType = isWebGL2 ? gl.HALF_FLOAT : halfFloat?.HALF_FLOAT_OES;
      if (!halfFloatTexType) return null;

      const supportRenderTextureFormat = (internalFormat, format, type) => {
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null);

        const fbo = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
        const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.deleteFramebuffer(fbo);
        gl.deleteTexture(texture);
        return status === gl.FRAMEBUFFER_COMPLETE;
      };

      const getSupportedFormat = (internalFormat, format, type) => {
        if (!supportRenderTextureFormat(internalFormat, format, type)) {
          if (isWebGL2) {
            switch (internalFormat) {
              case gl.R16F:
                return getSupportedFormat(gl.RG16F, gl.RG, type);
              case gl.RG16F:
                return getSupportedFormat(gl.RGBA16F, gl.RGBA, type);
              default:
                return null;
            }
          }
          return null;
        }
        return { internalFormat, format };
      };

      let formatRGBA;
      let formatRG;
      let formatR;

      if (isWebGL2) {
        formatRGBA = getSupportedFormat(gl.RGBA16F, gl.RGBA, halfFloatTexType);
        formatRG = getSupportedFormat(gl.RG16F, gl.RG, halfFloatTexType);
        formatR = getSupportedFormat(gl.R16F, gl.RED, halfFloatTexType);
      } else {
        formatRGBA = getSupportedFormat(gl.RGBA, gl.RGBA, halfFloatTexType);
        formatRG = formatRGBA;
        formatR = formatRGBA;
      }

      if (!formatRGBA || !formatRG || !formatR) return null;

      return {
        gl,
        ext: {
          formatRGBA,
          formatRG,
          formatR,
          halfFloatTexType,
          supportLinearFiltering,
        },
      };
    };

    const ctx = getWebGLContext(canvas);
    if (!ctx) return;

    const { gl, ext } = ctx;
    if (!ext.supportLinearFiltering) {
      config.DYE_RESOLUTION = Math.min(config.DYE_RESOLUTION, 384);
      config.SHADING = false;
    }

    // Track created GPU resources for clean resize & unmount disposal
    let fboTextures = [];
    let fboHandles = [];
    const shaders = [];
    const programs = [];

    const disposeFramebuffers = () => {
      fboTextures.forEach((tex) => gl.deleteTexture(tex));
      fboHandles.forEach((fbo) => gl.deleteFramebuffer(fbo));
      fboTextures = [];
      fboHandles = [];
    };

    const compileShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      shaders.push(shader);
      return shader;
    };

    const createProgram = (vertexShader, fragmentShader) => {
      if (!vertexShader || !fragmentShader) return null;
      const program = gl.createProgram();
      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.bindAttribLocation(program, 0, 'aPosition');
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        return null;
      }
      programs.push(program);

      const uniforms = {};
      const uniformCount = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < uniformCount; i++) {
        const info = gl.getActiveUniform(program, i);
        if (info) {
          uniforms[info.name] = gl.getUniformLocation(program, info.name);
        }
      }
      return {
        program,
        uniforms,
        bind: () => gl.useProgram(program),
      };
    };

    const baseVertexShader = compileShader(
      gl.VERTEX_SHADER,
      `
      precision highp float;
      attribute vec2 aPosition;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform vec2 texelSize;
      void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
      `
    );

    const copyShader = compileShader(
      gl.FRAGMENT_SHADER,
      `
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      uniform sampler2D uTexture;
      void main () {
        gl_FragColor = texture2D(uTexture, vUv);
      }
      `
    );

    const clearShader = compileShader(
      gl.FRAGMENT_SHADER,
      `
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      uniform sampler2D uTexture;
      uniform float value;
      void main () {
        gl_FragColor = value * texture2D(uTexture, vUv);
      }
      `
    );

    const splatShader = compileShader(
      gl.FRAGMENT_SHADER,
      `
      precision highp float;
      precision highp sampler2D;
      varying vec2 vUv;
      uniform sampler2D uTarget;
      uniform float aspectRatio;
      uniform vec3 color;
      uniform vec2 point;
      uniform float radius;
      void main () {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture2D(uTarget, vUv).xyz;
        gl_FragColor = vec4(base + splat, 1.0);
      }
      `
    );

    const advectionShader = compileShader(
      gl.FRAGMENT_SHADER,
      `
      precision highp float;
      precision highp sampler2D;
      varying vec2 vUv;
      uniform sampler2D uVelocity;
      uniform sampler2D uSource;
      uniform vec2 texelSize;
      uniform float dt;
      uniform float dissipation;
      void main () {
        vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
        vec4 result = texture2D(uSource, coord);
        float decay = 1.0 + dissipation * dt;
        gl_FragColor = result / decay;
      }
      `
    );

    const divergenceShader = compileShader(
      gl.FRAGMENT_SHADER,
      `
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uVelocity;
      void main () {
        float L = texture2D(uVelocity, vL).x;
        float R = texture2D(uVelocity, vR).x;
        float T = texture2D(uVelocity, vT).y;
        float B = texture2D(uVelocity, vB).y;
        vec2 C = texture2D(uVelocity, vUv).xy;
        if (vL.x < 0.0) { L = -C.x; }
        if (vR.x > 1.0) { R = -C.x; }
        if (vT.y > 1.0) { T = -C.y; }
        if (vB.y < 0.0) { B = -C.y; }
        float div = 0.5 * (R - L + T - B);
        gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
      }
      `
    );

    const curlShader = compileShader(
      gl.FRAGMENT_SHADER,
      `
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uVelocity;
      void main () {
        float L = texture2D(uVelocity, vL).y;
        float R = texture2D(uVelocity, vR).y;
        float T = texture2D(uVelocity, vT).x;
        float B = texture2D(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
      }
      `
    );

    const vorticityShader = compileShader(
      gl.FRAGMENT_SHADER,
      `
      precision highp float;
      precision highp sampler2D;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uVelocity;
      uniform sampler2D uCurl;
      uniform float curl;
      uniform float dt;
      void main () {
        float L = texture2D(uCurl, vL).x;
        float R = texture2D(uCurl, vR).x;
        float T = texture2D(uCurl, vT).x;
        float B = texture2D(uCurl, vB).x;
        float C = texture2D(uCurl, vUv).x;
        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        force /= length(force) + 0.0001;
        force *= curl * C;
        force.y *= -1.0;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity += force * dt;
        velocity = min(max(velocity, -1000.0), 1000.0);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
      }
      `
    );

    const pressureShader = compileShader(
      gl.FRAGMENT_SHADER,
      `
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uDivergence;
      void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        float divergence = texture2D(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
      }
      `
    );

    const gradientSubtractShader = compileShader(
      gl.FRAGMENT_SHADER,
      `
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uVelocity;
      void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
      }
      `
    );

    const displayShader = compileShader(
      gl.FRAGMENT_SHADER,
      `
      precision highp float;
      precision highp sampler2D;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uTexture;
      uniform float useShading;
      uniform float shadingStrength;
      uniform float glowStrength;
      void main () {
        vec3 c = texture2D(uTexture, vUv).rgb;
        if (useShading > 0.5) {
          vec3 lc = texture2D(uTexture, vL).rgb;
          vec3 rc = texture2D(uTexture, vR).rgb;
          vec3 tc = texture2D(uTexture, vT).rgb;
          vec3 bc = texture2D(uTexture, vB).rgb;
          float dx = length(rc) - length(lc);
          float dy = length(tc) - length(bc);
          vec3 n = normalize(vec3(dx, dy, 0.015));
          vec3 l = vec3(0.0, 0.0, 1.0);
          float diffuse = clamp(dot(n, l) + 0.72, 0.65, 1.15);
          c *= mix(1.0, diffuse, clamp(shadingStrength * 0.65, 0.0, 0.85));
        }
        if (glowStrength > 0.001) {
          c += c * c * glowStrength * 0.55;
        }
        float peak = max(c.r, max(c.g, c.b));
        float alpha = clamp(peak * 0.85, 0.0, 0.52);
        gl_FragColor = vec4(c * alpha, alpha);
      }
      `
    );

    const copyProgram = createProgram(baseVertexShader, copyShader);
    const clearProgram = createProgram(baseVertexShader, clearShader);
    const splatProgram = createProgram(baseVertexShader, splatShader);
    const advectionProgram = createProgram(baseVertexShader, advectionShader);
    const divergenceProgram = createProgram(baseVertexShader, divergenceShader);
    const curlProgram = createProgram(baseVertexShader, curlShader);
    const vorticityProgram = createProgram(baseVertexShader, vorticityShader);
    const pressureProgram = createProgram(baseVertexShader, pressureShader);
    const gradientSubtractProgram = createProgram(baseVertexShader, gradientSubtractShader);
    const displayProgram = createProgram(baseVertexShader, displayShader);

    if (
      !copyProgram ||
      !clearProgram ||
      !splatProgram ||
      !advectionProgram ||
      !divergenceProgram ||
      !curlProgram ||
      !vorticityProgram ||
      !pressureProgram ||
      !gradientSubtractProgram ||
      !displayProgram
    ) {
      return;
    }

    // Full-screen quad setup
    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    const blit = (target, clear = false) => {
      if (target == null) {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      } else {
        gl.viewport(0, 0, target.width, target.height);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      }
      if (clear) {
        gl.clearColor(0.0, 0.0, 0.0, 0.0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };

    const createFBO = (w, h, internalFormat, format, type, param) => {
      gl.activeTexture(gl.TEXTURE0);
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, param);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, param);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);

      const fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);

      fboTextures.push(texture);
      fboHandles.push(fbo);

      return {
        texture,
        fbo,
        width: w,
        height: h,
        texelSizeX: 1.0 / w,
        texelSizeY: 1.0 / h,
        attach: (id) => {
          gl.activeTexture(gl.TEXTURE0 + id);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          return id;
        },
      };
    };

    const createDoubleFBO = (w, h, internalFormat, format, type, param) => {
      let fbo1 = createFBO(w, h, internalFormat, format, type, param);
      let fbo2 = createFBO(w, h, internalFormat, format, type, param);
      return {
        width: w,
        height: h,
        texelSizeX: fbo1.texelSizeX,
        texelSizeY: fbo1.texelSizeY,
        get read() {
          return fbo1;
        },
        set read(val) {
          fbo1 = val;
        },
        get write() {
          return fbo2;
        },
        set write(val) {
          fbo2 = val;
        },
        swap() {
          const temp = fbo1;
          fbo1 = fbo2;
          fbo2 = temp;
        },
      };
    };

    const getResolution = (resolution) => {
      const width = gl.drawingBufferWidth || 1;
      const height = gl.drawingBufferHeight || 1;
      let aspectRatio = width / height;
      if (aspectRatio < 1) aspectRatio = 1.0 / aspectRatio;
      const min = Math.round(resolution);
      const max = Math.round(resolution * aspectRatio);
      return width > height ? { width: max, height: min } : { width: min, height: max };
    };

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(canvas.clientWidth * pixelRatio));
      const height = Math.max(1, Math.floor(canvas.clientHeight * pixelRatio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        return true;
      }
      return false;
    };

    resizeCanvas();

    const filtering = ext.supportLinearFiltering ? gl.LINEAR : gl.NEAREST;
    let dye;
    let velocity;
    let divergence;
    let curlFBO;
    let pressure;

    const initFramebuffers = () => {
      disposeFramebuffers();
      const simRes = getResolution(config.SIM_RESOLUTION);
      const dyeRes = getResolution(config.DYE_RESOLUTION);

      dye = createDoubleFBO(
        dyeRes.width,
        dyeRes.height,
        ext.formatRGBA.internalFormat,
        ext.formatRGBA.format,
        ext.halfFloatTexType,
        filtering
      );
      velocity = createDoubleFBO(
        simRes.width,
        simRes.height,
        ext.formatRG.internalFormat,
        ext.formatRG.format,
        ext.halfFloatTexType,
        filtering
      );
      divergence = createFBO(
        simRes.width,
        simRes.height,
        ext.formatR.internalFormat,
        ext.formatR.format,
        ext.halfFloatTexType,
        gl.NEAREST
      );
      curlFBO = createFBO(
        simRes.width,
        simRes.height,
        ext.formatR.internalFormat,
        ext.formatR.format,
        ext.halfFloatTexType,
        gl.NEAREST
      );
      pressure = createDoubleFBO(
        simRes.width,
        simRes.height,
        ext.formatR.internalFormat,
        ext.formatR.format,
        ext.halfFloatTexType,
        gl.NEAREST
      );
    };

    initFramebuffers();

    let colorPhase = 0;
    const generateColor = (strengthMult = 1) => {
      let c;
      if (rainbow) {
        c = hsvToRgb(colorPhase % 1, 0.75, 0.9);
      } else {
        const scaled = colorPhase % BRAND_PALETTE.length;
        const idxA = Math.floor(scaled);
        const idxB = (idxA + 1) % BRAND_PALETTE.length;
        c = lerpColor(BRAND_PALETTE[idxA], BRAND_PALETTE[idxB], scaled - idxA);
      }
      const scale = config.DYE_STRENGTH * strengthMult;
      return { r: c.r * scale, g: c.g * scale, b: c.b * scale };
    };

    const correctRadius = (radius) => {
      const aspectRatio = canvas.width / Math.max(1, canvas.height);
      return aspectRatio > 1 ? radius * aspectRatio : radius;
    };

    const splat = (x, y, dx, dy, color, radiusScale = 1) => {
      splatProgram.bind();
      gl.uniform1i(splatProgram.uniforms.uTarget, velocity.read.attach(0));
      gl.uniform1f(splatProgram.uniforms.aspectRatio, canvas.width / Math.max(1, canvas.height));
      gl.uniform2f(splatProgram.uniforms.point, x, y);
      gl.uniform3f(splatProgram.uniforms.color, dx, dy, 0.0);
      gl.uniform1f(
        splatProgram.uniforms.radius,
        correctRadius((config.SPLAT_RADIUS * radiusScale) / 100.0)
      );
      blit(velocity.write);
      velocity.swap();

      gl.uniform1i(splatProgram.uniforms.uTarget, dye.read.attach(0));
      gl.uniform3f(splatProgram.uniforms.color, color.r, color.g, color.b);
      blit(dye.write);
      dye.swap();
    };

    const stepSimulation = (dt) => {
      gl.disable(gl.BLEND);

      // Curl
      curlProgram.bind();
      gl.uniform2f(curlProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(curlProgram.uniforms.uVelocity, velocity.read.attach(0));
      blit(curlFBO);

      // Vorticity confinement
      vorticityProgram.bind();
      gl.uniform2f(vorticityProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(vorticityProgram.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(vorticityProgram.uniforms.uCurl, curlFBO.attach(1));
      gl.uniform1f(vorticityProgram.uniforms.curl, config.CURL);
      gl.uniform1f(vorticityProgram.uniforms.dt, dt);
      blit(velocity.write);
      velocity.swap();

      // Divergence
      divergenceProgram.bind();
      gl.uniform2f(divergenceProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(divergenceProgram.uniforms.uVelocity, velocity.read.attach(0));
      blit(divergence);

      // Pressure clear
      clearProgram.bind();
      gl.uniform1i(clearProgram.uniforms.uTexture, pressure.read.attach(0));
      gl.uniform1f(clearProgram.uniforms.value, config.PRESSURE);
      blit(pressure.write);
      pressure.swap();

      // Jacobi pressure solver
      pressureProgram.bind();
      gl.uniform2f(pressureProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(pressureProgram.uniforms.uDivergence, divergence.attach(0));
      for (let i = 0; i < config.PRESSURE_ITERATIONS; i++) {
        gl.uniform1i(pressureProgram.uniforms.uPressure, pressure.read.attach(1));
        blit(pressure.write);
        pressure.swap();
      }

      // Gradient subtract
      gradientSubtractProgram.bind();
      gl.uniform2f(
        gradientSubtractProgram.uniforms.texelSize,
        velocity.texelSizeX,
        velocity.texelSizeY
      );
      gl.uniform1i(gradientSubtractProgram.uniforms.uPressure, pressure.read.attach(0));
      gl.uniform1i(gradientSubtractProgram.uniforms.uVelocity, velocity.read.attach(1));
      blit(velocity.write);
      velocity.swap();

      // Velocity advection
      advectionProgram.bind();
      gl.uniform2f(advectionProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(advectionProgram.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(advectionProgram.uniforms.uSource, velocity.read.attach(0));
      gl.uniform1f(advectionProgram.uniforms.dt, dt);
      gl.uniform1f(advectionProgram.uniforms.dissipation, config.VELOCITY_DISSIPATION);
      blit(velocity.write);
      velocity.swap();

      // Dye advection
      gl.uniform1i(advectionProgram.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(advectionProgram.uniforms.uSource, dye.read.attach(1));
      gl.uniform1f(advectionProgram.uniforms.dissipation, config.DENSITY_DISSIPATION);
      blit(dye.write);
      dye.swap();
    };

    const renderFrame = () => {
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.enable(gl.BLEND);
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clearColor(0.0, 0.0, 0.0, 0.0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      displayProgram.bind();
      gl.uniform1i(displayProgram.uniforms.uTexture, dye.read.attach(0));
      gl.uniform1f(displayProgram.uniforms.useShading, config.SHADING ? 1.0 : 0.0);
      gl.uniform1f(displayProgram.uniforms.shadingStrength, config.SHADING_STRENGTH);
      gl.uniform1f(displayProgram.uniforms.glowStrength, config.GLOW);
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };

    const pointer = {
      x: 0.5,
      y: 0.5,
      prevX: 0.5,
      prevY: 0.5,
      dx: 0,
      dy: 0,
      initialized: false,
      moved: false,
      color: generateColor(1),
    };

    const getRelativePoint = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      const x = (clientX - rect.left) / rect.width;
      const y = 1.0 - (clientY - rect.top) / rect.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return null;
      return { x, y };
    };

    const handlePointerMove = (e) => {
      // Never interfere with touch scrolling
      if (e.pointerType === 'touch') return;
      const pt = getRelativePoint(e.clientX, e.clientY);
      if (!pt) {
        pointer.initialized = false;
        return;
      }

      if (!pointer.initialized) {
        pointer.x = pt.x;
        pointer.y = pt.y;
        pointer.prevX = pt.x;
        pointer.prevY = pt.y;
        pointer.initialized = true;
        return;
      }

      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x = pt.x;
      pointer.y = pt.y;

      const aspect = canvas.width / Math.max(1, canvas.height);
      pointer.dx = (pointer.x - pointer.prevX) * (aspect < 1 ? aspect : 1);
      pointer.dy = (pointer.y - pointer.prevY) * (aspect > 1 ? 1 / aspect : 1);
      pointer.moved = Math.abs(pointer.dx) > 0.0001 || Math.abs(pointer.dy) > 0.0001;
    };

    const handlePointerLeave = () => {
      pointer.initialized = false;
      pointer.moved = false;
    };

    const handlePointerDown = (e) => {
      if (!clickSplash) return;
      // Avoid interfering with touch tap scrolling; only gentle splash on non-touch or quick clicks
      if (e.pointerType === 'touch') return;
      const pt = getRelativePoint(e.clientX, e.clientY);
      if (!pt) return;

      const burstColor = generateColor(1.45);
      const angle = Math.random() * Math.PI * 2;
      const mag = 160 * force;
      splat(pt.x, pt.y, Math.cos(angle) * mag, Math.sin(angle) * mag, burstColor, 1.45);
    };

    targetEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    targetEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    targetEl.addEventListener('pointerdown', handlePointerDown, { passive: true });

    let resizeObserver;
    const handleResize = () => {
      if (resizeCanvas()) {
        initFramebuffers();
      }
    };

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener('resize', handleResize, { passive: true });
    }

    // Optional restrained introductory navy-and-gold sweep across hero background
    if (intro) {
      const goldIntro = {
        r: BRAND_PALETTE[0].r * config.DYE_STRENGTH * 1.1,
        g: BRAND_PALETTE[0].g * config.DYE_STRENGTH * 1.1,
        b: BRAND_PALETTE[0].b * config.DYE_STRENGTH * 1.1,
      };
      const navyIntro = {
        r: BRAND_PALETTE[2].r * config.DYE_STRENGTH * 1.35,
        g: BRAND_PALETTE[2].g * config.DYE_STRENGTH * 1.35,
        b: BRAND_PALETTE[2].b * config.DYE_STRENGTH * 1.35,
      };
      splat(0.28, 0.56, 260, -85, navyIntro, 1.9);
      splat(0.68, 0.44, -220, 120, goldIntro, 1.6);
    }

    let rafId = 0;
    let lastTime = performance.now();
    let destroyed = false;

    const handleContextLost = (e) => {
      e.preventDefault();
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost, false);

    const loop = (now) => {
      if (destroyed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.016666);
      lastTime = now;

      colorPhase += dt * 0.45 * colorSpeed;

      if (pointer.moved) {
        pointer.moved = false;
        pointer.color = generateColor(1);
        splat(
          pointer.x,
          pointer.y,
          pointer.dx * config.SPLAT_FORCE,
          pointer.dy * config.SPLAT_FORCE,
          pointer.color
        );
      }

      stepSimulation(dt);
      renderFrame();

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);

      targetEl.removeEventListener('pointermove', handlePointerMove);
      targetEl.removeEventListener('pointerleave', handlePointerLeave);
      targetEl.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener('resize', handleResize);
      }

      // Clean up GPU allocations
      disposeFramebuffers();
      programs.forEach((p) => gl.deleteProgram(p.program));
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteBuffer(quadBuffer);
      gl.deleteBuffer(indexBuffer);
    };
  }, [
    rainbow,
    size,
    force,
    swirl,
    trail,
    clickSplash,
    colorSpeed,
    intensity,
    momentum,
    shading,
    glow,
    quality,
    intro,
    contained,
    containerRef,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block w-full h-full ${className}`}
    />
  );
}

export default memo(SplashCursor);
