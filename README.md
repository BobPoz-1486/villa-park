# Adventures of Villa Park

Asher and Holden save the neighborhood from the runaway robots of Tinker Works.
A 3D open-world game that runs in Safari and installs on an iPad home screen like an app.

## What's in this folder

| File | What it does |
|---|---|
| `index.html` | The whole game (story, 5 levels, characters, robots, factory) |
| `three.min.js` | The 3D engine (three.js r128, MIT license), kept here so the game works offline |
| `manifest.webmanifest` | App name, icon and full-screen landscape setting |
| `sw.js` | Offline support: after the first visit the game runs without Wi-Fi |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Home-screen icons |

## Put it on GitHub (free hosting with GitHub Pages)

1. Sign in at github.com and click **New repository**. Name it, for example, `villa-park`. Make it **Public** (Pages is free for public repos), then click **Create repository**.
2. On the new repo page, click **uploading an existing file**. Drag **all the files in this folder** into the page, then click **Commit changes**.
   - All files sit at the top level of the repo, side by side (no subfolders).
3. Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, then click **Save**.
4. Wait a minute or two. The page shows your link, like `https://YOUR-NAME.github.io/villa-park/`.

## Install it on the iPad

1. Open the link in **Safari**. Home-screen install only works from Safari.
2. Tap the **Share** button, then **Add to Home Screen**, then **Add**.
3. Launch it from the new **Villa Park** icon. It opens full screen with no browser bars.

Progress saves on the iPad automatically, including the Level 5 checkpoints.
Each device keeps its own save.

## Updating the game later

1. Replace `index.html` in the repo with the new version (**Add file → Upload files**, then commit).
2. Open `sw.js` and raise the number in `villapark-v10` by one (v11, then v12, and so on) so iPads fetch the new files.
3. On the iPad, open the app while online, then close it and open it again to see the update.

## Sound and the Voice Studio

All music and sound effects are made by the game itself, so there are no sound files to upload.
Volume sliders and the **Voice Studio** are on the start screen (tap **?** in the game to get there). The speaker button in the corner mutes everything.

Until someone records a line, the iPad's own voice reads the story and the walkie-talkie lines. The Foreman gets a deep voice with computer beeps under it.

**Recording voices:**
1. Open the game from the Home Screen icon (recording doesn't work inside the Claude app).
2. On the start screen, tap **Voice Studio**, pick a tab (Asher, Holden, The Foreman or Narrator), tap **Rec** next to a line, say it, then tap **Stop**. Allow the microphone when the iPad asks.
3. **Quick shouts** ("Got one!", "Ow!", "Pizza power!") play during battles. They stay silent until they're recorded.
4. The Foreman's recordings automatically get a robot filter.

**Keeping recordings safe:** recordings are saved on that one iPad. Tap **Save backup** in the Voice Studio and keep the `voices.json` file in Files or email it to yourself. Clearing Safari's website data deletes recordings that aren't backed up.

**Giving every device the same voices:** upload that `voices.json` file to the repo next to `index.html`. Every device that opens the game then gets those voices. Recordings made on a device still take priority on that device.

## Testing on a computer

Double-clicking `index.html` works for a quick look, but saving and offline mode only work when the game is served from a website.
The simplest real test is the GitHub Pages link above.

## Controls

- **iPad:** left stick to move (push all the way to run), buttons for Punch/Fire, Jump, Power, Switch weapon and Ride. Drag the screen to turn the camera. Tap a brother's picture to switch between Asher and Holden.
- **Keyboard:** WASD or arrow keys, Shift to run, Space to jump, and the on-screen buttons.
