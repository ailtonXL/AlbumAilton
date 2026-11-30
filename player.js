/*
 * Player de música do álbum
 * --------------------------------------------------------------
 * Para trocar a música, coloque o arquivo (MP3, M4A ou WAV) na pasta
 * "musicas/" e edite a lista MUSICAS abaixo. Com mais de uma música,
 * aparecem os botões de anterior e próxima. No fim, a lista recomeça.
 */

const MUSICAS = [
  { src: "musicas/instrumental-acoustic-worship.mp3", titulo: "Instrumental Acoustic Worship" },
];

// Tudo fica dentro de uma função para não misturar nomes com o script.js
(() => {
  const el = (id) => document.getElementById(id);
  const player = el("player");
  const audio = el("audio");
  const tocarBtn = el("tocarBtn");
  const painelBtn = el("painelBtn");
  const painel = el("playerPainel");
  const tempo = el("musicaTempo");
  const volume = el("musicaVolume");
  const aviso = el("musicaAviso");

  let atual = 0;
  let buscando = false; // arrastando a barra de tempo

  const formatar = (s) => {
    const total = Number.isFinite(s) ? Math.floor(s) : 0;
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
  };

  function mostrarTempo(segundos) {
    el("musicaAgora").textContent = formatar(segundos);
    tempo.setAttribute("aria-valuetext", `${formatar(segundos)} de ${formatar(audio.duration)}`);
  }

  function mostrarEstado() {
    const tocando = !audio.paused;
    player.classList.toggle("is-playing", tocando);
    tocarBtn.setAttribute("aria-label", tocando ? "Pausar música" : "Tocar música");
  }

  function carregarMusica(i) {
    atual = (i + MUSICAS.length) % MUSICAS.length;
    const m = MUSICAS[atual];
    buscando = false;
    aviso.hidden = true;
    tempo.value = 0;
    tempo.max = 0;
    tempo.disabled = true;
    el("musicaTitulo").textContent = m.titulo;
    el("musicaArtista").textContent = m.artista || "";
    el("musicaTotal").textContent = formatar(0);
    audio.src = m.src;
    mostrarTempo(0);
    mostrarEstado();
  }

  function tocar() {
    // Erros de arquivo são tratados no evento "error"; o resto é só um play interrompido
    audio.play().catch(() => mostrarEstado());
  }

  function mudar(passo, continuar = !audio.paused) {
    carregarMusica(atual + passo);
    if (continuar) tocar();
  }

  function abrirPainel(abrir) {
    painel.hidden = !abrir;
    painelBtn.setAttribute("aria-expanded", String(abrir));
    painelBtn.setAttribute("aria-label", abrir ? "Fechar controles da música" : "Abrir controles da música");
  }

  audio.addEventListener("play", mostrarEstado);
  audio.addEventListener("pause", mostrarEstado);
  audio.addEventListener("durationchange", () => {
    if (!Number.isFinite(audio.duration)) return;
    tempo.max = audio.duration;
    tempo.disabled = false;
    el("musicaTotal").textContent = formatar(audio.duration);
    mostrarTempo(audio.currentTime);
  });
  audio.addEventListener("timeupdate", () => {
    if (buscando) return;
    tempo.value = audio.currentTime;
    mostrarTempo(audio.currentTime);
  });
  audio.addEventListener("ended", () => {
    if (MUSICAS.length > 1) {
      mudar(1, true);
    } else {
      audio.currentTime = 0;
      tocar();
    }
  });
  audio.addEventListener("error", () => {
    aviso.textContent = "Não foi possível abrir esta música. Confira o arquivo na pasta “musicas”.";
    aviso.hidden = false;
    abrirPainel(true);
    mostrarEstado();
  });

  tocarBtn.addEventListener("click", () => (audio.paused ? tocar() : audio.pause()));
  painelBtn.addEventListener("click", () => abrirPainel(painel.hidden));

  tempo.addEventListener("input", () => {
    buscando = true;
    mostrarTempo(Number(tempo.value));
  });
  tempo.addEventListener("change", () => {
    audio.currentTime = Number(tempo.value);
    buscando = false;
  });

  volume.addEventListener("input", () => (audio.volume = Number(volume.value)));
  audio.volume = Number(volume.value);
  // No iPhone o volume só muda pelos botões do aparelho
  if (Math.abs(audio.volume - Number(volume.value)) > 0.01) el("linhaVolume").hidden = true;

  el("musicaAnterior").addEventListener("click", () => mudar(-1));
  el("musicaProxima").addEventListener("click", () => mudar(1));
  el("musicaAnterior").hidden = el("musicaProxima").hidden = MUSICAS.length < 2;

  // Esc ou um clique fora fecha o painel; a música continua tocando
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || painel.hidden) return;
    const estavaDentro = painel.contains(document.activeElement);
    abrirPainel(false);
    if (estavaDentro) painelBtn.focus();
  });
  document.addEventListener("pointerdown", (e) => {
    if (!painel.hidden && !player.contains(e.target)) abrirPainel(false);
  });

  if (MUSICAS.length) carregarMusica(0);
  else player.hidden = true;
})();
