/*
 * Álbum do Ailton
 * --------------------------------------------------------------
 * Para trocar as fotos, edite a lista PAGINAS abaixo.
 * Coloque seus arquivos na pasta "fotos/" e use, por exemplo,
 *   src: "fotos/praia.jpg"
 *
 * Layouts disponíveis:
 *   "one"  -> 1 foto grande
 *   "pair" -> 2 fotos em pé, lado a lado
 *   "two"  -> 2 fotos deitadas, uma em cima da outra
 *   "trio" -> 1 foto larga em cima e 2 menores embaixo
 *   "note" -> um recado escrito à mão + 1 foto (ou só o recado)
 *
 * "r"   é a inclinação da foto em graus (pequena, entre -3 e 3).
 * "pos" escolhe que parte da foto aparece quando ela é cortada
 *       (ex.: "50% 30%" mostra mais a parte de cima).
 */

const PAGINAS = [
  {
    layout: "one",
    fotos: [{ src: "fotos/natal-de-gorro.jpg", legenda: "Natal de gorro e sol forte", r: -1.4, pos: "50% 45%" }],
  },
  {
    layout: "note",
    texto: "Tem foto que é tirada da tela mesmo. Vale igual.",
    fotos: [{ src: "fotos/risada-na-tela.jpg", legenda: "a risada mais gostosa", r: 1.8, pos: "50% 55%" }],
  },
  {
    layout: "one",
    fotos: [{ src: "fotos/hora-da-musica.jpg", legenda: "hora da música", r: 1.1, pos: "50% 40%" }],
  },
  {
    layout: "one",
    fotos: [{ src: "fotos/colo-bone-baleia.jpg", legenda: "de boné de baleia", r: -1.2, pos: "50% 35%" }],
  },
  {
    layout: "one",
    fotos: [{ src: "fotos/cafe-da-manha.jpg", legenda: "café da manhã à mesa", r: 1.3, pos: "50% 45%" }],
  },
  {
    layout: "pair",
    fotos: [
      { src: "fotos/pose-a-noite-1.jpg", legenda: "pose para a foto", r: -1.6, pos: "45% 55%" },
      { src: "fotos/pose-a-noite-2.jpg", legenda: "e mais uma, pra garantir", r: 1.7, pos: "45% 55%" },
    ],
  },
  {
    layout: "pair",
    fotos: [
      { src: "fotos/beijo-na-bochecha.jpg", legenda: "beijo na bochecha", r: 1.4, pos: "55% 45%" },
      { src: "fotos/dia-de-bandeirinhas.jpg", legenda: "dia de bandeirinhas", r: -1.5, pos: "50% 45%" },
    ],
  },
  {
    layout: "note",
    texto: "Ainda tem muita página em branco por vir.",
    fotos: [],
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
