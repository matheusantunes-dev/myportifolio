# Portfólio Profissional em React + TSX

Este projeto foi reconstruído para um formato de portfólio premium em React.

## Como executar

Como o ambiente pode bloquear `npm install`, esta versão também funciona sem build local:

1. Sirva a pasta com um servidor HTTP simples:

```bash
python -m http.server 4173
```

2. Acesse:

```text
http://localhost:4173
```

## Observação técnica

- Interface em React com arquivos TSX (`src/App.tsx` e `src/main.tsx`).
- Transpilação no navegador via Babel Standalone (CDN), evitando tela branca quando o build local não está disponível.
