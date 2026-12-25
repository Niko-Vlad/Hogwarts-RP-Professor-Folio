# Hogwarts Professor's Folio

An interactive **1890 Hogwarts Roleplay (RP)** lesson planner, live class teleprompter, and emote compendium built for Wizarding World professors across any server or platform (Garry's Mod, Minecraft, FiveM, Roblox, Discord, or tabletop/voice RP).

Designed for calm, distraction-free second-monitor use while teaching live classes, featuring **360 canon-grounded 1890-authentic lessons** across 12 Hogwarts subjects, **2,160 bespoke `/me` roleplay commands**, a customizable **Faculty Appointment Letter**, multi-server emote formatting, **Blackboard Handout PNG** exports, **`.folio-pack.json` lesson exchange**, a non-blocking **Classroom Companion Side Panel**, atmospheric Great Hall visuals with an interactive **16-spell Secret Spellbook**, and automatic local backup protection.

---

## Download (Windows Portable `.exe`)

No Node.js or coding setup is required for professors on Windows:

1. Open the repository's **Releases → Latest** page on GitHub (automatically built & published on every push to `main`).
2. Download **`Hogwarts Professors Folio.exe`** (and optionally **`READ ME FIRST.txt`** and **`SHA256SUMS.txt`**).
3. Move **`Hogwarts Professors Folio.exe`** into its own dedicated writable folder (for example `Documents\Hogwarts Folio\`) before launching.
   *(Because this open-source app is unsigned, Windows Defender SmartScreen may display "Windows protected your PC" on first run — click **More info → Run anyway**.)*
4. All custom lessons, edits, taught wax seals, class rosters, favourites, schedule queue items, notes, and settings save automatically beside the `.exe` in **`folio-data.json`** (with rotating **`folio-data.backup.json`** recovery).

---

## Key Features

### 360 1890-Authentic Lessons Across 12 Subjects & 3 Year Bands
Every subject includes **30 era-vetted lessons** split evenly across **Years 1–2**, **Years 3–4**, and **Years 5–7** (10 lessons per year band, all grounded in pre-1891 wizarding & Victorian lore):

- **Charms** · **Defence Against the Dark Arts** · **Potions** · **Transfiguration**
- **Herbology** · **History of Magic** · **Astronomy** · **Flying Instructor**
- **Beasts** · **Divination** · **Muggle Studies** · **Magical Theory**

Each lesson unfolds across four illuminated Roman-numeral phases with brass filigree, Victorian-Gothic dividers, and an illuminated drop cap:
1. **`I` · Opening & Hook:** Spoken hook, year-band framing, warm-up Q&A with expected answer, and opening emote actions.
2. **`II` · Core Lore & Mechanics:** 4 structured canon teaching points, a specific common mistake + correction, animated wand-motion diagrams, and demonstration emotes.
3. **`III` · Practical Activity:** Hands-on class drill or discussion activity with setup, 3 clear steps, stretch challenge, and modeling/coaching emotes.
4. **`IV` · Review & Dismissal:** 2 review Q&As with answers, homework assignment, key takeaway, and dismissal emote.

---

### Faculty Appointment Letter & Multi-Server RP Chat Formatting
- **Interactive Appointment Letter:** First-time professors greet a wax-sealed **Faculty Appointment Letter** to set their Professor Name, Primary Department, House Palette (**Gryffindor**, **Slytherin**, **Ravenclaw**, or **Hufflepuff**), Reading Surface (**Dark Desk** or **Warm Parchment**), and Server Chat Format. Click your Professor badge in the header anytime to edit it again.
- **Server-Agnostic Emote Format:** Switch between **`/me ...`** (GMod / FiveM / Minecraft), **`*italics*`** (Discord RP), **`/e ...`**, **`/do ...`**, **Plain**, or a **Custom** command prefix. All 2,160 built-in emotes, quick macros, Teleprompter cues, Mini HUD buttons, and roll outputs adapt automatically when copied.
- **Teaching Dock (`Next Emote` Pill):** Send the next unsent lesson emote with one click from the bottom dock or by pressing `C` (`Ctrl+Shift+C` in-game when Global Hotkeys are enabled in the desktop app), plus quick access to **Roster**, **Roll 1–100**, and **Macros**.

---

### Non-Blocking Classroom Tools, Sharing & Exports
- **Tools Control Center:** Switch cleanly between **Standard**, **Split Focus (`F`)**, and **Mini HUD (`H`)** views; launch live tools; mix 4 WebAudio **Castle Soundscapes** (**Hearth**, **Rain**, **Cauldron**, **Wind**) directly inside the menu; trigger **Owl Post**; or open your **Term Logbook**.
- **Classroom Companion Side Panel:** Open **Roll 1–100**, **RP Twist** (60 events), **Roster** (fair random picker + dynamic `{student}` emote fill), or your drag-and-drop **Queue** beside the lesson so your reading column is never blocked.
- **Visual 3-Card Share Sheet (`Share`):** Generate a Hogwarts-crested **Blackboard Study Handout (`.png`)**, open **Pack Exchange** (`.folio-pack.json` or share codes for 1 lesson, custom lessons, whole subjects, or all 360+ lessons with drag-and-drop import), Print/PDF, download Markdown, or copy all lesson emotes at once.
- **In-Place Editing:** Double-click any lesson title, canon reference, lore detail, step, homework line, or emote card right on the page — or open the full **5-Tab Composer** via `Edit`.

---

### Living Hogwarts Atmosphere & Secret Spellbook
- **Painterly Physics Floating Candles & Weather Sky:** HiDPI 3-layer floating beeswax tapers hover along the outer margins (reacting to cursor breeze and clickable to snuff/relight), synchronized with night constellations (**Draco**, **Sirius**, **Cygnus**, **Orion**), weather tied to your active **Castle Soundscapes**, bespoke outer-margin motifs for all **12 departments**, an auto-rotating **Living Portrait Plaque** in the sidebar, and a fluttering **Golden Snitch** scroll indicator on the right edge.
- **16-Spell Command Palette (`⌘K` / `/` or Click the Header Crest):** Summon any lesson via **`Accio <topic>`**, or cast **`Lumos Maxima`**, **`Nox`**, **`Expecto Patronum`** (House-matched Patronus silhouette), **`I solemnly swear that I am up to no good`** / **`Mischief Managed`** (Marauder footprints), **`Wingardium Leviosa`** / **`Finite Incantatem`**, **`Incendio`**, **`Aguamenti`**, **`Sonorus`**, **`Quietus`**, **`Time-Turner`**, **`Riddikulus`**, **`Obliviate`**, **`Peeves`**, or **`Alohomora`** (unlocks the **Restricted Section Grimoire**).

---

## Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `⌘K` / `Ctrl+K` / `/` | Open Spotlight search, `Accio` summoning & 16-spell Spellbook |
| `?` | Open Settings directly on the Keyboard Shortcuts tab |
| `C` | Copy next unsent lesson emote |
| `P` | Toggle Present (Teleprompter) mode |
| `F` | Toggle Split Focus mode |
| `H` | Toggle Mini Companion HUD |
| `R` | Toggle `Roll 1–100` Companion Panel |
| `B` | Collapse / expand curriculum sidebar |
| `J` / `K` or `[` / `]` | Next / previous lesson |
| `Esc` | Close open modal, palette, popover, or companion panel |
| `Ctrl+Shift+C` / `M` | Desktop `.exe` global hotkeys (optional in Settings) |

*(Shortcuts automatically pause while typing inside search boxes, notes, or editors.)*

---

## Development & Building from Source

Requires **Node.js 22+** (see [`.nvmrc`](.nvmrc)):

```bash
npm ci
npm run dev
```

### Available Scripts
| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Vite development server with `folio-data.json` sync |
| `npm run validate` | Audit all 12 subjects, 360 built-in 1890 lessons, `/me` rules, twists & macros |
| `npm run build` | Type-check (`tsc --noEmit`) and build production files into `dist/` |
| `npm run desktop:dev` | Build `dist/` and launch the Electron desktop window locally |
| `npm run build:exe` | Build `release/Hogwarts Professors Folio.exe` (Windows x64 portable) |
| `npm run preview` | Preview the built `dist/` bundle locally |

---

## Linux desktop (x86-64)

Download the archive for your Ubuntu version from the Linux desktop workflow and unzip it in a new directory. Verify the source of the build before installing it. From the extracted directory, check the files against the included checksums.

~~~sh
sha256sum -c SHA256SUMS-linux.txt
~~~

### AppImage on Ubuntu 22.04

~~~sh
sudo apt install libfuse2
chmod +x ./Hogwarts-Folio-*.AppImage
./Hogwarts-Folio-*.AppImage
~~~

### AppImage on Ubuntu 24.04

Ubuntu 24.04 restricts user namespaces. Electron needs them to create its sandbox. This installation uses an AppArmor profile for one root-owned executable. The profile grants that application permission to create user namespaces. The path is part of the profile. Run the following installation steps once, then start Folio as your regular account.

~~~sh
sudo apt install libfuse2t64
sudo install -d -m 0755 /opt/hogwarts-folio-image
sudo install -m 0755 ./Hogwarts-Folio-*.AppImage /opt/hogwarts-folio-image/Folio.AppImage
sudo install -m 0644 ./hogwarts-folio-image /etc/apparmor.d/hogwarts-folio-image
sudo apparmor_parser -r /etc/apparmor.d/hogwarts-folio-image
/opt/hogwarts-folio-image/Folio.AppImage
~~~

For updates, close Folio and repeat the image installation step with the new verified file. To uninstall after closing Folio, remove the image and its application profile.

~~~sh
sudo rm /opt/hogwarts-folio-image/Folio.AppImage
sudo apparmor_parser -R /etc/apparmor.d/hogwarts-folio-image
sudo rm /etc/apparmor.d/hogwarts-folio-image
sudo rmdir /opt/hogwarts-folio-image
~~~

### Debian package on either Ubuntu version

~~~sh
sudo apt install ./Hogwarts-Folio-*.deb
hogwarts-folio
~~~


To build both packages from a Linux checkout with Node.js 22, run `npm ci --legacy-peer-deps` followed by `npm run build:linux`. Packages appear in `release/`.

Profiles and the recovery copy live in Electron’s user data folder under XDG_CONFIG_HOME (usually ~/.config). Use Settings → Open Folder to find the exact location. To transfer from Windows, export a JSON backup and restore it in Settings. Global shortcuts and always-on-top behavior depend on your desktop and Wayland compositor.

The Linux workflow starts the AppImage twice before installing the Debian package on each Ubuntu version. It checks profile writes, seccomp filtering and NoNewPrivs, then repeats the checks for the installed Debian application.

## License & Disclaimer

Released under the [MIT License](LICENSE).

**Fan Project Notice:** This is a free, non-commercial, unofficial fan-made utility created for tabletop and roleplay communities. Wizarding World concepts and canon references belong to their respective rights holders.
