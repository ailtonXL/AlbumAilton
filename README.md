# Álbum do Ailton

Álbum de fotos em HTML, CSS e JS puros. A capa abre em 3D e cada folha vira como papel de verdade: curva, com frente e verso, e com sombra nas páginas de baixo.

## Como abrir

Abra o `index.html` no navegador. Não precisa instalar nada.

## Como trocar as fotos

1. Coloque suas fotos na pasta `fotos/`.
2. No `script.js`, edite a lista `PAGINAS`:

```js
{ layout: "one", fotos: [{ src: "fotos/praia.jpg", legenda: "domingo na praia", r: -1.5 }] }
```

Layouts disponíveis: `one` (1 foto em pé), `par` (2 fotos em pé), `two` (2 fotos deitadas), `tres` (3 fotos deitadas), `trio` (1 foto deitada + 2 menores), `note` (recado escrito à mão + 1 foto) e `texto` (página só de texto, com `titulo`, `texto` e `assinatura` opcional).

- `r` é a inclinação da foto em graus.
- `pos` é opcional e escolhe a parte da foto que aparece quando ela é cortada. Exemplo: `"50% 0%"` mostra o topo.

## Como mudar os agradecimentos

No `script.js`, procure por `layout: "texto"` e edite o `titulo`, o `texto` e a `assinatura`. Os textos ficam à esquerda, de frente para as fotos. Se você adicionar ou remover uma página no meio da lista, as seguintes trocam de lado.

## Música

O player fica no canto superior direito. O primeiro botão toca e pausa; a nota musical abre o tempo, o volume e a opção de animações. A música não começa sozinha.

Para trocar, coloque um arquivo MP3, M4A ou WAV na pasta `musicas/` e edite a lista `MUSICAS` no `player.js`:

```js
{ src: "musicas/nossa-musica.mp3", titulo: "Nossa música", artista: "Nome do artista" }
```

Com mais de uma música, aparecem os botões de anterior e próxima. O player toca um trecho de 4min29s de "Instrumental Acoustic Worship". O "Tema do álbum" (`musicas/tema-do-album.wav`), um instrumental original, está fora da lista, mas pode ser usado de novo. O GitHub não aceita arquivos com mais de 100 MB.

## Navegação

- Arraste a página com o mouse ou com o dedo. Se soltar no começo, ela volta.
- Clique ou toque no lado direito para avançar e no esquerdo para voltar.
- Também funcionam as setas na tela, as teclas ← e → e a roda do mouse.
- Sempre aparecem duas páginas. No celular, deite o aparelho ou use dois dedos para ampliar; com zoom, o dedo move a tela.
- As animações vêm ligadas, mesmo se o aparelho pedir menos movimento. Para desligar, toque na nota musical e desmarque "Animações do álbum".
- Para voltar à capa, use o botão "Voltar à capa" em qualquer página ou volte mais uma vez a partir da primeira.
- No fim, o botão "Fechar o álbum" volta as folhas e fecha a capa.

Para deixar a virada mais rápida ou mais lenta, mude `TEMPO_VIRADA` no `script.js`.

## Ao publicar mudanças

Se mudar `style.css`, `script.js` ou `player.js`, aumente o número depois de `?v=` nos três links do `index.html`. Assim, o navegador baixa os arquivos novos junto com a página.
