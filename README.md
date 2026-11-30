# Álbum do Ailton

Álbum de fotos em HTML, CSS e JS puros. A capa abre em 3D e as páginas se desdobram para o lado, como um álbum sanfona. As fotos vão sendo coladas na página conforme você rola.

## Como abrir

Abra o `index.html` no navegador. Não precisa instalar nada.

## Como trocar as fotos

1. Coloque suas fotos numa pasta `fotos/`.
2. No `script.js`, edite a lista `PAGINAS`:

```js
{ layout: "one", fotos: [{ src: "fotos/praia.jpg", legenda: "domingo na praia", r: -1.5 }] }
```

Layouts disponíveis: `one` (1 foto), `two` (2 fotos), `trio` (3 fotos) e `note` (recado escrito à mão + 1 foto).
`r` é a inclinação da foto em graus.

## Navegação

- Rolar para baixo (ou de lado no trackpad) folheia as páginas.
- No celular, deslize para o lado para virar uma página por vez. Rolar para baixo também funciona e para sempre numa página inteira.
- As setas ← e → do teclado avançam uma página.
- No fim, o botão "Fechar o álbum" volta ao início e fecha a capa.
