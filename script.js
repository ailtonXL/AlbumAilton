/*
 * Álbum do Ailton
 * --------------------------------------------------------------
 * Para trocar as fotos, coloque os arquivos na pasta "fotos/" e
 * edite a lista PAGINAS abaixo.
 *
 * Layouts disponíveis:
 *   "one"  -> 1 foto grande em pé
 *   "par"  -> 2 fotos em pé, com a legenda ao lado de cada uma
 *   "two"  -> 2 fotos deitadas, uma em cima da outra
 *   "tres" -> 3 fotos deitadas, uma em cima da outra
 *   "trio" -> 1 foto deitada em cima e 2 menores embaixo
 *   "note" -> um recado escrito à mão + 1 foto
 *   "texto" -> página só de texto (titulo, texto e assinatura opcional)
 *
 * As páginas formam pares: a 1ª da lista fica à esquerda,
 * a 2ª à direita, e assim por diante. Os textos estão sempre à esquerda,
 * no verso de uma folha e de frente para as fotos.
 *
 * "r"   é a inclinação da foto em graus (pequena, entre -3 e 3).
 * "pos" (opcional) é a parte da foto que aparece quando ela é cortada:
 *       "50% 0%" mostra o topo, "50% 100%" mostra a base.
 */

const foto = (n) => `fotos/foto-${String(n).padStart(2, "0")}.jpg`;

const PAGINAS = [
  {
    layout: "texto",
    titulo: "Obrigado, pai",
    texto: "Por todo colo, por todo cuidado e por todas as vezes em que você esteve por perto. Crescer ao seu lado faz toda a diferença.",
  },
  {
    layout: "tres",
    fotos: [
      { src: foto(11), legenda: "", r: -1.2 },
      { src: foto(12), legenda: "", r: 1.4, pos: "50% 70%" },
      { src: foto(13), legenda: "fotos de outros tempos", r: -0.8 },
    ],
  },
  { layout: "one", fotos: [{ src: foto(1), legenda: "São João, junho de 2023", r: -1.2, pos: "45% 60%" }] },
  {
    layout: "par",
    fotos: [
      { src: foto(2), legenda: "Arena Carneiros", r: -1.6 },
      { src: foto(3), legenda: "janeiro de 2024", r: 1.4 },
    ],
  },
  {
    layout: "par",
    fotos: [
      { src: foto(4), legenda: "pose para a foto", r: 1.3 },
      { src: foto(5), legenda: "passeio de barco, janeiro de 2024", r: -1.5 },
    ],
  },
  { layout: "one", fotos: [{ src: foto(6), legenda: "março de 2024", r: 1 }] },
  { layout: "one", fotos: [{ src: foto(7), legenda: "todo mundo junto", r: -1 }] },
  { layout: "one", fotos: [{ src: foto(8), legenda: "debaixo das flores", r: 1.1 }] },
  {
    layout: "texto",
    titulo: "Ao filho que você é",
    texto: "O amor e o respeito que você tem pelos seus pais são um exemplo para a família toda. Obrigado por ser um ótimo filho.",
  },
  {
    layout: "par",
    fotos: [
      { src: foto(9), legenda: "Coração Arretado", r: -1.4 },
      { src: foto(10), legenda: "março de 2024", r: 1.6 },
    ],
  },
  {
    layout: "par",
    fotos: [
      { src: foto(14), legenda: "junho de 2024", r: 1.5 },
      { src: foto(15), legenda: "dia de piscina, julho de 2024", r: -1.3 },
    ],
  },
  { layout: "one", fotos: [{ src: foto(16), legenda: "julho de 2024", r: -0.9 }] },
  {
    layout: "par",
    fotos: [
      { src: foto(17), legenda: "céu de outubro", r: -1.5 },
      { src: foto(18), legenda: "outubro de 2024", r: 1.2 },
    ],
  },
  {
    layout: "note",
    texto: "Para guardar também os dias comuns.",
    fotos: [{ src: foto(19), legenda: "outubro de 2024", r: 1.6 }],
  },
  {
    layout: "par",
    fotos: [
      { src: foto(20), legenda: "Feliz Natal", r: 1.4 },
      { src: foto(21), legenda: "dezembro de 2024", r: -1.6 },
    ],
  },
  { layout: "one", fotos: [{ src: foto(22), legenda: "Feliz 2025!", r: 1.2 }] },
  {
    layout: "texto",
    titulo: "Ao marido que você é",
    texto: "Obrigado pelo companheirismo, pela paciência e pelo carinho de todos os dias. A vida a dois é mais leve com um ótimo marido como você.",
  },
  {
    layout: "par",
    fotos: [
      { src: foto(23), legenda: "virada do ano", r: -1.2 },
      { src: foto(24), legenda: "para começar bem", r: 1.5 },
    ],
  },
  { layout: "one", fotos: [{ src: foto(25), legenda: "a última noite do ano", r: -1 }] },
  {
    layout: "par",
    fotos: [
      { src: foto(26), legenda: "janeiro de 2025", r: 1.5 },
      { src: foto(27), legenda: "de mãos dadas", r: -1.2 },
    ],
  },
  {
    layout: "texto",
    titulo: "Um pai presente",
    texto: "Você dá colo, brinca, ensina e está sempre junto. Faz tudo isso com muito amor. Obrigado por ser um ótimo pai.",
  },
  {
    layout: "par",
    fotos: [
      { src: foto(28), legenda: "fevereiro de 2025", r: -1.4, pos: "50% 55%" },
      { src: foto(29), legenda: "março de 2025", r: 1.3, pos: "50% 60%" },
    ],
  },
  { layout: "one", fotos: [{ src: foto(30), legenda: "um cheiro", r: 1 }] },
  {
    layout: "trio",
    fotos: [
      { src: foto(31), legenda: "abril de 2025", r: -0.8 },
      { src: foto(32), legenda: "no colo", r: 1.5, pos: "50% 45%" },
      { src: foto(33), legenda: "a bordo", r: -1.6, pos: "50% 35%" },
    ],
  },
  {
    layout: "par",
    fotos: [
      { src: foto(34), legenda: "só sorriso", r: 1.4 },
      { src: foto(35), legenda: "abraço coletivo, abril de 2025", r: -1.3 },
    ],
  },
  {
    layout: "par",
    fotos: [
      { src: foto(36), legenda: "hora do café", r: -1.5, pos: "50% 55%" },
      { src: foto(37), legenda: "maio de 2025", r: 1.2, pos: "50% 60%" },
    ],
  },
  { layout: "one", fotos: [{ src: "fotos/natal-de-gorro.jpg", legenda: "Natal de gorro e sol forte", r: -1.2, pos: "50% 45%" }] },
  { layout: "one", fotos: [{ src: "fotos/hora-da-musica.jpg", legenda: "hora da música", r: 1.1, pos: "50% 40%" }] },
  { layout: "one", fotos: [{ src: "fotos/colo-bone-baleia.jpg", legenda: "de boné de baleia", r: -1, pos: "50% 35%" }] },
  {
    layout: "par",
    fotos: [
      { src: "fotos/cafe-da-manha.jpg", legenda: "café da manhã à mesa", r: 1.4, pos: "50% 50%" },
      { src: "fotos/risada-na-tela.jpg", legenda: "a risada mais gostosa", r: -1.3, pos: "50% 60%" },
    ],
  },
  {
    layout: "par",
    fotos: [
      { src: "fotos/pose-a-noite-1.jpg", legenda: "pose para a foto", r: -1.5, pos: "45% 55%" },
      { src: "fotos/pose-a-noite-2.jpg", legenda: "e mais uma, pra garantir", r: 1.6, pos: "45% 55%" },
    ],
  },
  {
    layout: "par",
    fotos: [
      { src: "fotos/beijo-na-bochecha.jpg", legenda: "beijo na bochecha", r: 1.3, pos: "55% 45%" },
      { src: "fotos/dia-de-bandeirinhas.jpg", legenda: "dia de bandeirinhas", r: -1.4, pos: "50% 45%" },
    ],
  },
  {
    layout: "texto",
    titulo: "A nossa sorte",
    texto: "Nos dias de festa e nos dias comuns, é muito bom ter você com a gente. Obrigado por tudo o que você faz pela nossa família.",
  },
  { layout: "one", fotos: [{ src: foto(38), legenda: "lá no alto!", r: -1.1, pos: "50% 45%" }] },
  {
    layout: "texto",
    titulo: "Muito obrigado",
    texto: "Por ser um ótimo pai, um ótimo marido e um ótimo filho. Este álbum é um pedacinho do nosso carinho por você.",
    assinatura: "Com amor, sua família",
  },
];

/* ---------- Elementos ---------- */

const root = document.documentElement;
const $ = (id) => document.getElementById(id);
const livro = $("livro");
const folhas = $("folhas");
const cover = $("cover");
const openBtn = $("openBtn");
const closeBtn = $("closeBtn");
const capaBtn = $("capaBtn");
const prevBtn = $("prevBtn");
const nextBtn = $("nextBtn");
const pager = $("pager");
const hint = $("hint");
const animCheck = $("animacoes");
const toque = window.matchMedia("(pointer: coarse)").matches;

hint.textContent = !toque
  ? "Arraste a página ou use as setas"
  : window.matchMedia("(orientation: portrait)").matches
    ? "Deslize para virar. Deite o celular para ampliar."
    : "Deslize para virar a página";

/*
 * As animações vêm ligadas, mesmo se o aparelho pedir menos movimento
 * (alguns fazem isso para economizar bateria). Quem preferir pode
 * desligá-las no painel da música, e a escolha fica salva no aparelho.
 */
let animar = true;
try {
  animar = localStorage.getItem("album-animacoes") !== "desligadas";
} catch {
  // Sem acesso ao armazenamento (ex.: navegação privada): segue ligado
}

function aplicarAnimacoes() {
  animCheck.checked = animar;
  root.classList.toggle("sem-animacao", !animar);
}
aplicarAnimacoes();

animCheck.addEventListener("change", () => {
  animar = animCheck.checked;
  aplicarAnimacoes();
  try {
    localStorage.setItem("album-animacoes", animar ? "ligadas" : "desligadas");
  } catch {
    // Vale só até fechar a página
  }
});

const TEMPO_VIRADA = 1150; // duração da virada, em ms
const FAIXAS = toque ? 8 : 12; // faixas que formam a curva do papel (menos no celular, para ficar leve)
const CURVA = 0.34; // quanto a ponta da folha se adianta em relação à lombada

root.style.setProperty("--faixas", FAIXAS);

/* ---------- Montagem das páginas ---------- */

function criarFoto(f, i) {
  const fig = document.createElement("figure");
  fig.className = "photo";
  fig.style.setProperty("--r", `${f.r || 0}deg`);
  fig.style.setProperty("--d", `${i * 250}ms`);

  const frame = document.createElement("div");
  frame.className = "photo__frame";

  const img = document.createElement("img");
  img.dataset.src = f.src; // só carrega quando a página está perto
  img.alt = f.legenda || "Foto do álbum";
  img.draggable = false;
  img.decoding = "sync"; // evita a foto piscar quando a folha começa a virar
  if (f.pos) img.style.objectPosition = f.pos;
  frame.append(img);

  for (const c of ["tl", "tr", "br", "bl"]) {
    const s = document.createElement("span");
    s.className = `corner corner--${c}`;
    frame.append(s);
  }
  fig.append(frame);

  if (f.legenda) {
    const cap = document.createElement("figcaption");
    cap.textContent = f.legenda;
    fig.append(cap);
  }
  return fig;
}

function criarTexto(p) {
  const page = document.createElement("section");
  page.className = "page page--texto";
  const partes = [
    ["h2", "texto__titulo", p.titulo],
    ["p", "texto__corpo", p.texto],
    ["p", "texto__assinatura", p.assinatura],
  ];
  for (const [tag, classe, conteudo] of partes) {
    if (!conteudo) continue;
    const el = document.createElement(tag);
    el.className = classe;
    el.textContent = conteudo;
    page.append(el);
  }
  return page;
}

function criarPagina(p) {
  if (p.layout === "texto") return criarTexto(p);
  const page = document.createElement("section");
  page.className = `page page--${p.layout}`;
  if (p.texto) {
    const note = document.createElement("p");
    note.className = "note";
    note.textContent = p.texto;
    page.append(note);
  }
  p.fotos.forEach((f, i) => page.append(criarFoto(f, i)));
  return page;
}

function paginaEmBranco() {
  const page = document.createElement("section");
  page.className = "page page--blank";
  return page;
}

const contracapa = $("back");
PAGINAS.forEach((p) => folhas.insertBefore(criarPagina(p), contracapa));
// O verso da capa é a primeira face; a contracapa precisa cair do lado direito
if (folhas.children.length % 2 === 0) folhas.insertBefore(paginaEmBranco(), contracapa);

const paginas = [...folhas.children];
const faces = [null, ...paginas]; // null = verso da capa

// Na lista, as páginas ímpares ficam à direita e as pares, à esquerda
paginas.forEach((pg, i) => pg.classList.add(i % 2 ? "page--esq" : "page--dir"));

/* ---------- Estado ---------- */

let aberto = false;
let ocupado = false; // capa abrindo ou fechando
let vista = 0; // página dupla aberta
let virada = null; // folha que está virando agora
let quadro = 0; // requestAnimationFrame em andamento
let fila = 0; // viradas pedidas durante outra virada
let gesto = null; // dedo ou mouse arrastando a página
let fecharDepois = false; // pediu a capa no meio de uma virada

const total = () => faces.length / 2;
const ladoEsq = (v) => faces[v * 2];
const ladoDir = (v) => faces[v * 2 + 1];

function carregar(v) {
  for (let i = v - 2; i <= v + 2; i++) {
    if (i < 0 || i >= total()) continue;
    for (const pg of [ladoEsq(i), ladoDir(i)]) {
      pg?.querySelectorAll("img[data-src]").forEach((img) => {
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        img.decode().catch(() => {}); // deixa a foto pronta antes de a folha virar
      });
    }
  }
}

function mostrar(esq, dir) {
  paginas.forEach((pg) => pg.classList.toggle("is-visible", pg === esq || pg === dir));
}

function atualizar() {
  carregar(vista);
  mostrar(ladoEsq(vista), ladoDir(vista));

  const esq = paginas.indexOf(ladoEsq(vista)) + 1; // 0 = verso da capa
  const dir = paginas.indexOf(ladoDir(vista)) + 1;
  pager.textContent = esq
    ? `páginas ${esq} e ${dir} de ${paginas.length}`
    : `página ${dir} de ${paginas.length}`;
  prevBtn.setAttribute("aria-label", vista === 0 ? "Voltar à capa" : "Página anterior");
  nextBtn.disabled = vista === total() - 1;
  root.classList.toggle("has-turned", vista > 0);

  // As legendas são escritas quando a página aparece
  if (aberto && !ocupado) {
    for (const pg of [ladoEsq(vista), ladoDir(vista)]) {
      pg?.querySelectorAll(".photo, .note").forEach((el) => el.classList.add("is-in"));
    }
  }
}

/* ---------- Folha que vira ---------- */

/*
 * A folha é cortada em faixas verticais, uma presa na outra. Cada faixa
 * gira um pouco a mais que a anterior, e é isso que curva o papel.
 */
function criarFolha(frente, verso) {
  const folha = document.createElement("div");
  folha.className = "folha";
  folha.setAttribute("aria-hidden", "true");
  folha.inert = true;

  const faixas = [];
  let pai = folha;
  for (let i = 0; i < FAIXAS; i++) {
    const faixa = document.createElement("div");
    faixa.className = "faixa";
    faixa.append(criarFace(frente, "frente", i), criarFace(verso, "verso", FAIXAS - 1 - i));
    pai.append(faixa);
    faixas.push(faixa);
    pai = faixa;
  }
  return { folha, faixas };
}

function criarFace(pagina, tipo, coluna) {
  const face = document.createElement("div");
  face.className = `face face--${tipo}`;
  const copia = pagina.cloneNode(true);
  copia.removeAttribute("id");
  copia.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  copia.classList.add("is-visible");
  copia.style.left = `calc(var(--faixa) * ${-coluna})`;
  const luz = document.createElement("span");
  luz.className = "luz";
  face.append(copia, luz);
  return face;
}

const limitar = (n, min, max) => Math.min(Math.max(n, min), max);
const suave = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function iniciarVirada(destino) {
  destino = limitar(destino, 0, total() - 1);
  if (destino === vista || virada) return false;
  const a = Math.min(vista, destino);
  const b = Math.max(vista, destino);
  const avanca = destino > vista;
  carregar(destino);

  const { folha, faixas } = criarFolha(ladoDir(a), ladoEsq(b));
  virada = { origem: vista, destino, avanca, folha, faixas, t: avanca ? 0 : 1 };
  desenhar(virada.t);
  livro.append(folha);
  mostrar(ladoEsq(a), ladoDir(b)); // o que fica por baixo da folha
  root.classList.add("is-turning");
  return true;
}

// t = 0: folha deitada à direita; t = 1: folha deitada à esquerda
function desenhar(t) {
  virada.t = t;
  const angulos = virada.faixas.map((_, i) => {
    const atraso = CURVA * (1 - i / (FAIXAS - 1));
    const local = limitar(t * (1 + CURVA) - atraso, 0, 1);
    return 180 * local * local * (3 - 2 * local);
  });
  // Sombra em cada emenda: o degradê entre elas não deixa as faixas aparecerem
  const emendas = [];
  for (let i = 0; i <= FAIXAS; i++) {
    const meio = ((angulos[i - 1] ?? angulos[0]) + (angulos[i] ?? angulos[FAIXAS - 1])) / 2;
    emendas.push(Math.sin((meio * Math.PI) / 180));
  }
  const degrade = (lado, forca, de, ate) =>
    `linear-gradient(to ${lado}, rgba(43, 36, 19, ${(de * forca).toFixed(3)}), rgba(43, 36, 19, ${(ate * forca).toFixed(3)}))`;

  virada.faixas.forEach((faixa, i) => {
    faixa.style.transform = `rotateY(${((angulos[i - 1] ?? 0) - angulos[i]).toFixed(3)}deg)`;
    const [frente, verso] = faixa.children;
    frente.lastChild.style.background = degrade("right", 0.3, emendas[i], emendas[i + 1]);
    verso.lastChild.style.background = degrade("left", 0.2, emendas[i], emendas[i + 1]);
  });
  const altura = Math.sin(Math.PI * t);
  livro.style.setProperty("--sombra-dir", (altura * (1 - t) * 0.9).toFixed(3));
  livro.style.setProperty("--sombra-esq", (altura * t * 0.9).toFixed(3));
}

function soltarVirada(concluir, duracao = TEMPO_VIRADA, curva = suave) {
  const v = virada;
  const inicio = v.t;
  const fim = concluir === v.avanca ? 1 : 0;
  const tempo = Math.max(220, duracao * Math.abs(fim - inicio));
  let decorrido = 0;
  let ultimo = null;
  v.chegada = concluir ? v.destino : v.origem;

  const passo = (agora) => {
    // Se o celular travar por um instante, a virada continua de onde parou
    // em vez de pular para o fim. Só uma pausa longa conta por inteiro.
    const passou = ultimo === null ? 0 : agora - ultimo;
    decorrido += passou > 1000 ? passou : Math.min(passou, 64);
    ultimo = agora;
    const k = limitar(decorrido / tempo, 0, 1);
    desenhar(inicio + (fim - inicio) * curva(k));
    if (k < 1) {
      quadro = requestAnimationFrame(passo);
      return;
    }
    terminarVirada();
    if (!aberto || ocupado) return;
    if (fecharDepois) {
      fechar();
      return;
    }
    if (fila) {
      const dir = Math.sign(fila);
      fila -= dir;
      // Cliques acumulados param na primeira página, sem fechar a capa
      if (vista + dir < 0) fila = 0;
      else virar(dir);
    }
  };
  quadro = requestAnimationFrame(passo);
}

function terminarVirada() {
  const v = virada;
  cancelAnimationFrame(quadro);
  v.folha.remove();
  virada = null;
  vista = v.chegada ?? v.origem;
  livro.style.setProperty("--sombra-dir", 0);
  livro.style.setProperty("--sombra-esq", 0);
  root.classList.remove("is-turning");
  atualizar();
  v.aoTerminar?.();
}

function irPara(destino, aoTerminar) {
  if (!animar) {
    vista = limitar(destino, 0, total() - 1);
    atualizar();
    aoTerminar?.();
    return;
  }
  if (!iniciarVirada(destino)) {
    aoTerminar?.();
    return;
  }
  virada.aoTerminar = aoTerminar;
  soltarVirada(true);
}

function virar(dir) {
  if (!aberto || ocupado || gesto?.arrastando) return;
  if (virada) {
    fila = limitar(fila + dir, -2, 2);
    return;
  }
  if (vista + dir < 0) {
    fechar(); // antes da primeira página vem a capa
    return;
  }
  if (vista + dir >= total()) {
    fila = 0;
    return;
  }
  irPara(vista + dir);
}

/* ---------- Capa ---------- */

const duracaoCapa = () => (!animar ? 30 : 1750);

function abrir() {
  if (aberto || ocupado) return;
  ocupado = true;
  aberto = true;
  cover.classList.add("is-open", "is-moving");
  root.classList.remove("is-closed");
  setTimeout(() => {
    cover.classList.remove("is-moving");
    root.classList.add("is-ready");
    ocupado = false;
    atualizar();
  }, duracaoCapa());
}

function fechar() {
  if (!aberto || ocupado) return;
  if (virada) {
    fecharDepois = true; // espera a folha terminar de virar
    return;
  }
  ocupado = true;
  fila = 0;
  gesto = null;
  fecharDepois = false;
  // Volta todas as folhas de uma vez e depois fecha a capa
  irPara(0, () => {
    root.classList.remove("is-ready");
    root.classList.add("is-closed");
    cover.classList.add("is-moving");
    cover.classList.remove("is-open");
    aberto = false;
    setTimeout(() => {
      cover.classList.remove("is-moving");
      ocupado = false;
      openBtn.focus({ preventScroll: true });
    }, duracaoCapa());
  });
}

openBtn.addEventListener("click", abrir);
cover.addEventListener("click", abrir);
closeBtn.addEventListener("click", fechar);
capaBtn.addEventListener("click", fechar);
prevBtn.addEventListener("click", () => virar(-1));
nextBtn.addEventListener("click", () => virar(1));

/* ---------- Arrastar ou tocar na página ---------- */

livro.addEventListener("pointerdown", (e) => {
  if (!aberto || ocupado || virada || gesto || e.button !== 0 || !e.isPrimary) return;
  if (root.classList.contains("is-zoomed")) return; // com zoom, o dedo move a tela
  if (e.target.closest("button")) return;
  gesto = { id: e.pointerId, x: e.clientX, y: e.clientY, ultimoX: e.clientX, ultimoT: e.timeStamp, vel: 0 };
  livro.setPointerCapture(e.pointerId);
});

livro.addEventListener("pointermove", (e) => {
  if (!gesto || e.pointerId !== gesto.id) return;
  const dx = e.clientX - gesto.x;

  if (!gesto.arrastando) {
    if (gesto.moveu || Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - gesto.y)) return;
    gesto.moveu = true;
    if (!animar || !iniciarVirada(vista + (dx < 0 ? 1 : -1))) return;
    gesto.arrastando = true;
  }

  const dt = e.timeStamp - gesto.ultimoT;
  if (dt > 0) gesto.vel = (e.clientX - gesto.ultimoX) / dt;
  gesto.ultimoX = e.clientX;
  gesto.ultimoT = e.timeStamp;

  const curso = paginas[0].offsetWidth * 1.7;
  const andou = limitar((virada.avanca ? -dx : dx) / curso, 0, 1);
  desenhar(virada.avanca ? andou : 1 - andou);
});

function terminarGesto(e) {
  if (!gesto || e.pointerId !== gesto.id) return;
  const g = gesto;
  gesto = null;
  const dx = e.clientX - g.x;

  if (g.arrastando) {
    const andou = virada.avanca ? virada.t : 1 - virada.t;
    const recente = e.timeStamp - g.ultimoT < 80;
    const impulso = recente ? (virada.avanca ? -g.vel : g.vel) : 0; // px por ms
    const concluir = e.type === "pointerup" && impulso > -0.3 && (andou > 0.35 || impulso > 0.4);
    soltarVirada(concluir, 900, (k) => 1 - Math.pow(1 - k, 3));
    return;
  }
  if (e.type !== "pointerup") return;
  if (g.moveu) {
    if (!animar) virar(dx < 0 ? 1 : -1);
    else if (vista === 0 && dx > 60) fechar(); // puxou a primeira página para a direita
    return;
  }
  if (Math.hypot(dx, e.clientY - g.y) > 8) return;

  // Toque simples: a parte esquerda volta, a direita avança
  const r = livro.getBoundingClientRect();
  virar(e.clientX < r.left + r.width / 2 ? -1 : 1);
}
livro.addEventListener("pointerup", terminarGesto);
livro.addEventListener("pointercancel", terminarGesto);

// Com a tela ampliada (dois dedos), arrastar move a tela em vez de virar a página
window.visualViewport?.addEventListener("resize", () => {
  root.classList.toggle("is-zoomed", window.visualViewport.scale > 1.05);
});

/* ---------- Roda do mouse, trackpad e teclado ---------- */

let rolado = 0;
let ultimaRolagem = 0;
let travaRolagem = false;

window.addEventListener(
  "wheel",
  (e) => {
    if (!aberto || e.ctrlKey) return; // ctrl + roda = zoom
    if (e.target.closest?.(".player")) return; // mexendo na música
    e.preventDefault();
    // Uma virada por gesto: a inércia do trackpad não vira várias páginas
    if (e.timeStamp - ultimaRolagem > 180) {
      rolado = 0;
      travaRolagem = false;
    }
    ultimaRolagem = e.timeStamp;
    if (travaRolagem || virada) return;
    rolado += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(rolado) >= 30 || e.deltaMode !== 0) {
      travaRolagem = true;
      virar(Math.sign(rolado));
    }
  },
  { passive: false }
);

window.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target.closest?.(".player")) return; // as setas mudam o tempo e o volume
  if (!aberto) {
    if (e.key === "Enter" && document.activeElement === document.body) abrir();
    return;
  }
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    if (!e.repeat) virar(e.key === "ArrowRight" ? 1 : -1);
  }
});

atualizar();
