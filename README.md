# Retro OS Portfolio

A developer portfolio that looks and feels like a late-90s desktop computer.
Visitors boot the machine, then open your resume, projects and experience as
files and programs.

## Features

- BIOS boot screen and splash screen. Visitors can skip both with a click or a key press.
- A desktop with icons you can drag, a selection box, a right-click menu and a choice of wallpapers.
- Windows you can drag, resize, minimize and maximize, with a taskbar, Start menu and clock.
- **My Documents**, a file explorer with Experience, Projects, Education, Certificates and Links folders.
- **Resume.doc**, a printable resume generated from your data, with an optional PDF download.
- **Project viewer**: each project opens as a `.exe` with tabs, a screenshot and links.
- **My Journey**, your story told as a step-by-step "Setup Wizard".
- **Skills** shown as retro progress bars, **About Me** in a System Properties window, and a **Contact Me** mail window.
- A **Command Prompt** with commands like `help`, `about`, `projects`, `dir`, `cd`, `type` and `hire`.
- **9 themes** (Classic, Midnight, Spruce, Desert, Ocean, Rose, Slate, Terminal, High Contrast) and **9 wallpapers**, including a solid color you pick yourself. A "Surprise me!" button picks a random combination.
- **Desktop options**: small, medium or large icons, align to grid, sort by name, single-click to open, show or hide the name banner, 24-hour clock and seconds.
- All of these are in the **Settings** icon, on the desktop right-click menu (View, Sort by, Theme, Wallpaper), in Start → Settings, and as Command Prompt commands (`theme`, `wallpaper`, `icons`). Choices are remembered.
- A **Games** folder with **Snake** (keyboard, swipe or on-screen buttons) and **Pairs**, a memory card game. Both keep a best score.
- A Run dialog, Help, a Welcome screen with tips, Shut Down, a CRT scanline effect and optional sounds.
- Works on phones: a single tap opens things and windows fill the screen.

## Run it

Plain HTML, CSS and JavaScript. There's no build step.

- Open `index.html` in a browser, **or**
- Serve the folder: `python -m http.server 8000` and visit http://localhost:8000

## Add your content

Everything comes from **`js/data.js`**. Edit that file only:

| Section        | What it controls                                   |
| -------------- | -------------------------------------------------- |
| `os`           | OS name on boot and Start menu (`SunilOS 98`)      |
| `owner`        | Name, role, email, photo, resume PDF, summary      |
| `about`        | About Me paragraphs                                |
| `links`        | GitHub, LinkedIn, etc.                             |
| `experience`   | Jobs (Experience folder + resume)                  |
| `projects`     | Projects (Projects folder + project viewer)        |
| `skills`       | Skill categories and levels (0–100)                |
| `education`    | Education entries                                  |
| `certificates` | Certificates                                       |
| `journey`      | Milestones shown in the Journey Setup Wizard       |
| `recycleBin`   | Funny files in the Recycle Bin                     |
| `tips`         | Tips shown in the Welcome window                   |

Put images and your resume PDF in the `assets/` folder. Then reference them,
e.g. `avatar: "assets/me.jpg"` or `resumePdf: "assets/resume.pdf"`.

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel or Cloudflare Pages.
For GitHub Pages, push this folder to a repo, then go to Settings → Pages →
deploy from the `main` branch root.
