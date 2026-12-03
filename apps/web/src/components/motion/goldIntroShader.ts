/**
 * Shaders (WebGL 1) da abertura "ouro derretido".
 *
 * Linha do tempo (segundos, uTime):
 *  0.25 → 2.6  duas correntes de ouro líquido entram pelas laterais, ondulando
 *              (metaballs em cadeia ao longo de uma senoide), e se encontram
 *              no centro da logo, formando uma poça que pulsa
 *  2.05 → 3.4  a poça se espalha do centro para fora e escorre para dentro
 *              da forma da logo (logo desfocada → derretida)
 *  2.9  → 3.8  o metal "assenta": a logo fica nítida e a ondulação para
 *  3.55 → 4.4  faixa de luz atravessando a logo (como o letreiro da recepção)
 *
 * O fundo é transparente: o mármore por trás é o da própria página.
 * A saída é pré-multiplicada (blendFunc ONE, ONE_MINUS_SRC_ALPHA).
 */

export const GOLD_INTRO_VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export const GOLD_INTRO_FRAG = `
#extension GL_OES_standard_derivatives : enable
precision highp float;

uniform vec2 uRes;       // tamanho do canvas em px do aparelho
uniform float uMin;      // menor dimensão do canvas (px do aparelho)
uniform float uTime;     // segundos desde o início
uniform float uDpr;
uniform vec4 uRect;      // retângulo da logo (x, y a partir de baixo, w, h)
uniform float uPad;      // margem da textura em volta da logo (fração)
uniform sampler2D uSharp;
uniform sampler2D uBlur;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

// Simplex noise 2D (Ian McEwan / Ashima Arts, licença MIT)
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float ease(float x) { x = clamp(x, 0.0, 1.0); return x * x * (3.0 - 2.0 * x); }
float easeIO(float x) {
  x = clamp(x, 0.0, 1.0);
  return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) / 2.0;
}

const int N = 32;

// x: campo que define a forma (limiar 0.5); y: altura suave para o relevo
vec2 field(vec2 p) {
  float t = uTime;
  float m = uMin;
  vec2 c = uRect.xy + uRect.zw * 0.5;
  float morph = easeIO((t - 2.05) / 1.35);
  float settle = ease((t - 2.9) / 0.9);

  // ondulação orgânica do líquido (some quando o metal assenta)
  vec2 np = p / m * 2.4;
  vec2 w = vec2(snoise(np + vec2(0.0, t * 0.8)), snoise(np + vec2(5.2, -t * 0.7)));
  vec2 q = p + w * (0.022 * m * (1.0 - settle));

  float mb = 0.0;
  if (morph < 1.0) {
    float R = 0.028 * m;
    for (int k = 0; k < 2; k++) {
      float fk = float(k);
      vec2 start = k == 0
        ? vec2(-0.14 * uRes.x, c.y - 0.24 * uRes.y)
        : vec2(1.14 * uRes.x, c.y + 0.2 * uRes.y);
      for (int i = 0; i < N; i++) {
        float fi = float(i);
        float s = ease((t - 0.25 - fi * 0.025 - fk * 0.12) / 1.7);
        if (s <= 0.0) continue;
        vec2 pos = mix(start, c, s);
        // onda que viaja pela corrente e se acalma ao chegar
        pos.y += 0.13 * m * sin(s * 7.0 + t * 3.2 + fk * 2.1) * pow(1.0 - s, 0.8);
        pos.x += 0.03 * m * sin(s * 11.0 + t * 2.0 + fk) * (1.0 - s);
        float r = R * mix(1.0, 0.5, pow(fi / float(N - 1), 1.4)) * (0.9 + 0.1 * sin(t * 6.0 + fi * 0.9));
        vec2 d = q - pos;
        // núcleo achatado: as gotas se fundem num fio contínuo, sem "gomos"
        mb += 1.5 * r * r / (dot(d, d) + 0.5 * r * r);
      }
    }
    // a poça pulsa ao receber o ouro
    float arrive = ease((t - 1.7) / 0.5);
    mb *= 1.0 + 0.12 * arrive * (1.0 - morph) * sin(t * 10.0 - length(q - c) / m * 28.0);
  }

  vec2 uv = (q - uRect.xy) / uRect.zw;
  uv = (uv + uPad) / (1.0 + 2.0 * uPad);
  float aS = texture2D(uSharp, uv).a;
  float aB = texture2D(uBlur, uv).a;

  // o ouro preenche a logo do centro para fora
  float dist = length((q - c) / uRect.zw) / 0.62;
  float front = morph * 1.3;
  float spread = 1.0 - smoothstep(front - 0.25, front, dist);

  float logoF = mix(aB * 1.7, aS, settle) * spread;
  float mbF = 0.5 * mb * (1.0 - morph);
  // a altura satura dentro do líquido: superfície lisa, relevo só nas bordas
  float mbH = 1.3 * (1.0 - exp(-1.4 * mbF));
  return vec2(mbF + logoF, mbH + aB * 1.3 * spread);
}

void main() {
  vec2 p = gl_FragCoord.xy;
  float t = uTime;
  vec2 f = field(p);
  float G = f.x;
  float H = f.y;

  float fw = max(fwidth(G), 1e-4);
  float cov = smoothstep(0.5 - fw, 0.5 + fw, G);

  // relevo do metal a partir da altura suave
  vec2 g = vec2(dFdx(H), dFdy(H)) * uDpr * 34.0;
  vec3 n = normalize(vec3(-g, 1.0));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 r = reflect(-V, n);

  // "estúdio" refletido no ouro: faixas quentes que deslizam com o tempo
  float e = r.y * 0.9 + r.x * 0.35;
  float band = 0.5 + 0.5 * sin(e * 4.2 + 0.3 + t * 0.4);
  vec3 deep = vec3(0.56, 0.38, 0.12);
  vec3 mid = vec3(0.86, 0.68, 0.32);
  vec3 light = vec3(1.0, 0.93, 0.70);
  vec3 col = mix(deep, mid, smoothstep(0.0, 0.6, band));
  col = mix(col, light, smoothstep(0.55, 1.0, band));
  col *= mix(0.74, 1.0, smoothstep(0.2, 0.9, n.z));

  vec3 L = normalize(vec3(-0.45, 0.6, 0.65));
  float spec = pow(max(dot(n, normalize(L + V)), 0.0), 80.0);
  col += vec3(1.0, 0.96, 0.85) * spec * 0.9;

  // faixa de luz final atravessando a logo
  float sweepT = (t - 3.55) / 0.85;
  float lu = (p.x - uRect.x) / uRect.z + ((p.y - uRect.y) / uRect.w) * 0.35;
  float sx = mix(-0.4, 1.5, sweepT);
  float sweep = exp(-pow((lu - sx) / 0.08, 2.0)) * step(0.0, sweepT) * step(sweepT, 1.0);
  col += vec3(1.0, 0.95, 0.8) * sweep * 0.75;

  // brilho quente em volta do metal derretido e sombra suave no mármore
  float settle = ease((t - 2.9) / 0.9);
  float glow = smoothstep(0.16, 0.5, G) * (1.0 - settle) * 0.32;
  vec2 fs = field(p + vec2(-0.006, 0.014) * uMin);
  float shadow = smoothstep(0.25, 0.6, fs.x) * 0.2;

  float outside = 1.0 - cov;
  vec3 rgb = col * cov + outside * (vec3(0.95, 0.78, 0.40) * glow + vec3(0.30, 0.22, 0.10) * shadow);
  float a = cov + outside * (glow + shadow);
  gl_FragColor = vec4(rgb, clamp(a, 0.0, 1.0));
}
`;
