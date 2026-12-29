// Turns open "[Game Submission]" issues into changes to game_ids.json (plus the built-in copy in app.html,
// a changelog entry and a version bump). It only ADDS new hashes: it never renames or removes anything, and
// everything it writes passes the checks below, because issue text is untrusted input.
//
// Usage: node game-submissions.mjs <issues.json> <result.json> [repoRoot]
//   issues.json  output of: gh issue list --json number,title,body,labels
//   result.json  what the workflow needs next (PR title/body, comments to post, issues to close)
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
const short = t => createHash('sha1').update(t).digest('hex').slice(0, 10);
import { fileURLToPath } from 'node:url';

const MAX_BODY = 20000, MAX_BLOCKS = 50;

export function cleanName(raw) {
    let n = String(raw || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\*\*/g, '').replace(/`/g, '').replace(/\s+/g, ' ').trim();
    n = n.replace(/^["'“”‘’]+|["'“”‘’]+$/g, '').trim();
    return n;
}
export function nameProblem(n) {
    if (n.length < 2) return 'the game name is empty or too short';
    if (n.length > 120) return 'the game name is longer than 120 characters';
    if (/[<>]/.test(n)) return 'the game name has < or > in it';
    if (/^[A-F0-9]{16,32}$/i.test(n)) return 'the game name looks like an ID, not a title';
    if (/https?:\/\//i.test(n)) return 'the game name has a link in it';
    return null;
}
// Reads every "Hash ID / Game Name" block out of an issue body (bold or plain labels, blocks split by ---).
export function parseSubmissions(body) {
    const text = String(body || '').slice(0, MAX_BODY).replace(/<!--[\s\S]*?-->/g, '');
    const out = [];
    for (const block of text.split(/^\s*-{3,}\s*$/m).slice(0, MAX_BLOCKS)) {
        const h = block.match(/Hash\s*ID\s*:?\s*\**[ \t]*([^\r\n]*)/i), g = block.match(/Game\s*Name\s*:?\s*\**[ \t]*([^\r\n]*)/i);
        if (!h && !g) continue;
        const hashRaw = h ? h[1].replace(/[`*\s]/g, '') : '';
        out.push({ hashRaw, hash: /^[0-9a-f]{32}$/i.test(hashRaw) ? hashRaw.toUpperCase() : null, name: cleanName(g ? g[1] : '') });
    }
    return out;
}
function listNames(names) {
    if (names.length === 1) return names[0];
    if (names.length === 2) return `${names[0]} and ${names[1]}`;
    return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
}
const NUM = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

export function run(issues, root, today = new Date().toISOString().slice(0, 10)) {
    const dbPath = path.join(root, 'game_ids.json');
    const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    const known = new Map(Object.entries(db));
    const added = [], actions = [], perIssue = new Map();
    const list = issues.filter(i => /^\s*\[game submission\]/i.test(i.title || '') && !(i.labels || []).some(l => /^(skip-bot|invalid|wontfix)$/i.test(l.name || l)));
    for (const issue of list.sort((a, b) => a.number - b.number)) {
        const blocks = parseSubmissions(issue.body);
        const st = { number: issue.number, added: [], already: [], problems: [] };
        perIssue.set(issue.number, st);
        if (!blocks.length) { st.problems.push("I couldn't find a **Hash ID** and **Game Name** in this issue."); continue; }
        for (const b of blocks) {
            if (!b.hash) { st.problems.push(`The Hash ID \`${b.hashRaw.slice(0, 40) || '(empty)'}\` is not a 32-character ID.`); continue; }
            const bad = nameProblem(b.name);
            if (bad) { st.problems.push(`For \`${b.hash}\`: ${bad}.`); continue; }
            const have = known.get(b.hash);
            if (have === undefined) { known.set(b.hash, b.name); added.push({ issue: issue.number, hash: b.hash, name: b.name }); st.added.push(b); }
            else if (have.toLowerCase() === b.name.toLowerCase()) st.already.push({ ...b, name: have });
            else st.problems.push(`\`${b.hash}\` is already in the list as "${have.replace(/"/g, "'")}", so I left it alone. If that name is wrong, say so here and it can be changed by hand.`);
        }
    }
    const result = { added, version: null, prTitle: '', prBody: '', closes: [], actions };
    if (added.length) {
        for (const a of added) db[a.hash] = a.name;
        fs.writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n');
        // built-in offline copy, an exact copy of game_ids.json
        const appPath = path.join(root, 'app.html'); let app = fs.readFileSync(appPath, 'utf8');
        const re = /const BUILTIN_GAME_DB = \{.*?\};\n/;
        if (!re.test(app)) throw new Error('BUILTIN_GAME_DB not found in app.html');
        app = app.replace(re, () => 'const BUILTIN_GAME_DB = ' + JSON.stringify(db) + ';\n');
        const vm = app.match(/const HUB_VERSION = '(\d+)\.(\d+)\.(\d+)';/);
        if (!vm) throw new Error('HUB_VERSION not found in app.html');
        const version = `${vm[1]}.${vm[2]}.${+vm[3] + 1}`;
        app = app.replace(vm[0], () => `const HUB_VERSION = '${version}';`);
        fs.writeFileSync(appPath, app);
        const cl = path.join(root, 'CHANGELOG.md'); let c = fs.readFileSync(cl, 'utf8');
        const names = [...new Set(added.map(a => a.name))], n = names.length;
        const entry = `## [${version}] - ${today}\n\n### Added\n- ${n === 1 ? 'One more game' : (NUM[n] || n) + ' more games'} in the list: ${listNames(names)}. Thanks to whoever submitted ${n === 1 ? 'it' : 'them'}!\n\n`;
        const at = c.search(/^## \[\d/m); if (at < 0) throw new Error('No changelog heading found');
        fs.writeFileSync(cl, c.slice(0, at) + entry + c.slice(at));
        result.version = version;
        result.prTitle = `Add ${n} game${n === 1 ? '' : 's'} from submissions (${version})`;
        const rows = added.map(a => `- #${a.issue}: \`${a.name}\``).join('\n');
        const clean = [...new Set(added.map(a => a.issue))].filter(i => !perIssue.get(i).problems.length);
        const partial = [...new Set(added.map(a => a.issue))].filter(i => perIssue.get(i).problems.length);
        result.closes = clean;
        result.prBody = `Automatic PR from the game submission bot. It adds these to \`game_ids.json\` and the built-in list, with a changelog entry and a version bump:\n\n${rows}\n\n` +
            (clean.length ? clean.map(i => `Closes #${i}`).join('\n') + '\n' : '') + (partial.length ? '\n' + partial.map(i => `Refs #${i} (part of it needs a look, see the issue)`).join('\n') + '\n' : '') +
            `\nThe bot only adds new IDs. It never renames or removes existing entries. Check the names, then merge.\n\n_This PR is rebuilt from the open submissions each time one is opened or edited, so it may change until it is merged._\n`;
    }
    // what to say on each issue (the workflow posts each marker once)
    for (const st of perIssue.values()) {
        if (st.added.length) actions.push({ issue: st.number, marker: 'added:' + short(st.added.map(a => a.hash).join()), body: `Thanks! ${listNames(st.added.map(a => a.name))} ${st.added.length === 1 ? 'is' : 'are'} added in #{{PR}} and will be recognised as soon as that is merged.` });
        if (st.already.length && !st.added.length && !st.problems.length) actions.push({ issue: st.number, marker: 'already', close: true, body: `Thanks! ${listNames(st.already.map(a => a.name))} ${st.already.length === 1 ? 'is' : 'are'} already in the game list, so there's nothing left to add here.` });
        if (st.problems.length) actions.push({ issue: st.number, marker: 'problem:' + short(st.problems.join('|')), body: `Thanks for the submission! I couldn't use part of it:\n\n${st.problems.map(p => '- ' + p).join('\n')}\n\nYou can edit the issue and I'll look again.` });
    }
    return result;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const [issuesFile, outFile, root = '.'] = process.argv.slice(2);
    if (!issuesFile || !outFile) { console.error('usage: game-submissions.mjs <issues.json> <result.json> [repoRoot]'); process.exit(2); }
    const result = run(JSON.parse(fs.readFileSync(issuesFile, 'utf8')), root);
    fs.writeFileSync(outFile, JSON.stringify(result, null, 2));
    console.log(`added ${result.added.length}, comments ${result.actions.length}, version ${result.version || '(unchanged)'}`);
}
