![Gabriel Takaki · Tech Lead at Grupo Único](./assets/gabriel-takaki.png)

[Português](./README.pt-BR.md) · [LinkedIn ↗](https://www.linkedin.com/in/gabriel-felipe-takaki-/)

I’m a **Tech Lead at Grupo Único**. My work spans search APIs, ERP integrations and desktop tools. Here’s one decision behind a product search API I worked on with a team.

## Product search · Why did four matches turn into two?

I implemented text and vector search, ranking and barcode matching in a **Node.js and PostgreSQL** project. In the recorded example below, one product has no matching ERP record. A second has zero stock. Both disappear from the response for different reasons.

[![See why four catalog matches produce two results. Recorded run with fictional data.](https://raw.githubusercontent.com/Gabriel-takaki/catalog-search-case-study/main/media/flow-en.png)](https://gabriel-takaki.github.io/catalog-search-case-study/?lang=en)

[**Explore the 10 recorded queries ↗**](https://gabriel-takaki.github.io/catalog-search-case-study/?lang=en) · [Compare a typo and a size change](https://gabriel-takaki.github.io/catalog-search-case-study/?lang=en&view=rank&case=1) · [Read the engineering case](https://github.com/Gabriel-takaki/catalog-search-case-study)

The original modules ran locally with fictional products and a mock ERP. This portfolio page shows recorded text search results. The application and its data remain private.

## Other engineering work

- **[Buddy](https://github.com/Gabriel-takaki/falaAiServer)** · A spoken English practice app. I separated grammar feedback from speech synthesis so a learner can read a correction while the audio is still rendering. [Web Audio client](https://github.com/Gabriel-takaki/buddyClient) · [Offline tests](https://github.com/Gabriel-takaki/falaAiServer/blob/main/test/conversation.test.cjs)
- **[Desktop archive](./projetos/desktop-archive.md)** · How I used a daily index to let a support team find one conversation without unpacking an entire archive. Includes the failure case I’d address first.
