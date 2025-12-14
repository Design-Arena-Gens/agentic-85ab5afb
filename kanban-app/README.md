# Flowlane Kanban

A modern kanban board built with Next.js 14, Tailwind, and `@dnd-kit`. Organize work into columns, filter by priority, inspect cards, and persist progress locally with automatic storage.

## Features

- Drag & drop tasks across columns with smooth animations.
- Inline task composer with priority, assignee, tags, and due date.
- Rich task inspector for editing details or deleting cards.
- Fast search and priority filters to focus on what matters.
- Local storage persistence plus one-click board reset.

## Development

1. Install dependencies

   ```bash
   npm install
   ```

2. Run the dev server

   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000) to use the board.

3. Build for production

   ```bash
   npm run build
   npm run start
   ```

## Deployment

The app is optimized for Vercel. To deploy:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-85ab5afb
```

Once deployed, verify with:

```bash
curl https://agentic-85ab5afb.vercel.app
```

## Tech Stack

- [Next.js 14 App Router](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [@dnd-kit](https://dndkit.com/) for drag & drop
- Local storage state persistence
