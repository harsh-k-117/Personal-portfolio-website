import { useEffect, useRef } from 'react';

const vertexShaderSource = `
attribute vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const fragmentShaderSource = `
precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_octaves;
uniform float u_pixelRatio;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  mat2 rotation = mat2(0.80, -0.60, 0.60, 0.80);

  for (int i = 0; i < 4; i++) {
    if (float(i) >= u_octaves) break;
    value += amplitude * noise(p);
    p = rotation * p * 2.03 + 17.17;
    amplitude *= 0.5;
  }

  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / u_resolution.y;

  float t = u_time * 0.215;

  vec2 broadDrift = vec2(t * 0.52, -t * 0.35);
  vec2 warpA = vec2(
    fbm(p * 0.72 + broadDrift),
    fbm(p * 0.72 + vec2(5.2, 1.3) - broadDrift * 0.65)
  );
  vec2 warped = p + (warpA - 0.5) * 1.15;

  vec2 warpB = vec2(
    fbm(warped * 1.18 + vec2(t * 0.24, 3.7)),
    fbm(warped * 1.18 + vec2(8.1, t * -0.19))
  );
  vec2 flowing = warped + (warpB - 0.5) * 1.35;
  float field = fbm(flowing * 1.55 + vec2(-t * 0.20, t * 0.12));

  float broadLight = smoothstep(0.32, 0.66, field);
  float deepFold = 1.0 - smoothstep(0.16, 0.57, field);
  float softVeil = smoothstep(0.36, 0.70, fbm(flowing * 0.68 + vec2(t * 0.09, 4.1)));
  float foldEdge = pow(1.0 - abs(field - 0.50) * 2.2, 3.4);

  vec2 highlightCenter = vec2(
    0.56 + sin(t * 0.22) * 0.24,
    0.47 + cos(t * 0.19) * 0.19
  );
  float highlight = exp(-dot(uv - highlightCenter, uv - highlightCenter) * 2.4);
  highlight *= softVeil * (0.35 + broadLight * 0.65);
  float brassPeak = pow(highlight, 2.2) *
    smoothstep(0.44, 0.74, broadLight);

  float edgeShade = smoothstep(0.05, 0.55, 1.0 - length(p * vec2(0.82, 0.62)));
  float surface = broadLight * 0.52 + highlight * 0.26 + foldEdge * 0.10;
  surface *= edgeShade * (0.68 + softVeil * 0.32);
  surface *= 1.0 - deepFold * 0.22;

  float mobileBoost = 1.0;
  if (u_resolution.y < 900.0) {
    mobileBoost = 1.18;
  }

  vec3 deep = vec3(0.003, 0.005, 0.004);
  vec3 olive = vec3(0.047, 0.062, 0.052);
  vec3 bronze = vec3(0.235, 0.192, 0.112);
  vec3 champagne = vec3(0.48, 0.405, 0.255);
  vec3 color = mix(deep, olive, softVeil * 0.38);
  color = mix(color, bronze, surface * 0.64 * mobileBoost);
  color = mix(color, champagne, brassPeak * 0.34 * mobileBoost);

  vec2 grainCell = floor(gl_FragCoord.xy / max(1.0, u_pixelRatio));
  float grain = hash(grainCell) - 0.5;
  color += grain * 0.003;

  gl_FragColor = vec4(color * 1.12 * mobileBoost, 1.0);
}
`;

function FluidBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let gl = null;
    let program = null;
    let buffer = null;
    let animationFrame = 0;
    let resizeFrame = 0;
    let lastRender = 0;
    let elapsed = 0;
    let previousTimestamp = 0;
    let disposed = false;

    const createShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }

      return shader;
    };

    const initialize = () => {
      gl = canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
        preserveDrawingBuffer: false,
      });

      if (!gl) {
        canvas.classList.add('is-unavailable');
        return false;
      }

      const vertexShader = createShader(gl.VERTEX_SHADER, vertexShaderSource);
      const fragmentShader = createShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
      if (!vertexShader || !fragmentShader) {
        canvas.classList.add('is-unavailable');
        return false;
      }

      program = gl.createProgram();
      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        canvas.classList.add('is-unavailable');
        return false;
      }

      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );

      gl.useProgram(program);
      const position = gl.getAttribLocation(program, 'a_position');
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      canvas.classList.remove('is-unavailable');
      resize();
      render(performance.now(), true);
      schedule();
      return true;
    };

    const resize = () => {
      if (disposed || !gl) return;

      const width = window.innerWidth;
      const height = window.innerHeight;
      const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
      const highDensity = (window.devicePixelRatio || 1) > 1.5;
      const area = width * height;
      let dprCap = coarsePointer ? 1 : 1.25;

      if (highDensity) dprCap = Math.min(dprCap, 1);
      if (area > 1800000) dprCap = Math.min(dprCap, 1);
      if (width <= 480) dprCap = Math.min(dprCap, 0.85);

      const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      const renderScale = coarsePointer ? 0.72 : 0.82;
      const renderWidth = Math.max(1, Math.round(width * dpr * renderScale));
      const renderHeight = Math.max(1, Math.round(height * dpr * renderScale));

      canvas.width = renderWidth;
      canvas.height = renderHeight;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      gl.viewport(0, 0, renderWidth, renderHeight);
      gl.uniform2f(
        gl.getUniformLocation(program, 'u_resolution'),
        renderWidth,
        renderHeight
      );
      gl.uniform1f(
        gl.getUniformLocation(program, 'u_octaves'),
        coarsePointer ? 3 : area > 1800000 ? 4 : 5
      );
      gl.uniform1f(
        gl.getUniformLocation(program, 'u_pixelRatio'),
        dpr * renderScale
      );
    };

    const scheduleResize = () => {
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        resize();
        render(performance.now(), true);
      });
    };

    const render = (timestamp, force = false) => {
      if (disposed || !gl || !program || document.hidden) return;

      const frameInterval = window.matchMedia('(pointer: coarse)').matches ? 66 : 50;
      if (!force && timestamp - lastRender < frameInterval) {
        animationFrame = window.requestAnimationFrame(tick);
        return;
      }

      if (previousTimestamp) {
        elapsed += Math.min(100, timestamp - previousTimestamp) / 1000;
      }
      previousTimestamp = timestamp;
      lastRender = timestamp;

      gl.uniform1f(gl.getUniformLocation(program, 'u_time'), elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (reducedMotion.matches) return;

      animationFrame = window.requestAnimationFrame(tick);
    };

    const tick = (timestamp) => {
      render(timestamp);
    };

    const schedule = () => {
      if (!reducedMotion.matches && !animationFrame && !document.hidden) {
        animationFrame = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        previousTimestamp = 0;
        return;
      }

      previousTimestamp = 0;
      schedule();
    };

    const handleMotionPreference = () => {
      if (reducedMotion.matches) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        elapsed = 0;
        render(performance.now(), true);
      } else {
        schedule();
      }
    };

    const handleContextLost = (event) => {
      event.preventDefault();
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      canvas.classList.add('is-unavailable');
    };

    const handleContextRestored = () => {
      if (program && gl) {
        gl.deleteProgram(program);
      }
      program = null;
      buffer = null;
      initialize();
    };

    initialize();

    window.addEventListener('resize', scheduleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotion.addEventListener('change', handleMotionPreference);
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(animationFrame);
      window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener('resize', scheduleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedMotion.removeEventListener('change', handleMotionPreference);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      if (gl) {
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, []);

  return (
    <div className="fluid-background" aria-hidden="true">
      <canvas ref={canvasRef} className="fluid-background-canvas" />
    </div>
  );
}

export default FluidBackground;
