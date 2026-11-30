/*
 * Álbum do Ailton
 * --------------------------------------------------------------
 * Para trocar as fotos, edite a lista PAGINAS abaixo.
 * Coloque seus arquivos na pasta "fotos/" e use, por exemplo,
 *   src: "fotos/praia.jpg"
 *
 * Layouts disponíveis:
 *   "one"  -> 1 foto grande
 *   "two"  -> 2 fotos, uma em cima da outra
 *   "trio" -> 1 foto larga em cima e 2 menores embaixo
 *   "note" -> um recado escrito à mão + 1 foto
 *
 * "r" é a inclinação da foto em graus (pequena, entre -3 e 3).
 */

const foto = (n, w = 900, h = 1100) => `https://picsum.photos/seed/ailton-${n}/${w}/${h}`;

const PAGINAS = [
  { layout: "one", fotos: [{ src: foto(1), legenda: "o começo de tudo", r: -1.4 }] },
  {
    layout: "two",
    fotos: [
      { src: foto(2, 1000, 760), legenda: "café da manhã sem pressa", r: 1.2 },
      { src: foto(3, 1000, 760), legenda: "a vista da janela", r: -1.6 },
    ],
  },
  {
    layout: "note",
    texto: "Aquele verão em que ninguém quis ir embora.",
    fotos: [{ src: foto(4, 900, 700), legenda: "fim de tarde", r: 2 }],
  },
  {
    layout: "trio",
    fotos: [
      { src: foto(5, 1100, 760), legenda: "estrada afora", r: -0.8 },
      { src: foto(6, 700, 700), legenda: "parada rápida", r: 1.8 },
      { src: foto(7, 700, 700), legenda: "e mais uma", r: -2.2 },
    ],
  },
  { layout: "one", fotos: [{ src: foto(8), legenda: "domingo", r: 1 }] },
  {
    layout: "two",
    fotos: [
      { src: foto(9, 1000, 760), legenda: "chegando na cidade", r: -1 },
      { src: foto(10, 1000, 760), legenda: "a rua do hotel", r: 1.5 },
    ],
  },
  {
    layout: "trio",
    fotos: [
      { src: foto(11, 1100, 760), legenda: "o mar mais bonito", r: 1.1 },
      { src: foto(12, 700, 700), legenda: "pé na areia", r: -1.9 },
      { src: foto(13, 700, 700), legenda: "sol de meio-dia", r: 1.4 },
    ],
  },
  {
    layout: "note",
    texto: "Algumas fotos saíram tortas. Ficaram assim mesmo.",
    fotos: [{ src: foto(14, 900, 700), legenda: "prova disso", r: -2.4 }],
  },
  { layout: "one", fotos: [{ src: foto(15), legenda: "a melhor luz do dia", r: -0.9 }] },
  {
    layout: "two",
    fotos: [
      { src: foto(16, 1000, 760), legenda: "voltando pra casa", r: 1.7 },
      { src: foto(17, 1000, 760), legenda: "quase lá", r: -1.1 },
    ],
  },
  {
    layout: "trio",
    fotos: [
      { src: foto(18, 1100, 760), legenda: "todo mundo junto", r: -1.3 },
      { src: foto(19, 700, 700), legenda: "risadas", r: 2 },
      { src: foto(20, 700, 700), legenda: "mais risadas", r: -1.5 },
    ],
  },
  {
    layout: "note",
    texto: "Ainda tem muita página em branco por vir.",
    fotos: [{ src: foto(21, 900, 700), legenda: "até a próxima", r: 1.3 }],
  },
];

/* ------------------------------------------------------------ */

const root = document.documentElement;
const album = document.getElementById("album");
const track = document.getElementById("track");
const cover = document.getElementById("cover");
const back = document.getElementById("back");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const pager = document.getElementById("pager");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function criarFoto(f, i) {
  const fig = document.createElement("figure");
  fig.className = "photo";
  fig.style.setProperty("--r", `${f.r || 0}deg`);
  fig.style.setProperty("--d", `${i * 180}ms`);

  const frame = document.createElement("div");
  frame.className = "photo__frame";

  const img = document.createElement("img");
  img.src = f.src;
  img.alt = f.legenda || "";
  img.decoding = "async";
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

function renderPaginas() {
  const frag = document.createDocumentFragment();
  PAGINAS.forEach((p) => {
    const page = document.createElement("section");
    page.className = `page page--${p.layout}`;
    if (p.texto) {
      const note = document.createElement("p");
      note.className = "note";
      note.textContent = p.texto;
      page.append(note);
    }
    p.fotos.forEach((f, i) => page.append(criarFoto(f, i + (p.texto ? 1 : 0))));
    frag.append(page);
  });
  track.insertBefore(frag, back);
}

renderPaginas();

const pages = [...track.querySelectorAll(".page:not(.page--endpaper)")];
let toReveal = [...track.querySelectorAll(".photo, .note")];

let isOpen = false;
let busy = false;
let vw = 0;
let pw = 0;
let closedX = 0;
let openX = 0;
let maxP = 0;
let ticking = false;

function layout() {
  vw = window.innerWidth;
  pw = pages[0].offsetWidth;
  const narrow = vw < pw * 2 + 48;
  closedX = vw / 2 - pw * 1.5; // capa (folha de rosto) centralizada
  openX = narrow ? closedX : (vw - pw * 2) / 2; // página dupla centralizada
  maxP = Math.max(0, back.offsetLeft + back.offsetWidth / 2 + openX - vw / 2);
  album.style.height = `${maxP + window.innerHeight}px`;
  update();
}

function progress() {
  const p = window.scrollY - album.offsetTop;
  return Math.min(Math.max(p, 0), maxP);
}

function update() {
  ticking = false;
  const x = isOpen ? openX - progress() : closedX;
  track.style.transform = `translate3d(${x}px, 0, 0)`;

  if (!isOpen) return;

  // Revela as fotos que entram pela direita
  const limit = vw * 0.9;
  toReveal = toReveal.filter((el) => {
    const r = el.getBoundingClientRect();
    if (r.left < limit && r.right > 0) {
      el.classList.add("is-in");
      return false;
    }
    return true;
  });

  // Página atual (a mais próxima do centro da tela)
  let atual = 0;
  let melhor = Infinity;
  pages.forEach((pg, i) => {
    const centro = x + pg.offsetLeft + pg.offsetWidth / 2;
    const dist = Math.abs(centro - vw / 2);
    if (dist < melhor) { melhor = dist; atual = i; }
  });
  pager.textContent = `página ${atual + 1} de ${pages.length}`;

  root.classList.toggle("has-scrolled", window.scrollY > 40);
}

function requestUpdate() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(update);
  }
}

const duracao = () => (reduceMotion.matches ? 30 : 1750);

function abrir() {
  if (isOpen || busy) return;
  busy = true;
  isOpen = true;
  track.classList.add("is-animating");
  cover.classList.add("is-open");
  root.classList.remove("is-closed");
  update();
  setTimeout(() => {
    track.classList.remove("is-animating");
    root.classList.add("is-ready");
    busy = false;
    update();
  }, duracao());
}

function fechar() {
  if (!isOpen || busy) return;
  busy = true;
  window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });

  const esperarTopo = () => {
    if (window.scrollY > 2) return requestAnimationFrame(esperarTopo);
    root.classList.remove("is-ready");
    isOpen = false;
    track.classList.add("is-animating");
    cover.classList.remove("is-open");
    root.classList.add("is-closed");
    update();
    setTimeout(() => {
      track.classList.remove("is-animating");
      busy = false;
      openBtn.focus({ preventScroll: true });
    }, duracao());
  };
  requestAnimationFrame(esperarTopo);
}

openBtn.addEventListener("click", abrir);
cover.addEventListener("click", abrir);
closeBtn.addEventListener("click", fechar);

window.addEventListener("scroll", requestUpdate, { passive: true });
window.addEventListener("resize", layout);

// Rolagem lateral do trackpad também folheia
window.addEventListener(
  "wheel",
  (e) => {
    if (!isOpen) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      window.scrollBy(0, e.deltaX);
    }
  },
  { passive: false }
);

// Setas do teclado avançam uma página
window.addEventListener("keydown", (e) => {
  if (!isOpen) {
    if (e.key === "Enter" && document.activeElement === document.body) abrir();
    return;
  }
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    window.scrollBy({ top: dir * pw, behavior: reduceMotion.matches ? "auto" : "smooth" });
  }
});

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);

layout();
document.fonts?.ready.then(layout);
