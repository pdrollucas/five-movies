// Referência de comportamento extraída do protótipo. Não é para copiar: reescreva com hooks do React.
class Component extends DCLogic {
  state = { lote: 0, sel: 0, aberto: false };
  renderVals() {
    const LOTES = [
      [
        [
          "O Auto da Compadecida",
          2000,
          104,
          "Guel Arraes",
          "João Grilo e Chicó vivem de pequenos golpes no sertão da Paraíba, até precisarem prestar contas no juízo final.",
          "Matheus Nachtergaele, Selton Mello e Fernanda Montenegro",
          null,
        ],
        [
          "Chicago",
          2002,
          113,
          "Rob Marshall",
          "Na Chicago dos anos 1920, duas artistas presas por assassinato disputam a fama e o mesmo advogado.",
          "Renée Zellweger, Catherine Zeta-Jones e Richard Gere",
          2003,
        ],
        [
          "Escola de Rock",
          2003,
          109,
          "Richard Linklater",
          "Um músico sem dinheiro finge ser professor substituto e monta uma banda com os alunos de uma escola rígida.",
          "Jack Black, Joan Cusack e Mike White",
          null,
        ],
        [
          "Todo Mundo Quase Morto",
          2004,
          99,
          "Edgar Wright",
          "Shaun tenta reconquistar a namorada no mesmo dia em que Londres é tomada por zumbis.",
          "Simon Pegg, Nick Frost e Kate Ashfield",
          null,
        ],
        [
          "Saneamento Básico, o Filme",
          2007,
          112,
          "Jorge Furtado",
          "Uma vila precisa de uma obra de esgoto, mas só há verba para cinema. Os moradores decidem, então, rodar um filme.",
          "Fernanda Torres, Wagner Moura e Camila Pitanga",
          null,
        ],
      ],
      [
        [
          "Se Eu Fosse Você",
          2006,
          108,
          "Daniel Filho",
          "Um casal em crise acorda com os corpos trocados e precisa viver a rotina e o trabalho do outro.",
          "Glória Pires, Tony Ramos e Thiago Lacerda",
          null,
        ],
        [
          "Superbad: É Hoje",
          2007,
          113,
          "Greg Mottola",
          "Dois amigos inseparáveis tentam levar bebida a uma festa antes que a faculdade os separe.",
          "Jonah Hill, Michael Cera e Christopher Mintz-Plasse",
          null,
        ],
        [
          "Meninas Malvadas",
          2004,
          97,
          "Mark Waters",
          "Depois de crescer na África, Cady entra em uma escola americana e se infiltra no grupo mais temido do colégio.",
          "Lindsay Lohan, Rachel McAdams e Tina Fey",
          null,
        ],
        [
          "Lisbela e o Prisioneiro",
          2003,
          106,
          "Guel Arraes",
          "Um malandro namorador e uma moça apaixonada por cinema se conhecem às vésperas do casamento dela.",
          "Selton Mello, Débora Falabella e Virginia Cavendish",
          null,
        ],
        [
          "O Cheiro do Ralo",
          2006,
          112,
          "Heitor Dhalia",
          "O dono de uma loja de objetos usados perde o controle ao criar uma obsessão por uma garçonete.",
          "Selton Mello, Paula Braun e Lourenço Mutarelli",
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
    const v = { aberto };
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
    v.sortear = () => this.setState((s) => ({ lote: (s.lote + 1) % LOTES.length, sel: 0, aberto: false }));
    return v;
  }
}
