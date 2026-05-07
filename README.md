# Figma AI Agent

A Next.js 16 / React 19 app that demonstrates Figma and AI integration through server-side helpers.

This project includes:

- a client page in `app/page.tsx`
- a server API route in `app/api/figma/route.ts`
- a Figma API wrapper in `app/lib/figma.ts`
- an Ollama code generation helper in `app/lib/olama.ts`
- shared constants in `app/lib/constant.ts`
- an OpenAI client helper in `app/lib/openapi.ts`

## Features

- Fetch Figma file data using a server-side helper
- Call a local Ollama service to generate code from a prompt
- Keep API key handling on the server side
- Display response data in a client-side text area

## Project Structure

- `app/page.tsx` — client UI with a button and textarea
- `app/api/figma/route.ts` — server route that currently uses `generateCode()` from `app/lib/olama.ts`
- `app/lib/figma.ts` — Figma API client using `axios`
- `app/lib/olama.ts` — Ollama request helper for local code generation
- `app/lib/openapi.ts` — OpenAI client helper using the shared constant file
- `app/lib/constant.ts` — environment / API constants

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create or update `env.local` if you want to use environment variables instead of hard-coded constants.

3. Run the development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`

## Environment and Constants

Currently the project uses `app/lib/constant.ts` to store keys and endpoints.

```ts
export const OPENAI_API_KEY = "...";
export const FIGMA_API = "https://api.figma.com/v1/files";
export const FIGMA_API_KEY = "...";
export const FIGMA_FILE_KEY = "...";
```

> Note: storing API keys in source files is not secure. For production, move secrets to `env.local` and load them on the server side.

## How the API route works

`app/api/figma/route.ts` currently does this:

- receives a GET request
- calls `generateCode(systemPrompt, userPrompt)` from `app/lib/olama.ts`
- returns generated code in JSON

That means the current app flow is oriented around local Ollama code generation rather than direct Figma file rendering.

## Using Figma helper

The Figma helper in `app/lib/figma.ts` can fetch Figma file data with:

```ts
const response = await axios.get(`${Constant.FIGMA_API}/${Constant.FIGMA_FILE_KEY}`, {
  headers: { "X-Figma-Token": Constant.FIGMA_API_KEY },
});
```

To use it safely, call it from a server route or server component and avoid exposing `process.env` values in client files.

## Dependencies

- `next` 16.2.5
- `react` 19.2.4
- `react-dom` 19.2.4
- `axios`
- `openai`
- `ollama`
- `zod`
- `tailwindcss` 4

## Scripts

- `npm run dev` — start development server
- `npm run build` — build production output
- `npm run start` — run built production server
- `npm run lint` — run ESLint

## Notes

- Make sure any code that uses API keys runs on the server side only.
- If you want `page.tsx` to call `getFigmaFile()`, do it through a server API route, not directly from a client component.
- If you use Ollama, ensure the local service is running on `http://localhost:11434/api/generate`.

## Recommended improvements

- Move secrets from `app/lib/constant.ts` to `env.local`
- Add error handling for missing keys
- Wire `app/api/figma/route.ts` to actually use `app/lib/figma.ts` if you want direct Figma data
- Add UI state management in `app/page.tsx` for loading/errors
