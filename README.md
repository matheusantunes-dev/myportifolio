# Portfólio Profissional em React + TSX

Este portfólio foi ajustado para evitar tela branca em hospedagens que servem `.tsx` com MIME incorreto (`application/octet-stream`).

## Como executar

```bash
python -m http.server 4173
```

Acesse: `http://localhost:4173`

## Como o fix funciona

- Mantém React + TSX (JSX tipado) no front-end.
- Evita carregar arquivos `.tsx` como `src` de `<script>` (origem do erro de MIME em alguns servidores).
- Usa Babel Standalone para transpilar o TSX inline no navegador, eliminando o erro de module script.
