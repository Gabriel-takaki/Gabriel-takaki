![Gabriel Takaki · Tech Lead no Grupo Único](./assets/gabriel-takaki.png)

[English](./README.md) · [LinkedIn ↗](https://www.linkedin.com/in/gabriel-felipe-takaki-/)

Sou **Tech Lead no Grupo Único**. Trabalho com busca de produtos, integrações com ERPs e software de atendimento. No meu projeto pessoal CarScan, estudo como comparar sinais do mesmo veículo ao longo do tempo.

## CarScan · Quando vale a pena comparar duas sessões?

Desenvolvi um protótipo em **Python e FastAPI** que decodifica respostas OBD-II, registra as condições de cada sessão e mostra quais leituras motivaram um alerta. Um teste simples explica a ideia. Reenviei as mesmas 40 leituras mudando apenas o estado informado do ar-condicionado. A API recusou a comparação.

[![Duas séries sintéticas de LTFT. A média da sessão de tendência subiu 11,32 pontos percentuais entre as janelas inicial e final.](./assets/carscan-pt.png)](https://gabriel-takaki.github.io/Gabriel-takaki/?lang=pt)

[**Explorar as sessões ↗**](https://gabriel-takaki.github.io/Gabriel-takaki/?lang=pt) · [Código do CarScan](https://github.com/Gabriel-takaki/carscan-vigia) · [Regras de análise](https://github.com/Gabriel-takaki/carscan-vigia/blob/main/apps/api/carscan/condition.py) · [Testes](https://github.com/Gabriel-takaki/carscan-vigia/tree/main/apps/api/tests)

A visualização do portfólio reproduz execuções locais da v0.2 com dados sintéticos. A validação em veículo real segue em aberto.

## Busca de produtos · Por que quatro itens viraram dois?

Em um projeto de equipe, implementei busca textual e vetorial, ordenação de resultados e cruzamento com o ERP pelo código de barras em **Node.js e PostgreSQL**. Na busca por “sabonete”, um produto ficou fora da resposta por falta de estoque e outro por não ter registro correspondente no ERP.

[**Explorar as 10 consultas ↗**](https://gabriel-takaki.github.io/catalog-search-case-study/?lang=pt) · [Comparar grafia e volume](https://gabriel-takaki.github.io/catalog-search-case-study/?lang=pt&view=rank&case=1) · [Estudo técnico](https://github.com/Gabriel-takaki/catalog-search-case-study/blob/main/README.pt-BR.md)

Os módulos originais de busca textual rodaram localmente com catálogo fictício e ERP simulado. O código da aplicação e os dados operacionais permanecem privados.

## Outros projetos

- **[Buddy](https://github.com/Gabriel-takaki/falaAiServer)** · Prática de inglês por voz. Separei a correção gramatical da síntese de áudio para que o aluno possa ler a explicação enquanto a resposta falada fica pronta. [Cliente Web Audio](https://github.com/Gabriel-takaki/buddyClient) · [Testes locais](https://github.com/Gabriel-takaki/falaAiServer/blob/main/test/conversation.test.cjs)
- **[Backup de atendimentos](./projetos/backup-de-atendimentos.md)** · Como usei um índice diário para localizar uma conversa sem descompactar todo o histórico. O estudo também mostra qual falha eu trataria primeiro.
