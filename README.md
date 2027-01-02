<p align="center">
  <img src="logo.png" alt="Switch Hub logo: two glowing controllers, one cyan and one red" width="120">
</p>

<h1 align="center">Switch Hub</h1>

<p align="center">
  Browse your Nintendo Switch screenshots and clips, then share them with friends.<br>
  Gallery, chat and games, straight between browsers. No uploads by default, no accounts.
</p>

<p align="center">
  <a href="https://codymkw.github.io/switch-hub/"><b>Home page</b></a> ·
  <a href="https://codymkw.github.io/switch-hub/app.html"><b>Open the app</b></a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://github.com/CodyMKW/switch-hub/issues">Report a bug</a>
</p>

---


https://github.com/user-attachments/assets/88fdb1d6-d5cf-419d-94a1-a339b26d1c3f


## A look around

<p align="center">
  <img src="docs/screenshots/gallery.png?v=1.73.0" alt="The gallery sorted by game, with screenshots and clips from Animal Crossing, My Hero Ultra Rumble, Ni no Kuni and Pokémon" width="100%">
</p>

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/chat.png?v=1.73.0" alt="A chat between Mario and Luigi with read receipts and a reaction"><br><sub><b>Chat</b> with read receipts, reactions and replies</sub></td>
    <td width="50%"><img src="docs/screenshots/guess-the-date.png?v=1.73.0" alt="Guess the date: a Ni no Kuni clip with four month choices"><br><sub><b>Guess the date</b>, one of the games you can play together</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/stats.png?v=1.73.0" alt="The all-time stats screen with captures per year and per game"><br><sub><b>Stats and Year in Review</b></sub></td>
    <td width="50%"><img src="docs/screenshots/reel-title-card.png?v=1.73.0" alt="A highlight reel title card with the Switch Hub logo"><br><sub><b>Highlight reels</b> with an optional title card</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><img src="docs/screenshots/wrapped-story.png?v=1.73.0" alt="A Wrapped story slide listing the top five games" width="260"><br><sub><b>Wrapped</b>, your year as a story</sub></td>
    <td width="50%" align="center"><img src="docs/screenshots/wrapped-poster.png?v=1.73.0" alt="The Wrapped poster with stats, top games and a player type" width="260"><br><sub>...ending in a <b>poster</b> to save or send</sub></td>
  </tr>
</table>

<sub>Screenshots use the made-up players Mario and Luigi.</sub>

## Two layouts

Hub opens in the **Dock** layout, a dark layout inspired by the Nintendo Switch 2 album screen: a slim friends rail, a column of big icons (tools, select, filter, sort, stats), a calm five-across grid with a glowing highlight you can move with the arrow keys, and B / A button hints along the bottom. Chat keeps its session strip for watch together and games. It's the same app with every feature intact, it works on phones, and you can switch back any time. Prefer the original look? Open **Settings → Layout** and pick **Classic** (sidebar on the left). Your choice is remembered in your browser.

<p align="center">
  <img src="docs/screenshots/dock-gallery.png?v=1.73.0" alt="The Dock layout: friends rail on the left, a column of icons, and the gallery with button hints below" width="100%">
</p>

<table>
  <tr>
    <td width="68%"><img src="docs/screenshots/dock-chat.png?v=1.73.0" alt="The Dock layout in a chat, with the session strip for watch together and games"><br><sub><b>Dock</b> chat with the session strip</sub></td>
    <td width="32%"><img src="docs/screenshots/dock-mobile.png?v=1.73.0" alt="The Dock layout on a phone, with the rail along the bottom"><br><sub><b>Dock</b> on a phone</sub></td>
  </tr>
</table>

## What is this?

Switch Hub is a single web page for people who take a lot of screenshots on their Switch and want to show them off. Point it at your SD card, and you get a fast, searchable gallery of everything you've captured. Connect to a friend and the two of you can browse each other's galleries, chat, watch slideshows together, or play a few quick games, all with your browsers talking directly to each other.

It started life as two separate little tools (a gallery and a chat app) and got merged into one because that just made more sense. Nothing is uploaded to a server by default, there's nothing to sign up for, and your captures stay on your computer unless you choose to send them.

## Try it

Open **[codymkw.github.io/switch-hub](https://codymkw.github.io/switch-hub/)** for the home page, or go straight to the app at **[codymkw.github.io/switch-hub/app.html](https://codymkw.github.io/switch-hub/app.html)**. There's nothing to install. Older invite links that point at the home page still work: they are passed on to the app automatically.

To load your own captures you need **Chrome, Edge or Opera on a desktop computer**, because reading a folder from your SD card relies on the File System Access API. Other browsers can still open the page, but the Load button stays disabled there.

## Quick start

1. Click **Load SD Card Folder** and pick your `Nintendo/Album` folder (or a USB export). Hub reads the files right in your browser.
2. Click **Invite Link** in the sidebar, copy it, and send it to a friend.
3. When they open it, the two of you connect automatically and show up in each other's friends list. Click them to browse their gallery or start chatting.

Your invite link stays the same every time, so you only need to send it once. If you ever need a new one (new device, cleared browser data), grab a fresh one from the sidebar or use **Reset my ID** in Settings.

First time here? A short tour walks you through the sidebar. You can replay it any time from the welcome screen or Settings.

## What you can do

### Your captures

- **Browse and search.** Sort by date, game, year, month or play time. Search by game name or by date (`march`, `march 2024`, `2024-03`). Filter photos and videos, star favorites, run a slideshow, or hit Random and On this day for old memories.
- **Games are named for you.** Hub recognizes 700+ Switch games from their title IDs, so nothing needs tagging by hand. Rename any game it doesn't know.
- **Spoiler protection.** Mark a game as a spoiler and it's hidden from anyone you're connected to, and blurred in your own view in case you're screen sharing.
- **Albums and select mode.** Make named collections ("Splatoon highlights", "Mario Kart fails"), or select a bunch of shots to album them, send them to a friend, or download them as a zip with a folder per game.
- **Compare and collage.** Select two shots to compare them with a draggable wipe slider or side by side, or select 2 or more (up to 60) and stitch them into one PNG: row, column, 2 × 2, 1 + rest, or a mosaic grid, with optional labels and borders.
- **Game colours.** In the By Game view, give each game its own colour for its header and tile borders.
- **Captions and reactions.** Add a note to any screenshot. Friends see it when they browse, and can leave a reaction that sticks as a little badge.
- **Milestones, puzzle and practice.** Under Discover: 25 milestones with progress bars, a slide puzzle made from one of your screenshots, and a solo version of Guess the game or Guess the date. Your milestones can be turned into a shareable card whose look depends on your rank. There is also a collectible Player card (rarity grows with your milestones), and a memory-match game made from your screenshots (solo, or two-player with a connected friend from Games). Once a year, from 26 December to 2 January, there is also a limited-time Year in Review video: a cinematic two-minute cut of your screenshots with a title sequence, month chapters, captions and a stats finale. The button vanishes when the window closes.
- **Quick jump.** Press Ctrl/Cmd + K to jump to any game, album, friend, view or tool by typing a few letters.
- **Gallery views.** Switch how the gallery looks from the 🖼️ View button (or press `V`): the classic Grid, Cards, List, Mosaic (favourites and captioned shots get big tiles), Polaroid or Wall. Grid stays the default.
- **Keyboard shortcuts.** Press `?` for the list: `/` to search, `V` to change the gallery view, `R` for a random screenshot, arrows and Esc in the viewer.
- **Wrapped.** A story-style walk through your year (or all time) that ends in a tall poster of your stats you can save or send to a friend. Games marked as spoilers are left out.
- **Submit a game.** If a game's ID isn't in the database, Hub can open a pre-filled GitHub issue for it (from Edit Game Name, or Quick jump > "Submit an unidentified game"). You review it and press submit on GitHub yourself.
- **Game profiles.** Open a game from Stats or Quick jump to see its first and latest capture, best day, streak, play time and a few shots.
- **Backup and restore.** Settings can save your captions, favourites, albums, best-of picks, friends, chats, journal and profile to one file, and restore them in any browser. Your screenshots are never touched, and your Discord sign-in and peer ID are left out on purpose.
- **Duplicate finder.** Spots identical files when your SD card and a USB export overlap. It only hides extras for the session and never deletes anything.
- **Stats and Year in Review.** Shots per game, a calendar heatmap, your busiest day and month, your longest streak, and a shareable Year in Review card (spoiler games left out).
- **Play-time journal.** A per-game timeline of captures and play time, with your own notes and a Markdown export. If you add your NSA ID, it also uses the play time Nintendo reports.
- **Editing tools.** Trim a clip or turn part of it into a GIF, blur or draw on a screenshot before you send it (great for hiding a friend code), and stitch your best shots and clips into a highlight reel.

### With friends

- **Gallery sharing.** Browse a friend's gallery as if it were yours, see what they're looking at, and jump straight to it.
- **Chat.** Read receipts, typing indicators, reactions, replies, pinned messages, edits and deletes, basic markdown, and file and image sending with a real progress bar. Export a conversation as a `.txt`.
- **Watch together.** Flip through screenshots or run a slideshow while your friend follows along. You can pass the remote back and forth.
- **Session album.** A shared pile for tonight that either of you can add to. Save it (plus the shots you voted best, captions and game scores) as a single HTML recap.
- **Games.** Under 🎮 Games, all two-player and built from your own captures, with a running series between you: *Guess the game* (name the game from a blurred crop), *Guess the date*, *Zoom-in race* (a picture zooms out and you both race to name the game), *Screenshot grid* (flip 4x4 tiles, then risk a guess), *Hot or cold* (find a hidden spot from hotter and colder hints), *Memory match*, *Caption battle*, *Sketch it* and *Best shot vote*. The player who supplies a capture keeps the answer and referees, so only small pieces of a picture (a zoom step, one tile, a hint per click) are sent until the round ends. Games you marked as spoilers are never used.
- **Now playing.** With Switch presence linked, you get a banner when a friend starts a game, their chat picks up that game's color, Hub tells you when you're both in the same game, and a strip pulls up your screenshots of it. Each piece has its own switch in Settings.

### Making it yours

- **Install it** as an app from the sidebar if your browser offers it. The shell works offline, so you can browse a locally loaded SD card without a connection. Once installed, you can also **share** a screenshot or clip to Switch Hub from another app to send it to a friend, **open** `.jpg` and `.mp4` captures with it from your file manager, and long-press the icon for **shortcuts** to Chat, Gallery, Stats and Settings.
- **Discord activity.** Optionally show what you're up to in Hub on your Discord profile: browsing (with your gallery view and capture count), chatting, playing a game together, taking the tour, watching a Year in Review. It never shows game names, captions or messages. It's off until you connect Discord in Settings.
- **Two layouts.** Classic, or the optional Dock layout with a friends rail, a Switch 2 style icon column, arrow-key navigation and a mobile-friendly bottom bar (Settings → Layout). In Dock, right-click (or press and hold) a friend in the rail to remove them.
- **Friends' favourites.** Friends can see which of your captures you've favourited (a 💜 badge), and you can filter a friend's gallery to their favourites or to shots with captions. Turn sharing off in Settings → Connection.
- **Add captures to your SD card.** Use *Add captures* to put new screenshots or clips into the exact `Nintendo/Album/YYYY/MM/DD` folders the Switch uses. You see every new folder and destination before you confirm, and nothing is ever overwritten.
- **Settings.** A tabbed window (Profile, Appearance, Connection, Notifications, Discord, Games, Data & help). Both layouts work on phones.
- **Picture avatars.** Pick a character picture as your avatar (Settings → Avatar); friends see it too. The pictures live in the `Avatars/` folder, so adding more is just dropping in a 256×256 WebP and listing it in `AVATAR_IMAGES`.
- **Log in with Discord (optional).** In Settings → Avatar, **Log in with Discord** lets you use your Discord profile picture as your avatar (and fill in your Discord name). It asks Discord only for your name and picture (the `identify` permission), keeps just your name, ID and picture on your own device, uses no server and throws the login away straight away. You can switch back to any Hub avatar or sign out whenever you like, and friends see your Discord picture only while you have it selected.
- **Notifications and sound** for new messages, if you want them.

## Privacy and how it works

- **Peer to peer.** Hub uses [PeerJS](https://peerjs.com/) (WebRTC) to connect browsers directly. PeerJS's signaling server only helps two browsers find each other. Your files and messages travel straight between you and your friend.
- **Everything stays in your browser.** Friends, chats, captions, albums and settings are saved in your browser's local storage. Your captures are read from your folder and never uploaded, with one optional exception: if you add the Discord bot and run a picture command (`/hub random`, `latest`, `today`, `year` or `stats`), that one screenshot is shrunk and sent through the bot's Worker to Discord (not stored, spoiler games never sent). File attachments in chat aren't kept after a refresh (the message stays, the file expires).
- **Your invite link is a key.** Anyone who has it can connect to you. If an old link gets around, reset your ID in Settings.
- **Third-party presence.** The optional "what's my friend playing" status comes from [nxapi's presence API](https://github.com/samuelthomas2774/nxapi) using the NSA ID you add. Hub only shows it, and nothing else depends on it.

## Good to know

- **Both people need the tab open.** There's no server holding messages for later, so Hub isn't a replacement for Discord when something is time-sensitive.
- **Video depends on your browser's codecs.** If a clip won't play (usually HEVC), Hub tells you why and lets you download it instead.
- **Edited clips are WebM, not MP4,** since browsers can't write MP4. Trimming and reels run in real time and need the tab in front, and GIFs are capped at 15 seconds with a limited palette.
- **Play time is only tracked while Hub is open** and an NSA ID is set.
- **Session albums and watch-together sessions aren't saved.** They only exist while you're connected.

## Run it yourself

Hub is plain HTML, CSS and JavaScript in a single `app.html` (the home page is `index.html`), with no build step and nothing to install. Serve the folder with any static server:

```bash
git clone https://github.com/CodyMKW/switch-hub.git
cd switch-hub
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Use `localhost` or HTTPS, because folder access, the microphone and installing as an app all require a secure context.

| File | What it is |
| --- | --- |
| `index.html` | The home page |
| `app.html` | The whole app |
| `game_ids.json` | Title ID to game name list |
| `sw.js`, `manifest.webmanifest` | Offline shell and install support |
| `logo.png`, `favicon.svg`, `icon-*.png`, `og-image.png` | Logo, icons and the link-preview image |
| `branding/` | The Discord app icon and scripts that regenerate the artwork |
| `CHANGELOG.md` | What changed in each version |

## Notice page

Hub has a built-in page for the day it needs to close, pause or explain itself. It is **off by default** and controlled by one file, `status.json`, in the root of the repo. Edit the file on GitHub, commit, and it takes effect for everyone after Pages redeploys (usually a minute or two; browsers may take up to about ten).

```json
{ "mode": "maintenance", "eta": "tomorrow evening", "updated": "2026-12-03" }
```

| `mode` | What visitors see |
| --- | --- |
| `off` | Nothing. Hub opens normally (the default). |
| `maintenance` | "Getting a tune-up", with an optional expected-back time. |
| `shutdown` | Closed by its maker, with a thank-you. |
| `nintendo` | Offline after a request from Nintendo (and a not-affiliated line). |
| `legal` | Unavailable for legal reasons. |

Optional fields, all text unless noted: `title`, `message`, `details` (replace or add to the wording), `eta`, `link` (`{ "label", "url" }`, https only), `contact`, `updated`, and `dismissible` (`true` adds a "Continue anyway" button, handy for maintenance). Leave a field as `""` to use the default. While a non-dismissible notice is up, Hub also stops connecting to friends. If `status.json` is missing, broken or unreachable, Hub opens normally. To preview a version without changing anything, open the site with `?preview-notice=shutdown` (or any mode) on the end.

### Notice Manager

Open `notice-manager.html` (on the live site it is at `/notice-manager.html`) to build the JSON without hand-editing: pick a screen, type in the fields, check the live preview, then **Copy JSON** and paste it over `status.json` on GitHub. Use **Off** to switch the notice back off. It only makes text, so visiting it changes nothing on the live site.

## Missing a game?

Hub's game names come from `game_ids.json`, which started as a fork of the community list in [RenanGreca/Switch-Screenshots](https://github.com/RenanGreca/Switch-Screenshots). If a game shows up as a long ID, you can rename it yourself in Hub, and a pull request adding its title ID and name here is always welcome.

The easiest way is to open a **Game ID submissions** issue (Hub can fill it in for you from its unidentified games list). A GitHub Action reads the issue, adds the game to `game_ids.json` and the built-in list, adds a changelog entry and a version bump, and opens one rolling pull request (`bot/game-submissions`) with `Closes #…` lines. It only ever adds new IDs and never merges by itself: the maintainer reviews and merges it. See `.github/workflows/game-submissions.yml`.

## Companion tools

A few small extras live in [`tools/`](tools/), and run in your browser at <https://codymkw.github.io/switch-hub/tools/>:

- **SD Card Sorter**: copy your captures into tidy folders named after each game.
- **Backup Checker**: see which captures are on your SD card but not in your backup yet.
- **Gallery Maker**: turn your captures into a gallery website you can host anywhere.

They only read your SD card and never upload anything.

## The original apps

Hub is the combined version of two earlier projects, and both of those still exist if you're curious:

- **[Switch Chat](https://codymkw.github.io/switch-chat/)**, the original chat app
- **[Switch Album Gallery](https://codymkw.github.io/switch-album-gallery/)**, the original gallery

They're **very old** and no longer updated, so they're missing nearly everything you've read about above, and they still have the old branding. Here's what they do and don't have, so you know what you'd be giving up:

| | Switch Chat (original) | Album Gallery (original) | Switch Hub |
| --- | --- | --- | :---: |
| Direct browser-to-browser connection and invite links | ✅ | ✅ | ✅ |
| One-on-one chat with read receipts, typing, reactions, edit and delete, files | ✅ | basic text chat only | ✅ |
| Browse your SD card, sort by date or game, search, favorites, slideshow, Random, On this day | | ✅ | ✅ |
| Browse a friend's gallery, spoiler games, rename games | | ✅ | ✅ |
| Switch presence (see what a friend is playing) | ✅ | | ✅ |
| Replies, pinned messages, markdown, conversation export | export and markdown only | | ✅ |
| Watch together, session album | | | ✅ |
| Guess the game, Guess the date, best shot vote | | | ✅ |
| Now playing banners, game-colored chat, shots strip | | | ✅ |
| Albums, select mode and zip, captions, duplicate finder | | | ✅ |
| Stats, Year in Review, journal, month, year and play time sorting | | | ✅ |
| Clip trimming and GIFs, redact and annotate, highlight reels | | | ✅ |
| Discord activity, welcome tour, installable app, new logo and link previews | | | ✅ |

The one thing the original gallery has that Hub doesn't is a "Detect USB Switch" button that checks for a Switch plugged in over USB. Hub reads your captures from a folder instead, which works for an SD card or a USB export.

Each original keeps its own local data, apart from the gallery's game names and spoiler settings, which Hub reads automatically when they're on the same domain.

## Credits

Built by [CodyMKW](https://github.com/CodyMKW), mostly so I could send Joseph my Splatoon screenshots without a middleman. Thanks to [PeerJS](https://peerjs.com/) for the peer-to-peer plumbing, [nxapi](https://github.com/samuelthomas2774/nxapi) for Switch presence, and [RenanGreca/Switch-Screenshots](https://github.com/RenanGreca/Switch-Screenshots) for the game list that got this started.

Switch Hub is a fan project and isn't affiliated with or endorsed by Nintendo. Nintendo Switch is a trademark of Nintendo.
