# Mobilita – passport upload for Erasmus+

## Installation and running

Requires Node.js 22.

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Video

https://www.youtube.com/watch?v=2Q6YJfosKck

## Reflection

Both scenarios work: uploading a PDF passport and handling a file in a wrong format. Main changes against the digital prototype: real file upload with drag and drop, working support form and a layout for phone and tablet. I designed the document list only as a desktop table. On a phone the "Open" button was hidden, so the main scenario could not start. I changed it to cards on small screens.

## Declaration of generative AI use

**AI used:** Yes.

**Tools:** Figma Make, Codex/ChatGPT (OpenAI), Claude (Anthropic)

**Purposes:** Figma Make generated the first version of the React code from my design. Claude helped me with code changes. Codex/ChatGPT helped me with formulating and translating texts. I checked the code, tested both scenarios in the browser and adapted everything to my project.

**Critical assessment:** Figma Make generated a fake file picker with two fixed files and some support buttons that looked clickable but did nothing. I did not keep this, because it did not feel like a real app and users could get confused. I replaced it with a real file upload with drag and drop and a working contact form.
