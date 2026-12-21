# Ultimate 3D Icon Library

A professional, fully static 3D icon library website – **268 original icons**, each available as **3D (12 styles)** and as **normal icons (Flat and Line)**, with downloads in **SVG, PNG (16–1024 px), WebP and ICO** and copy-ready code for **HTML, CSS, Bootstrap, WPF XAML (VS 2010), ASP.NET Web Forms and WinForms C#**.

Runs 100% on GitHub Pages: no backend, no database server, no paid API.

Developed by **Amit Shekhar Sinha** – **Amrit Tech Soft Pvt Ltd**

---

## Features

| Area | What you get |
|---|---|
| Icons | 268 unique, original vector icons in 22 categories, incl. Operating Systems (Windows, Linux, Android, macOS, iOS) – no copied icon packs, no official brand logos |
| 3D styles | Realistic, Soft, Isometric, Glassmorphism, Gradient, Clay (default), Glossy, Minimal, Colorful, Corporate, Neon, Metallic |
| Normal styles | Flat (solid colours, no shadow) and Line (outline) – ready-made files in `assets/icons/<category>/flat/` and `/line/` |
| Downloads | SVG · PNG 16/24/32/48/64/128/256/512/1024 · WebP · ICO (16–256 multi-size) · ZIP packs |
| Code | HTML, CSS, Bootstrap, inline SVG, WPF XAML, WPF Resource Dictionary, Pack URI / C#, ASP.NET, WinForms |
| Search | Instant search by name, category, technology, tags, format and style; filters; 7 sort orders |
| Personal | Favorites, custom collections, recently viewed, download history (LocalStorage), export / import backup |
| UI | Dark navy + blue theme, light / dark mode, responsive (mobile, tablet, desktop) |

All counts on the site are computed from `data/icons.json`, so they always show the real number of icons.

---

## Folder structure

```text
Ultimate-3D-Icon-Library/
├── index.html            Home page
├── categories.html       Gallery: search, filters, sort, categories, packs
├── icon.html             Icon detail page  (icon.html?id=computer&style=glossy)
├── favorites.html        Favorites, collections, recently viewed, history
├── about.html            Usage guide + license
├── 404.html
├── favicon.ico
├── .nojekyll             Tells GitHub Pages to serve files as-is
├── assets/
│   ├── css/  style.css · responsive.css · dark-mode.css
│   ├── js/   app.js · icons.js · search.js · favorites.js · download.js
│   │         icon-engine.js · icons-set-1.js · icons-set-2.js · icons-set-3.js
│   ├── images/  logo.svg, favicon.png, apple-touch-icon.png
│   ├── icons/<category>/<id>.svg | .png (256) | .webp (256)   (3D, Clay)
│   │         <category>/flat/<id>-flat.svg|.png  ·  <category>/line/<id>-line.svg|.png   (normal)
│   └── vendor/  bootstrap · bootstrap-icons · jszip   (local copies, no CDN needed)
├── data/
│   ├── icons.json        Icon database
│   ├── categories.json   Category list
│   ├── icons.data.js     Same data as JS (lets the site work when opened from disk)
│   └── custom-icons.json Your own extra icons (merged by the build tool)
├── tools/  build.js · package.json   (optional Node.js build tool)
├── README.md
└── LICENSE
```

---

## 1. Upload the project to GitHub

**Option A – in the browser (no Git needed)**
1. Sign in at <https://github.com> → **New repository**.
2. Name it e.g. `Ultimate-3D-Icon-Library`, choose **Public**, click **Create repository**.
3. Click **uploading an existing file**.
4. Extract the ZIP on your PC, open the extracted folder, select **everything inside it** (including the `.nojekyll` file – turn on *View → Hidden items* in Windows Explorer) and drag it into the upload area.
   GitHub's web upload accepts up to 100 files per batch – if it refuses, upload folder by folder (`assets/icons/...` folders separately).
5. Click **Commit changes**.

**Option B – Git command line / GitHub Desktop**
```bash
cd Ultimate-3D-Icon-Library
git init
git add .
git commit -m "Ultimate 3D Icon Library v1.0"
git branch -M main
git remote add origin https://github.com/<your-username>/Ultimate-3D-Icon-Library.git
git push -u origin main
```

## 2. Enable GitHub Pages

1. Open the repository → **Settings** → **Pages**.
2. *Build and deployment* → Source: **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)** → **Save**.
4. Wait 1–2 minutes and refresh the page.

## 3. Your permanent URL

```
https://<your-username>.github.io/Ultimate-3D-Icon-Library/
```
GitHub shows it at the top of **Settings → Pages** ("Your site is live at …"). Every new commit updates the site automatically. Optional: add your own domain in the *Custom domain* box.

> Testing locally: double-clicking `index.html` works (data comes from `data/icons.data.js`). For a setup identical to GitHub Pages run a small server in the folder: `python -m http.server 8000` then open <http://localhost:8000>.

---

## 4. Add new icons

### Way 1 – your own PNG / SVG files (no tools needed)
1. Copy the files into a category folder, e.g. `assets/icons/business/stamp.png` (and optionally `stamp.svg`, `stamp.webp`). Use lowercase names with `-`, transparent background, ideally 256×256 or larger.
2. Open `data/icons.json` and add an object to the `"icons"` array (put a comma after the previous entry):
```json
{
  "id": "stamp",
  "name": "Office Stamp",
  "category": "business",
  "categoryName": "Business & Office",
  "tags": ["stamp", "approve", "seal"],
  "description": "Office stamp icon.",
  "added": "2027-01-15",
  "featured": false,
  "popularity": 400,
  "type": "3d",
  "engine": false,
  "transparent": true,
  "free": true,
  "license": "MIT",
  "formats": ["png", "svg", "ico"],
  "files": { "png": "assets/icons/business/stamp.png", "svg": "assets/icons/business/stamp.svg" }
}
```
   - `id` must be unique. `engine: false` means "custom image" (it is shown in its original design; PNG/WebP/ICO in all sizes are still generated in the browser from your file).
   - Only list formats you really have (`svg` only if you added the SVG file).
3. Commit / upload. The icon appears in search, its category, downloads and code snippets.
4. (Only needed for opening from disk without a server) run the build tool once so `data/icons.data.js` is refreshed – or keep a copy of your entry in `data/custom-icons.json` and run `node build.js` (see below).

### Way 2 – draw a new vector icon with the icon engine (gets all 12 3D styles + Flat + Line)
Icons are small drawing functions in `assets/js/icons-set-*.js`, on a 128×128 grid:
```js
I('stamp', 'Office Stamp', 'business', ['stamp', 'approve', 'seal'], function () {
  return [
    R(40, 14, 48, 50, 14, K.red),        // rect: x, y, width, height, radius, colour
    R(20, 70, 88, 22, 8, K.brn),
    R(14, 96, 100, 16, 6, K.drk),
    T('OK', 64, 46, 22, '#fff')          // text: text, x, y, size, colour
  ];
});
```
Shapes: `R` rect, `C` circle, `E` ellipse, `P` path, `S` stroke line, `T` text. Colours: `K.red, K.blu, K.grn, K.yel, K.org, K.pur …`. Then run the build tool so the SVG/PNG/WebP files and the JSON are created.

### Build tool (Node.js 18+, optional)
```bash
cd tools
npm install        # first time only (installs resvg + sharp)
node build.js      # renders all icons + rewrites data/*.json and icons.data.js
```
`build.js` also merges every entry from `data/custom-icons.json` into `icons.json`, so keep your hand-added icons there if you use the build tool (otherwise they are overwritten).

## 5. Update the JSON database

`data/icons.json` fields:

| Field | Meaning |
|---|---|
| `id` | unique key, also the file name |
| `name`, `description`, `tags` | used by search and the detail page |
| `category` | must match an `id` in `categories.json` |
| `added` | `YYYY-MM-DD` – drives *Latest / Recently Added* |
| `featured`, `popularity` | editor's picks: *Trending* and *Popular* sorting |
| `formats`, `files`, `transparent`, `free`, `license` | download options and filters |

Edit with any text editor (VS Code is ideal – it highlights JSON errors). Validate at <https://jsonlint.com> if the site stops loading.

## 6. Create a new category

1. Add it in `assets/js/icon-engine.js` → `CATEGORIES`, e.g.
   `{ id: 'jewellery', name: 'Jewellery', icon: 'gem' }` (`icon` = any Bootstrap Icons name).
2. Create the folder `assets/icons/jewellery/`.
3. Add icons with `"category": "jewellery"` and run `node build.js` – it regenerates `categories.json` with the right counts.
   Without Node: add the same object (plus `"folder"` and `"count"`) to `data/categories.json` by hand.

## 7. Maintaining the site in future

- **Back up favorites/collections** with *Favorites → Export backup* (they live in the browser, not on GitHub).
- **Change colours / theme**: CSS variables at the top of `assets/css/style.css` (light) and `assets/css/dark-mode.css` (dark).
- **Curated packs** (ERP, School, Web Dev, Hospital, UI, Shop): edit `U.PACKS` in `assets/js/search.js`.
- **Update Bootstrap**: replace the files in `assets/vendor/bootstrap/`.
- **Caching**: GitHub Pages caches for ~10 minutes; press `Ctrl+F5` after an update.
- Keep the `.nojekyll` file in the root.

---

## Using the icons in your projects

**Visual Studio 2010 – WPF C#**: download PNG → add to an `Images` folder → *Build Action = Resource*:
```xml
<Image Source="/Images/computer-64.png" Width="64" Height="64" Stretch="Uniform"/>
```
```xml
<ResourceDictionary xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
                    xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">
    <BitmapImage x:Key="ComputerIcon" UriSource="/Images/computer-64.png"/>
</ResourceDictionary>
```
```csharp
imgComputer.Source = new BitmapImage(new Uri("pack://application:,,,/Images/computer-64.png", UriKind.Absolute));
```
WPF has no native SVG support – use PNG, and the `.ico` download for `Window.Icon`.

**ASP.NET C# (Web Forms)**:
```aspx
<asp:Image ID="imgComputer" runat="server" ImageUrl="~/Images/computer-64.png" Width="64px" Height="64px" />
```

**HTML / Bootstrap**:
```html
<img src="Images/computer-64.png" alt="Computer Icon" width="64" height="64">
```

Downloaded file names follow `<id>[-<style>]-<size>.png` (e.g. `computer-64.png`, `computer-glossy-128.png`) and the generated code always matches the file you download.

---

## License

Icons, icon engine and website code: **MIT License** (see `LICENSE`) – free for personal and commercial use.
Bundled: Bootstrap 5.3.9 (MIT), Bootstrap Icons 1.13.2 (MIT), JSZip 3.10.2 (MIT/GPLv3, used under MIT).
Brand logos (WhatsApp, GitHub, Microsoft, social networks) are trademarks and intentionally not included. The Windows, Android, macOS and iOS icons are generic badges with text labels; the Linux icon is an original penguin drawing.
