# edUEPB.Metrics

Site do **edUEPB.Metrics**, projeto que reúne os indicadores acadêmicos do curso de Ciência da Computação da UEPB.

**Acesse:** https://eduepbmetrics.github.io

## O que você encontra

- **[Relatórios](https://datastudio.google.com/reporting/dd54e879-3dc9-4741-9274-2eb4fb9ff577):** gráficos interativos no Looker Studio.
- **[Documentação](https://eduepbmetrics.github.io/documentacao.html):** arquitetura, tecnologias e regras de cada indicador. Também disponível em [PDF](docs/documentacao-eduepb-metrics.pdf) e [Word](docs/documentacao-eduepb-metrics.docx).

## Tecnologias

HTML, CSS, JavaScript, [Bootstrap 5](https://getbootstrap.com/) e [Bootstrap Icons](https://icons.getbootstrap.com/), com hospedagem no GitHub Pages.

## Estrutura

```text
├── index.html          # Página inicial
├── documentacao.html   # Documentação para ler online
├── css/style.css       # Estilos
├── js/site.js          # Menu e índice
├── assets/             # Logo
└── docs/               # PDF, Word e figuras da documentação
```

## Como ver no computador

Baixe o repositório e abra o `index.html` no navegador. É preciso ter internet para carregar o Bootstrap, os ícones e a fonte.

## Como atualizar

Toda alteração enviada para a branch `main` é publicada automaticamente em alguns minutos.

- **Link dos relatórios:** aparece em mais de um lugar. Substitua todas as ocorrências em `index.html`, `documentacao.html` e neste README.
- **Documentação:** a página, o PDF e o Word são arquivos separados. Ao mudar um, atualize os outros.

## Equipe

- Ana Isabella Muniz Leite (gerente do projeto)
- Flávia Queiroz (desenvolvedora)
- João Victor de Araujo (desenvolvedor)
