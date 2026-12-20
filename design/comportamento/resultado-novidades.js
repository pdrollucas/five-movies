// Referência de comportamento extraída do protótipo. Não é para copiar: reescreva com hooks do React.
class Component extends DCLogic {
  state = { lote: 0, sel: 0, aberto: false, cinema: false };
  renderVals() {
    const LOTES = [
      [
        [
          "Filme recente 1",
          2026,
          112,
          "Nome da direção",
          "A sinopse em português vem do TMDB.",
          "Três nomes principais",
          null,
        ],
        [
          "Filme recente 2",
          2026,
          98,
          "Nome da direção",
          "A sinopse em português vem do TMDB.",
          "Três nomes principais",
          null,
        ],
        [
          "Filme recente 3",
          2026,
          131,
          "Nome da direção",
          "A sinopse em português vem do TMDB.",
          "Três nomes principais",
          null,
        ],
        [
          "Filme recente 4",
          2026,
          104,
          "Nome da direção",
          "A sinopse em português vem do TMDB.",
          "Três nomes principais",
          null,
        ],
        [
          "Filme recente 5",
          2026,
          89,
          "Nome da direção",
          "A sinopse em português vem do TMDB.",
          "Três nomes principais",
          null,
        ],
      ],
      [
        [
          "Filme em cartaz 1",
          2026,
          112,
          "Nome da direção",
          "A sinopse em português vem do TMDB.",
          "Três nomes principais",
          null,
        ],
        [
          "Filme em cartaz 2",
          2026,
          98,
          "Nome da direção",
          "A sinopse em português vem do TMDB.",
          "Três nomes principais",
          null,
        ],
        [
          "Filme em cartaz 3",
          2026,
          131,
          "Nome da direção",
          "A sinopse em português vem do TMDB.",
          "Três nomes principais",
          null,
        ],
        [
          "Filme em cartaz 4",
          2026,
          104,
          "Nome da direção",
          "A sinopse em português vem do TMDB.",
          "Três nomes principais",
          null,
        ],
        [
          "Filme em cartaz 5",
          2026,
          89,
          "Nome da direção",
          "A sinopse em português vem do TMDB.",
          "Três nomes principais",
          null,
        ],
      ],
    ];
    const { lote, sel, aberto } = this.state;
    const cores = ["#F2A154", "#8CCBE0", "#FFD65C", "#BFE6D3", "#F3A9B5"];
    const ing = ["#FFD65C", "#F3A9B5", "#BFE6D3", "#FFD65C", "#F3A9B5"];
    const SEM_POSTER = [];
    const semPoster = (t) => SEM_POSTER.includes(t);
    const tempo = (m) => Math.floor(m / 60) + "h" + String(m % 60).padStart(2, "0");
    const { cinema } = this.state;
    const v = { aberto, cinema, cxBg: cinema ? "#B31E28" : "transparent", cxOn: cinema ? "block" : "none" };
    v.soCinema = () => this.setState({ cinema: !cinema, lote: cinema ? 0 : 1, sel: 0 });
    v.filmes = LOTES[lote].map(([t, ano, min, , , , oscar], i) => ({
      selo: oscar ? "block" : "none",
      rotulo: t + ", " + ano + ", " + tempo(min) + (oscar ? ", vencedor do Oscar de Melhor Filme" : ""),
      T: t.toUpperCase(),
      M: ano + ", " + tempo(min),
      bg: semPoster(t) ? "#CFE3E5" : cores[i],
      mask: semPoster(t) ? "none" : "block",
      hat: semPoster(t) ? "block" : "none",
      lab: semPoster(t) ? "Sem pôster" : "Pôster",
      ing: ing[i],
      on: i === sel,
      ring: i === sel ? "0 0 0 3px #FFF3C9, 0 0 0 6px #F2A900" : "none",
      pick: () => this.setState({ sel: i }),
      abrir: () => this.setState({ sel: i, aberto: true }),
    }));
    v.grandes = v.filmes.slice(0, 2);
    v.pequenos = v.filmes.slice(2);
    const [t, ano, min, dir, sin, elenco, oscar] = LOTES[lote][sel];
    v.fT = t.toUpperCase();
    v.fM = ano + ", " + tempo(min);
    v.fD = dir;
    v.fS = sin || "Ainda não temos a sinopse deste filme.";
    v.fBg = semPoster(t) ? "#CFE3E5" : cores[sel];
    v.fMask = semPoster(t) ? "none" : "block";
    v.fHat = semPoster(t) ? "block" : "none";
    v.fLab = semPoster(t) ? "Sem pôster" : "Pôster";
    v.fZ = t.length > 18 ? "36px" : "52px";
    v.fE = elenco;
    v.fO = oscar;
    v.fSelo = oscar ? "flex" : "none";
    v.fechar = () => this.setState({ aberto: false });
    v.sortear = () => this.setState({ sel: 0, aberto: false });
    return v;
  }
}
