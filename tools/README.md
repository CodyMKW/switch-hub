# Switch Hub companion tools

Small single-page tools that go with [Switch Hub](../README.md). Each one lives in its own folder, runs entirely in your browser (Chrome, Edge or Opera on a computer, because they open folders), and never uploads anything.

| Tool | What it does |
| --- | --- |
| [`sd-card-sorter/`](sd-card-sorter/) | Copies captures off the SD card into `Game / Year / ...` folders with readable names. Skips files that are already copied, so it is safe to re-run. |
| [`backup-checker/`](backup-checker/) | Compares the SD card with a backup folder, lists what is not backed up yet, and can copy the missing files. Optional content check. |
| [`gallery-maker/`](gallery-maker/) | Builds a static gallery website (thumbnails, lightbox, game filters, optional downloads) as a folder or a zip. |

Shared code is in [`shared/`](shared/): `common.js` (capture file-name parsing, game list loading, folder walking, a small zip writer) and `tools.css`.

The tools read the game names from Switch Hub's [`game_ids.json`](../game_ids.json). They load it from the same site, or from GitHub when opened from your own disk.

Your SD card is only ever **read**. The tools write only into the destination folder you pick.

## Testing without a real SD card

The folder pickers accept any directory handle, so the tools can be exercised in a browser against the Origin Private File System (`navigator.storage.getDirectory()`) by stubbing `window.showDirectoryPicker`.
