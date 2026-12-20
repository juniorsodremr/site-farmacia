# Site Farmácia Super Fácil — Rocha (pacote para repositório Git)

Pacote pronto para substituir a origem atual da aplicação `site-farmacia` no Coolify.

## Por que este pacote existe

Hoje a aplicação `site-farmacia` no Coolify usa um Dockerfile de 4 linhas que baixa o
`index.html` de um link temporário do Muse:

    ADD https://muse.ai/files/.../index.html /usr/share/nginx/html/index.html

Esse link **expira em 20/12/2026 às 21:46 UTC (18:46 no horário de Brasília)**.
Depois disso, qualquer redeploy da aplicação falha e o site pode cair.
**Não fazer redeploy da aplicação atual depois desse horário sem trocar a origem antes.**

Com este pacote em um repositório Git, o site passa a ser montado dos arquivos do
repositório e não depende mais de link temporário nenhum.

## Conteúdo

- `index.html` — o site completo e atual (759.355 bytes), idêntico byte a byte ao
  que está no ar em https://site-farmacia.85.31.231.58.sslip.io
  (título "Drogaria Super Fácil — Rocha, São Gonçalo";
  SERVIDOR_CLIENTE = "https://area-cliente.85.31.231.58.sslip.io").
  Conferido em 19/12/2026 servindo a página localmente.
- `Dockerfile` — 3 linhas: nginx:alpine, copia o index.html, porta 80.

## Como usar (quando o Junior decidir)

1. Criar um repositório no GitHub (pode ser privado) e subir estes 3 arquivos
   (index.html, Dockerfile, README.md) na raiz do repositório.
2. No Coolify, na aplicação `site-farmacia` (projeto Sites Farmacias / production):
   trocar a origem para esse repositório Git, mantendo:
   - domínio: https://site-farmacia.85.31.231.58.sslip.io
   - porta exposta: 80
   - build pack: Dockerfile
3. Fazer o deploy e conferir o site abrindo o endereço acima
   (catálogo do Rocha carregando, categorias e preços visíveis).

## Observações

- O catálogo, preços e estoque NÃO estão neste pacote: o site lê tudo ao vivo
  da API do FarmaERP. Este pacote só fixa a página em si.
- A Área do cliente depende da aplicação `area-cliente` (variáveis secretas +
  redeploy), que é um assunto separado.
- Enquanto a troca não é feita, o site atual segue no ar normalmente —
  só não pode ser redeployado depois de 20/12/2026 18:46 (Brasília).
