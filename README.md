# Krikbuzz Live

## Run
Requires Node.js 22.13 or newer.

```sh
npm install
npm start
```

Open http://localhost:3000. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` before first start to create the admin account. Set a stable random `SECRET` so tokens stay valid across restarts. The demo match generates balls automatically unless `SIMULATOR_ENABLED=0`.

## Two-instance Redis setup
Set the same `REDIS_URL`, `SECRET`, and `DB_FILE` on both instances. Run exactly one instance with `SIMULATOR_ENABLED=1` (or omit it), and set `SIMULATOR_ENABLED=0` on the other. Put a load balancer in front of both instances with WebSocket support and sticky connections. Redis pub/sub forwards live events to fans connected to either instance.

## AI settings
Set `LLM_API_KEY`, `LLM_BASE_URL`, and `LLM_MODEL` for AI commentary, chat moderation, Ask the Match intent selection, and innings summaries. Without these settings, the app uses local fallback behavior for commentary, moderation and supported questions; innings summaries use three match-derived highlights.

SQLite stores users, balls, predictions, chat and summaries in `krikbuzz.db` (override with `DB_FILE`). Both instances need access to the same SQLite database file or shared database volume.
