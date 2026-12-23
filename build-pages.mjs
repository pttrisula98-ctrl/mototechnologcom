// Jalankan setiap kali guides.js berubah: node build-pages.mjs
import fs from 'node:fs';
const src = fs.readFileSync('guides.js', 'utf8');
const { LESSONS } = await import('data:text/javascript,' + encodeURIComponent(src));
const index = fs.readFileSync('index.html', 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const part = (re) => index.match(re)[0].replace(/<button[^>]*id="open-search"[\s\S]*?<\/button>/, '');
const header = part(/<header class="site-header">[\s\S]*?<\/header>/);
const footer = part(/<footer class="site-footer">[\s\S]*?<\/footer>/);
const ads = part(/<script async src="https:\/\/pagead2[\s\S]*?<\/script>/);
fs.mkdirSync('lesson', { recursive: true });
for (const a of LESSONS) {
  const url = `https://www.costbudgetting.com/lesson/${a.id}`;
  const related = [...LESSONS.filter((x) => x.id !== a.id && x.category === a.category),
    ...LESSONS.filter((x) => x.category !== a.category)].slice(0, 3);
  fs.writeFileSync(`lesson/${a.id}.html`, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(a.title)} | costbudgetting</title>
<meta name="description" content="${esc(a.summary)}">
<link rel="canonical" href="${url}">
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/topics.css">
${ads}
</head>
<body>
${header}
<main class="wrap">
<article>
<a class="back-link" href="/lessons">Back to lessons</a>
<p class="eyebrow">${({budgeting:'Transfers and ATM',saving:'Wallets and balances',debt:'Card payments'})[a.category]}</p>
<h1>${esc(a.title)}</h1>
<p class="meta">${a.minutes} min read · Updated ${a.updated}</p>
<p class="lead">${esc(a.summary)}</p>
<div class="lesson-body">
${a.sections.map((s) => `<h2>${esc(s.heading)}</h2>\n${s.paragraphs.map((p) => `<p>${esc(p).replace(/https:\/\/\S+/g, (u) => `<a href="${u}">${u}</a>`)}</p>`).join('\n')}`).join('\n')}
<h2>Frequently asked questions</h2>
${a.faq.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`).join('\n')}
<h2>Related guides</h2>
<ul>
${related.map((r) => `<li><a href="/lesson/${r.id}">${esc(r.title)}</a></li>`).join('\n')}
</ul>
</div>
</article>
</main>
${footer}
</body>
</html>
`);
}
console.log(LESSONS.length, 'halaman dibuat');
