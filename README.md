# Nicole Medina: portfolio website

Plain HTML + CSS. No coding tools needed: every change is editing a text file.

## What's where

| File / folder | What it is |
|---|---|
| `js/projects.js` | **Your projects and your name/email/links.** This is the file you'll edit most. |
| `projects/<name>/` | One folder per project, holding its photos. |
| `contact.html` | The Contact page: your photos, a short bio and your links. |
| `images/about/` | Your photos for the Contact page. |
| `css/style.css` | Colours, fonts and spacing (the top of the file has the main colours). |
| `index.html` | Home page (the intro sentence is in here). |

## Add a new project (about 5 minutes)

1. Make a folder in `projects/`, e.g. `projects/coffee-grinder/` (lowercase, dashes, no spaces).
2. Put your photos in it, e.g. `cover.jpg`, `photo-1.jpg`, `photo-2.jpg`.
   Tip: keep each photo under ~500 KB (export at ~2000 px wide, JPG quality 80).
3. Open `js/projects.js`, copy one `{ ... },` block, paste it at the top of the list and change the text:

```js
  {
    folder: "coffee-grinder",
    title: "Coffee Grinder",
    year: "2027",
    type: "Kitchen · Product design",
    cover: "cover.jpg",
    photos: ["photo-1.jpg", "photo-2.jpg"],
    description: "Two or three sentences about the project.",
    details: ["Materials: walnut, steel", "Team of 3"],
  },
```

Tip: the cover photo is shown as a square, so a square photo (e.g. 1500 × 1500 px) looks best.

## Remove or reorder projects

Delete or move blocks in `js/projects.js`. The order in the file is the order on the site.

## Or just ask Claude

In this project, say things like "add my new lamp project, photos attached" or "make the background white". Claude edits the files and publishes the change.

## English / Spanish

The site has an EN / ES switch in the top bar (it remembers the visitor's choice).

- Short texts: the English goes between the tags and the Spanish in `data-es`, e.g. `<a data-es="Proyectos">Projects</a>`.
- Long texts (the bio in `contact.html`): one block with `class="lang-en"` and one with `class="lang-es"`.
- Projects: in `js/projects.js` you can add `title_es`, `type_es`, `description_es` and `details_es`. If they're missing, the English is shown.
