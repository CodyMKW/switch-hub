# Switch Hub bot (Discord commands)

`/hub stats` and `/hub friends` from any Discord chat, answered by your open Switch Hub tab.

```
Discord --/hub stats--> Worker --(waiting in KV)--> your open Hub tab (asks every 4 seconds)
Discord <--answer------ Worker <--answer----------- your open Hub tab
```

- **Only works while Switch Hub is open** (in a browser tab, with Discord commands linked in Settings). Otherwise the bot says Hub isn't open.
- Answers are counts and friend names only. Never game names, captions or messages.
- The Worker stores a few short-lived keys (a pairing code, a device token and "Hub is open"). No screenshots or messages. See the comment at the top of `worker.js`.
- Commands: `/hub link`, `/hub unlink` (private to you), and `/hub stats`, `/hub friends`, `/hub latest`, `/hub today`, `/hub year`, `/hub ping` (everyone in the chat sees the answer).
- It can take a few seconds to answer (Hub asks every 4 seconds, and Cloudflare KV can take a moment to spread). If the tab is in the background, browsers slow it down, so it can take up to a minute.

## Setup with the terminal (Wrangler)

Needs Node.js. Run these in the `bot/` folder of this repo:

```sh
cd bot
npx wrangler login
npx wrangler kv namespace create HUB_KV        # prints an id; paste it into wrangler.toml (id = "...")
npx wrangler secret put DISCORD_PUBLIC_KEY     # Developer Portal > General Information > Public Key
npx wrangler secret put BOT_TOKEN              # Developer Portal > Bot > Reset Token
npx wrangler secret put REGISTER_KEY           # any long random text you make up
npx wrangler deploy
```

(Secrets can be added before the first deploy; Wrangler may ask to create the Worker. Say yes.) Then do **step 2 and 3** below (Discord Developer Portal, then `/register` and install).

## Setup in the browser dashboards instead (no terminal)

**1. Cloudflare dashboard**
1. **Storage & databases > KV > Create** a namespace called `switchhub-bot`.
2. **Workers & Pages > Create > Hello World**, name it `switchhub-bot`, **Deploy**, then **Edit code**, replace everything with the contents of `bot/worker.js`, **Deploy**.
3. Worker **Settings > Bindings > Add > KV namespace**: variable name `HUB_KV`, pick `switchhub-bot`.
4. Worker **Settings > Variables and Secrets > Add**:
   - `DISCORD_PUBLIC_KEY` (Text): Discord Developer Portal > your app > General Information > Public Key
   - `DISCORD_APP_ID` (Text): the Application ID on the same page
   - `BOT_TOKEN` (Secret): Developer Portal > Bot > Reset Token
   - `REGISTER_KEY` (Secret): any long random text you make up

**2. Discord Developer Portal** (your Switch Hub application)
1. **General Information > Interactions Endpoint URL**: `https://switchhub-bot.codymkw.workers.dev` and Save (Discord checks it works; the Worker must be deployed with the public key first).
2. **Installation**: tick **User Install**, make sure the install link is on, and add the `applications.commands` scope.

**3. Add the command and install it**
1. Open `https://switchhub-bot.codymkw.workers.dev/register?key=YOUR_REGISTER_KEY` once. It should say `Discord said 200`.
2. Open the app's install link (Installation page) and choose **Add to my apps**.
3. In Discord: `/hub link`, then type the code into Switch Hub > Settings > Discord commands > **Link**. Try `/hub stats`.

`/hub unlink` removes the link completely. Switch Hub's **Stop answering** button only stops this browser from answering.

## Optional extras

- `/hub year year:2018` shows that year (default: this year)
- `/hub today month:3 day:4` shows that date across all years (default: today, past years only)
- `/hub random type:video` and `/hub latest type:video` (or `photo`) limit it to one kind

After updating the Worker, open the `/register?key=...` link again so Discord learns the new options.
