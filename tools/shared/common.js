/* Shared helpers for the Switch Hub companion tools. Everything runs in your browser: nothing is uploaded. */
(function (g) {
    'use strict';
    const FOLDER_HASH_PREFIX = 'USB-';
    const CONTAINER_FOLDER_RE = /^(album|nintendo|screenshots?|videos?|captures?|\d{1,4})$/i;
    const RAW_DB = 'https://raw.githubusercontent.com/CodyMKW/switch-hub/main/game_ids.json';

    function normalizeGameId(hash) {
        const id = String(hash).replace(/^UNSORTED-/, '');
        const m = id.match(/^([A-F0-9]{32})[A-Z]{0,2}$/i);
        return m ? m[1].toUpperCase() : id;
    }
    function gameFolderFromTrail(trail) {
        for (let i = trail.length - 1; i >= 0; i--) if (!CONTAINER_FOLDER_RE.test(trail[i].trim())) return trail[i].trim();
        return null;
    }
    // Same rules Switch Hub uses to read a capture's file name. Returns null for files that are not captures.
    function parseCapture(name, trail) {
        const ext = name.split('.').pop().toLowerCase();
        if (ext !== 'jpg' && ext !== 'mp4') return null;
        const hashMatch = name.match(/-([A-Fa-f0-9]{16}(?:[A-Fa-f0-9]{16})?)[A-Za-z]{0,2}(?:_[A-Za-z]{1,3})?(?:\s*[\s(_-]*\d+\)?)?\.(jpg|mp4)$/i);
        let hash;
        if (hashMatch) hash = hashMatch[1].trim().toUpperCase();
        else {
            const looseId = name.match(/([A-Fa-f0-9]{32})/), folder = gameFolderFromTrail(trail || []);
            if (looseId) hash = looseId[1].toUpperCase();
            else if (folder) hash = FOLDER_HASH_PREFIX + folder;
            else hash = 'UNSORTED';
        }
        const m = name.match(/^(\d{4})(\d{2})(\d{2})(?:(\d{2})(\d{2})(\d{2})?)?(\d{2})?/);
        let date = '', time = '', stamp = '', seq = '';
        if (m && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= 31) {
            date = `${m[1]}-${m[2]}-${m[3]}`;
            if (m[4] && +m[4] < 24 && +m[5] < 60) { time = `${m[4]}-${m[5]}-${m[6] || '00'}`; stamp = `${m[1]}${m[2]}${m[3]}${m[4]}${m[5]}${m[6] || '00'}`; if (m[6] && m[7]) seq = m[7]; }
        }
        return { hash, date, time, stamp, seq, ext, type: ext === 'mp4' ? 'video' : 'image' };
    }
    // The game list: next to the tools on GitHub Pages, otherwise straight from GitHub.
    async function loadGameDb() {
        for (const url of ['../../game_ids.json', RAW_DB]) {
            try { const r = await fetch(url, { cache: 'no-cache' }); if (r.ok) { const j = await r.json(); if (j && typeof j === 'object') return j; } } catch (e) {}
        }
        return {};
    }
    function gameNameFor(db, hash) {
        if (hash === 'UNSORTED') return null;
        if (hash.startsWith(FOLDER_HASH_PREFIX)) return hash.slice(FOLDER_HASH_PREFIX.length);
        return db[normalizeGameId(hash)] || null;
    }
    // Walks a picked folder and calls onFile({ handle, name, trail, size, lastModified }) for every capture.
    async function walk(dirHandle, onFile, shouldStop) {
        async function rec(dir, trail) {
            for await (const h of dir.values()) {
                if (shouldStop && shouldStop()) return;
                if (h.kind === 'directory') await rec(h, [...trail, h.name]);
                else { const info = parseCapture(h.name, trail); if (info) { const f = await h.getFile(); await onFile({ handle: h, file: f, name: h.name, trail, info }); } }
            }
        }
        await rec(dirHandle, []);
    }
    function safeName(s) {
        return String(s || '').replace(/[<>:"/\\|?*\u0000-\u001f]/g, ' ').replace(/[™®©]/g, '').replace(/\s+/g, ' ').trim().replace(/[. ]+$/, '').slice(0, 100) || 'Unnamed';
    }
    function fmtBytes(n) {
        if (n < 1024) return n + ' B';
        const u = ['KB', 'MB', 'GB', 'TB']; let i = -1; do { n /= 1024; i++; } while (n >= 1024 && i < u.length - 1);
        return (n >= 100 ? n.toFixed(0) : n.toFixed(1)) + ' ' + u[i];
    }
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    function $(id) { return document.getElementById(id); }
    function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
    function supported() { return typeof window.showDirectoryPicker === 'function'; }
    function checkSupport() {
        if (supported()) return true;
        const d = document.createElement('div'); d.className = 'unsupported';
        d.textContent = 'This tool needs a browser that can open folders (Chrome, Edge or Opera on a computer). Firefox and Safari can\'t do that yet.';
        const w = document.querySelector('.wrap'); if (w) w.insertBefore(d, w.children[1] || null);
        document.querySelectorAll('button[data-needs-folder]').forEach(b => b.disabled = true);
        return false;
    }
    async function getDir(handle, parts) { let d = handle; for (const p of parts) d = await d.getDirectoryHandle(p, { create: true }); return d; }
    async function fileExists(dir, name) { try { return await dir.getFileHandle(name); } catch (e) { return null; } }
    // Finds a free name: "a.jpg", then "a (2).jpg", ...
    async function freeName(dir, name) {
        if (!(await fileExists(dir, name))) return name;
        const dot = name.lastIndexOf('.'), base = dot > 0 ? name.slice(0, dot) : name, ext = dot > 0 ? name.slice(dot) : '';
        for (let i = 2; i < 5000; i++) { const n = `${base} (${i})${ext}`; if (!(await fileExists(dir, n))) return n; }
        return `${base} (${Date.now()})${ext}`;
    }
    // Copies a File to dir/name without loading it all into memory.
    async function writeFileTo(dir, name, file) {
        const fh = await dir.getFileHandle(name, { create: true });
        const w = await fh.createWritable();
        try { if (file.stream && w.write) await file.stream().pipeTo(w); else { await w.write(file); await w.close(); } }
        catch (e) { try { await w.abort(); } catch (x) {} try { await dir.removeEntry(name); } catch (x) {} throw e; }
    }
    async function writeBlobTo(dir, name, blob) {
        const fh = await dir.getFileHandle(name, { create: true }); const w = await fh.createWritable(); await w.write(blob); await w.close();
    }
    // --- a small "store only" zip writer (jpg and mp4 are already compressed) ---
    const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
    async function crc32(blob) {
        let crc = 0xFFFFFFFF;
        for (let off = 0; off < blob.size; off += 4 * 1024 * 1024) {
            const buf = new Uint8Array(await blob.slice(off, off + 4 * 1024 * 1024).arrayBuffer());
            for (let i = 0; i < buf.length; i++) crc = CRC[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
        }
        return (crc ^ 0xFFFFFFFF) >>> 0;
    }
    async function buildZip(entries, onProgress) {
        const enc = new TextEncoder(), now = new Date();
        const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
        const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
        const parts = [], central = []; let offset = 0;
        for (let i = 0; i < entries.length; i++) {
            const { name, blob } = entries[i], nb = enc.encode(name), crc = await crc32(blob), size = blob.size;
            const lh = new DataView(new ArrayBuffer(30));
            lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true);
            lh.setUint16(10, dosTime, true); lh.setUint16(12, dosDate, true); lh.setUint32(14, crc, true);
            lh.setUint32(18, size, true); lh.setUint32(22, size, true); lh.setUint16(26, nb.length, true);
            parts.push(lh.buffer, nb, blob);
            const ch = new DataView(new ArrayBuffer(46));
            ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true);
            ch.setUint16(12, dosTime, true); ch.setUint16(14, dosDate, true); ch.setUint32(16, crc, true);
            ch.setUint32(20, size, true); ch.setUint32(24, size, true); ch.setUint16(28, nb.length, true); ch.setUint32(42, offset, true);
            central.push(ch.buffer, nb);
            offset += 30 + nb.length + size;
            if (onProgress) onProgress(i + 1, entries.length);
            if (i % 20 === 0) await sleep(0);
        }
        const cd = central.reduce((s, p) => s + p.byteLength, 0), end = new DataView(new ArrayBuffer(22));
        end.setUint32(0, 0x06054b50, true); end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true);
        end.setUint32(12, cd, true); end.setUint32(16, offset, true);
        return new Blob([...parts, ...central, end.buffer], { type: 'application/zip' });
    }
    function download(blob, name) {
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    }
    g.HubTools = { parseCapture, loadGameDb, gameNameFor, normalizeGameId, walk, safeName, fmtBytes, sleep, $, esc, checkSupport, getDir, fileExists, freeName, writeFileTo, writeBlobTo, buildZip, download, supported, FOLDER_HASH_PREFIX };
})(window);
