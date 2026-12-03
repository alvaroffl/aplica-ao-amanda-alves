import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { prefersReducedMotion } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { GOLD_INTRO_FRAG, GOLD_INTRO_VERT } from './goldIntroShader';

const SEEN_KEY = 'amanda-alves:intro-ouro';
const LOGO_SRC = '/brand/logo-amanda-alves.png';
/** margem transparente em volta da logo na textura (o desfoque precisa de espaço) */
const PAD = 0.3;
/** segundos: a logo real começa a aparecer no lugar da desenhada */
const HANDOFF_AT = 4.35;
const FADE_MS = 650;

/**
 * A abertura toca uma vez por visita (sessão). Nunca com movimento reduzido.
 * `?intro` no endereço força a abertura (para testar); `?intro=0` desliga.
 */
export function shouldPlayGoldIntro(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('intro') === '0' || prefersReducedMotion()) return false;
  if (params.has('intro')) return true;
  try {
    return !window.sessionStorage.getItem(SEEN_KEY);
  } catch {
    return true;
  }
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn('[abertura]', gl.getShaderInfoLog(sh));
    return null;
  }
  return sh;
}

/** Logo com margem (nítida) e a mesma logo bem desfocada (redução e ampliação em etapas). */
function logoCanvases(img: HTMLImageElement) {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const sharp = document.createElement('canvas');
  sharp.width = Math.round(w * (1 + 2 * PAD));
  sharp.height = Math.round(h * (1 + 2 * PAD));
  sharp.getContext('2d')!.drawImage(img, w * PAD, h * PAD, w, h);

  const step = (src: HTMLCanvasElement, scale: number) => {
    const c = document.createElement('canvas');
    c.width = Math.max(2, Math.round(src.width * scale));
    c.height = Math.max(2, Math.round(src.height * scale));
    const ctx = c.getContext('2d')!;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, c.width, c.height);
    return c;
  };
  let blur = sharp;
  for (let i = 0; i < 5; i++) blur = step(blur, 0.5);
  for (let i = 0; i < 3; i++) blur = step(blur, 2);
  return { sharp, blur };
}

function texture(gl: WebGLRenderingContext, unit: number, source: HTMLCanvasElement) {
  const tex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return tex;
}

/**
 * Abertura da página inicial: ouro derretido escorre em ondas pela parede de
 * mármore e se transforma na logo Amanda Alves, exatamente onde a logo da
 * página está (`target`). Depois a logo real assume o lugar.
 * - `onHandoff`: hora de mostrar a logo real e o restante da página
 * - `onDone`: a abertura terminou (o canvas pode sair)
 * Sem WebGL, a abertura é pulada na hora.
 */
export function GoldIntro({
  target,
  onHandoff,
  onDone,
}: {
  target: React.RefObject<HTMLElement | null>;
  onHandoff: () => void;
  onDone: () => void;
}) {
  const { t } = useTranslation();
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const skipRef = React.useRef<() => void>(() => {});
  const [fading, setFading] = React.useState(false);
  const callbacks = React.useRef({ onHandoff, onDone });
  callbacks.current = { onHandoff, onDone };

  React.useEffect(() => {
    try {
      window.sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* navegação privada: a abertura pode repetir, sem problema */
    }
    const canvas = canvasRef.current!;
    let raf = 0;
    let stopped = false;
    let handed = false;
    const timers: number[] = [];

    const finish = () => {
      if (stopped) return;
      stopped = true;
      cancelAnimationFrame(raf);
      callbacks.current.onDone();
    };
    const handoff = (fadeMs = FADE_MS) => {
      if (handed) return;
      handed = true;
      setFading(true);
      callbacks.current.onHandoff();
      timers.push(window.setTimeout(finish, fadeMs));
    };
    const skip = () => handoff(0);
    skipRef.current = () => handoff(300);

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    });
    if (!gl || !gl.getExtension('OES_standard_derivatives')) {
      skip();
      return;
    }
    const vs = compile(gl, gl.VERTEX_SHADER, GOLD_INTRO_VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, GOLD_INTRO_FRAG);
    const program = gl.createProgram();
    if (!vs || !fs || !program) {
      skip();
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      skip();
      return;
    }
    gl.useProgram(program);

    // um triângulo que cobre a tela toda
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uRes = u('uRes');
    const uMin = u('uMin');
    const uTime = u('uTime');
    const uDpr = u('uDpr');
    const uRect = u('uRect');
    gl.uniform1f(u('uPad'), PAD);
    gl.uniform1i(u('uSharp'), 0);
    gl.uniform1i(u('uBlur'), 1);

    // telas muito grandes: menos pixels para manter a fluidez
    const pickDpr = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const area = canvas.clientWidth * canvas.clientHeight;
      return area * dpr * dpr > 3_200_000 ? Math.sqrt(3_200_000 / area) : dpr;
    };

    let start = 0;
    const frame = (now: number) => {
      if (stopped) return;
      if (!start) start = now;
      // testes visuais podem fixar o instante: window.__goldIntroTime = 2.5
      const forced = (window as Window & { __goldIntroTime?: number }).__goldIntroTime;
      const time = typeof forced === 'number' ? forced : (now - start) / 1000;
      const dpr = pickDpr();
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      const el = target.current?.querySelector('.gold-logo') ?? target.current;
      const r = el?.getBoundingClientRect();
      if (r) {
        gl.uniform4f(
          uRect,
          r.left * dpr,
          (canvas.clientHeight - r.bottom) * dpr,
          r.width * dpr,
          r.height * dpr,
        );
      }
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uMin, Math.min(w, h));
      gl.uniform1f(uTime, time);
      gl.uniform1f(uDpr, dpr);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (time >= HANDOFF_AT) handoff();
      raf = requestAnimationFrame(frame);
    };

    // a logo precisa carregar; se demorar demais, a página segue sem abertura
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (stopped) return;
      const { sharp, blur } = logoCanvases(img);
      texture(gl, 0, sharp);
      texture(gl, 1, blur);
      raf = requestAnimationFrame(frame);
    };
    img.onerror = skip;
    img.src = LOGO_SRC;
    timers.push(
      window.setTimeout(() => {
        if (!start) skip();
      }, 3000),
    );

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [target]);

  return (
    <div
      aria-hidden={fading}
      className={cn(
        'fixed inset-0 z-50 transition-opacity ease-out',
        fading ? 'pointer-events-none opacity-0' : 'opacity-100',
      )}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
      <button
        type="button"
        onClick={() => skipRef.current()}
        className="absolute bottom-6 right-6 rounded-full border border-gold/50 bg-background/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-sm transition-colors hover:border-gold hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {t('home.introSkip')}
      </button>
    </div>
  );
}
