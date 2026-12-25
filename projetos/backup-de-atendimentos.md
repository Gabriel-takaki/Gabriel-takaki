[← Perfil de Gabriel Takaki](https://github.com/Gabriel-takaki)

# Como recuperar um atendimento sem abrir todos os backups?

Uma equipe guarda cópias locais de conversas e anexos. Quando alguém precisa consultar uma conversa de uma data específica, percorrer todos os arquivos compactados torna a busca mais trabalhosa.

No aplicativo desktop, separei a **consulta ao histórico** da **leitura do conteúdo**. A interface em Angular apresenta os registros do dia. O processo principal do Electron cuida da comunicação com a API, do sistema de arquivos e da abertura dos arquivos compactados.

## O caminho de uma consulta

Imagine que você precisa recuperar a conversa A17 de uma terça-feira. Os dados abaixo são fictícios.

| Operação | O que acontece |
| --- | --- |
| Selecionar a data | O aplicativo lê o índice CSV daquele dia e monta a lista de atendimentos. |
| Escolher A17 | A data e o identificador localizam o arquivo ZIP da conversa. |
| Abrir uma mídia | O aplicativo busca o anexo dentro do arquivo selecionado. |
| Exportar | A pessoa pode obter a listagem em CSV ou o pacote do atendimento com a conversa em PDF. |

A listagem diária exige a leitura de um índice. O conteúdo de cada conversa permanece compactado até que a pessoa precise consultá-lo.

## Por que separar o índice dos arquivos?

O CSV facilita a inspeção e a exportação para planilhas. Um ZIP por atendimento mantém a conversa e os anexos juntos. Essa decisão também cria uma responsabilidade de manutenção. Se a gravação for interrompida, um registro no índice pode ficar sem o arquivo correspondente.

Para uma próxima versão, eu priorizaria três verificações antes de ampliar o volume de dados.

- **Recuperação após falha.** Interromper a gravação entre o índice e o arquivo, reiniciar o aplicativo e conferir se ele identifica a inconsistência.
- **Reprocessamento.** Importar o mesmo atendimento duas vezes e verificar se a lista continua com uma única entrada válida.
- **Tempo de consulta.** Medir a abertura de um dia movimentado e a busca entre datas. Se as consultas passarem a cruzar muitos dias, avaliar um índice local em SQLite e manter o CSV como formato de exportação.

Este estudo descreve as decisões de um projeto privado. Os exemplos omitem dados de clientes, código interno e detalhes de infraestrutura.
