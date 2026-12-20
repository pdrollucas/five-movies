// Referência de comportamento extraída do protótipo. Não é para copiar: reescreva com hooks do React.
class Component extends DCLogic {
  state = { mood: "triste", dir: "mudar", open: false, modo: "qualquer", de: null, ate: null, novo: true };
  renderVals() {
    const { mood, dir, open, modo, de, ate } = this.state;
    const v = { open };
    const cor = (key, on, c) => {
      v[key + "_on"] = on;
      v[key + "_bg"] = on ? c : "#1B6471";
      v[key + "_fg"] = on ? "#10262B" : "#ffffff";
    };
    ["feliz", "triste", "ansioso", "entediado", "cansado", "reflexivo"].forEach((m) => {
      v[m] = () => this.setState({ mood: m });
      v["is_" + m] = mood === m;
    });
    ["manter", "mudar"].forEach((d) => {
      v[d] = () => this.setState({ dir: d });
      cor(d, dir === d, "#F3A9B5");
    });
    ["qualquer", "recentes", "cartaz"].forEach((p) => {
      v[p] = () => this.setState({ modo: p, de: null, ate: null });
      cor(p, modo === p, "#FFD65C");
    });
    v.abrir = () => this.setState({ open: true, novo: true });
    v.fechar = () => this.setState({ open: false });
    const toque = (y) => () =>
      this.setState((s) =>
        s.novo || s.modo !== "decadas"
          ? { modo: "decadas", de: y, ate: y, novo: false }
          : { de: Math.min(s.de, y), ate: Math.max(s.ate, y), novo: true },
      );
    v.decadas = [];
    for (let y = 1910; y <= 2020; y += 10) {
      const on = modo === "decadas" && y >= de && y <= ate;
      v.decadas.push({
        y: String(y),
        on,
        pick: toque(y),
        bg: on ? "#F3A9B5" : "#1B6471",
        fg: on ? "#10262B" : "#ffffff",
      });
    }
    v.epoca =
      modo === "decadas"
        ? de + " a " + (ate + 9)
        : modo === "cartaz"
          ? "Em cartaz"
          : modo === "recentes"
            ? "Recentes"
            : "Qualquer";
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
