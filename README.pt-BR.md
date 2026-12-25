![Gabriel Takaki · Tech Lead no Grupo Único](./assets/gabriel-takaki.png)

[English](./README.md) · [LinkedIn ↗](https://www.linkedin.com/in/gabriel-felipe-takaki-/)

Sou **Tech Lead no Grupo Único**. Desenvolvo APIs de busca, integrações com ERPs e ferramentas desktop. Abaixo, mostro uma decisão técnica de um projeto de busca que desenvolvi em equipe.

## Busca de produtos · Por que a API retornou dois dos quatro itens?

Implementei busca textual e vetorial, ordenação de resultados e cruzamento por código de barras em um projeto com **Node.js e PostgreSQL**. Na consulta abaixo, um produto ficou de fora porque não apareceu na resposta do ERP. Outro tinha estoque zerado.

[![Ver por que quatro itens do catálogo viraram dois resultados. Execução gravada com dados fictícios.](https://raw.githubusercontent.com/Gabriel-takaki/catalog-search-case-study/main/media/flow-pt.png)](https://gabriel-takaki.github.io/catalog-search-case-study/?lang=pt)

[**Explorar as 10 consultas gravadas ↗**](https://gabriel-takaki.github.io/catalog-search-case-study/?lang=pt) · [Comparar grafia e volume](https://gabriel-takaki.github.io/catalog-search-case-study/?lang=pt&view=rank&case=1) · [Ler o estudo técnico](https://github.com/Gabriel-takaki/catalog-search-case-study/blob/main/README.pt-BR.md)

Os módulos originais rodaram localmente com produtos fictícios e um ERP simulado. A página do portfólio exibe resultados gravados da busca textual. A aplicação e seus dados continuam privados.

## Outros projetos

- **[Buddy](https://github.com/Gabriel-takaki/falaAiServer)** · Prática de inglês por voz. Separei a correção gramatical da síntese de áudio para que o aluno possa ler a explicação enquanto a resposta falada fica pronta. [Cliente Web Audio](https://github.com/Gabriel-takaki/buddyClient) · [Testes locais](https://github.com/Gabriel-takaki/falaAiServer/blob/main/test/conversation.test.cjs)
- **[Backup de atendimentos](./projetos/backup-de-atendimentos.md)** · Como usei um índice diário para localizar uma conversa sem descompactar todo o histórico. O estudo também mostra qual falha eu trataria primeiro.
