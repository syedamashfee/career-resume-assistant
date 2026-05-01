# CareerSpark AI

A portfolio-ready AI Career and Resume Assistant built with Next.js, Tailwind CSS, OpenAI, and the Vercel AI SDK.

## Project Structure

```text
career-resume-assistant/
|- app/
|  |- api/
|  |  |- chat/
|  |  |  |- route.ts
|  |- globals.css
|  |- layout.tsx
|  |- page.tsx
|- components/
|  |- chat-input.tsx
|  |- chat-message.tsx
|  |- chat-shell.tsx
|  |- chat-sidebar.tsx
|  |- prompt-chips.tsx
|  |- typing-indicator.tsx
|- lib/
|  |- assistant.ts
|  |- chat-storage.ts
|- public/
|- .env.example
|- package.json
```

## Features

- Modern dark-mode chat interface
- Streaming AI responses via the Vercel AI SDK
- Predefined career-focused prompt chips
- Resume upload and parsing for PDF, DOCX, TXT, and Markdown
- Browser-persisted chat history
- Loading and typing animation
- Copy response and clear chat actions
- Responsive layout for desktop and mobile

## Setup Guide

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file:

   ```bash
   cp .env.example .env.local
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Add your OpenAI API key to `.env.local`:

   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

   Optional model override:

   ```env
   OPENAI_MODEL=gpt-4.1-mini
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`.

## Deployment on Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Add the `OPENAI_API_KEY` environment variable in the Vercel project settings.
4. Deploy the app.
5. Confirm the `/api/chat` route streams responses correctly in production.

## Future Improvements

- Multi-conversation history with titled threads
- Markdown rendering for richer assistant output
- Authentication and database-backed persistence
- Rate limiting and observability for production usage
