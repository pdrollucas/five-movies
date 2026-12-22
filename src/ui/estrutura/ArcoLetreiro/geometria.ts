// Medidas do arco tiradas de design/html/5-escolha-rapida.html (celular) e computador/ (computador).
// O SVG não muda de forma por CSS, então cada arranjo tem a sua e a Cabine mostra uma por vez.
export type Forma = "largo" | "alto";

type Medidas = {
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
  /** Triângulo de luz no vão (só no arco alto). */
  holofote?: string;
  filete: number;
  linhas: [{ y: number; tamanho: number }, { y: number; tamanho: number }];
};

export const MEDIDAS: Record<Forma, Medidas> = {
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
};

const arredonda = (n: number) => Math.round(n * 10) / 10;

function caminhoArco(m: Medidas, [rx, ry]: [number, number]) {
  const e = m.centroX - rx;
  const d = m.centroX + rx;
  return `M${e} ${m.base}V${m.mola}A${rx} ${ry} 0 0 1 ${d} ${m.mola}V${m.base}`;
}

function lampadas(m: Medidas): [number, number][] {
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
    holofote: m.holofote,
    lampadas: lampadas(m),
    aroLampada: m.raioLampada * ARO_LAMPADA,
  };
}

const GEOMETRIAS = { largo: monta("largo"), alto: monta("alto") };
export const geometria = (forma: Forma) => GEOMETRIAS[forma];
