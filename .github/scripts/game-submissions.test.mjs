// Run with: node --test .github/scripts/
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseSubmissions, cleanName, nameProblem, run } from './game-submissions.mjs';

test('parses bold and plain labels, several blocks, ignores notes and comments', () => {
    const body = '**Hash ID:** 8e58d08c59a2e6ffe15c5a6f3c11dafd\n\n**Game Name:** The Walking Dead\n\n_Seen in 1 capture._\n\n---\n\nHash ID: 0C7E8798D2996597BAFD59B427BF6132\nGame Name: "Foo"\n**Notes:** hi\n<!-- more? -->';
    const b = parseSubmissions(body);
    assert.equal(b.length, 2);
    assert.equal(b[0].hash, '8E58D08C59A2E6FFE15C5A6F3C11DAFD');
    assert.equal(b[1].name, 'Foo');
});
test('empty template gives an invalid hash and an empty name', () => {
    const [b] = parseSubmissions('**Hash ID:** \n\n**Game Name:**\n');
    assert.equal(b.hash, null); assert.ok(nameProblem(b.name));
});
test('names are cleaned and unsafe ones rejected', () => {
    assert.equal(cleanName('  **Zelda**  `Link`  '), 'Zelda Link');
    assert.ok(nameProblem('<script>'));
    assert.ok(nameProblem('see https://example.com'));
    assert.ok(nameProblem('0C7E8798D2996597BAFD59B427BF6132'));
    assert.equal(nameProblem('Baz: The Sequel'), null);
});
test('adds only new hashes, never renames, bumps the version and syncs the built-in list', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'gs-'));
    fs.writeFileSync(path.join(root, 'game_ids.json'), JSON.stringify({ '0C7E8798D2996597BAFD59B427BF6132': 'Nintendo Switch' }, null, 2) + '\n');
    fs.writeFileSync(path.join(root, 'app.html'), "x\nconst BUILTIN_GAME_DB = {\"0C7E8798D2996597BAFD59B427BF6132\":\"Nintendo Switch\"};\nconst HUB_VERSION = '1.2.3';\n");
    fs.writeFileSync(path.join(root, 'CHANGELOG.md'), '# Changelog\n\n## [1.2.3] - 2026-01-01\n\nold\n');
    const issues = [
        { number: 1, title: '[Game Submission] a', body: '**Hash ID:** AAAAAAAA11111111AAAAAAAA11111111\n**Game Name:** Foo', labels: [] },
        { number: 2, title: '[Game Submission] b', body: '**Hash ID:** 0C7E8798D2996597BAFD59B427BF6132\n**Game Name:** Other Name', labels: [] },
        { number: 3, title: 'unrelated', body: '**Hash ID:** BBBBBBBB22222222BBBBBBBB22222222\n**Game Name:** Nope', labels: [] },
    ];
    const r = run(issues, root, '2026-02-02');
    assert.deepEqual(r.added.map(a => a.name), ['Foo']);
    assert.equal(r.version, '1.2.4');
    const db = JSON.parse(fs.readFileSync(path.join(root, 'game_ids.json'), 'utf8'));
    assert.equal(db['0C7E8798D2996597BAFD59B427BF6132'], 'Nintendo Switch');
    assert.equal(db['AAAAAAAA11111111AAAAAAAA11111111'], 'Foo');
    assert.match(fs.readFileSync(path.join(root, 'app.html'), 'utf8'), /HUB_VERSION = '1\.2\.4'/);
    assert.match(fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8'), /## \[1\.2\.4\] - 2026-02-02[\s\S]*One more game in the list: Foo/);
    assert.ok(r.actions.some(a => a.issue === 2 && /already in the list as "Nintendo Switch"/.test(a.body)));
    assert.ok(!r.actions.some(a => a.issue === 3));
});
