# Count Cycle app
Flat front end (GitHub Pages, repo root). Backend: Code.gs + appsscript.json (Apps Script project "Count Cycle App", runs as goldplants4u).
- Demo mode: `API_URL` empty in config.js (made-up plants only; never commit real inventory).
- Live: set `API_URL` to the web app /exec address; every release bump VERSION in config.js, CACHE in sw.js and all ?v=N in index.html together (else browsers mix old and new files and the page is blank).
