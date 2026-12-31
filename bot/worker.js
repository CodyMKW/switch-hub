// Switch Hub bot: a Cloudflare Worker that lets you run /hub commands from Discord (DMs, servers, anywhere)
// and answers them from your open Switch Hub tab.
//
// How it works (no terminal needed, everything is pasted into the Cloudflare dashboard):
//   Discord  --/hub stats-->  this Worker  --queue (KV)-->  your open Hub tab (asks every few seconds)
//   Discord  <--answer--------  this Worker  <--answer------  your open Hub tab
//
// Setup is in bot/README.md. Settings this Worker needs (Workers > switchhub-bot > Settings):
//   Variables and Secrets:  DISCORD_PUBLIC_KEY, BOT_TOKEN (secret), REGISTER_KEY (secret); DISCORD_APP_ID is optional (defaults to Switch Hub's app)
//   Bindings:               KV namespace, variable name HUB_KV
//
// What it stores (all in KV, all short-lived except the device link):
//   pair:<code>  who a pairing code belongs to        (10 minutes)
//   dev:<token>  device link: token -> Discord user id (until you /hub unlink)
//   u:<user>     the token for that user               (until you /hub unlink)
//   seen:<user>  "Hub is open" marker                  (2.5 minutes, refreshed by the open tab)
//   q:<user>     commands waiting for the tab          (2 minutes)
//   c:<id>       the Discord reply address of a command (15 minutes)
// It never stores screenshots, captions, game names or messages. Answers are only passed through to Discord.
// The one exception to "nothing is uploaded": commands that show a screenshot (random, latest, today, year, stats) send that one picture
// through this Worker to Discord (never stored).

const DEFAULT_APP_ID = '1565522897882316900';             // the Switch Hub Discord application (used if DISCORD_APP_ID is not set)
const appId = (env) => String(env.DISCORD_APP_ID || DEFAULT_APP_ID);
const ALLOWED_ORIGINS = ['https://codymkw.github.io', 'http://localhost:8765', 'http://127.0.0.1:8765'];
const COMMANDS = new Set(['stats', 'friends', 'latest', 'today', 'year', 'ping', 'random']);          // answered by the open Hub tab
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';     // no 0/O/1/I

const json = (obj, status, extra) => new Response(JSON.stringify(obj), { status: status || 200, headers: { 'content-type': 'application/json', ...(extra || {}) } });
const hex = (u8) => Array.from(u8, b => b.toString(16).padStart(2, '0')).join('');
const unhex = (s) => { const out = new Uint8Array(s.length / 2); for (let i = 0; i < out.length; i++) out[i] = parseInt(s.substr(i * 2, 2), 16); return out; };
const rand = (n) => crypto.getRandomValues(new Uint8Array(n));

function cors(req) {
    const o = req.headers.get('Origin');
    return o && ALLOWED_ORIGINS.includes(o) ? { 'access-control-allow-origin': o, 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-max-age': '86400', vary: 'Origin' } : {};
}

async function verifyDiscord(req, body, publicKeyHex) {
    const sig = req.headers.get('X-Signature-Ed25519'), ts = req.headers.get('X-Signature-Timestamp');
    if (!sig || !ts || !/^[0-9a-f]{128}$/i.test(sig) || !/^[0-9a-f]{64}$/i.test(publicKeyHex || '')) return false;
    const data = new TextEncoder().encode(ts + body);
    for (const alg of [{ name: 'Ed25519' }, { name: 'NODE-ED25519', namedCurve: 'NODE-ED25519' }]) {
        try {
            const key = await crypto.subtle.importKey('raw', unhex(publicKeyHex), alg, false, ['verify']);
            return await crypto.subtle.verify(alg.name, key, unhex(sig), data);
        } catch (e) { /* try the next name */ }
    }
    return false;
}

// Only the parts of an embed that Hub is allowed to send, trimmed to Discord's limits.
function cleanEmbed(e) {
    if (!e || typeof e !== 'object') return null;
    const t = (v, n) => String(v == null ? '' : v).slice(0, n);
    const out = {};
    if (e.title) out.title = t(e.title, 256);
    if (e.description) out.description = t(e.description, 2000);
    if (Number.isInteger(e.color) && e.color >= 0 && e.color <= 0xffffff) out.color = e.color;
    if (Array.isArray(e.fields)) out.fields = e.fields.slice(0, 10).map(f => ({ name: t(f && f.name, 64) || '\u200b', value: t(f && f.value, 300) || '\u200b', inline: !!(f && f.inline) }));
    if (e.footer && e.footer.text) out.footer = { text: t(e.footer.text, 100) };
    if (e.image === 'attachment') out.image = { url: 'attachment://switch-hub.jpg' };
    else if (e.thumbnail === 'attachment') out.thumbnail = { url: 'attachment://switch-hub.jpg' };
    return Object.keys(out).length ? out : null;
}
async function editOriginal(env, token, payload, file) {
    const url = 'https://discord.com/api/v10/webhooks/' + appId(env) + '/' + token + '/messages/@original';
    if (file) {
        const fd = new FormData();
        fd.append('payload_json', JSON.stringify({ ...payload, attachments: [{ id: 0, filename: 'switch-hub.jpg' }] }));
        fd.append('files[0]', file, 'switch-hub.jpg');
        return fetch(url, { method: 'PATCH', body: fd });
    }
    return fetch(url, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
}
// If the tab never answers, don't leave Discord on "thinking..." forever.
async function timeoutIfUnanswered(env, token) {
    await new Promise(r => setTimeout(r, 25000));
    try {
        const g = await fetch('https://discord.com/api/v10/webhooks/' + appId(env) + '/' + token + '/messages/@original');
        if (g.ok) { const m = await g.json(); if ((m.content && m.content.length) || (m.embeds && m.embeds.length) || (m.attachments && m.attachments.length)) return; }
    } catch (e) {}
    await editOriginal(env, token, { content: '⚠️ Switch Hub did not answer in time. Is it still open in your browser?', allowed_mentions: { parse: [] } });
}

// The optional extras a command may carry (like year:2018). Only these known names and ranges ever reach Hub.
function cleanOpts(list) {
    const o = {};
    for (const x of Array.isArray(list) ? list : []) {
        if (!x || typeof x.name !== 'string') continue; const v = x.value;
        if (x.name === 'year' && Number.isInteger(v) && v >= 1990 && v <= 2100) o.year = v;
        else if (x.name === 'month' && Number.isInteger(v) && v >= 1 && v <= 12) o.month = v;
        else if (x.name === 'day' && Number.isInteger(v) && v >= 1 && v <= 31) o.day = v;
        else if (x.name === 'type' && (v === 'photo' || v === 'video')) o.type = v;
    }
    return o;
}

const reply = (content, ephemeral) => json({ type: 4, data: { content, flags: ephemeral === false ? 0 : 64, allowed_mentions: { parse: [] } } });

async function handleInteraction(inter, env, ctx) {
    if (inter.type === 1) return json({ type: 1 });                       // Discord's PING
    if (inter.type !== 2 || !inter.data || inter.data.name !== 'hub') return reply('Unknown command.');
    const userId = (inter.user || (inter.member && inter.member.user) || {}).id;
    if (!userId) return reply('I could not tell who you are.');
    const sub = inter.data.options && inter.data.options[0] && inter.data.options[0].name;

    if (sub === 'link') {
        let code = ''; const r = rand(6); for (const b of r) code += ALPHABET[b % ALPHABET.length];
        await env.HUB_KV.put('pair:' + code, userId, { expirationTtl: 600 });
        return reply('Your Switch Hub code is **' + code + '**.\nIn Switch Hub open **Settings > Discord commands**, type it in and press **Link**. It works for 10 minutes.');
    }
    if (sub === 'unlink') {
        const tok = await env.HUB_KV.get('u:' + userId);
        if (tok) { await env.HUB_KV.delete('dev:' + tok); await env.HUB_KV.delete('u:' + userId); }
        await env.HUB_KV.delete('seen:' + userId); await env.HUB_KV.delete('q:' + userId);
        return reply(tok ? 'Unlinked. Switch Hub can no longer receive commands from this account.' : 'Nothing was linked.');
    }
    if (!COMMANDS.has(sub)) return reply('Unknown command.');

    if (!(await env.HUB_KV.get('u:' + userId))) return reply('Switch Hub is not linked to your account yet. Use **/hub link** first.');
    if (!(await env.HUB_KV.get('seen:' + userId))) return reply('Switch Hub is not open right now. Open it in your browser (with **Discord commands** switched on in Settings), then try again.');

    const id = hex(rand(8));
    await env.HUB_KV.put('c:' + id, JSON.stringify({ user: userId, token: inter.token }), { expirationTtl: 900 });
    let q = []; try { q = JSON.parse((await env.HUB_KV.get('q:' + userId)) || '[]'); } catch (e) {}
    q = q.filter(x => Date.now() - x.t < 60000); q.push({ id, name: sub, t: Date.now(), opts: cleanOpts(inter.data.options[0].options) });
    await env.HUB_KV.put('q:' + userId, JSON.stringify(q.slice(-5)), { expirationTtl: 120 });
    ctx.waitUntil(timeoutIfUnanswered(env, inter.token));
    return json({ type: 5 });                                             // "thinking..." now (everyone in the chat can see the answer), the real answer follows from the tab
}

async function deviceUser(req, env) {
    const m = /^Bearer ([0-9a-f]{64})$/.exec(req.headers.get('Authorization') || '');
    return m ? await env.HUB_KV.get('dev:' + m[1]) : null;
}

async function discordApi(env, path, method, body) {
    return fetch('https://discord.com/api/v10' + path, { method, headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: body ? JSON.stringify(body) : undefined });
}


// The page shown at the Worker's main address: a small status page in Switch Hub's style.
const LOGO_SVG = '<svg viewBox="0 0 100 100" width="64" height="64" aria-hidden="true"><rect x="8" y="18" width="36" height="64" rx="15" fill="none" stroke="#00c3e3" stroke-width="7"/><rect x="56" y="18" width="36" height="64" rx="15" fill="none" stroke="#ff4554" stroke-width="7"/><circle cx="26" cy="36" r="6" fill="#00c3e3"/><circle cx="74" cy="64" r="6" fill="#ff4554"/></svg>';
const CMD_LIST = [['/hub link', 'Link your Discord account to Switch Hub', true], ['/hub unlink', 'Remove the link again', true], ['/hub stats', 'Photo, video, game, favourite and friend counts, with a sample screenshot'], ['/hub friends', 'Which friends are online on Switch'], ['/hub latest', 'Your newest capture, with its picture (optional: photo or video)'], ['/hub today', 'Captures from this day in past years (optional: pick a month and day)'], ['/hub year', 'Your captures in a year, like 2018 (default: this year)'], ['/hub random', 'A random screenshot (optional: photo or video)'], ['/hub ping', 'Is Switch Hub open?']];
async function statusPage(env) {
    let kvOk = false; try { await env.HUB_KV.get('status-check'); kvOk = true; } catch (e) {}
    const checks = [['Worker', true, 'Online and answering'], ['Storage', kvOk, kvOk ? 'Connected' : 'Not connected'], ['Discord connection', /^[0-9a-f]{64}$/i.test(env.DISCORD_PUBLIC_KEY || ''), /^[0-9a-f]{64}$/i.test(env.DISCORD_PUBLIC_KEY || '') ? 'Ready to receive commands' : 'Public key missing'], ['Command registration', !!(env.BOT_TOKEN && env.REGISTER_KEY), env.BOT_TOKEN && env.REGISTER_KEY ? 'Available' : 'Not set up']];
    const all = checks.every(c => c[1]);
    const row = c => '<div class="row"><span class="dot ' + (c[1] ? 'ok' : 'bad') + '"></span><b>' + c[0] + '</b><span class="m">' + c[2] + '</span></div>';
    const cmd = c => '<div class="cmd"><code>' + c[0] + '</code><span>' + c[1] + '</span>' + (c[2] ? '<i>private</i>' : '') + '</div>';
    const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Switch Hub bot status</title><meta name="robots" content="noindex">'
        + '<link rel="icon" href="data:image/svg+xml,' + encodeURIComponent(LOGO_SVG) + '">'
        + '<style>*{box-sizing:border-box;margin:0}body{font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#080a14;color:#f2f4fb;min-height:100vh;display:grid;place-items:start center;padding:3rem 1rem;position:relative;overflow-x:hidden}'
        + 'body::before{content:"";position:fixed;inset:0;z-index:-1;background:radial-gradient(800px 480px at 8% -8%,rgba(0,195,227,.2),transparent 60%),radial-gradient(760px 480px at 100% 4%,rgba(255,69,84,.16),transparent 60%)}'
        + 'main{width:min(640px,100%)}header{text-align:center;margin-bottom:1.6rem}header svg{filter:drop-shadow(0 0 18px rgba(0,195,227,.45))}'
        + 'h1{font-size:clamp(1.8rem,6vw,2.6rem);letter-spacing:-.03em;font-weight:800;margin-top:.5rem;background:linear-gradient(100deg,#00c3e3,#6aa8ff 50%,#ff4554);-webkit-background-clip:text;background-clip:text;color:transparent}'
        + '.pill{display:inline-flex;align-items:center;gap:.5rem;margin-top:.8rem;padding:.35rem 1rem;border-radius:99px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);font-weight:600;font-size:.9rem}'
        + '.card{border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.045);backdrop-filter:blur(10px);border-radius:18px;padding:1.1rem 1.3rem;margin-top:1rem}'
        + 'h2{font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:#00c3e3;margin-bottom:.6rem}'
        + '.row{display:flex;align-items:center;gap:.7rem;padding:.4rem 0;border-top:1px solid rgba(255,255,255,.07)}.row:first-of-type{border-top:0}.row b{font-weight:600}.row .m{margin-left:auto;color:#a3abc2;font-size:.88rem;text-align:right}'
        + '.dot{flex:none;width:.7rem;height:.7rem;border-radius:50%}.dot.ok{background:#3ddc84;box-shadow:0 0 10px #3ddc84}.dot.bad{background:#ff4554;box-shadow:0 0 10px #ff4554}'
        + '.cmd{display:flex;flex-wrap:wrap;align-items:baseline;gap:.2rem .8rem;padding:.4rem 0;border-top:1px solid rgba(255,255,255,.07)}.cmd:first-of-type{border-top:0}code{font:600 .9rem ui-monospace,Menlo,Consolas,monospace;color:#6aa8ff;background:rgba(106,168,255,.1);padding:.1rem .5rem;border-radius:8px}.cmd span{color:#a3abc2;font-size:.9rem}.cmd i{font-style:normal;font-size:.7rem;color:#a3abc2;border:1px solid rgba(255,255,255,.15);border-radius:99px;padding:0 .5rem;margin-left:auto}'
        + 'p.note{color:#a3abc2;font-size:.85rem;margin-top:.7rem}footer{margin-top:1.6rem;text-align:center;color:#6f7893;font-size:.8rem}a{color:#a3abc2}a:hover{color:#fff}</style></head><body><main>'
        + '<header>%LOGO%<h1>Switch Hub bot</h1><div class="pill"><span class="dot ' + (all ? 'ok' : 'bad') + '"></span>' + (all ? 'All systems running' : 'Needs attention') + '</div></header>'
        + '<section class="card"><h2>Status</h2>' + checks.map(row).join('') + '</section>'
        + '<section class="card"><h2>Commands</h2>' + CMD_LIST.map(cmd).join('') + '<p class="note">Commands are answered by your own open Switch Hub tab, so they only work while Hub is open. Answers never include game names or captions. Commands with a screenshot send that one picture through this Worker to Discord and never store it.</p></section>'
        + '<footer><a href="https://codymkw.github.io/switch-hub/">Switch Hub</a> &middot; <a href="https://github.com/CodyMKW/switch-hub/tree/main/bot">How it works</a><br>An unofficial fan project, not affiliated with Nintendo.</footer></main></body></html>';
    return new Response(html.split('%LOGO%').join(LOGO_SVG), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

export default {
    async fetch(req, env, ctx) {
        const url = new URL(req.url), h = cors(req);
        if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });

        // Discord posts every command to the main address.
        if (req.method === 'POST' && url.pathname === '/') {
            const body = await req.text();
            if (!(await verifyDiscord(req, body, env.DISCORD_PUBLIC_KEY))) return new Response('bad signature', { status: 401 });
            let inter; try { inter = JSON.parse(body); } catch (e) { return new Response('bad json', { status: 400 }); }
            if (inter.type === 2 && !(env.HUB_KV && env.HUB_KV.get)) return reply('Setup problem: the Worker has no KV storage. In Cloudflare open the Worker > Settings > Bindings, add a KV namespace with the variable name HUB_KV, then try again.');
            try { return await handleInteraction(inter, env, ctx); }
            catch (e) { return reply('The Worker hit an error: ' + String(e && e.message || e).slice(0, 300)); }
        }

        // Hub trades the code from /hub link for a device token.
        if (req.method === 'POST' && url.pathname === '/pair') {
            let b = {}; try { b = await req.json(); } catch (e) {}
            const code = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
            const user = code.length === 6 ? await env.HUB_KV.get('pair:' + code) : null;
            if (!user) return json({ error: 'That code is wrong or has expired.' }, 400, h);
            await env.HUB_KV.delete('pair:' + code);
            const old = await env.HUB_KV.get('u:' + user); if (old) await env.HUB_KV.delete('dev:' + old);
            const token = hex(rand(32));
            await env.HUB_KV.put('dev:' + token, user); await env.HUB_KV.put('u:' + user, token);
            await env.HUB_KV.put('seen:' + user, '1', { expirationTtl: 150 });
            return json({ token }, 200, h);
        }

        // The open Hub tab asks "anything for me?". hb=1 also says "I'm open".
        if (req.method === 'GET' && url.pathname === '/poll') {
            const user = await deviceUser(req, env);
            if (!user) return json({ error: 'unlinked' }, 401, h);
            if (url.searchParams.get('hb') === '1') await env.HUB_KV.put('seen:' + user, '1', { expirationTtl: 150 });
            const raw = await env.HUB_KV.get('q:' + user);
            if (!raw) return json({ cmds: [] }, 200, h);
            await env.HUB_KV.delete('q:' + user);
            let q = []; try { q = JSON.parse(raw); } catch (e) {}
            return json({ cmds: q.filter(x => Date.now() - x.t < 60000).map(x => ({ id: x.id, name: x.name, opts: x.opts || {} })) }, 200, h);
        }

        // The tab hands back the answer (text, an embed, and for /hub random a picture), which goes to Discord as the reply.
        if (req.method === 'POST' && url.pathname === '/reply') {
            const user = await deviceUser(req, env);
            if (!user) return json({ error: 'unlinked' }, 401, h);
            let b = {}, file = null;
            try {
                if ((req.headers.get('content-type') || '').startsWith('multipart/')) {
                    const fd = await req.formData(); b = JSON.parse(String(fd.get('data') || '{}'));
                    const f = fd.get('file'); if (f && typeof f === 'object' && f.size > 0 && f.size <= 7 * 1024 * 1024) file = f;
                } else b = await req.json();
            } catch (e) {}
            const rec = /^[0-9a-f]{16}$/.test(String(b.id)) ? await env.HUB_KV.get('c:' + b.id) : null;
            let c = null; try { c = rec && JSON.parse(rec); } catch (e) {}
            if (!c || c.user !== user) return json({ error: 'unknown command' }, 404, h);
            await env.HUB_KV.delete('c:' + b.id);
            const embed = cleanEmbed(b.embed);
            if (embed && !file) { delete embed.image; delete embed.thumbnail; }
            const payload = { allowed_mentions: { parse: [] } };
            const content = String(b.content || '').slice(0, 1900);
            if (content) payload.content = content;
            if (embed) payload.embeds = [embed];
            if (!payload.content && !payload.embeds) payload.content = 'Done.';
            const r = await editOriginal(env, c.token, payload, file);
            return json({ ok: r.ok }, 200, h);
        }

        // Hub says goodbye when its tab closes, so commands don't wait for a tab that's gone.
        if (req.method === 'POST' && url.pathname === '/bye') {
            try {
                const t = JSON.parse(await req.text()).token;
                const user = /^[0-9a-f]{64}$/.test(t || '') ? await env.HUB_KV.get('dev:' + t) : null;
                if (user) await env.HUB_KV.delete('seen:' + user);
            } catch (e) {}
            return new Response(null, { status: 204, headers: h });
        }

        // Open this once in a browser to add the /hub command to your Discord app:
        //   https://switchhub-bot.codymkw.workers.dev/register?key=YOUR_REGISTER_KEY
        if (req.method === 'GET' && url.pathname === '/register') {
            if (!env.REGISTER_KEY || url.searchParams.get('key') !== env.REGISTER_KEY) return new Response('wrong key', { status: 403 });
            const sub = (name, description, options) => ({ type: 1, name, description, ...(options ? { options } : {}) });
            const int = (name, description, min, max) => ({ type: 4, name, description, required: false, min_value: min, max_value: max });
            const kind = { type: 3, name: 'type', description: 'Photos or videos (a video shows one frame)', required: false, choices: [{ name: 'Photos', value: 'photo' }, { name: 'Videos', value: 'video' }] };
            const r = await discordApi(env, '/applications/' + appId(env) + '/commands', 'POST', {
                name: 'hub', type: 1, description: 'Switch Hub commands',
                integration_types: [0, 1], contexts: [0, 1, 2],            // servers and your account, usable in servers, bot DMs and private chats
                options: [
                    sub('random', 'A random screenshot from your open Switch Hub', [kind]),
                    sub('link', 'Link your Discord account to Switch Hub'),
                    sub('stats', 'Capture counts from your open Switch Hub'),
                    sub('friends', 'Which Switch Hub friends are online'),
                    sub('latest', 'Your newest capture', [kind]),
                    sub('today', 'Captures from this day in past years (or pick a date)', [int('month', 'Month, 1 to 12', 1, 12), int('day', 'Day of the month, 1 to 31', 1, 31)]),
                    sub('year', 'Your captures in a year (default: this year)', [int('year', 'Which year, like 2018', 2017, 2100)]),
                    sub('ping', 'Is Switch Hub open?'),
                    sub('unlink', 'Unlink Switch Hub from your Discord account')
                ]
            });
            return new Response('Discord said ' + r.status + ': ' + (await r.text()), { status: r.ok ? 200 : 502 });
        }

        if (req.method === 'GET' && url.pathname === '/') return statusPage(env);
        return new Response('not found', { status: 404 });
    }
};
