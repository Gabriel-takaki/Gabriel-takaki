[← Gabriel Takaki](https://github.com/Gabriel-takaki) · [Português](./backup-de-atendimentos.md)

# Finding one conversation in a local archive

A support team needs a conversation from Tuesday and the file attached to it. Opening every compressed backup to locate a single attachment makes the archive harder to use as the team handles more conversations.

I split the workflow into **finding a record** and **opening its contents**. Angular presents the day's records. The Electron main process handles API calls, file access and extraction.

| User action | Work done |
| --- | --- |
| Pick a date | Read one daily CSV index. |
| Open conversation A17 | Use the date and ID to locate the corresponding ZIP file. |
| Open an attachment | Read the selected file from the archive. |
| Export | Return the daily CSV or a conversation package with a PDF transcript. |

## The failure I would test first

The index is easy to inspect in a spreadsheet. Grouping each conversation with its attachments also keeps individual exports straightforward. There is a cost to keeping two files in sync.

If the app stops after updating the index but before the ZIP is complete, a person can see a record they cannot open. I would test that interruption first. On restart, the app should flag the missing content and retry the export without duplicating the index entry.

I would also measure how long it takes to load a busy day and search across several dates. If cross-date searches became common, I would evaluate SQLite for the local index while preserving CSV for export.

This is a design note about a private project. The example uses a fictional record and omits customer data and infrastructure details.
