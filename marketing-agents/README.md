# Autonomous Marketing Agents (Node.js)

This directory contains a proof-of-concept Node.js implementation of two autonomous marketing agents:

- **SEO Agent** – performs simple keyword research, generates meta tags and content suggestions.
- **Ads Agent** – produces sample ad copy and demonstrates how budgets could be adjusted.

Agents communicate through RabbitMQ and execute on daily schedules via `node-cron`. All services use free or
freemium tiers where possible and are disabled automatically when credentials are not present.

## Setup

1. **Install dependencies**

   ```bash
   cd marketing-agents
   npm install
   ```

2. **Configure environment**

   Copy `.env.example` to `.env` and fill in any available credentials:

   ```bash
   cp .env.example .env
   # edit .env
   ```

   None of the keys are required; the agents gracefully skip tasks that lack configuration.

3. **Run in dry‑run mode** (no external connections):

   ```bash
   npm test
   ```

4. **Start the agents** (requires RabbitMQ and any desired APIs):

   ```bash
   npm start
   ```

## Project Structure

```
marketing-agents/
├── agents/
│   ├── adsAgent.js     # Advertising automation logic
│   └── seoAgent.js     # SEO automation logic
├── messageQueue.js     # RabbitMQ wrapper
├── db.js               # Optional MongoDB helper (unused if no URI)
├── index.js            # Main entry point, schedules tasks
├── package.json        # Node.js dependencies and scripts
├── .env.example        # Example configuration
└── README.md
```

The current implementation uses placeholders and extensive comments so it can serve as a starting point for
customisation. Real integrations with external APIs should replace the stubbed sections when credentials are
available.

