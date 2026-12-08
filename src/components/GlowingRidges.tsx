import React, { useEffect, useRef } from 'react';

/**
 * Iridescent rolling folded-silk ridges (WebGL2 shader) for atmospheric depth.
 */
export const GlowingRidges: React.FC<{
  className?: string;
  opacity?: number;
}> = ({ className = '', opacity = 0.45 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
    });
    if (!gl) return undefined;

    const vs = `#version 300 es
    void main() {
      vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
      gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
    }`;

    const fs = `#version 300 es
    precision highp float;
    uniform vec2 uRes;
    uniform float uTime;
    uniform vec2 uMouse;
    out vec4 outColor;

    void main() {
      vec2 uv = gl_FragCoord.xy / uRes;
      vec2 p = (uv - 0.5) * vec2(uRes.x / max(uRes.y, 1.0), 1.0);
      float mx = (uMouse.x - 0.5) * 0.4;
      float my = (uMouse.y - 0.5) * 0.3;

      float wave = 0.0;
      for (int i = 1; i <= 4; i++) {
        float fi = float(i);
        float phase = uTime * (0.28 + fi * 0.07) + mx * fi;
        wave += sin(p.x * (3.0 + fi * 1.4) + p.y * (2.2 - fi * 0.3) + phase) / fi;
      }

      float ridge = pow(max(0.0, 1.0 - abs(sin(wave * 2.6 + p.y * 4.5 + my * 3.0))), 6.0);
      float silk = 0.5 + 0.5 * sin(wave * 1.8 - uTime * 0.2);

      vec3 c1 = vec3(0.39, 0.41, 0.45); // #646973
      vec3 c2 = vec3(0.73, 0.80, 0.84); // #BBCCD7
      vec3 c3 = vec3(0.66, 0.33, 0.97); // violet glint
      vec3 c4 = vec3(0.35, 0.78, 0.96); // cyan glint

      vec3 col = mix(c1, c2, silk);
      col = mix(col, c3, smoothstep(0.45, 0.95, ridge) * 0.55);
      col = mix(col, c4, smoothstep(0.65, 1.0, ridge * silk) * 0.45);

      float vignette = smoothstep(0.0, 0.35, uv.x) * smoothstep(1.0, 0.65, uv.x)
                     * smoothstep(0.0, 0.35, uv.y) * smoothstep(1.0, 0.65, uv.y);

      float alpha = ridge * vignette * 0.55;
      outColor = vec4(col * alpha, alpha);
    }`;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const v = compile(gl.VERTEX_SHADER, vs);
    const f = compile(gl.FRAGMENT_SHADER, fs);
    const prog = gl.createProgram();
    if (!v || !f || !prog) return undefined;
    gl.attachShader(prog, v);
    gl.attachShader(prog, f);
    gl.linkProgram(prog);
    gl.deleteShader(v);
    gl.deleteShader(f);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');

    let raf = 0;
    let t = 0;
    let visible = true;
    const mouse = { x: 0.5, y: 0.5 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(parent.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(parent.clientHeight * dpr));
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouse.x = (e.clientX - rect.left) / rect.width;
        mouse.y = (e.clientY - rect.top) / rect.height;
      }
    };

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
    });
    io.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    resize();

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      t += 0.016;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
      style={{ opacity }}
    />
  );
};
