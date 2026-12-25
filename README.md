![Gabriel Takaki · Tech Lead at Grupo Único](./assets/gabriel-takaki.png)

[Português](./README.pt-BR.md) · [LinkedIn ↗](https://www.linkedin.com/in/gabriel-felipe-takaki-/)

I’m a **Tech Lead at Grupo Único** working on product search, ERP integrations and customer support software. My personal project, CarScan, explores how to compare signals from the same vehicle over time.

## CarScan · When should we compare two sessions?

I built a **Python and FastAPI** prototype that decodes OBD-II responses, records operating conditions and shows the readings behind each alert. In one test, I replayed the same 40 readings and changed only the A/C setting in the session metadata. The API declined the comparison.

[![Two synthetic LTFT series. In the drift session, the mean rose 11.32 percentage points between the first and last windows.](./assets/carscan-en.png)](https://gabriel-takaki.github.io/Gabriel-takaki/?lang=en)

[**Explore the sessions ↗**](https://gabriel-takaki.github.io/Gabriel-takaki/?lang=en) · [CarScan source](https://github.com/Gabriel-takaki/carscan-vigia) · [Condition rules](https://github.com/Gabriel-takaki/carscan-vigia/blob/main/apps/api/carscan/condition.py) · [Tests](https://github.com/Gabriel-takaki/carscan-vigia/tree/main/apps/api/tests)

The portfolio viewer replays local v0.2 runs with synthetic readings. Real-vehicle validation is still ahead.

## Product search · Why did four matches turn into two?

On a team project, I implemented text and vector search, ranking and barcode matching with an ERP in **Node.js and PostgreSQL**. In the recorded search for “sabonete” (soap), one product had zero stock and another had no matching ERP record. Only two made it into the API response.

[**Explore the 10 recorded queries ↗**](https://gabriel-takaki.github.io/catalog-search-case-study/?lang=en) · [Compare a typo and a size change](https://gabriel-takaki.github.io/catalog-search-case-study/?lang=en&view=rank&case=1) · [Read the engineering case](https://github.com/Gabriel-takaki/catalog-search-case-study)

The original text search modules ran locally with fictional products and a mock ERP. The application and operational data remain private.

## Other engineering work

- **[Buddy](https://github.com/Gabriel-takaki/falaAiServer)** · A spoken English practice app. I separated grammar feedback from speech synthesis so a learner can read a correction while the audio is still rendering. [Web Audio client](https://github.com/Gabriel-takaki/buddyClient) · [Offline tests](https://github.com/Gabriel-takaki/falaAiServer/blob/main/test/conversation.test.cjs)
- **[Desktop archive](./projetos/desktop-archive.md)** · How I used a daily index to let a support team find one conversation without unpacking an entire archive. Includes the failure case I’d address first.
