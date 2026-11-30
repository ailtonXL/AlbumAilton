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
const hint = document.getElementById("hint");
const stage = document.querySelector(".stage");
const isTouch = window.matchMedia("(pointer: coarse)").matches;
if (isTouch) hint.textContent = "Deslize para folhear as páginas";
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
let narrow = false;
let stops = []; // posição de rolagem em que cada página fica centralizada
let lastW = 0;
let lastPw = 0;

const snaps = pages.map(() => {
  const el = document.createElement("span");
  el.className = "snap";
  album.append(el);
  return el;
});

function layout() {
  vw = window.innerWidth;
  pw = pages[0].offsetWidth;
  // Na barra de endereço do celular a altura muda o tempo todo: só refaz se a largura mudou
  if (vw === lastW && pw === lastPw && stops.length) return update();
  lastW = vw;
  lastPw = pw;

  narrow = vw < pw * 2 + 48;
  root.classList.toggle("is-narrow", narrow && isOpen);
  closedX = vw / 2 - pw * 1.5; // capa (folha de rosto) centralizada
  openX = narrow ? closedX : (vw - pw * 2) / 2; // página dupla centralizada
  maxP = Math.max(0, back.offsetLeft + back.offsetWidth / 2 + openX - vw / 2);
  album.style.height = `${maxP + stage.offsetHeight}px`;

  stops = pages.map((pg) =>
    Math.round(Math.min(Math.max(openX + pg.offsetLeft + pg.offsetWidth / 2 - vw / 2, 0), maxP))
  );
  stops[0] = 0;
  snaps.forEach((el, i) => (el.style.top = `${stops[i]}px`));
  update();
}

function paginaAtual() {
  const p = progress();
  let idx = 0;
  stops.forEach((s, i) => {
    if (Math.abs(s - p) < Math.abs(stops[idx] - p)) idx = i;
  });
  return idx;
}

function irPara(i) {
  const alvo = Math.min(Math.max(i, 0), stops.length - 1);
  window.scrollTo({ top: album.offsetTop + stops[alvo], behavior: reduceMotion.matches ? "auto" : "smooth" });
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

  pager.textContent = `página ${paginaAtual() + 1} de ${pages.length}`;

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
  root.classList.toggle("is-narrow", narrow);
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
    root.classList.remove("is-ready", "is-narrow");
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

// No celular, deslizar de lado vira a página
let toque = null;
window.addEventListener(
  "touchstart",
  (e) => {
    if (!isOpen || e.touches.length !== 1) return (toque = null);
    toque = { x: e.touches[0].clientX, y: e.touches[0].clientY, pagina: paginaAtual() };
  },
  { passive: true }
);
window.addEventListener(
  "touchmove",
  (e) => {
    if (!toque) return;
    const dx = e.touches[0].clientX - toque.x;
    const dy = e.touches[0].clientY - toque.y;
    // Gesto lateral: impede o "voltar" do navegador e a rolagem vertical
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8 && e.cancelable) e.preventDefault();
  },
  { passive: false }
);
window.addEventListener("touchend", (e) => {
  if (!toque) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - toque.x;
  const dy = t.clientY - toque.y;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    irPara(toque.pagina + (dx < 0 ? 1 : -1));
  }
  toque = null;
});

// Setas do teclado avançam uma página
window.addEventListener("keydown", (e) => {
  if (!isOpen) {
    if (e.key === "Enter" && document.activeElement === document.body) abrir();
    return;
  }
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    irPara(paginaAtual() + (e.key === "ArrowRight" ? 1 : -1));
  }
});

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);

layout();
document.fonts?.ready.then(layout);
