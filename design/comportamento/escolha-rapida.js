// Referência de comportamento extraída do protótipo. Não é para copiar: reescreva com hooks do React.
class Component extends DCLogic {
  state = { genero: "comedia", panel: null, modo: "decadas", de: 2000, ate: 2000, dur: "ate120", novo: true };
  renderVals() {
    const { genero, panel, modo, de, ate, dur } = this.state;
    const v = { pGenero: panel === "genero", pEpoca: panel === "epoca", pDuracao: panel === "duracao" };
    const OFF = "#1B6471",
      TINTA = "#10262B";
    const cor = (key, on, c) => {
      v[key + "_on"] = on;
      v[key + "_bg"] = on ? c : OFF;
      v[key + "_fg"] = on ? TINTA : "#ffffff";
    };
    const nomes = {
      qualquer: "Qualquer",
      acao: "Ação",
      animacao: "Animação",
      aventura: "Aventura",
      comedia: "Comédia",
      crime: "Crime",
      documentario: "Documentário",
      drama: "Drama",
      familia: "Família",
      fantasia: "Fantasia",
      faroeste: "Faroeste",
      ficcao: "Ficção científica",
      guerra: "Guerra",
      historia: "História",
      misterio: "Mistério",
      musical: "Musical",
      romance: "Romance",
      suspense: "Suspense",
      terror: "Terror",
    };
    const principais = [
      "qualquer",
      "comedia",
      "drama",
      "romance",
      "acao",
      "aventura",
      "ficcao",
      "terror",
      "suspense",
      "crime",
      "faroeste",
    ];
    const g = (k) => () => this.setState({ genero: k, panel: null });
    principais.forEach((k) => {
      const on = genero === k;
      v["g_" + k] = g(k);
      cor(k, on, "#F3A9B5");
      v["f_" + k] = on;
      v["i_" + k] = on;
      v[k + "_sel"] = on ? "#FFF3C9" : "#7E121A";
      v[k + "_ring"] = on ? "0 0 0 3px #F2A900" : "none";
    });
    const fora = !principais.includes(genero);
    if (fora) {
      v.f_qualquer = true;
      v.i_qualquer = true;
    }
    cor("mais", fora, "#F3A9B5");
    v.generos = Object.keys(nomes)
      .filter((k) => k !== "qualquer")
      .map((k) => ({
        y: (k === "ficcao" ? "Ficção" : nomes[k]).toUpperCase(),
        on: genero === k,
        pick: g(k),
        bg: genero === k ? "#F3A9B5" : OFF,
        fg: genero === k ? TINTA : "#ffffff",
      }));
    v.generos.unshift({
      y: "QUALQUER",
      on: genero === "qualquer",
      pick: g("qualquer"),
      bg: genero === "qualquer" ? "#FFD65C" : OFF,
      fg: genero === "qualquer" ? TINTA : "#ffffff",
    });
    v.GENERO = (genero === "ficcao" ? "Ficção" : nomes[genero]).toUpperCase();
    const durs = { qualquer: "Qualquer", ate90: "Até 90 min", ate120: "Até 2 horas", ate150: "Até 2h30" };
    v.duracoes = Object.keys(durs).map((k) => ({
      y: durs[k].toUpperCase(),
      on: dur === k,
      pick: () => this.setState({ dur: k, panel: null }),
      bg: dur === k ? "#F3A9B5" : OFF,
      fg: dur === k ? TINTA : "#ffffff",
    }));
    v.duracao = durs[dur];
    v.DURACAO = durs[dur].toUpperCase();
    v.abrirGenero = () => this.setState({ panel: "genero" });
    v.abrirEpoca = () => this.setState({ panel: "epoca", novo: true });
    v.abrirDuracao = () => this.setState({ panel: "duracao" });
    v.fechar = () => this.setState({ panel: null });
    v.epQualquer = () => this.setState({ modo: "qualquer", de: null, ate: null });
    cor("epQualquer", modo === "qualquer", "#FFD65C");
    v.epRecentes = () => this.setState({ modo: "recentes", de: null, ate: null });
    cor("epRecentes", modo === "recentes", "#FFD65C");
    v.epCartaz = () => this.setState({ modo: "cartaz", de: null, ate: null });
    cor("epCartaz", modo === "cartaz", "#FFD65C");
    const toque = (y) => () =>
      this.setState((s) =>
        s.novo || s.modo !== "decadas"
          ? { modo: "decadas", de: y, ate: y, novo: false }
          : { de: Math.min(s.de, y), ate: Math.max(s.ate, y), novo: true },
      );
    v.decadas = [];
    for (let y = 1910; y <= 2020; y += 10) {
      const on = modo === "decadas" && y >= de && y <= ate;
      v.decadas.push({ y: String(y), on, pick: toque(y), bg: on ? "#F3A9B5" : OFF, fg: on ? TINTA : "#ffffff" });
    }
    v.epoca =
      modo === "decadas"
        ? de + " a " + (ate + 9)
        : modo === "cartaz"
          ? "Em cartaz"
          : modo === "recentes"
            ? "Recentes"
            : "Qualquer";
    v.EPOCA = v.epoca.toUpperCase();
    v.usar =
      modo === "decadas"
        ? "USAR DE " + de + " A " + (ate + 9)
        : modo === "cartaz"
          ? "USAR FILMES EM CARTAZ"
          : modo === "recentes"
            ? "USAR FILMES RECENTES"
            : "USAR QUALQUER ÉPOCA";
    return v;
  }
}
