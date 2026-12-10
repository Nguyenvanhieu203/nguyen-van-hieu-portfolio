# Nguyễn Văn Hiếu — Personal Portfolio

A responsive, bilingual (English/Vietnamese) static portfolio.

## Files
- `index.html`: page structure
- `styles.css`: visual design and responsive layout
- `data.js`: **edit this file to update your profile, experience, projects, skills, education, email, phone, GitHub, and LinkedIn**
- `app.js`: rendering and language-switch logic

## Preview locally
Open `index.html` in a browser, or run a local static server:
`python -m http.server 8000`
Then visit http://localhost:8000.

## Update content
Edit `data.js`. Keep the JSON object valid. Add GitHub and LinkedIn URLs in `social.github` and `social.linkedin`. The contact email and phone are currently displayed because you approved public display.

## Deploy
This is a static site and can be hosted on Cloudflare Pages, GitHub Pages, Netlify, or another static host. Connect the repository, set the build command to empty, and the output directory to `/`.

## Domain / Ola.cv status
No domain registration, payment, DNS change, or hosting deployment has been performed. Ola.cv MCP/API tools were not available in this ChatGPT session. Connect/authorize Ola.cv through its official supported MCP flow before registration. Confirm the final price and renewal terms before paying.
