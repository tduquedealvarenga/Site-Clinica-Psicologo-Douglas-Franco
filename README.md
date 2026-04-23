# Site Clínica Psicólogo Douglas Franco

Landing page estática para atendimento psicológico online de Douglas Franco.

O projeto foi criado para apresentar o serviço com clareza, reforçar confiança e conduzir visitantes para uma primeira conversa pelo WhatsApp.

## O Que Está Incluso

- Landing page responsiva em `index.html`.
- Estilos e componentes em `styles.css`.
- Interações de menu e acessibilidade em `script.js`.
- Assets finais de publicação em `assets/site/`.
- Cartão digital 9:16 em `cartao-integrativo-mobile.html`.
- PDF comercial para compartilhamento em `dist/Douglas Franco - Atendimento Psicologico Online.pdf`.

## Como Abrir

Abra o arquivo `index.html` diretamente no navegador.

O site não depende de build, servidor local ou instalação de pacotes.

## Cartão Digital

O PDF final foi pensado para compartilhamento em celular e WhatsApp:

`dist/Douglas Franco - Atendimento Psicologico Online.pdf`

Se alterar o HTML do cartão, gere novamente o PDF a partir de:

`cartao-integrativo-mobile.html`

## Publicação

Antes de publicar com domínio próprio:

- Trocar `og:image` e `twitter:image` por URLs absolutas.
- Enviar os arquivos da raiz, a pasta `assets/site/` e a pasta `dist/`.
- Manter `assets/archive/` fora da publicação; ela guarda apenas materiais brutos e testes.

## Manutenção

- Imagens finais devem ficar em `assets/site/`.
- Imagens brutas ou alternativas devem ficar em `assets/archive/`.
- Ao trocar imagens no HTML, manter `width`, `height`, `loading` e `decoding` quando forem imagens de conteúdo.
- O CTA principal deve continuar apontando para o WhatsApp.
