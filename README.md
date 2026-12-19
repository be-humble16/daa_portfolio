# Design and Analysis of Algorithms

Extract the ZIP, open the DAA folder in VS Code and open index.html with Live Server. Alternatively, run `python -m http.server 8000` in that folder and visit http://localhost:8000. Use the same address and port each time so both pages share browser storage. No build or API key is needed.

## Personal details

Fields start blank. Typing saves them in the current browser. To include details in the shared source, add a value attribute to each data-profile input in index.html.

## Add photos

1. Upload each photo to Google Drive. Give intended viewers access and copy the individual file sharing link. Folder links are unsupported.
2. Expand **Add Google Drive photo** under Example or Time complexity in Part A, or Code in Part B. Paste the link and choose **Add photo**. Repeat for more images.
3. After editing both pages, choose **Download photos.js** in any expanded photo control. Replace the project's photos.js with that download. Keep the exact file name. Repeat after changes.
4. Test in a fresh browser profile before sharing. Browser edits override bundled links on the same device. Reader changes stay local. Drive previews require internet and viewers may need to sign in. Anyone receiving the files can read the included links.

## Editing

The three HTML files contain the page content. style.css controls the theme. app.js contains the search index, dropdowns and browser storage. Keep section IDs unique when editing. Performance tables show theoretical counts or growth models, excluding hardware timings.

The chapter sequence follows https://sites.google.com/kletech.ac.in/daa059 and the supplied menu screenshot. Explanations and examples are original. The Part B code areas are reserved for your screenshots.
