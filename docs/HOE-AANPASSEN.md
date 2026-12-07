# How to change the website

Read this file before you change the website.
Each part tells you how to do one thing.

## Where are the files?

| File or folder | What it is |
|---|---|
| `index.html` | The home page |
| `artikelen.html` | The articles page |
| `video-fotografie.html` | The video and photo page |
| `cv.html` | The CV page |
| `style.css` | Colours, letters and sizes for all pages |
| `fotos/` | All photos and videos |
| `svg/` | The lines and icons |
| `logo/` | The logo in the browser tab |

## Change a text

1. Go to the file on GitHub. For example, `docs/cv.html`.
2. Click the pencil icon (top right).
3. Find the text. Change only the words.
   Do not change the parts between `<` and `>`.
4. Click **Commit changes**.
5. Wait 1 or 2 minutes. Then look at the website.

## Change a photo

1. Go to the `docs/fotos` folder on GitHub.
2. Click **Add file**, then **Upload files**.
3. Give the new photo a short name. Use no spaces. Example: `foto-10.jpg`.
4. Click **Commit changes**.
5. Open the page that shows the photo. Click the pencil icon.
6. Find the old photo name. Type the new photo name.
7. Click **Commit changes**.

## Add an article

1. Open `artikelen.html`. Click the pencil icon.
2. Find a block that starts with `<article` and stops with `</article>`.
3. Copy all of the block. Paste it under the last block.
4. Change the photo name, the link, the title and the text.
5. Click **Commit changes**.

Tip: `class="kaart omgekeerd"` puts the photo on the right side.
`class="kaart"` puts the photo on the left side.

## Add a line to your CV

1. Open `cv.html`. Click the pencil icon.
2. Find a block that starts with `<div class="stap">`.
3. Copy all of the block, until its last `</div>`.
4. Paste it. Change the title, the date and the text.
5. Click **Commit changes**.

## Change a colour

1. Open `style.css`. Click the pencil icon.
2. Go to part 1, **COLOURS AND SIZES**.
3. Change the code after the colon. Example: `#d9e4ca`.
   Find a colour code on the internet: search "colour picker".
4. Keep the `;` at the end of the line.
5. Click **Commit changes**.

## Change your contact details

The footer is on all 4 pages.
Change it in each of the 4 files.

## Did you make an error?

Do not panic. GitHub keeps all old versions.
1. Go to the file on GitHub.
2. Click **History**.
3. Find the last good version. Copy its text back.
Or ask Kieran for help.

## Make something move in

Things on the website can move in when you scroll to them.

1. Find the start of the part. Example: `<figure>` or `<img`.
2. Add `data-anim="stuiter"` after the first word.
   Example: `<figure data-anim="stuiter">`
3. Click **Commit changes**.

You can use these names:

| Name | What it does |
|---|---|
| `stuiter` | Jumps up from below |
| `neerleggen` | Falls on the page, like paper |
| `schrijven` | Writes itself (use only on the big script text) |
| `markeer` | Puts a green line under the words |

To stop the movement, remove `data-anim="..."`.
