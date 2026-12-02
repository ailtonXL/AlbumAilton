# Álbum do Ailton

Álbum de fotos em HTML, CSS e JS puros. A capa abre em 3D e as páginas se desdobram para o lado, como um álbum sanfona. As fotos vão sendo coladas na página conforme você rola.

## Como abrir

Abra o `index.html` no navegador. Não precisa instalar nada.

## Como trocar as fotos

1. Coloque suas fotos na pasta `fotos/`.
2. No `script.js`, edite a lista `PAGINAS`:

```js
{ layout: "one", fotos: [{ src: "fotos/praia.jpg", legenda: "domingo na praia", r: -1.5 }] }
```

Layouts disponíveis: `one` (1 foto), `pair` (2 fotos em pé, lado a lado), `two` (2 fotos deitadas), `trio` (3 fotos) e `note` (recado escrito à mão, com ou sem foto).
`r` é a inclinação da foto em graus. `pos` escolhe que parte da foto aparece quando ela é cortada (ex.: `"50% 30%"` mostra mais a parte de cima).

Dica: fotos com cerca de 1000 a 1300 px no lado maior carregam rápido e ficam nítidas.

## Navegação

- Rolar para baixo (ou de lado no trackpad) folheia as páginas.
- No celular, deslize para o lado para virar uma página por vez. Rolar para baixo também funciona e para sempre numa página inteira.
- As setas ← e → do teclado avançam uma página.
- No fim, o botão "Fechar o álbum" volta ao início e fecha a capa.
