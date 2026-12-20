# How to put your game site online (free)

Total cost: **$0**. You only pay if you choose to buy your own domain name
(about $10–15 a year). It is optional.

Everything is done in your web browser. You do not need to install anything.

---

## 1. Fill in your details (5 min)

Open `games.js` in Notepad and change:

- `title`, `tagline`, `author`: the text people see on the page.
- `githubUser`: your GitHub user name.
- `githubRepo`: a name for your site's repository, for example `games`.
- One `{ ... }` block per game: title, description, and file names.
  Delete the second block if you have only one game.

Put a cover picture for each game in an `images` folder (for example
`images/game-one.png`). A wide 16:9 screenshot looks best. If a picture is
missing, the page shows the game's name instead.

## 2. Create the repository (5 min)

1. On GitHub, click **+** (top right) → **New repository**.
2. Name it the same as `githubRepo` (for example `games`).
3. Choose **Public**. GitHub Pages is free only for public repositories.
4. Click **Create repository**.
5. Click **uploading an existing file** and drag in `index.html`, `stats.html`,
   `style.css`, `games.js`, `common.js`, `app.js`, `stats.js` and your `images`
   folder. Click **Commit changes**.

## 3. Turn on the website (2 min)

1. In the repository, go to **Settings** → **Pages**.
2. Under **Branch**, pick `main` and `/ (root)`, then click **Save**.
3. Wait 1–2 minutes. Your site will be at
   `https://YOUR-GITHUB-NAME.github.io/games/`.

## 4. Upload each game (5 min per game)

1. Zip your game folder (right-click → **Send to → Compressed (zipped) folder**).
   Name the zip exactly as in `games.js`, for example `GameOne-Windows.zip`.
2. In the repository, click **Releases** (right side) → **Draft a new release**.
3. **Choose a tag**: type the `releaseTag` from `games.js`
   (for example `game-one-v1.0`) and click **Create new tag**.
4. Give it a title, drag in the zip file (up to 2 GB per file), and click **Publish release**.

**Updating a game later:** make a new release with a new tag that starts the same way
(`game-one-v1.1`), then change `releaseTag` in `games.js` to the new tag.
The stats page adds up downloads from every version.

## 5. Count visitors (5 min)

1. Sign up for free at **goatcounter.com**. Pick a code, for example `mygames`.
   Your dashboard will be `mygames.goatcounter.com`.
2. Put that code in `games.js`: `goatcounter: "mygames",`
3. Upload the changed `games.js` to the repository again.

GoatCounter now shows:
- **Visitors** to your site, by day, country, device and where they came from.
- **Download-button clicks**, listed as `download/game-one/windows` and so on.

> GoatCounter is free for non-commercial sites. If you ever **sell** your games,
> switch to Cloudflare Web Analytics, which is also free and has no such rule.

## 6. See your numbers

| What | Where |
|---|---|
| Visitors | your GoatCounter dashboard |
| Downloads per game (exact count from GitHub) | `https://YOUR-GITHUB-NAME.github.io/games/stats.html` |

The stats page isn't linked from your main page and asks search engines not to list it.
Anyone who knows the link can still open it, but it only shows download numbers.

## Security checklist

What the site already does for you:
- **No passwords, keys or server.** It's plain files, so there's nothing to hack into on the site itself.
- **Strict Content Security Policy.** The pages may only run their own scripts and the
  GoatCounter counter. Anything else is blocked by the browser.
- **Pinned visitor counter.** GoatCounter's script is checked against a fingerprint
  (`integrity=...` in `common.js`). If someone changed it, browsers would refuse to run it.
- **Only safe links.** Download links must start with `https://`, and cover pictures
  must come from your own `images` folder.
- **HTTPS is forced** on GitHub Pages.
- **Repository settings already turned on:** the `main` branch can't be deleted or
  force-overwritten, secret scanning and push protection are on, immutable releases
  are on (a published game file can't be swapped out), and the wiki and projects are off.
- **Commits use your private GitHub address** (`...@users.noreply.github.com`),
  not your real email.

What **you** should do (only you can):
1. **Turn on two-factor authentication** on GitHub: Settings → Password and authentication.
   This matters most. If someone gets into your GitHub account, they can replace your
   game files with viruses.
2. **Keep your email private:** Settings → Emails → tick *Keep my email addresses private*
   and *Block command line pushes that expose my email*.
3. **Publish a checksum with every game**, so players can check their download is genuine.
   In PowerShell, run `Get-FileHash .\GameOne-Windows.zip` and paste the long code into
   the release notes.
4. Only you should have write access. Don't add collaborators you don't fully trust.

Note: Windows may show a "Windows protected your PC" warning for new games. That's
normal for unsigned indie games and doesn't mean anything is wrong. Removing it would
need a paid code-signing certificate.

## Later: mobile

To add an Android version or a version people can play in the browser, add another
line under `downloads` for that game in `games.js`. There are examples in the file.
