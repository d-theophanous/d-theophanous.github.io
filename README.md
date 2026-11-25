# My portfolio – step-by-step guide

This folder is a complete portfolio website built with **Astro**. Astro takes simple files (text, Markdown and a few templates) and turns them into a fast, finished website. You write content and Astro does the rest.

You won't need to learn much coding to use it. Most of the time you'll only edit **two kinds of files**:

|What you want to change|File|
|-|-|
|Your name, intro, email, socials, skills, about text, timeline|`src/data/site.ts`|
|Projects (one file per project)|`src/content/projects/\*.md`|
|Images, CV, favicon|`public/` folder|
|Colours and font|top of `src/styles/global.css`|

Everything marked with ✏️ is placeholder text you should replace.

\---

## Part 1 – Install three free programs (one time only)

1. **Node.js** (the engine that runs Astro): go to [https://nodejs.org](https://nodejs.org) and install the **LTS** version. Click "Next" through the installer.
2. **VS Code** (the text editor you'll edit files in): [https://code.visualstudio.com](https://code.visualstudio.com)
3. **GitHub Desktop** (uploads your site to GitHub without typing commands): [https://desktop.github.com](https://desktop.github.com)

Also create a free account at [https://github.com](https://github.com) if you don't have one yet. **Your username matters**: your free web address will be `https://USERNAME.github.io`.

\---

## Part 2 – Run the site on your own computer

1. Unzip this folder somewhere sensible, for example `Documents/portfolio`.
2. Open **VS Code** → **File → Open Folder…** → choose the `portfolio` folder.

   * If VS Code suggests installing the **Astro** extension, click *Install*. It adds colours and helpful hints.
3. Open a terminal inside VS Code: menu **Terminal → New Terminal**. A panel appears at the bottom.
4. Type this and press Enter (only needed the first time, takes about a minute):

```
   npm install
   ```

5. Then type:

```
   npm run dev
   ```

6. Open **http://localhost:4321** in your browser. That's your site running on your own computer.

Leave the terminal running while you work. **Every time you save a file, the browser updates automatically.** To stop it, click in the terminal and press `Ctrl + C`.

> Next time, you only need step 2 (open the folder), step 3 (open a terminal) and step 5 (`npm run dev`).

\---

## Part 3 – Make it yours

### Your details

Open `src/data/site.ts` and replace the placeholders: name, intro, email, socials, skills, about and timeline. The comments at the top explain the few rules (quotes and commas).

### Your photo and CV

* Put your photo in `public/images/` (for example `public/images/me.jpg`). In `site.ts`, change `portrait: '/images/portrait.svg'` to `portrait: '/images/me.jpg'`.
* Put your CV in `public/` and name it `cv.pdf`. The "Download CV" button will then work. If you don't want that button, set `cv: ''`.

### Projects

Each file in `src/content/projects/` is one project. It becomes a card on the homepage and its own page at `/projects/<file-name>/`.

* **Add a project:** copy an existing `.md` file, rename it (for example `my-new-game.md`, using lowercase letters and dashes) and edit it.
* **Remove a project:** delete the file, or set `draft: true` to hide it for now.
* **Change the order:** change the `order:` numbers. Lower numbers come first.
* **Cover image:** put a screenshot or GIF in `public/images/projects/` and point `cover:` to it. Images in a **16:9** shape look best. GIFs work too.
* **Video:** upload your trailer to YouTube. Take the part after `watch?v=` in the link and write `youtube: THAT\_ID`. The video then replaces the cover on the project page.
* **Playable builds:** upload Unity WebGL builds to **itch.io** and link to them under `links:`.

The part below the second `---` is **Markdown**, a simple way to format text:

```
## A heading
Normal text. \*\*Bold\*\* and \*italic\*.
- A bullet point
!\[Description of image](/images/projects/screenshot.png)
\[A link](https://example.com)
```

### Colours

Open `src/styles/global.css`. The first lines (`--accent`, `--bg`, …) control the colours of the whole site. For example, change `--accent: #5eead4;` to `--accent: #b9a5ff;` for purple. Also change `--accent-soft` to the same colour with low opacity, for example `rgb(185 165 255 / 0.12)`.

\---

## Part 4 – Put it online (GitHub Pages, free)

### 4a. Tell Astro its address

In `astro.config.mjs`, replace `YOUR-GITHUB-USERNAME` with your real GitHub username.

### 4b. Upload the folder to GitHub

1. Open **GitHub Desktop** and sign in with your GitHub account.
2. **File → Add local repository…** → choose your `portfolio` folder.
3. It will say this isn't a Git repository yet. Click **"create a repository"**.

   * **Name:** exactly `USERNAME.github.io`, with your real username, in lowercase.
   * Click **Create repository**.
4. Click **Publish repository** at the top.

   * **Untick "Keep this code private".** Free GitHub Pages needs a public repository.
   * Click **Publish repository**.

### 4c. Switch on GitHub Pages

1. Go to `https://github.com/USERNAME/USERNAME.github.io` in your browser.
2. Click **Settings** → **Pages** (in the left menu).
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Click the **Actions** tab at the top. You'll see "Deploy to GitHub Pages" running.

   * If nothing is running (or it failed because Pages wasn't switched on yet), click **Deploy to GitHub Pages** in the left list → **Run workflow** → **Run workflow**.
5. After 1–2 minutes it gets a green tick ✅. Your site is live at **https://USERNAME.github.io** 🎉

\---

## Part 5 – Updating your site later

1. Edit files in VS Code and check them at http://localhost:4321 (`npm run dev`).
2. Open **GitHub Desktop**. It lists everything you changed.
3. Bottom left: type a short description (for example "Add Robottle video") → **Commit to main**.
4. Click **Push origin** at the top.
5. Wait 1–2 minutes and the live site is updated. You can watch progress in the **Actions** tab on GitHub.

\---

## Part 6 (optional) – Your own domain, e.g. `danielsomething.com`

1. Buy a domain at a registrar such as Cloudflare, Namecheap or TransIP. It costs about €10–15 a year.
2. In the registrar's **DNS settings**, add:

|Type|Name / Host|Value|
|-|-|-|
|A|`@`|`185.199.108.153`|
|A|`@`|`185.199.109.153`|
|A|`@`|`185.199.110.153`|
|A|`@`|`185.199.111.153`|
|CNAME|`www`|`USERNAME.github.io`|

3. On GitHub: **Settings → Pages → Custom domain** → type `www.yourdomain.com` → **Save**. Wait for the DNS check to go green. This can take from a few minutes up to a day.
4. Tick **Enforce HTTPS**.
5. In `astro.config.mjs`, change `site:` to `'https://www.yourdomain.com'`, then commit and push.

Check GitHub's help page "Managing a custom domain for your GitHub Pages site" in case those addresses have changed.

\---

## If something goes wrong

* **The terminal says "npm is not recognized" or "command not found":** Node.js isn't installed, or VS Code was open while you installed it. Restart VS Code (or your computer) and try again.
* **A red error appears after you edit `site.ts`:** usually a missing quote or comma, or an apostrophe inside single quotes. Compare your change with the lines around it.
* **An error mentions a project file:** check that the part between the `---` lines is indented exactly like the examples and that every `title`, `summary` and `cover` is filled in.
* **The Actions tab shows a red ❌:** click it to read the error. It's usually the same mistake as above. Fix it, commit and push again.
* **Images don't show:** the path starts with `/` and does **not** include `public` (correct: `/images/me.jpg`). File names are case-sensitive on the live site, so `Me.JPG` is not the same as `me.jpg`.

\---

## What's in this folder (for the curious)

```
portfolio/
├─ .github/workflows/deploy.yml   ← tells GitHub how to build \& publish
├─ public/                        ← files copied as-is (images, CV, favicon)
├─ src/
│  ├─ data/site.ts                ← ✏️ your details
│  ├─ content/projects/\*.md       ← ✏️ your projects
│  ├─ styles/global.css           ← colours, font, shared styles
│  ├─ components/                 ← header, footer, project card
│  ├─ layouts/Base.astro          ← the frame around every page
│  └─ pages/                      ← homepage, project pages, 404 page
├─ astro.config.mjs               ← site address
└─ package.json                   ← list of tools Astro needs
```

Want to learn more? The Astro tutorial at [https://docs.astro.build/en/tutorial/0-introduction/](https://docs.astro.build/en/tutorial/0-introduction/) is very beginner-friendly.

