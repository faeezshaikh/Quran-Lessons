# Quran lessons for work

A static reading site: a quiet list of surahs (filterable by Business, Student, Wisdom and Investing) that opens a swipeable reader with one idea per screen.

## Put it on GitHub Pages
1. Create a repository and upload everything in this folder to the root (`index.html`, `style.css`, `app.js`, `diagrams.js`, `data/`).
2. In the repository, open Settings, then Pages. Under Source choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
3. After a minute the site is live at `https://<your-username>.github.io/<repository>/`.

## Add more surahs
Each batch file in `data/` holds a list of surah objects. Add a new file such as `data/batch5.js` using the same shape, then add one `<script src="data/batch5.js"></script>` line to `index.html` above `diagrams.js`. Cards sort by surah number automatically.

A surah object has: `id`, `for` (audiences), `a` (accent colour), `en`, `sub`, `ar`, `n`, `pg`, `ref`, `tag`, `intro`, `figT`, `fig`, `L` (five lessons: title, text, ayah reference, Arabic), `todo` and `close`. `fig` is a small spec such as `{type:'flow',steps:[['Consult','3:159'],['Decide','3:159']]}`. The types are `flow`, `steps`, `bars`, `spectrum`, `curve`, `pillars`, `arc`, `venn` and `compare`.

## Before you share it
The Arabic text, ayah numbers and mushaf page numbers were written without a Quran database to copy from. Check every card against a printed mushaf. The lessons are personal reflections, not tafsir, a fatwa or financial advice.


## Artwork

Each surah's opening screen shows a pencil-style drawing from `art.js` (toolkit), `art1.js` and `art2.js` (scenes, one `ART.<id>` per surah). A new surah needs a matching `ART.<id>` scene, otherwise it opens without a drawing. Upload these files along with `index.html`, `app.js` and `style.css`.
