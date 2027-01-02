# Changelog

Patch notes for Switch Hub. Nothing fancy, just what changed and why.

## [1.73.0] - 2027-01-01

### Added
- **Three new games to play with a friend** (🎮 Games menu while you're connected). Each round one of you supplies a capture and the other guesses, then you swap. Scores feed your running series, just like the other games.
  - **🔎 Zoom-in race:** a picture starts zoomed right in and zooms out every few seconds. You both race to pick the game: the earlier you buzz in, the more points. If it's your own capture your buzzer unlocks on the 3rd zoom, and a wrong answer locks you out for the round.
  - **🧩 Screenshot grid:** a picture hides behind a 4x4 grid. Flip tiles one at a time, then risk a guess. Fewer tiles flipped means more points, and a wrong guess scores nothing.
  - **🌡️ Hot or cold:** one of you hides a secret spot in a picture. The other clicks around and gets Burning, Hot, Warm, Cool or Freezing hints (plus hotter or colder than the last click). Fewer clicks means more points.
- Only small pieces of a picture are sent while a round is running (zoom steps, single tiles, a hint for each click), and the full picture only shows once the round is over. Spoiler-marked games are never used, and Discord only ever says which game type you're playing.

## [1.72.0] - 2027-01-01

### Added
- A few seasonal touches. 🌸

## [1.71.1] - 2027-01-01

### Fixed
- **Dropdown menus in Settings were hard to read.** The Thumbnail size list (and any other dropdown) now uses dark colours with white text and a proper arrow, matching the rest of the app.

## [1.71.0] - 2027-01-01

### Changed
- **Settings got a full redesign.** Instead of one long scrolling box, Settings is now a proper window with a menu on the left (Profile, Appearance, Connection, Notifications, Discord, Games, Data & help). Each section has its own heading and tidy cards, and the on/off options are now smooth switches. On phones the menu becomes a row of tabs across the top and Settings fills the screen. Every setting works exactly as before, it's just organised and nicer to look at.

## [1.70.1] - 2027-01-01

### Fixed
- **The debug log wrongly said sessions "ended without a clean close" after you closed the tab yourself.** The tab being hidden as it closed re-created the "still running" marker. A closed page now stays closed, so that warning only appears for real crashes, killed tabs and forced reloads.

## [1.70.0] - 2027-01-01

### Added
- **Debug log.** Settings > Debug log > "View debug log" shows the most recent events Hub recorded on this device: errors, warnings, reloads, a tab being hidden or killed in the background, lost connections and new versions taking over. It keeps only the last ~250 entries (so it never grows), can be copied or downloaded to send to someone, and can be cleared. If a previous session ended without closing cleanly (a crash, or a forced reload), the next start notes that. It never records messages, captions, or friend and game names, and it is never uploaded.

## [1.69.0] - 2027-01-01

### Added
- **See your friends' favourites.** When you open a friend's gallery, the captures they marked as favourites get a 💜, and a new 💜 filter button shows only those. It updates live when they heart something. Turn it off in Settings > Favourites ("Let friends see which of my captures are favourites"); it is on by default, and only the fact that something is a favourite is shared.
- **Captions filter.** A new 📝 button shows only captures that have a caption, in your own gallery and in a friend's (in the Dock layout it is in the Filter menu, along with the friend-favourites option).

### Fixed
- **Spamming reactions made the screen flash.** Reactions in the viewer are now limited to a few on screen at a time, the reaction buttons ignore presses that come faster than five a second, and a reaction is only saved onto a capture (and announced with a pop-up) once, however often it is pressed.

## [1.68.1] - 2027-01-01

### Fixed
- **The start screen could not be scrolled on a phone.** Its content is taller than a phone screen and was being clipped, so swiping did nothing. It now scrolls (and is still centred when it fits).
- **The Classic layout's menu button did nothing on phones.** Its code was removed by accident together with "Link another device" in 1.67.0; it is back.
- **The Year in Review banner covered the menu button on phones** (Classic layout), so tapping the menu button hit the banner instead. On phones the banner now sits at the bottom of the screen.

## [1.68.0] - 2027-01-01

### Added
- **Merge friends.** Every browser has its own ID, so a friend who uses Hub in two browsers showed up twice. Open a friend's profile card and press "Merge with…", pick the other entry, then choose which one to keep. Their chats are combined, and both browsers are recognised as that one friend from then on (including when they connect to you).

## [1.67.0] - 2027-01-01

### Changed
- Cards and list view no longer call everything that isn't a real game "Unknown game". The Switch's own screens show their name ("Nintendo Switch", "Nintendo Switch Online", "System message" for error screens), and only games Hub really can't identify say "Unidentified game".
- A friends list that ended up with several copies of the same friend is tidied once, keeping the right one and merging the chats.

### Removed
- **Link another device** (added in 1.65.0). The backup file is the way to move your data between devices.

## [1.66.0] - 2027-01-01

### Changed
- **The Classic layout now works properly on phones and small tablets.** Below 860 px wide the sidebar turns into a slide-in menu (new menu button top left, tap outside or press Esc to close, and it closes itself when you pick something), so the gallery and chat get the whole screen instead of being pushed off to the side. The top bar wraps neatly with full-width search and Gallery/Chat tabs, the grid goes two across, chat bubbles and the message box fit the screen (and respect the phone's home-bar area), windows fit the width, and menu rows are bigger to tap. Desktop Classic and the Dock layout look exactly as before.

## [1.65.0] - 2026-12-31

### Added
- **Link another device.** Settings has two new buttons, "Send my data to another device" and "Get data from another device". One device shows a one-time 8-character code, the other types it, the sender approves, and your profile, friends, chats, captions, favourites and other Hub data are copied over directly between the two devices (no account, nothing stored on a server). Your peer ID and Discord sign-in are not copied, so each device keeps its own.

## [1.64.2] - 2027-01-01

### Added
- Two more games in the list: Scribblenauts Mega Pack and Kao the Kangaroo. Thanks to whoever submitted them!

## [1.64.1] - 2026-12-31

### Fixed
- The "Add captures to SD card" button now matches the other sidebar buttons: it has a proper Dock-layout style and a soft hover instead of turning white with black text.

## [1.64.0] - 2026-12-31

### Added
- **Add captures to your SD card.** A new button under your SD card (Chrome, Edge or Opera on desktop) copies screenshots and videos that still have the Switch's own file names into the same folders the Switch uses (`Nintendo/Album/YYYY/MM/DD/`). Before anything is written Hub shows you which folder each file goes into, which new folders it would create, and which files it skipped (names in the wrong format, or already on the card). Nothing is ever overwritten or renamed. After saving, the new captures show up in your gallery straight away.

## [1.63.0] - 2026-12-31

### Added
- Some Discord commands now take optional extras: `/hub year year:2018` shows any year (not only this one), `/hub today month:3 day:4` shows any date, and `/hub random type:video` or `/hub latest type:video` pick only videos (you get a frame) or only photos. Leave them out and the commands work exactly as before.

## [1.62.0] - 2026-12-31

### Added
- Discord command answers now come with pictures. `/hub latest` shows your newest capture (a frame, if it is a video), `/hub today` shows one of your captures from this day in a past year, `/hub year` shows one from your busiest month, and `/hub stats` has a small sample screenshot. `/hub random` keeps working as before. Games you marked as spoilers are never shown. Each picture is shrunk to a normal-sized JPEG and goes through the bot's Worker to Discord without being stored. Whole videos are not sent (Discord's size limit is too small for Switch clips), only a frame.

## [1.61.1] - 2026-12-31

### Added
- Settings > Discord commands now has an **Add Switch Hub to your Discord account** button that opens Discord's install page, with the steps numbered (add it, then run /hub link and enter the code).

## [1.61.0] - 2026-12-31

### Added
- **`/hub random`** sends a random screenshot from your open Hub into Discord (shrunk to a normal-sized JPEG, spoiler games skipped). It is the one command that uploads anything: the picture goes through the bot's Worker to Discord and is not stored.

### Changed
- Discord command answers are now neat cards with labelled fields instead of plain text.
- If Hub is closed, the command now says so straight away when the tab closes properly, and otherwise stops saying "thinking..." after about 25 seconds with a "Switch Hub did not answer" message.

## [1.60.0] - 2026-12-31

### Added
- **More Discord commands:** `/hub latest` (your newest capture's date), `/hub today` (captures from this day in past years), `/hub year` (this year's photos, videos, active days and busiest month) and `/hub ping` (is Hub open, and which version). `/hub stats` and `/hub friends` are now visible to everyone in the chat, while `/hub link` and `/hub unlink` stay private. Still counts, dates and friend names only, never game names or captions.

## [1.59.0] - 2026-12-31

### Added
- **Discord commands.** Add Switch Hub to your Discord account and use `/hub stats` (capture, game, favourite and friend counts) and `/hub friends` (who is online on Switch) from DMs or any server. Link once with `/hub link` in Discord and the code in Settings > Discord commands. A small Cloudflare Worker (`bot/worker.js`) passes the command to your open Hub tab and sends its answer back, so it only answers while Hub is open. Answers are counts and friend names only, never game names, captions or messages.

## [1.58.0] - 2026-12-30

### Added
- **Log in with Discord.** In Settings, under Avatar, there is a new "Log in with Discord" button. Sign in and your Discord profile picture becomes your Hub avatar (it shows up first in the avatar list, and you can still pick any Hub avatar whenever you like). There is also a "Use my Discord name" button and a "Sign out" button. Hub only asks Discord for your name and picture (never your messages or servers), keeps just your name, id and picture on this device, throws the login away straight away, and uses no server. Friends see your Discord picture in chat, the friends list and profile cards.

## [1.57.2] - 2026-12-26

### Added
- Five more games in the list: The Walking Dead: A New Frontier, The Walking Dead: Season Two, and Grand Theft Auto III, Vice City and San Andreas (The Definitive Editions). Thanks to whoever submitted them!

## [1.57.1] - 2026-12-25

### Added
- One more game in the list: The Walking Dead. Thanks to whoever submitted it!

## [1.57.0] - 2026-12-25

### Changed
- **The Switch's own screens are no longer counted as games.** "Nintendo Switch", "Nintendo Switch Online" and "Error Overlay" (the home menu, profile, overlays and the Online app) still show in your gallery under their name, but Hub no longer counts them as games. They are left out of the game totals, top games, Player card, Year in Review, Wrapped, Milestones and the games.
- All the "Nintendo Switch 2" and "Nintendo Switch - Profile" entries in the game list are now just "Nintendo Switch", so those screenshots group under one name.

### Added
- Two more games in the list: BATTLE CRUSH and Mega Man Star Force Legacy Collection. Thanks to whoever submitted them!

## [1.56.1] - 2026-12-25

### Fixed
- **Unload stays unloaded.** If you unload your SD card, refreshing the page no longer opens the last folder again by itself. The "Reopen last folder" button is still there when you want it, and loading a folder clears the setting.

## [1.56.0] - 2026-12-24

### Added
- **Caption battle** (🎮 Games, while connected to a friend). You take turns picking a capture. You both write a caption, then rate each other's with 1 to 5 laughs. More laughs wins the round and the totals decide the game. Captions only exist inside the game and never show in your Discord status. 4 or 6 rounds, and it adds to your running series.
- **Sketch it**, a Pictionary-style game. One of you gets a screenshot from one of your own games and draws it on a shared canvas (you can both watch the strokes appear live). The other guesses which game it is from four choices, with two tries and 60 seconds. Faster guesses score more, the points are shared as a team, and you swap roles every round.

## [1.55.1] - 2026-12-23

### Fixed
- **Dock layout top bar.** On a friend's page the Gallery/Chat tabs, search box and Presence button crowded the name, so it was covered. The name now keeps its space, the search box shrinks to fit, and on narrow windows the search box and version label step aside.

## [1.55.0] - 2026-12-23

### Changed
- **Switch Presence moved out of the sidebar.** It no longer sits with Friends. There is now a small Presence button (a game controller, with a green number when someone is playing) in the top bar in both layouts and on phones. It opens a panel with the same list, plus + Add. Click away or press Esc to close it. Before, phones did not show presence at all in the Dock layout.

## [1.54.0] - 2026-12-23

### Added
- **Unload your SD card.** A small eject button on the My SD Card row clears your gallery from Hub after a confirmation. Nothing on the card is touched, connected friends see an empty gallery, and your captions, favourites and albums are kept. "Reopen last folder" or Load brings it all back.

## [1.53.0] - 2026-12-23

### Added
- **Your captions in highlight reels.** If you wrote a caption for a screenshot or clip, the reel now shows it in quotes (up to two lines) in a box just above the game and date, like in Year in Review. It is part of the "Game, date & my captions" option, so untick that to hide both.

### Changed
- In the reel maker, clips now default to their full length instead of 6 seconds. Lower the "for" number if you only want part of a clip.

## [1.52.1] - 2026-12-23

### Fixed
- The "Can't reach the connection server" notice could stay on screen forever. If the very first connection attempt failed, the connection library gave up for good and Hub never tried again. Hub now starts a fresh connection after a short wait (1.5 seconds, then longer each time, up to a minute), tries again straight away when you come back to the tab, and you can also tap the notice to retry. The notice goes away as soon as it connects.

## [1.52.0] - 2026-12-23

### Added
- **Version label.** The version number now sits next to the clock (on phones it only appears when an update is ready). Clicking it checks for updates.

### Changed
- **Quiet updates.** The "A new version is ready" pop-up with the Reload button is gone. When a new version has been downloaded, the version label turns into a small "Update ready" button. If nothing would be lost (no library loaded, no friend connected, nothing half-typed in chat), Hub reloads itself, either when you switch away or right as it opens. Otherwise the new version simply takes over the next time you open Hub, or when you click the label.

## [1.51.1] - 2026-12-23

### Changed
- The unidentified games list now has one Submit button. Type a title (and an optional note) for each game you know, leave the rest blank, and everything goes into a single GitHub issue instead of one per game. The button shows how many games it will send, and there is a Copy details button too. With just one unidentified game it works like before. The GitHub issue form now says how to add more than one game.

## [1.51.0] - 2026-12-23

### Added
- **Hub now notices unidentified games.** After you load your SD card, Hub quietly checks the newest game list. If some of your games still aren't in it, it asks once: "2 unidentified games found. Identify them?" Pressing Yes opens a list with a few pictures of each game, where you type the title and press Submit to open a ready-filled GitHub issue. "Not now" skips it, and "Don't ask me again" turns the question off. Hub never asks about the same game twice, and stays quiet when you're offline.

### Changed
- Games → Submit an unidentified game now opens that same list when you have more than one, instead of a pick-one menu limited to 8.

## [1.50.9] - 2026-12-22

### Added
- Seven more games recognised in the database: Moving Out 2, The Four Kings Casino and Slots, Resident Evil Village Cloud, Warframe, Apex Legends™, Root Letter: Last Answer and Fishing Planet.

## [1.50.8] - 2026-12-22

### Added
- Six more games recognised in the database: Knockout City™, Knockout City™ Cross-Play Beta, Tray Racers!, Timberman VS, Cities: Skylines - Nintendo Switch Edition and WBSC eBASEBALL: POWER PROS.

## [1.50.7] - 2026-12-22

### Added
- Two more games recognised in the database: Growtopia and Overwatch.

### Changed
- Both "Fortnite for Nintendo Switch" entries are now just "Fortnite", so all Fortnite captures group under one game. The built-in offline list was refreshed to match.

## [1.50.6] - 2026-12-22

### Added
- Four more games recognised in the database: SEGA Genesis - Nintendo Switch Online, MotoGP™19, Catherine: Full Body and Monster Energy Supercross - The Official Videogame 2.

### Changed
- The Nintendo Classics entries now use the names from the official eShop listings (for example "Super Nintendo Entertainment System - Nintendo Classics"). The built-in offline list was refreshed to match.

## [1.50.5] - 2026-12-22

### Changed
- The built-in game list (used offline, or before the first online check) is now a full copy of the live list: about 100 more games recognised offline, plus the newer names such as Nintendo Classics.

## [1.50.4] - 2026-12-22

### Added
- Two more games recognised in the database: Resident Evil and My Hero One's Justice.
- The built-in game list now has the Mega Man Battle Network Legacy Collection Vol. 1 and Vol. 2 the right way round, matching the live list.

## [1.50.3] - 2026-12-22

### Changed
- Settings: "Request High-Res Thumbnails" is now "Load full-size files from friends", with a line explaining it. It never changed the thumbnails in the grid; it only decides whether a friend's capture opens at full quality or as a small preview in the viewer.

## [1.50.2] - 2026-12-22

### Fixed
- New games from the community list now show up on their own much sooner. Before, the list was only re-checked every 6 hours, so newly added games stayed "unknown" until you pressed Refresh in Settings. Now, if any of your captures are still unnamed, Hub re-checks (at most every 10 minutes) and also checks right after you load your SD card.
- The game list is now fetched from the `main` branch (the repository no longer has a `master` one).

### Removed
- The old `leak` page and its picture folder, which nothing else linked to.

## [1.50.1] - 2026-12-22

### Added
- Three more games recognised in the database: Crush Crush, Cat Girl Without Salad: Amuse-Bouche and NARUTO SHIPPUDEN: Ultimate Ninja Storm Trilogy.

## [1.50.0] - 2026-12-20

### Added
- **Share to Switch Hub.** On the installed app, share a screenshot or clip from another app (a phone's gallery, say) and pick Switch Hub. You choose a friend and it is ready to send in chat.
- **Open with Switch Hub.** `.jpg` and `.mp4` captures can be opened with the installed app from your file manager. They are added to your gallery.
- **Icon shortcuts.** Long-press the app icon for Chat, Gallery, Stats and Settings.

## [1.49.2] - 2026-12-20

### Changed
- Dock layout: the Joy-Con icon at the bottom is redrawn with rounded Joy-Con bodies, sticks and buttons, and the page dots next to it are a little bigger (four of them).

## [1.49.1] - 2026-12-20

### Changed
- Dock layout: the Settings icon is now a cog wheel instead of a sun-like icon, so it no longer looks like a theme switch.

## [1.49.0] - 2026-12-20

### Changed
- **Dock is now the default layout** for new visitors, and for anyone who never picked a layout. Anyone who chose Classic in Settings keeps Classic. You can switch any time in Settings → Layout.

## [1.48.3] - 2026-12-20

### Changed
- The Dock tour's "The icon column" highlight now hugs just the icons instead of the whole empty column.

## [1.48.2] - 2026-12-20

### Fixed
- **Welcome tour in the Dock layout.** The Settings step now points at the gear in the new icon column (the old one in the friends rail is gone), and Dock gets an extra "The icon column" step explaining the pop-overs and arrow-key navigation. Classic's tour is unchanged.

## [1.48.1] - 2026-12-20

### Added
- **Clip lengths.** Videos in the Dock layout now show their length on the tile ("30s", or "1:05" for longer ones) instead of "MP4", like the Switch album. Hub reads the length while it makes the thumbnail and remembers it, so clips already in your thumbnail cache pick it up the next time you scroll past them. Classic still shows MP4.

### Fixed
- The home page and README screenshots now carry a version tag, so browsers (and the offline cache) fetch the new Dock screenshots instead of showing the old ones.

## [1.48.0] - 2026-12-20

### Changed
- **Dock layout got a Switch 2 album makeover.** The big glass panel is gone. In its place: a column of large icons next to your friends rail (Tools, Select, Filter, Sort, Stats, Settings), a thin header that shows the sort and count ("By Game | All (26)") plus the clock, a calmer five-across grid with small rounded tiles, a clip tag on videos, and a footer with Joy-Con status dots and B Back / A Open hints. Arrow keys now move a glowing highlight around the grid and Enter opens it; the B and A hints work as buttons too. On phones the icons become a row under the header. Everything still works the same; the sort list and tools just live in pop-overs behind their icons.

## [1.47.3] - 2026-12-20

### Changed
- Removed the "NEW" label from the Dock layout in Settings, and the word "new" from the welcome-screen button.

## [1.47.2] - 2026-12-20

### Changed
- New users now get a random avatar from ten characters instead of five: Mario, Luigi, Peach, Yoshi, Bowser, Kirby, Ganon, Link, Inkling Girl and Donkey Kong. Existing profiles are unchanged.

## [1.47.1] - 2026-12-20

### Changed
- **Milestones:** "Squad II" (5 friends) is gone. In its place Shutterbug gets a new top tier, Shutterbug V, for 10,000 captures. "Squad I" is now just "Squad".

## [1.47.0] - 2026-12-20

### Added
- **Richer Discord activity.** The card now shows which gallery view you're using ("Browsing my gallery · Polaroid view"), how many captures and games you have, "Late-night browsing" after midnight, your best capture streak when you hover the image, and how many unread chat messages are waiting while you chat. It also knows when you're watching your Year in Review video (while it's actually playing) or making it, when you're watching a Year in Review recap, looking at a game profile, helping identify a game, or Hub is sorting through a big folder. Still counts only: no game names, captions or messages. Switching off "Show other Hub activities" gives you the old, simpler card.

## [1.46.4] - 2026-12-19

### Added
- Three more games recognised in the database: SEGA AGES Sonic The Hedgehog, SEGA AGES Sonic The Hedgehog 2 and Stellar Blade Complete Edition.

## [1.46.3] - 2026-12-19

### Added
- Three more games recognised in the database: STAR WARS: Knights of the Old Republic, Super Mario Galaxy and Super Mario Galaxy 2 (thanks for the submissions!).

## [1.46.2] - 2026-12-19

### Changed
- **Avatars:** Goku, Kanna, Momo and Senku now use new artwork with proper backgrounds.

## [1.46.1] - 2026-12-19

### Fixed
- **New avatars:** Goku, Kanna, Momo, Octoling Girl, Senku and Inkling Girl now reach the bottom edge of the circle, so the background colour no longer peeks out underneath them.

## [1.46.0] - 2026-12-19

### Added
- **8 new avatars:** Donkey Kong, Goku, Inkling Girl, Kanna, Momo Yaoyorozu, Octoling Girl, Pikachu and Senku. They're in the avatar picker in Settings (24 total). New users still only start with the five Mario characters.

## [1.45.4] - 2026-12-19

### Changed
- **Redact & annotate** got a glow-up. The toolbar is now grouped into Tools, Style and History, the slider is clearly labelled "Brush size" with a live preview dot and a value, the colour picker is a big swatch, active tools glow, and the image sits on a checkerboard backdrop. Everything works exactly as before, and it looks good on phones too.

## [1.45.3] - 2026-12-19

### Changed
- **New users** now start with a random avatar from Mario, Luigi, Peach, Yoshi and Bowser only. Everyone can still pick any avatar in Settings, and existing profiles are not touched.

## [1.45.2] - 2026-12-19

### Fixed
- **Offline mode:** with no internet, Hub no longer pops up "Connection error: network" over and over. A small banner at the bottom of the screen now says you're offline (your SD card gallery still works), it never blocks anything, and it disappears by itself when you're back. Hub also stops retrying into the void while offline, reconnects as soon as the connection returns, and backs off quietly if the connection server itself can't be reached. Other connection errors are limited to one toast every 30 seconds.

## [1.45.1] - 2026-12-19

### Fixed
- **Duplicate finder:** it used to show only a quick "Scanning for duplicates..." toast, then nothing until the scan ended, which on a big library looked like it hadn't done anything. A progress window now opens straight away with a progress bar, a running count of files compared and duplicate sets found, and a Cancel button. When it finishes it tells you clearly what it found, including a "no duplicates, all N files are unique" message.

## [1.45.0] - 2026-12-19

### Changed
- **Faster gallery:** tiles now show a small cached thumbnail instead of decoding every full-size capture, and clips only start playing while you hover them. Thumbnails are made as tiles scroll into view, two at a time, and saved on your device, so the next visit paints from the cache and never has to touch the big files. This should make scrolling and paging noticeably lighter on slower computers and big libraries. If a thumbnail can't be made, Hub falls back to the original, and clips that can't play still show the "Preview unavailable" tile.
- **Opens instantly:** the app is now kept on your device and opens straight from the saved copy while it checks for a newer one in the background. When a newer version is found, a small "A new version of Switch Hub is ready" bar offers a Reload. The notice page (maintenance mode) is still always checked live.

### Added
- **Reopen last folder:** Hub remembers the last folder you loaded (just the folder's address, never its contents). Next time there is a Reopen button on the welcome screen and in the sidebar, and if your browser still has permission it loads automatically. If the card was removed you will be asked to pick it again.

## [1.44.1] - 2026-12-18

### Changed
- **Home page and README:** every screenshot that still showed Groups, Voice call or Palette has been retaken, so they match the app as it is now, and the home page features list now includes Gallery views. Wrapped now has screenshots too (a story slide and the poster) on the home page and in the README.

## [1.44.0] - 2026-12-18

### Removed
- **Game palette** tool (the 🎨 Palette button and its Quick jump entry). You can still pick a game's colour from the gallery's game header.

### Fixed
- **Gallery views:** in Cards, List and Polaroid the little 💬 caption bubble no longer sits on top of the caption text it was pointing at. Emoji reactions still show, now at the top corner of the picture.

## [1.43.0] - 2026-12-18

### Added
- **Gallery views:** a new 🖼️ View button (or press `V`, or find it in Quick jump) lets you change how your captures are laid out. The classic **Grid** is still the default. The others are **Cards** (bigger pictures with game, date and caption underneath), **List** (one row per capture), **Mosaic** (favourites and captioned shots get big tiles), **Polaroid** (slightly crooked instant photos with a caption strip) and **Wall** (square tiles edge to edge). Hub remembers your choice, the Thumbnail Size setting still applies, and Cards, List and Polaroid show "Hidden game" for games you've marked as spoilers.

## [1.42.2] - 2026-12-18

### Changed
- **Wrapped:** the "New this year" slide now lists up to ten new games (was five) before showing "and N more".

## [1.42.1] - 2026-12-18

### Added
- **Game profiles from the gallery:** when the gallery is sorted by game or by play time, click a game's name in its section header to open that game's profile. Before, the only way in was Quick jump.

### Fixed
- The preview image shown when you share Hub on Discord or social media still listed "Group chats" and "Voice calls". It now shows Gallery, Chat, Games and Watch together.

## [1.42.0] - 2026-12-18

### Removed
- **Group chats and voice calls are gone.** Hub is back to what it does best: the gallery, one-on-one chat, watch together and the games. Any old group chats saved in your browser are cleaned up automatically the first time you open Hub, and the backup file no longer includes them.

### Changed
- Tidied the welcome tips, the tour, the quick-jump list, the Dock layout, the home page and the README so none of them mention groups or calls any more.
- Hub loads a little faster and the page is smaller now that thousands of lines of group and call code aren't being carried around.

## [1.41.0] - 2026-12-17

### Added
- **Submit an unidentified game:** when a game's ID isn't in the database yet, you can now send it in without leaving Hub. Open a game's Edit Game Name window and click "Submit it so everyone gets its name", or search "Submit an unidentified game" in Quick jump (it lists your unidentified games, most captures first). A small form shows a few of your shots from that game so you can recognise it, plus the ID, a name field and optional notes. "Open pre-filled GitHub issue" jumps straight to a new issue on the repo with the title, ID, name, notes and how many captures you have already filled in, and "Copy details" gives you the text instead. You'll need a GitHub account to post it, and nothing is sent until you press the button on GitHub.

## [1.40.2] - 2026-12-17

### Fixed
- **Wrapped:** on some window sizes the text on the slides was cut off at the right edge ("Daytime Player", big numbers, long game names). The slides now size their padding and text from the slide itself instead of the whole window, so everything fits.

## [1.40.1] - 2026-12-17

### Fixed
- **Wrapped:** the "New this year" slide ran off the screen when you had lots of new games. It now shows the first five (long names get trimmed) plus "and N more", and every slide is kept on screen if its content is ever taller than the window.

## [1.40.0] - 2026-12-17

### Added
- **Backup and restore:** Settings now has "Save a backup" and "Restore from a backup". The file holds your captions, favourites, albums, best-of picks, spoiler marks, game names and colours, friends, groups, chats, journal, reactions, high scores and profile. Restoring asks first, replaces those items and reloads. Your screenshots are never touched, and your peer ID and Discord sign-in are deliberately left out so a restore on a second device can't clash with this one or leak a login.
- **Keyboard shortcuts:** press `?` for a list. New: `/` jumps to the search box and `R` opens a random screenshot (both only when you're not typing or in a window). Also in Quick jump as "Keyboard shortcuts".
- **Game profiles:** a page for each game with its captures, photos and clips, first and latest capture, best day, longest streak, tracked play time, a by-year (or by-month) chart and a few of your shots. Click a game's name in the Top games part of Stats, or search "Game profile" in Quick jump. "Show in gallery" filters the gallery to that game. Spoiler games hide their pictures.
- **Wrapped, more to see:** the total slide now compares with the year before ("43% more than 2025"), and there's a new "New this year" slide listing the games you started capturing that year.

### Changed
- The home page and README mention Wrapped, game profiles, backup and the shortcuts.

## [1.39.3] - 2026-12-17

### Added
- One more game recognised in the database: Good Night, Knight.

## [1.39.2] - 2026-12-16

### Changed
- **Wrapped:** when you have captures from more than six years, the year picker now says it's showing your six most recent years and that older ones are included in All time.

## [1.39.1] - 2026-12-16

### Changed
- **Wrapped poster:** the Switch Hub logo now sits in the top right corner, and "Made with Switch Hub" and the date are moved down so they no longer crowd the player-type banner when you have five games listed.

## [1.39.0] - 2026-12-16

### Added
- **Wrapped:** a new "✨ Wrapped" button (next to Stats, and in the command palette) plays your year back as a story, like the music apps do. Pick a year (or all time) and it walks through your total captures, your number one game, your top games, your busiest month, your best day and longest streak, and what kind of player you are (Early Bird, Daytime Player, Prime Timer or Night Owl). Tap the right side or press the right arrow to skip ahead, the left side or left arrow to go back, and Esc to close.
- **Wrapped poster:** the story ends with a tall poster of your stats (year, avatar and name, total, screenshots from your top game, top five games, busiest month, best day, streak and your player type) that you can save as a PNG or send straight to a friend in chat. Games marked as spoilers are left out.

## [1.38.5] - 2026-12-09

### Added
- Two more games recognised in the database: Guardian Tales and DRAGON BALL: THE BREAKERS Beta Version.

## [1.38.4] - 2026-12-07

### Added
- **Closing screen for Highlight Reels:** reels now end with a 4-second outro: the Switch Hub logo, "Thanks for watching", your avatar and name, your favourite game and friend code, and a small "Made with Switch Hub". It fades in piece by piece to match the title card. There's a "Closing screen at the end" checkbox in the reel maker (on by default) if you'd rather the reel just end on the last clip.

## [1.38.3] - 2026-12-07

### Added
- **Avatar and profile info on Highlight Reels:** the title card now shows your avatar next to the "Cody · N moments" line, with your favourite game and Switch friend code underneath (from Settings). There's a checkbox in the reel maker to leave it off, and it only shows on reels that have a title.

## [1.38.2] - 2026-12-07

### Added
- **Your avatar on the Year in Review video:** your profile picture now appears in a red-ringed circle next to your name on the opening card. There's a checkbox in the video maker to leave it off.

## [1.38.1] - 2026-12-07

### Added
- **Profile info on the Year in Review video:** the closing card now shows your favourite game and Switch friend code (both from Settings) under "Most played". There's a checkbox in the video maker to leave them off, and nothing extra appears if you haven't filled them in.

## [1.38.0] - 2026-12-07

### Added
- **Profile cards:** click a friend's avatar (in the friends list, in a chat, or their name at the top) to open their profile: avatar, name, status, what they're playing right now, bio, favourite game, how long you've been friends, messages sent, best-of wins between you, and a copy button for their Switch friend code. Chat and Gallery buttons are on the card too.
- **Profile settings:** Settings now has a short bio (160 characters), favourite game, an optional Switch friend code and a profile colour, plus a "Preview my profile" button to see exactly what friends see. Everything is optional and only goes to friends you're connected to.
- Friends added from now on remember the date you became friends. Older friends just don't show that line.

## [1.37.0] - 2026-12-05

### Added
- **Music for the Year in Review video:** the video now has a soundtrack (the 2:12 song, `music/year-in-review.mp3`). It fades in at the start and fades out at the end, and is trimmed to fit if you pick fewer shots. There is a "Music" checkbox in the maker (on by default) if you want it silent. It works for both the WebM and the MP4 the maker can produce, and the sound is accounted for in the "Under 20 MB" size. If the music can't be loaded, the video is made without it.

## [1.36.1] - 2026-12-05

### Fixed
- **Captions (and favourites, albums and reactions) showing up on other screenshots:** when several screenshots of the same game have the same file date (common when they were copied together), they were treated as one picture, so a caption added to one appeared on all of them. Each now keeps its own. Screenshots that were already mixed up are split when you load your SD card: an old caption stays on the first of the group (by file name) and will need re-adding on the others, and old favourites, reactions and album entries stay on all of them. Nothing else you saved moves.

## [1.36.0] - 2026-12-05

### Added
- **Year in Review video:** a new **Choose my own shots** button. It opens a window with every screenshot from the video's year, grouped by month. Tap the ones you want (up to 20, at least 6), and the ones already picked start selected. **Fill the rest for me** completes your choice at random, **Clear** starts over, and **Use these shots** puts them in the video. They always play in the order they were taken, and screenshots from spoiler-marked games are left out.

## [1.35.10] - 2026-12-05

### Added
- **Year in Review video:** screenshots you gave a caption now show it in the video. It appears in quotes, in italics, above the game name and date, fades in a moment after them, and wraps to two lines (longer ones end in "..."). Screenshots without a caption look exactly as before. It follows the captions checkbox, which is now called "Captions (game, date and your own)".

## [1.35.9] - 2026-12-05

### Fixed
- **Video rendering on slow computers:** rendering a Year in Review video or a highlight reel was much slower while the tab was in front than when you switched away. The blurred glass effects and animations on the page behind the render window were using up the processor. They now switch off while a video renders (and back on afterwards), and the progress bar repaints less often. In a test, the same render took about 20 seconds instead of 34.

## [1.35.8] - 2026-12-05

### Added
- **Year in Review video on slow computers (Chromebooks):** before rendering, the maker now times a few frames on your computer. If the normal video encoder (VP9) is slow and H.264, which many Chromebooks do in dedicated hardware, is much faster, it renders with H.264 and saves an **MP4** instead of a WebM. MP4 also plays and uploads everywhere, Discord on phones included. Fast computers are unchanged and still make the slightly sharper WebM. The status line says which one it picked, and the browser console (F12) shows the timing result.

## [1.35.7] - 2026-12-05

### Added
- **Year in Review video, for slower computers (Chromebooks and the like):** it now asks the computer's video hardware to do the encoding first, which can be many times faster than the processor on a Chromebook, and quietly starts over with the normal encoder if the hardware can't handle it. There is also a new **540p (fastest)** choice next to 720p and 1080p, which renders in roughly 25% less time here and is the quickest way to get the video on a weak computer. The video is the same length and still under 20 MB.

## [1.35.6] - 2026-12-05

### Changed
- **Year in Review video:** it should render noticeably faster on computers with several cores, with nothing changed in the video. The video is now encoded in up to four pieces at the same time and joined at the end, instead of one frame after another on a single encoder. The pictures, length and file size are the same. The title sequence's background pictures also load at the same time now, which shortens the wait before the progress bar starts moving.

## [1.35.5] - 2026-12-05

### Added
- **Home page FAQ:** a new entry answering whether Switch Hub is vibe coded (it is).

## [1.35.4] - 2026-12-05

### Changed
- **Home page, What's new:** the three version cards now show more of each changelog entry. Every item has its section tag (Added, Fixed, Changed), its headline, and the explanation under it, up to four items per card, with a "+ N more in the changelog" note when there are more. Before it only showed the first few words of each.

## [1.35.3] - 2026-12-05

### Added
- One more game in the database: Road 96.

## [1.35.2] - 2026-12-04

### Changed
- **Year in Review video:** the "Under 20 MB" version now renders about 20% faster. It uses 24 frames per second (the film standard) instead of 30, so there are a fifth fewer frames to encode. The slow zooms and dissolves look the same, and the file stays about 18 MB. "Best quality" is unchanged.

## [1.35.1] - 2026-12-04

### Added
- **Year in Review video:** a file size choice. It now defaults to "Under 20 MB (fits Discord)", which holds the whole video to about 18 MB so it can be uploaded to Discord for free. The screenshots still look sharp since they barely move. "Best quality (large file)" keeps the old, much bigger version (about 60 MB).

## [1.35.0] - 2026-12-04

### Changed
- **Year in Review video:** a much fancier cut. It opens with a title sequence (your screenshots drifting behind a big shimmering year), then each screenshot holds for 7 seconds (it was 5) with a slow drifting zoom and a soft dissolve into the next. Month chapter titles appear as the year goes on, captions slide in with the game and date, and there is a gentle vignette, warm light and floating dust, a shot counter and a thin progress line along the bottom. It closes on a "That was 2026" finale where your captures, days played and games count up, plus your most played game. The video is about 2 minutes 10 seconds, so rendering takes a few minutes (a bit slower than before on purpose): keep the tab open. The file is bigger too, since every frame now moves.

## [1.34.4] - 2026-12-04

### Fixed
- **Highlight Reel:** clips could come out choppy (a few frames a second) on computers that encode slowly, because the clip kept playing in real time while frames were being made and the ones in between were lost. The maker now notices the first skipped frame and switches to going through the clip one frame at a time, so every frame is kept and the video stays smooth. Rendering is slower on those computers, but the result isn't laggy.

## [1.34.3] - 2026-12-04

### Fixed
- **Highlight Reel:** a clip could stop the render with "Rendering stalled" even though the tab was in front. If the browser stops sending frames while a clip plays, the maker now carries on by stepping through that clip frame by frame instead of giving up. It is a little slower but it finishes, and the rest of the reel uses that method too. A frame that simply takes a while to encode no longer counts as a stall either.

## [1.34.2] - 2026-12-04

### Fixed
- **Home page tour:** after opening the Year in Review or Milestones tab, the card pictures stayed on screen under the Gallery, Viewer, Chat and Games tabs. They now disappear when you switch back.

## [1.34.1] - 2026-12-04

### Fixed
- **Home page:** the Year in Review and player card pictures next to "Your year, beautifully wrapped." were squashed; they now keep their proper shape.
- **Home page:** the card pictures now use real game names and a made-up player, Mario, instead of placeholder game names and a real name.

## [1.34.0] - 2026-12-04

### Added
- **A proper home page.** The front door of the site (`index.html`) is now a home page that explains Switch Hub: what it does, how it works, screenshots of the gallery, chat, games and cards, how to get started, a "What's new" section that reads the latest entries from this changelog, and an FAQ. Its **Open Switch Hub** buttons lead to the app. It follows the same notice page as the app, so a maintenance or shutdown notice covers it too.

### Changed
- **The app moved to `app.html`.** Everything works exactly as before; only the address changed. Your friends, chats and settings are untouched. Invite links you make now point at `app.html`, and old invite links (which point at the home address) are passed straight on to the app. Discord sign-in now returns to `/app` (the address registered in the Discord developer portal). The installed app now opens `app.html` directly.

## [1.33.1] - 2026-12-04

### Fixed
- **Year in Review video: "Make my video" now works before your SD card is loaded.** If nothing is loaded yet, the reveal, banner, welcome card and sidebar buttons say "Load SD card" instead, open the folder picker, and then open the video maker automatically once your captures are in. Closing the picker without choosing does nothing.

## [1.33.0] - 2026-12-04

### Added
- **The Year in Review video is now announced properly while it's available.** All of this appears only during the limited-time window and disappears when it closes:
  - A full-screen reveal with fireworks the first time you open Hub in the window ("Your Year in Review is ready"), with a days-left badge, **Make my video** and **Maybe later** (Escape also closes it). It plays once per year.
  - A glowing, animated banner across the top of every screen with a **Make it** button and a countdown ("3 days left", "Last day!"). The ✕ hides it for the rest of the day.
  - A big card on the welcome screen, glowing "Year video" buttons in the sidebar and welcome screen, and a 🎆 in the browser tab title.
  - Works in both layouts. With reduced motion turned on, the fireworks and glow are switched off.

## [1.32.2] - 2026-12-03

### Changed
- **Year in Review video renders about 3 times faster.** A still picture only needs new frames while something moves (the fade in, the caption, the fade out), so Hub now makes just those and holds the picture in between. The slow zoom on the screenshots is gone to make that possible, and the caption now stays up for the whole time the picture is on screen. The video is the same length.

## [1.32.1] - 2026-12-03

### Changed
- **Year in Review video:** now features up to 20 screenshots (it only ever uses screenshots, never clips), and each one stays on screen for 5 seconds instead of 3. It also renders a bit faster, since stills are encoded at 24 frames a second.

### Fixed
- Closing the "Load SD Card" folder picker without choosing anything no longer logs an error in the browser console. Nothing was wrong; it was just noisy.

## [1.32.0] - 2026-12-03

### Added
- **🎆 Year in Review video (limited time).** From 26 December until the end of 2 January, Hub offers a short video of your year: a title card, up to 12 of your screenshots from that year (spread across the months, favouring your Best-of shots, never spoiler-marked games) with game and date captions, and a closing "That was 2026" card with your totals. It is made in your browser from your own screenshots, so nothing is uploaded, and you can save it or send it to a friend. A "Year video" button (in the sidebar, on the welcome screen and in the Ctrl+K search) and a one-time toast appear when the window opens, show how many days are left, and disappear when it closes. The next one opens at the end of the next year.
- To try it any time, add `?preview-yirv=2026` to the address. The dates are two constants at the top of that section of the code.

### Changed
- The highlight reel renderer can now draw a plain text card as one of its items (used for the closing card).

## [1.31.0] - 2026-12-03

### Added
- **Notice Manager.** `notice-manager.html` is a small private-use page for setting up the notice screen: pick a screen, fill in the optional fields, watch a live preview, then copy the JSON (or download it) into `status.json`. It can also load the live `status.json` or pasted JSON so you can edit what's already there, and it warns before you switch a notice on. It only produces text; it never changes the live site.

### Changed
- The notice page code moved from `index.html` into its own `notice.js`, so Hub and the Notice Manager draw exactly the same screen. Nothing changes for visitors.

## [1.30.0] - 2026-12-03

### Added
- **Notice page (off by default).** A full-screen page that covers Hub in both layouts, switched on by one file, `status.json`, in the repo root. Four ready-made versions: **maintenance**, **shutdown**, **nintendo** (a takedown request) and **legal**. Optional fields override the wording and add an expected-back time, a button link, a contact line, an "updated" date and a "Continue anyway" button. While it is up, Hub stops connecting to friends. If the file is missing, broken or unreachable, Hub just opens normally. Add `?preview-notice=legal` (or another mode) to the address to preview a version without changing anything.

## [1.29.0] - 2026-12-03

### Added
- **🃏 Memory match with a friend.** In Games, invite a connected friend to a two-player Memory match built from your screenshots (4, 6 or 8 pairs). You take turns flipping two cards; a match scores a point and keeps your turn. Both sides see the same deck, the winner is shown at the end, and the result counts toward your running series with that friend.

## [1.28.0] - 2026-12-03

Three more things in Discover.

### Added
- **🪪 Player card.** A collectible trading card of you: your picture, name, status, level (your milestone count), main game, stats and top games. Rarity goes from Common up to Legendary (with a holo foil finish) as you unlock milestones. Save it or send it to a friend.
- **🎨 Game palette.** Pick a game and Hub pulls its main colours out of your screenshots for a shareable palette card. Tap a swatch and "Use as this game's colour" sets it as the game's gallery colour.
- **🃏 Memory match.** A card-flipping game with your own screenshots, 12 or 16 cards, with moves, timer and a saved best.
- All three are also in Quick jump (Ctrl/Cmd + K).

## [1.27.0] - 2026-12-02

### Added
- **Practice covers Guess the date too.** The 🎯 Practice button now asks whether to practise Guess the game or Guess the date. Dates can be a mix, year only, month only or day only, with 10 rounds, a streak counter and a saved best score for each mode.
- **On this day shows everything it finds.** When more than one capture is from today's date in earlier years, a picker opens with thumbnails grouped by year (newest first). Pick one to open it. A single match still opens straight away.
- **Your avatar on the cards.** Your profile picture now sits in a ring at the top right of the Year in Review card and the Milestone card, picking up the card's accent colour.

## [1.26.1] - 2026-12-02

### Added
- Two more games in the database: Spellbreak and Circle of Sumo: Online Rumble!

## [1.26.0] - 2026-12-02

### Changed
- **Fancier Year in Review card.** Game colours now show up on it: the top bar blends your top games' colours, each top-game row gets its colour dot and glowing bar, and screenshots from a coloured game get a matching frame.
- **More facts.** Top games show their share of your captures (for example "44 · 73%"), and a second row of tiles adds your busiest month, your favourite time of day and your favourite weekday. No game names are used in the extras, so spoiler games stay hidden.
- The photo strip now shrinks on tight cards instead of crowding the footer.

## [1.25.2] - 2026-12-02

### Changed
- Game ID `F489C99A…` is now named "Fortnite for Nintendo Switch".

## [1.25.1] - 2026-12-01

### Changed
- **Game colours look better in the Dock layout.** The game header gets a tinted glass background, a glowing colour bar, a softly glowing title and a matching count pill, and that game's tiles get a coloured ring that brightens on hover. The colour dot is slightly smaller.

## [1.25.0] - 2026-12-01

### Added
- **Milestone card.** In 🏅 Milestones, hit "Make my card" for a shareable picture (Post 4:5 or Story 9:16) with a progress ring, your rank and all 25 badges. The look changes with how many you have: Rookie (bronze), Regular (silver), Veteran (gold), Elite (diamond), Legend (rainbow with sparkles) and Completionist at 25 of 25. Save it or send it to a friend. Only counts and badge names appear on it, never game names.

## [1.24.0] - 2026-12-01

Four new things, all in the Discover section of the sidebar.

### Added
- **🏅 Milestones.** 25 unlockable goals worked out from your library: captures, different games, day streaks, a big single day, clips, night owl and early bird shots, years covered, albums, favorites, captions and friends. Each shows a progress bar. Nothing is stored or shared.
- **🧩 Puzzle.** A slide puzzle made from a random one of your screenshots (3×3 or 4×4). Tap tiles or use the arrow keys, peek at the picture, and beat your best moves and time. Shuffles are always solvable.
- **🎯 Practice.** Guess the game on your own: 10 blurred crops from your library with a streak counter and a saved best score. No friend needed.
- **⌨️ Quick jump.** Press Ctrl/Cmd + K anywhere to search every game, album, friend, sort view and tool, and jump straight to it.

## [1.23.0] - 2026-12-01

### Added
- **Mosaic:** the collage maker now takes up to 60 captures. Five or more become a neat grid (a short last row is centred); labels start off for big ones. Large mosaics are built one photo at a time so memory stays low.

## [1.22.0] - 2026-12-01

### Added
- **Compare:** pick exactly 2 captures in Select mode and hit 🆚 Compare. Drag a wipe slider (or use the arrow keys) between them, or flip to side by side. Swap the sides any time; clips use a still frame.
- **Collage maker:** pick 2 to 4 captures and hit 🖼️ Collage. Choose a layout (row, column, 2 × 2 or 1 + rest), toggle game/date labels and borders, and download one PNG.
- **Game colours:** in the By Game and By Play Time views, each game header has a colour dot. The colour tints that game's header and tile borders. Right-click the dot to reset.
- **Game night series:** Guess the game and Guess the date now keep a running record against each friend (wins, losses, draws, your best streak), shown on the final screen and in the rounds menu. A 🔥 streak counter appears when you get several in a row.
- **Save recap:** the Session album has a 📦 Save recap button that saves tonight (album, shots voted best, captions, game scores) as one self-contained HTML page.

## [1.21.0] - 2026-11-29

Under-the-hood pass: faster to open, lighter to download. No new features.

### Changed
- **Faster first paint.** PeerJS and the Inter font no longer block the page from drawing; the app shows up first and connects to friends a moment later (offline still works the same).
- **Avatars are WebP now.** The 16 pictures went from about 1.1 MB to about 0.2 MB. Adding new ones: drop a 256x256 `.webp` into `Avatars/`.
- **Smaller icons and link-preview image** (lossless recompression, identical pixels), about 40% lighter.
- **Gallery tiles decode off the main thread**, so scrolling big folders stays smoother.
- Service worker cache bumped so everyone picks up the new files.

## [1.20.1] - 2026-11-28

### Added
- **Nine more games in the game list:** Ice Station Z, NieR:Automata The End of YoRHa Edition, Splatoon Raiders (Demo), Sonic Racing: CrossWorlds – Open Network Test, STAR WARS Jedi Knight: Jedi Academy, Animal Crossing: New Horizons Island Transfer Tool, Hello, Mario!, Yakuza Kiwami 3 & Dark Ties (Demo) and EA Sports Madden NFL 26.

### Changed
- **System screenshots now say what they are.** Captures from the Switch's own screens were all grouped as "Nintendo Switch". They are now "Nintendo Switch - Profile", "- Game Share", "- Controllers" and "Nintendo Switch Online" (the ID that was in both the News and Virtual Game Cards lists stays plain "Nintendo Switch").

## [1.20.0] - 2026-11-18

### Added
- **Remove friends in the Dock layout.** Right-click a friend (or a Switch presence entry) in the rail, or press and hold on a touch screen, to get a small menu with **Remove friend**. On a computer a small × also appears on the tile when you hover it; it opens the same menu so nothing is removed by accident. Hovering a tile also reminds you in its tooltip.

### Changed
- **Dock polish.** The background aurora now drifts slowly (and stays still if your system asks for reduced motion). The rail and main panel are glassier, with a soft sheen, an inner highlight and a thin glowing top edge, and fade in when the layout loads. Friends who are online get a green ring, the open chat glows cyan, tiles lift when you hover them, and unread badges use the Dock gradient. The top bar, sort pills, tool chips, page buttons, date dividers and chat bubbles got the same finish, and the gallery's group headers have an accent bar. Keyboard focus is now clearly visible.

## [1.19.0] - 2026-11-17

### Added
- **Your friend gets the restored file back too.** When you load your SD card and a file you sent comes back for you, your app now offers it to the person you sent it to. If their copy has expired (they refreshed), it is sent to them again automatically as soon as you're both connected, and it shows up in their chat as a normal picture or clip again. If they still have it, nothing is sent. It only ever fills in that exact expired message from you, never anything else, and it works in one-on-one chats (group chats aren't covered yet).

## [1.18.1] - 2026-11-17

### Fixed
- **Restored chat files could be the wrong picture.** After a refresh, a photo you sent could come back as a different screenshot from the same game, because captures copied in one batch can share the same timestamp and I was matching on game + time. Sent files now remember the capture's exact file name and size and are matched on that. If an older message can't be matched with certainty (several files fit), it's left as "expired" rather than guessing.

## [1.18.0] - 2026-11-17

### Added
- **Three more avatar pictures:** Ganon, Kirby and Link (16 in total), cropped for the circle and added to the offline cache.

## [1.17.0] - 2026-11-16

### Added
- **Sent photos and clips come back after a refresh.** Files you send in chat used to turn into "expired" after reloading the page. Now, when you load your SD card folder again, anything you sent that is still in your gallery reappears in the chat. It works for things sent with "Send to chat" or the multi-select send (matched by the capture itself) and for files you attached that are also on your SD card (matched by name and size). Only your own sent files are restored, and the "expired" note now tells you to load your SD card. Files sent before this update can only come back if they were attached from disk under their original name.
- **Avatars next to chat messages.** Messages now get a small round avatar beside them: yours on the right, your friend's on the left. When someone sends several in a row, only the last one shows the avatar (the earlier ones keep the space so everything lines up). In group chats each person's picture shows next to their messages, and anyone you don't have a picture for gets a coloured initial. The time and ticks lines up with the bubble, and the hover buttons (react, reply, edit) now sit on the inner side of the bubble. Works in both layouts and on mobile, and changing your avatar updates the open chat.

## [1.16.1] - 2026-11-16

### Changed
- **Your avatar stays put while you play.** With an NSA ID added, the game's picture used to replace your avatar (and your friends'). Now your avatar stays and the game shows as a small badge on its corner, in both layouts and on mobile. Hover the badge to see which game it is. The green online dot hides while a game badge is showing, since playing already means online.

## [1.16.0] - 2026-11-16

### Added
- **Five more avatar pictures:** Amelia, Jinshi, Maomao, Myne and Tanya (13 in total), cropped to sit nicely in the circle and added to the offline cache.

## [1.15.1] - 2026-11-16

### Changed
- **The emoji avatars are gone.** Settings → Avatar now only offers the pictures. If you were still using an emoji, you're moved to a random picture (you can change it any time). Friends on an older version who still send an emoji keep showing as that emoji until they update. Adding more pictures later is just a new image in `Avatars/` plus one line in `AVATAR_IMAGES`.

## [1.15.0] - 2026-11-16

### Added
- **Picture avatars.** Settings → Avatar now starts with character pictures (Mario, Luigi, Peach, Yoshi, Bowser, L, Light Yagami and Monica), with the emoji still there below. Friends see your picture in their list, and new profiles get a random picture to start. The images are in a new `Avatars/` folder (256×256, cropped to sit nicely in a circle), and the app only ever loads files from its own list, so nothing a friend sends can point it somewhere else.

### Changed
- Avatar text coming from friends is now escaped before it's drawn.
- The offline cache now includes the avatar pictures.

## [1.14.3] - 2026-11-15

### Changed
- **The "Jump to page" box now sits under "Page X of X"** instead of squeezed beside it, in both layouts. It's a bit wider too, so the placeholder reads "Jump to page".

## [1.14.2] - 2026-11-15

### Fixed
- **Dock layout: the rail's scroll bar no longer fades away.** On some systems the bar appeared for a moment and then disappeared, so you couldn't scroll without a wheel. It now stays visible, and there are also ▲ / ▼ buttons above and below the friends list (shown only when the list is longer than the rail) that scroll it for you.

## [1.14.1] - 2026-11-15

### Changed
- **Dock layout: the friends rail now scrolls with a visible scroll bar.** Friends, groups and Switch presence scroll in their own area, so your profile, Load, My SD Card and Settings stay in place, and you can drag the bar if you don't have a scroll wheel.
- **Dock layout on phones: a cleaner bottom bar.** The logo, settings gear and Switch presence entries are gone from the bar (tap your avatar for Settings). What's left is your avatar, Load, My SD Card, your friends and groups, and the invite and new-group buttons.
- Removed the small "back to classic" button from the Dock rail. You can still switch back in Settings → Layout or from the welcome screen.

## [1.14.0] - 2026-11-14

### Added
- **Dock layout (optional).** A completely new way to lay out Hub, chosen in **Settings → Layout** (or from the welcome screen). Classic stays the default.
  - Your friends, groups and Switch presence live in a slim rail on the left, shown as avatar tiles with unread badges and presence dots.
  - Sorting, Random, On this day, albums and tools (Select, Duplicates, Stats, Reel, Journal) sit in a toolbar above your gallery.
  - While connected, Watch together, Voice call, Session album and Games appear as a strip under the top bar, with Games as a drop-down.
  - A new look: floating glass panels, a soft aurora background, rounder cards and bubbles, gradient accents, and restyled dialogs and tools.
  - It works on phones: the rail turns into a bar along the bottom and the toolbar scrolls sideways.
  - Every feature works the same in both layouts. Hub just moves the same controls around, and switching back puts everything exactly where it was.
  - The welcome tour adapts to the layout you're using.

### Fixed
- Picking a friend now un-highlights **My SD Card** in the sidebar (it stayed highlighted before).

## [1.13.4] - 2026-11-14

### Changed
- **Reel title card shows the name too.** "Switch Hub" now appears beside the logo on the highlight reel title card.

## [1.13.3] - 2026-11-14

### Added
- **Logo on the highlight reel title card.** If you give your reel a title, the Switch Hub logo now fades in above it. Reels without a title are unchanged, and if the logo can't load the card just renders without it.

## [1.13.2] - 2026-11-14

### Added
- **Link previews.** Sharing the Switch Hub link (including invite links) on Discord, Facebook, X/Twitter, Slack, iMessage and similar now shows a proper embed: the name, a short description and a 1200 x 630 preview image with the logo. Also added a page description, a canonical link and the author.

## [1.13.1] - 2026-11-14

### Changed
- **A new Switch Hub logo.** Two glowing controllers in cyan and red, drawn from scratch. It replaces the old logo that was loaded from another site, so the sidebar header no longer depends on an outside file. It's also the new browser tab icon (favicon), the home screen / installed app icon, and there's a 1024 x 1024 version for the Discord app in `branding/discord-app-icon-1024.png`.
- The app's offline cache was refreshed so the new icons are picked up.

## [1.13.0] - 2026-11-14

### Added
- **Discord shows more of what you're doing in Hub.** Besides browsing the gallery, looking at a shot and chatting, your Discord activity can now say:
  - "Taking the welcome tour" (with the step)
  - "On a voice call" and "Watching together"
  - "Playing Guess the game" or "Playing Guess the date" (with the round), and "Voting on the best shot"
  - "Making a highlight reel", "Redacting and annotating a screenshot", "Reading the play-time journal", "Making a Year in Review card", "Looking at screenshot stats", "Tidying up duplicate files" and "Looking back at best shots"
  - "Looking around Switch Hub" on the empty welcome screen
  - "Chatting · in a group chat" in a group
- These follow the same "Show friends' names" setting ("with a friend" or "with Joseph"). They never include game names, captions or messages, and group chats are never named.
- A new **Show other Hub activities** switch in the Discord section of Settings (on by default). Turn it off and Discord goes back to showing only the gallery, shots and one-on-one chats.

## [1.12.0] - 2026-11-14

### Added
- **A better welcome screen.** It now greets you by name and time of day ("Good evening, Cody"), with glowing animated colours behind it. Under the greeting it shows what's going on: your last played game and when, which friends are playing right now, how many friends and groups you have, and any unread chats (click one to jump straight in). There's also a tip that changes each time you visit. The animations switch off if your device asks for reduced motion.
- **A welcome tour.** The first time Hub is opened on a device, a short tour walks through loading your SD card, your profile, the invite link, friends, groups, what appears once you're connected (Watch together, calls, games), and Settings. It highlights each part of the sidebar as it goes. Use the buttons, or the arrow keys, and Esc skips it.
- **Replay it any time** with the "🧭 Take the tour" button on the welcome screen or "Replay the welcome tour" in Settings.

### Notes
- If you already had Hub set up, the tour doesn't start on its own. The Take the tour button just carries a small NEW badge until you use it. It also doesn't start while an invite link is connecting.

## [1.11.2] - 2026-11-14

### Fixed
- **A lone "Chat" button showed at the top of group chats.** Groups have no gallery, so the Gallery/Chat switch is now hidden there.

## [1.11.1] - 2026-11-13

### Changed
- **Guess the date plays the real clip.** Clips used to show a single frame, which could be a black or white screen. Now the frame appears right away and the whole clip follows ("Loading the clip... 40%"), then swaps in as a looping video with controls (it starts muted, so tap the speaker for sound). Your own clip plays straight away on your side. Clips up to 150 MB are sent; anything bigger falls back to the frame.

## [1.11.0] - 2026-11-13

### Added
- **Now playing, for you and your friends.** These use the Switch presence Hub already reads (a friend needs their presence linked), and each one has its own switch in Settings.
  - **Banner.** A card slides in when you or a friend starts a game ("Joseph started Mario Kart 8 Deluxe"), with an "Open chat" button. Hub stays quiet for games that were already running when you opened it.
  - **Game-coloured chat.** While a friend is playing, their chat gets an accent colour for that game (taken from the game's icon when the browser allows it, otherwise a steady colour made from the name), and the header shows "Playing Mario Kart 8 Deluxe · 25 min" while they play.
  - **Same-game alert.** If you and a friend are in the same game, Hub tells you ("You're both playing…") with a "Say hi" button that fills in a message for you to send (it never sends by itself).
  - **Their game's shots.** A strip under the chat header shows your screenshots of the game they're playing and, while you're connected, theirs too. Click one to open it. The ✕ hides the strip for that game.

## [1.10.1] - 2026-11-13

### Added
- **25 more games in the built-in list**, synced from the upstream Switch-Screenshots list: 198X, Bat Boy, Chime Sharp, Dragon Quest, Dragon Quest I & II HD-2D Remake, Elevator Action -Returns- S-Tribute, Elliot Quest, Huntdown, Inversus, JAWS - Retro Edition, Joggernauts, Kentucky Route Zero, Killer Quen Black, Ori and the Blind Forest, Overcooked 2, RUNNER3, Split Fiction, The Last Campfire, Tick-Tock, Ticket to Ride, To the Moon, Tomb Raider - Definitive Edition, Vengeful Guardian - Moonrider, We should talk. and Worms Armageddon. Three of them (Dragon Quest I & II HD-2D Remake, Split Fiction, Tomb Raider - Definitive Edition) had a stray extra "L" on the end of their IDs upstream, which is removed here so they actually match.
- Cleaned out 25 empty placeholder lines from `game_ids.json`.

## [1.10.0] - 2026-11-13

### Added
- **Guess the date.** A new game next to Guess the game in the Games menu (📅). You take turns showing a screenshot or clip from your own captures and your friend answers a multiple choice question about when it was taken: "What year was this taken?", "What month?", "What day of the week?" or "What day of the month?". Pick a mix of everything, year only, month only or day only, then 4, 6 or 10 rounds. After each answer the full date is revealed, and the score and winner work like Guess the game. Clips show a single frame. Only captures with the date in their file name are used (that's the only date Hub is sure of), and games marked as spoilers never appear. You need 3 or more such captures to play.

## [1.9.0] - 2026-11-13

### Added
- **Group chat for 3 or more people.** There's a new Groups section in the sidebar. Tap **+ New**, name the group and pick two or more friends from your friends list. Everyone in the group connects directly to everyone else (no server, and the chat keeps working even if the person who made it leaves), so it's best for small friend groups of up to 12. Groups support text, replies, reactions, pinning, edit and delete (only your own messages), typing indicators ("Falcon is typing"), and read receipts that count people ("seen by 2/3"). You can send screenshots, clips and files up to 50 MB too. Each message shows who sent it.
- **Group info.** The 👥 button in a group's header lets you rename it, see who's online, add more friends, or leave.
- **Saved in your browser, with catch-up.** Groups and their history are saved in each member's browser. If you were offline, you catch up on what you missed from whoever is online when you reconnect.
- Only your friends can add you to a group, and strangers can't open a group connection to you.

### Notes
- Gallery browsing, watch together, calls and games are still one-on-one for now.

## [1.8.0] - 2026-11-13

### Added
- **See which browser you and your friend are using.** When you're connected, Peer Activity shows a line like "🌐 You: Chrome · Joseph: Firefox", and Settings shows "Your browser: Chrome" under your Peer ID. Only the browser's name is shared (Chrome, Edge, Firefox, Safari, Opera, Brave, Vivaldi, Samsung Internet or DuckDuckGo), never the full user agent or anything else about your device. A friend on an older version shows as "unknown" until they update.

### Fixed
- **A friend's name could stay "New Friend" after connecting.** The first hello between two browsers could arrive before the other side was listening and get lost. Each side now answers a hello once, so names, status and the browser name always arrive.

## [1.7.0] - 2026-11-12

### Added
- **Search by month name.** Type a month in the gallery search to see everything from it: `march` shows every March, `march 2024` shows just March 2024, and `mar 5 2024` (or `5th March 2024`) narrows it to one day. Short forms like `mar` or `sept` work, any order works, and the existing searches (game names, `2024`, `2024-03`) are unchanged. The search box now says "Search game, month or date...".

## [1.6.1] - 2026-11-12

### Changed
- **"By Play Time" only shows on your own gallery.** Play time is only known for your own games, so the option is hidden while you're looking at a friend's gallery (and a friend's gallery falls back to All Media if it was selected), and comes back when you switch to your own.

## [1.6.0] - 2026-11-12

### Added
- **Three new ways to sort your gallery.** **By Year** and **By Month** group your captures under 2025, or "March 2025", newest first (captures with no readable date go under "Unknown date"). **By Play Time** lists your most-played games first and shows the hours in each heading (for example "ABZU · 100 h"), using Nintendo's total play time when Hub has seen it and its own tracked time otherwise; games with no known play time come last, most captures first. You can still rename a game or mark it as a spoiler from the Play Time view, just like By Game. Play time comes from your own Switch status, so in a friend's gallery By Play Time just groups by game.

### Changed
- The Sort By list in the sidebar is now a compact two-column grid so the extra options don't make it longer. The top bar and "what your friend is browsing" text name the new sorts.

## [1.5.0] - 2026-11-12

### Changed
- **The play-time journal now uses Nintendo's own play time.** Your Switch status already includes the total time you've played each game and when you first played it, so Hub records those instead of relying only on its own stopwatch. Each game shows, for example, "563 h played in total · first played Aug 5, 2018", and the same totals appear in the journal header, the Markdown export, and the all-time Stats and Year card ("Time played (Nintendo)"). The game you're playing, or the last one you played while offline, fills in the first time Hub sees it, and games show up in the journal even if you have no captures of them. The totals are saved in this browser.
- **Session start times are more accurate.** Nintendo also says when the current game was started, so a session Hub only noticed halfway through now counts from the real start. Hub's own tracking is still shown ("tracked by Hub") as the per-session detail, and still drives the per-year numbers, because Nintendo only reports all-time totals.

## [1.4.1] - 2026-11-12

### Fixed
- **Long highlight reels crashed the tab (black screen).** Two memory problems, both worst on long or 1080p reels:
  - Still images are drawn instantly, so the encoder fell behind and hundreds of raw video frames piled up waiting. Hub now waits for the encoder to catch up (a 160-second 1080p test reel went from crashing at 5.9 GB of browser memory to finishing at about 1 GB).
  - Finishing the file used to build several full copies of the video in memory. It is now assembled piece by piece, which also helps the clip trimmer.
- Reels are encoded at a slightly lower bitrate (still sharp for game footage), so long reels make smaller files that are easier to send.

## [1.4.0] - 2026-11-12

### Changed
- **Guess the game clues are blurred.** The cropped clue is now also softened, so names and HUD text can't be read but shapes and colours still give hints. The full, sharp screenshot still shows when the round is revealed.
- **A tidier sidebar.** Tools are now a compact two-column grid instead of a long stack of buttons. Discover and Albums & tools can be collapsed with the arrow beside their heading (Hub remembers which you closed). In Peer Activity, Watch together, Voice call, Session album and a new **Games** menu share a grid; Vote on the best shot and Guess the game live inside Games, so new games can be added there without making the sidebar longer.

### Fixed
- **Highlight reel is sturdier on long renders.** If the tab goes to the background while a reel renders, it now pauses and continues when you come back (before, the browser's throttling could make it fail). Hub also keeps the screen awake while rendering, asks before you refresh or close the tab mid-render, and frees each clip's video memory as soon as that clip is done.

## [1.3.2] - 2026-11-12

### Fixed
- **Highlight reel stalled with "Rendering stalled" on long clips.** A clip set to play all the way to its last frame stopped sending frame updates once it ended, so the stall check fired even though nothing was wrong (it showed up right at the end of the first clip). Clips are now ended by the video's own "finished" signal, and if a clip runs out a moment early its last frame is held so the rest of the reel and its sound stay in step. A 30 second clip played in full now renders to exactly 30 seconds. The tab still needs to stay in front while a reel renders.

## [1.3.1] - 2026-11-12

### Fixed
- **The highlight reel showed pictures you didn't pick.** Two captures of the same game with the same file time were treated as one, so ticking one also pulled in its twins. Selection now tracks the exact picture you tapped, so the reel lists only what you selected.

### Changed
- **Annotate text can be moved, resized and rotated.** Tap a piece of text to select it, drag it to move, drag the square corner handle to resize, drag the round handle above it to rotate (hold Shift to snap to 15 degrees), and double-click to change the words. Every change can be undone and redone. Clicking away while typing now keeps the text instead of dropping it.

## [1.3.0] - 2026-11-12

### Added
- **Redact tool.** Before you send a screenshot (or from the lightbox), blur or pixelate parts of it, like a friend code or a name. Drag a box and it's pixelated for real in the pixels, so it can't be undone from the file.
- **Annotate.** Draw arrows, boxes, freehand and text on a screenshot before sending. Same editor as redact, with undo.
- **Guess the game.** Pick a screenshot, hide its caption and filename, and your friend guesses the game. Scores are kept for the session.
- **Vote on the best shot.** Start a vote from the session album; everyone taps their favourite and a "Best of" list is kept in this browser.
- **Highlight reel maker.** Select screenshots and clips, and Hub stitches them into one WebM reel. It renders in real time, so keep the tab in front while it runs.
- **Play-time journal.** A per-game journal with captures, tracked play time and your own notes, a timeline view and a Markdown export. Play time is only tracked while Hub is open and an NSA ID is set in Settings.
- **Shareable Year in Review card.** A 1080x1350 post or 1080x1920 story PNG with your top games and stats. Games marked as spoilers are left out. Save it or send it straight to a friend.

### Changed
- Stats now shows tracked time played.

## [1.2.1] - 2026-11-10

### Fixed
- **The caption was hidden behind the picture.** The screenshot or clip sat on a higher layer than the caption box, so whenever it reached the bottom of the window (short or wide windows, tall clips) the caption was covered and you could only see a sliver. The caption is now on top, and the picture makes room for it so it never covers the video controls either. Thanks for the screen recording that pointed this out.

## [1.2.0] - 2026-11-10

### Changed
- **Capture times come from the file name.** Switch names start with the moment of capture (for example `2017122820483800-…` is 28 Dec 2017 at 8:48 PM). Hub now reads the time as well as the date, and shows it in a 12-hour format with AM/PM: in the lightbox next to the date, in the tooltip when you hover a thumbnail, and in the Discord large-image hover text ("captured Dec 28, 2017 at 8:48 PM"). Friends see the time too once they're on this version. Files whose name has no time just show the date.
- **All Media now sorts newest to oldest by the file name's date and time**, the same source Date sort uses, instead of the file's own modified date. Within a day, Date sort and Game sort now also put the latest capture first. Your favourites, captions and albums are unaffected.

### Fixed
- **Caption box hardened.** The caption field now has a solid dark background, forced white text, a larger font and a live character count under it, so what you type is always visible. (I couldn't reproduce text going missing here, so if it still looks blank for you, tell me what device and browser you're on.)

## [1.1.4] - 2026-11-10

### Fixed
- **WebM exports still froze and stuttered.** Tested against a real 720p Switch clip: the old export stamped each frame with the moment it happened to arrive, so the file had uneven gaps (about 19 ms next to 48 ms) and repeated frames, and it had no duration or seek index. WebM export now encodes with the browser's video encoder and gives every frame the exact timestamp it has in the original clip. Audio is cut and encoded as Opus separately, and the WebM is written with its duration and a seek index, so it scrubs and loops properly. On the test clip, 299 of the 300 source frames came out with a steady 33 ms between them. Browsers without the video encoder fall back to the previous method.

## [1.1.3] - 2026-11-10

### Fixed
- **WebM exports could look choppy.** The export recorded the clip by sampling a hidden, 2-pixel video on the recorder's own clock, which repeats and skips frames unevenly (a 24 fps clip came out as an uneven 30 fps, for example) and lets the browser throttle a video nobody can see. Exports now copy each decoded frame to a canvas exactly once and record that, with the clip rendered at full size behind the page, repeated frames skipped, and the bitrate scaled to the clip's resolution (larger clips use VP8, which keeps up in real time). Browsers without frame callbacks use the old method. Keep the tab in front while a WebM is exporting.

## [1.1.2] - 2026-11-10

### Changed
- **Videos in chat now play right in the conversation**, the same way screenshots show up as images, instead of appearing as a download link. They have the usual controls (play, scrub, volume, fullscreen), and keep playing if the chat refreshes underneath. If your browser can't play a particular clip, it falls back to a download link.

## [1.1.1] - 2026-11-10

### Changed
- **Video calls are gone; voice calls stay.** No camera is ever asked for now. A call shows a small panel with a timer, mute and hang up.
- **Faster, and much harder to freeze.** Select mode, Select all and sorting no longer rebuild the whole grid or keep dozens of video decoders alive: clip previews only load while they're on (or near) the screen and are released when they scroll away. Select all updates the tiles in place (about 8x faster on a 3,000-file library in my test). Sorting by game and the per-group counts are computed once instead of once per comparison. Chat writes to storage are batched instead of saving the whole history on every event, long chats only draw the latest 200 messages (with a "Show earlier" button), bursts of incoming file chunks or a batch send redraw once per frame, and zipping shows progress and lets the page breathe between files.

### Fixed
- **Watch together invites said "they can't watch right now" and the other person never saw anything.** Invites and calls used the browser's own pop-up dialog, which Chrome can block or skip when the tab is in the background, and that counted as "no". They now show a card inside the page (with a ringing sound, a flashing tab title, and a system notification if you've allowed those), and your friend's answer is what you see.
- **Accepting a watch together invite cancelled it straight away.** Joining now takes a proper invite, accept, start handshake, so a late or stale answer can't leave one side stuck. The follower's screen also only closes when the host actually stops viewing something, not at the start of the session.
- **Voice calls said "invite sent" and "didn't pick up" at once.** The call only starts after the other person presses Answer. If you cancel it, they see a missed call; if they're already on a call, you're told.
- A late "disconnected" event from an old connection can no longer tear down the new one.

## [1.1.0] - 2026-11-09

### Added
- **Reply to a message.** Hover a message and hit ↩️ to quote it. The quote shows above your reply, and clicking it jumps to (and briefly highlights) the original.
- **Pinned messages.** Pin or unpin any message with 📌. Pins sync to both of you, and a bar above the chat shows them (click it to cycle through if there's more than one).
- **Captions on screenshots.** Open one of your screenshots and click the caption pill to write a note. A connected friend sees it live, and a 💬 badge appears on the thumbnail.
- **Reactions that stick on screenshots.** Reacting to a friend's screenshot used to be a floating emoji that vanished. It's now also saved on their side as a badge on the thumbnail and shown under the screenshot in their lightbox (with a button to clear it).
- **Albums.** Make named albums in the sidebar, filter the gallery to one, rename or delete them. Deleting an album never touches your screenshots.
- **Select mode.** Pick multiple screenshots, then add them to an album, send them to a friend one by one (with progress), add them to the session album, or download them as a zip with a folder per game. The zip is built in the browser without a library.
- **Duplicate finder.** Finds identical files (same size, then a fingerprint of the start, middle and end of each file) and can hide the extras for the session. Nothing is ever deleted.
- **Stats & Year in Review.** Totals, photos vs clips, top games, busiest day and month, longest streak, a day-by-day calendar heatmap, and a per-year recap.
- **Watch together.** Invite a friend, they accept, and their screen follows yours (screenshots, arrow keys and slideshow). Pass the remote back and forth, and end it from the banner at the top.
- **Shared session album.** Either of you can add screenshots to a pile that both of you see while connected. Spoiler-marked games can't be added.
- **Voice and video calls**, with mute and camera toggles. The call rings through the existing connection and only starts once the other person accepts, and an uninvited call is rejected.
- **Clip trim and GIF export.** The ✂️ button on a local clip opens a trimmer. Export the selection as a WebM, or as a GIF (up to 15 seconds, 240/320/480px, 8/10/15 fps). Both are made in your browser.
- **Installable app.** Added a web app manifest, icons and a service worker, plus an "Install as an app" button when your browser supports it. The app shell now opens offline.

### Fixed
- **Closing the lightbox told your friend you were still looking at that screenshot.** The "what they're viewing" update went out before the lightbox had finished closing, so your friend's panel kept showing the old screenshot (and "Jump to what they're viewing" kept offering it). It now reports "not viewing" immediately.
- **Offline, the app tried to use a connection library that hadn't loaded.** It now says it can't connect to friends right now and carries on with your local gallery.

### Changed
- The connected-friend panel (jump to viewing, watch together, calls, session album) now appears as soon as you connect, rather than after the first thing your friend does.

## [1.0.5] - 2026-10-15

### Fixed
- **A friend's gallery could show up empty after they loaded a big folder (like a USB export).** The sender built a thumbnail for every file before sending anything, and one unreadable file could stall the whole sync forever. Thumbnails now give up after 10 seconds, and files that can't be previewed show a "No preview" tile you can still click. The gallery also goes out in small batches instead of one giant message, so photos start appearing right away. Thumbnails are now made straight from the files instead of loading every full-size image into memory first.
- **The game database update could fail completely over a stray comma.** A trailing comma in `game_ids.json` made the whole refresh fail with a JSON error. The update now retries leniently, so one typo in the list can't break it.
- **USB-loaded screenshots with a stray letter after the game ID weren't getting named.** Some USB files are named like `...-2A1FB921003961F7A6B12A2A7A1629DCL.jpg`, an ID plus an extra letter, and those landed under "UNSORTED-" and never matched the database. IDs are now matched even with extra trailing letters or a `_c`-style suffix, and a full ID anywhere in a filename is picked up too. Names are looked up without the "UNSORTED-" prefix, so this also works for a friend still on an older version.

### Changed
- "UNSORTED-" no longer appears in game names. Files with no ID and no game folder show their own name, or "Unsorted" when there isn't a usable one.

## [1.0.4] - 2026-10-15

### Added
- **USB-loaded folders now load properly.** USB exports arrange screenshots in a folder per game (like "Mario Kart World") with no title ID in the filenames, which used to dump everything into "UNSORTED". When a file has no ID, Switch Hub now uses the name of the folder it sits in as the game name. Container folders like `Album`, `Nintendo` and year/month/day folders are skipped. These games group, search, spoiler-hide, and rename like any other. SD card loading is unchanged.
- **You now get told when new games are added to the game database.** A toast lists the new games (for example "3 new games added to the database: X, Y, Z and 2 more"). If any of your unnamed screenshots are now identified, it says how many.

### Changed
- The game database now checks for updates on load and every 30 minutes while the app is open (refreshing if the last check was over 6 hours ago), instead of once a day.
- The Refresh Game Database button now tells you when you're already up to date or can't reach the database.

## [1.0.3] - 2026-10-03

### Fixed

* **Chat could still be used after disconnecting.** The message box, attachment button, and emoji button now disable themselves when there isn't an active connection, preventing messages from being sent while offline.
* **Disconnect notifications could be unreliable.** Improved connection cleanup so the chat properly updates when a friend disconnects.
* **Switching tabs could cause false disconnects.** Removed the heartbeat timeout that could incorrectly close an otherwise working connection when the browser delayed background-tab timers.

## [1.0.2] - 2026-10-02

### Fixed
- **"Send to Chat" had no way to actually pick a friend.** If you clicked it without already having a friend selected, it just told you to "select a friend first" with no way to do that from the lightbox. It now asks you who to send it to (or just sends it straight away if you've only got one friend added), and tells you plainly if you haven't added anyone yet instead of leaving you stuck.

## [1.0.1] - 2026-10-02

### Fixed
- **"Scanning Album..." could get stuck on screen** after a folder finished loading, sitting on top of the gallery that had already loaded underneath it. Turned out two CSS utility classes (`.hidden` and `.flex`) were both marked `!important`, and re-adding `hidden` without also removing `flex` let `flex` win the tie, so the box never actually disappeared. Always clears properly now.
- **The blue "Load SD Card" button on the welcome screen didn't do anything.** Only the sidebar's "Load SD Card Folder" button was actually wired up. Both buttons open the folder picker now.
- The scanning counter could get stuck on a stale number (like "Found: 200 files" when 233 actually loaded) if the total wasn't an even multiple of 50. It now always shows the real final count.

## [1.0.0] - 2026-10-02

### Added
- Initial release of **Switch Hub** — Switch Gallery and Switch Chat merged into a single app with one identity, one Peer ID, and one friends list instead of two separate tools.
- Browse your own screenshots/clips from your SD card, or a connected friend's gallery, without leaving the app you chat with them in.
- Invite-link connecting: copy a link, send it to a friend, they click it, you're connected. No more passing Peer IDs back and forth.
- Permanent Peer ID — generated once and reused every time you open the app, so invite links and saved friends don't go stale on reload.
- "Send to Chat" lets you hand a screenshot straight from the gallery into a chat message.
- A pinned "My SD Card" row so you can duck back to your own local gallery without dropping a friend's connection in the background.
- Everything from the standalone apps carried over: game auto-naming from a community database, spoiler protection, favorites, slideshow, search/filters, read receipts, typing indicators, message reactions, editing/deleting messages, file transfers with real progress bars, and live Switch status for your friends.
