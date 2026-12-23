// Medidas do arco tiradas de design/html/5-escolha-rapida.html (celular) e computador/ (computador).
// O SVG não muda de forma por CSS, então cada arranjo tem a sua e a Cabine mostra uma por vez.
// "aviso*": arcos das telas cheias de aviso (9, 10, 11), sem letreiro. "inicio*": a fachada do Início (1-inicio.html).
// Para criar uma forma, basta somá-la a Letreiros ou a Avisos e a MEDIDAS: os tipos e GEOMETRIAS saem daqui.

type Base = {
  vista: [number, number];
  base: number;
  centroX: number;
  mola: number;
  interno: [number, number];
  externo: [number, number];
  lampada: [number, number];
  lampadas: number;
  lateraisPorLado: number;
  passoLateral: number;
  raioLampada: number;
  filete: number;
};

/** Arco com letreiro de duas linhas; o alto tem um triângulo de luz no vão. */
type MedidasLetreiro = Base & {
  linhas: [{ y: number; tamanho: number }, { y: number; tamanho: number }];
  holofote?: string;
};

/** Arco das telas de aviso: brilho suave (círculo translúcido) e, na 404, uma placa escura com texto. */
type MedidasAviso = Base & {
  brilho: string;
  /** Retângulo [x, y, largura, altura] e texto [x, y, tamanho]. */
  placa: { rect: [number, number, number, number]; texto: [number, number, number] };
};

type Letreiros = Record<"largo" | "alto" | "inicioCelular" | "inicioComputador", MedidasLetreiro>;
type Avisos = Record<"avisoCelular" | "avisoComputador", MedidasAviso>;
export type FormaLetreiro = keyof Letreiros;
export type FormaAviso = keyof Avisos;
export type Forma = FormaLetreiro | FormaAviso;

export const MEDIDAS: Letreiros & Avisos = {
  largo: {
    vista: [390, 138], base: 150, centroX: 195, mola: 122,
    interno: [108, 80], externo: [132, 104], lampada: [120, 92],
    lampadas: 14, lateraisPorLado: 0, passoLateral: 0, raioLampada: 5, filete: 3,
    linhas: [{ y: 71, tamanho: 23 }, { y: 126, tamanho: 49 }],
  },
  alto: {
    vista: [560, 480], base: 480, centroX: 280, mola: 266,
    interno: [218, 218], externo: [262, 262], lampada: [240, 240],
    lampadas: 21, lateraisPorLado: 5, passoLateral: 37.7, raioLampada: 7, filete: 4,
    holofote: "M280 480L60 40H500Z",
    linhas: [{ y: 122, tamanho: 46 }, { y: 216, tamanho: 96 }],
  },
  inicioCelular: {
    vista: [390, 200], base: 200, centroX: 195, mola: 160,
    interno: [146, 120], externo: [174, 148], lampada: [160, 134],
    lampadas: 18, lateraisPorLado: 0, passoLateral: 0, raioLampada: 5, filete: 3,
    linhas: [{ y: 112, tamanho: 61 }, { y: 167, tamanho: 61 }],
  },
  inicioComputador: {
    vista: [900, 400], base: 400, centroX: 450, mola: 376,
    interno: [346, 318], externo: [400, 372], lampada: [373, 345],
    lampadas: 27, lateraisPorLado: 0, passoLateral: 0, raioLampada: 9, filete: 4,
    linhas: [{ y: 222, tamanho: 138 }, { y: 358, tamanho: 138 }],
  },
  avisoCelular: {
    vista: [390, 330], base: 330, centroX: 195, mola: 202,
    interno: [165, 117], externo: [190, 142], lampada: [177.5, 128.9],
    lampadas: 19, lateraisPorLado: 0, passoLateral: 0, raioLampada: 5, filete: 3,
    placa: { rect: [112, 112, 166, 48], texto: [195, 151, 40] },
    brilho: "M30 424A165 165 0 1 1 360 424A165 165 0 1 1 30 424Z",
  },
  avisoComputador: {
    vista: [900, 400], base: 400, centroX: 450, mola: 384,
    interno: [336, 326], externo: [390, 380], lampada: [363, 353],
    lampadas: 27, lateraisPorLado: 0, passoLateral: 0, raioLampada: 9, filete: 4,
    placa: { rect: [325, 92, 250, 78], texto: [450, 153, 62] },
    brilho: "M120 620A330 330 0 1 1 780 620A330 330 0 1 1 120 620Z",
  },
};

const arredonda = (n: number) => Math.round(n * 10) / 10;

function caminhoArco(m: Base, [rx, ry]: [number, number]) {
  const e = m.centroX - rx;
  const d = m.centroX + rx;
  return `M${e} ${m.base}V${m.mola}A${rx} ${ry} 0 0 1 ${d} ${m.mola}V${m.base}`;
}

function lampadas(m: Base): [number, number][] {
  const [rx, ry] = m.lampada;
  const intervalos = m.lampadas - 1;
  const arco = Array.from({ length: m.lampadas }, (_, i): [number, number] => {
    const a = Math.PI - (Math.PI * i) / intervalos;
    return [arredonda(m.centroX + rx * Math.cos(a)), arredonda(m.mola - ry * Math.sin(a))];
  });
  const lados = Array.from({ length: m.lateraisPorLado }, (_, i): [number, number][] => {
    const y = m.mola + m.passoLateral * (i + 1);
    return [[m.centroX - rx, y], [m.centroX + rx, y]];
  }).flat();
  return [...arco, ...lados];
}

const ARO_LAMPADA = 0.41; // espessura do aro em relação ao raio da lâmpada

function monta(forma: Forma) {
  const m = MEDIDAS[forma];
  return {
    fundoExterno: `${caminhoArco(m, m.externo)}Z`,
    fundoInterno: `${caminhoArco(m, m.interno)}Z`,
    filete: caminhoArco(m, m.interno),
    holofote: "linhas" in m ? m.holofote : undefined,
    brilho: "brilho" in m ? m.brilho : undefined,
    placa: "placa" in m ? m.placa : undefined,
    lampadas: lampadas(m),
    aroLampada: m.raioLampada * ARO_LAMPADA,
  };
}

const GEOMETRIAS = Object.fromEntries(
  (Object.keys(MEDIDAS) as Forma[]).map((forma) => [forma, monta(forma)]),
) as Record<Forma, ReturnType<typeof monta>>;
export const geometria = (forma: Forma) => GEOMETRIAS[forma];
