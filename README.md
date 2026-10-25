# Online Business App (working name)

A web app (installable on phones) that helps beginners pick the right online
business for their budget and time, then follow a clear, step-by-step route to
a first real launch. "Stop consuming content. Start building."

Status: **Milestone 0, foundations.** See [docs/roadmap.md](docs/roadmap.md).

## Run it locally

Requires Node.js 22.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000.

## Checks

```bash
npm run lint         # code style rules
npm run typecheck    # TypeScript types
npm run format:check # formatting
npm test             # unit and component tests
npm run build        # production build
```

The same checks run automatically on GitHub for every pull request.

## Documentation

Start at [docs/README.md](docs/README.md).
