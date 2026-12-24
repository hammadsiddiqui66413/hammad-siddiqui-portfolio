/**
 * Professional, ATS-friendly CV.
 * - Single reading order (header → summary → skills → experience → education → languages).
 * - Real selectable text, standard section names, no tables, icons, images or skill ratings.
 * - Restrained colour: near-black text, one deep olive accent for hierarchy.
 */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '')

export function renderCv({ personal, experience, skills, education, languages }) {
  const contacts = [
    { label: 'Email', html: `<a href="mailto:${esc(personal.email)}">${esc(personal.email)}</a>` },
    { label: 'Phone', html: `<a href="tel:${esc(personal.phoneHref)}">${esc(personal.phone)}</a>` },
    { label: 'Location', html: esc(personal.location) },
    { label: 'LinkedIn', html: `<a href="${esc(personal.linkedin)}">${esc(bare(personal.linkedin))}</a>` },
    personal.github && { label: 'GitHub', html: `<a href="${esc(personal.github)}">${esc(bare(personal.github))}</a>` },
  ].filter(Boolean)

  const job = (j) => `
    <article class="job">
      <div class="job-line">
        <h3>${esc(j.role)}</h3>
        <span class="dates">${esc(j.period)}</span>
      </div>
      <p class="org"><span class="company">${esc(j.company)}</span><span class="sep">|</span>${esc(j.location)}${
        j.project ? `<span class="sep">|</span>Project: ${esc(j.project)}` : ''
      }</p>
      <ul>${j.responsibilities.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
      ${j.stack?.length ? `<p class="stack"><b>Tech:</b> ${j.stack.map(esc).join(', ')}</p>` : ''}
    </article>`

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8" />
<title>${esc(personal.name)} — ${esc(personal.title)} — CV</title>
<meta name="author" content="${esc(personal.name)}" />
<meta name="subject" content="Curriculum Vitae — ${esc(personal.title)}" />
<meta name="keywords" content="${esc(skills.flatMap((g) => g.items).join(', '))}" />
<style>
  @page { size: A4; margin: 13mm 15mm 13mm 15mm; }
  * { box-sizing: border-box; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  :root {
    --ink: #1b1e22;
    --body: #2d3138;
    --muted: #5e6570;
    --rule: #d5d8d0;
    --accent: #3f4f26;
    --accent-soft: #eef1e7;
  }
  body {
    margin: 0;
    font-family: "Segoe UI", Calibri, "Helvetica Neue", Arial, sans-serif;
    font-size: 9.6pt;
    line-height: 1.42;
    color: var(--body);
  }
  a { color: inherit; text-decoration: none; }
  b, strong { color: var(--ink); font-weight: 600; }

  /* ── Header ── */
  header { padding: 0 0 9pt; border-bottom: 2pt solid var(--ink); }
  h1 {
    margin: 0;
    font-size: 25pt;
    font-weight: 600;
    line-height: 1.05;
    letter-spacing: -0.3pt;
    color: var(--ink);
  }
  .headline { margin: 4pt 0 0; font-size: 11.5pt; font-weight: 600; color: var(--accent); }
  .focus { margin: 2pt 0 0; font-size: 9pt; color: var(--muted); }
  .contact { display: flex; flex-wrap: wrap; gap: 2pt 0; margin: 2pt 0 0; padding: 0; list-style: none; font-size: 9pt; }
  .contact li { white-space: nowrap; }
  header > div + .contact { margin-top: 8pt; }
  .contact li + li::before { content: "|"; margin: 0 7pt; color: #b5bab0; }
  .contact .k { color: var(--muted); }

  /* ── Sections ── */
  section { margin-top: 12pt; }
  h2 {
    display: flex;
    align-items: center;
    gap: 8pt;
    margin: 0 0 6pt;
    font-size: 10pt;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--accent);
    break-after: avoid;
  }
  h2::after { content: ""; flex: 1; height: 0.75pt; background: var(--rule); }
  p { margin: 0 0 4pt; }

  .summary { font-size: 9.8pt; line-height: 1.5; }

  /* Skills: label column + items, as plain block text (no tables) */
  .skill { display: grid; grid-template-columns: 43mm 1fr; gap: 0 10pt; padding: 2.6pt 0; border-bottom: 0.5pt solid #eceee8; }
  .skill:last-child { border-bottom: 0; }
  .skill dt { font-weight: 600; color: var(--ink); }
  .skill dd { margin: 0; }
  dl { margin: 0; }

  /* Experience */
  .job { margin: 0 0 9pt; }
  .job-line, .org { break-after: avoid; }
  li, .stack { break-inside: avoid; }
  .job:last-child { margin-bottom: 0; }
  .job-line { display: flex; justify-content: space-between; align-items: baseline; gap: 12pt; }
  .job-line h3 { margin: 0; font-size: 10.6pt; font-weight: 700; color: var(--ink); }
  .dates { font-size: 9pt; font-weight: 600; color: var(--ink); white-space: nowrap; }
  .org { margin: 0.5pt 0 3pt; font-size: 9.1pt; color: var(--muted); }
  .company { font-weight: 600; color: var(--accent); }
  .sep { margin: 0 5pt; color: #b5bab0; }
  ul { margin: 0; padding-left: 12pt; }
  li { margin: 0 0 1.6pt; padding-left: 1pt; }
  li::marker { color: var(--accent); }
  .stack { margin: 3pt 0 0; font-size: 8.8pt; color: var(--muted); }
  .stack b { color: var(--muted); }

  /* Education */
  .edu { display: flex; justify-content: space-between; gap: 12pt; padding: 2.4pt 0; break-inside: avoid; }
  .edu .what { color: var(--body); }
  .edu .what b { color: var(--ink); }
  .edu .when { white-space: nowrap; color: var(--muted); font-size: 9pt; }

  .langs span + span::before { content: "·"; margin: 0 6pt; color: #9aa08f; }
</style></head>
<body>
  <header>
    <div>
      <h1>${esc(personal.name)}</h1>
      <p class="headline">${esc(personal.title)} · Backend &amp; AI-Powered Products</p>
      <p class="focus">${personal.positioning.slice(1).map(esc).join(' · ')}</p>
    </div>
    ${[contacts.slice(0, 3), contacts.slice(3)]
      .filter((row) => row.length)
      .map((row) => `<ul class="contact">${row.map((c) => `<li><span class="k">${c.label}:</span> ${c.html}</li>`).join('')}</ul>`)
      .join('\n    ')}
  </header>

  <section>
    <h2>Professional Summary</h2>
    <p class="summary">${personal.summary.map(esc).join(' ')}</p>
  </section>

  <section>
    <h2>Technical Skills</h2>
    <dl>
      ${skills.map((g) => `<div class="skill"><dt>${esc(g.title)}</dt><dd>${g.items.map(esc).join(', ')}</dd></div>`).join('\n      ')}
    </dl>
  </section>

  <section>
    <h2>Professional Experience</h2>
    ${experience.map(job).join('')}
  </section>

  <section>
    <h2>Education</h2>
    ${education
      .map(
        (e) =>
          `<div class="edu"><span class="what"><b>${esc(e.degree)}</b> — ${esc(e.institution)}</span><span class="when">${esc(e.period)} | ${esc(e.location)}</span></div>`,
      )
      .join('\n    ')}
  </section>

  <section>
    <h2>Languages</h2>
    <p class="langs">${languages.map((l) => `<span>${esc(l.name)} (${esc(l.level)})</span>`).join('')}</p>
  </section>
</body></html>`
}
