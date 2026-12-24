/** ATS-friendly CV: single column, real text, standard headings, no graphics or skill scores. */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function renderCv({ personal, experience, skills, education, languages }) {
  const contact = [
    personal.location,
    personal.phone,
    `<a href="mailto:${esc(personal.email)}">${esc(personal.email)}</a>`,
  ]
  const profiles = [
    `LinkedIn: <a href="${esc(personal.linkedin)}">${esc(personal.linkedin.replace(/^https?:\/\/(www\.)?/, ''))}</a>`,
    personal.github && `GitHub: <a href="${esc(personal.github)}">${esc(personal.github.replace(/^https?:\/\//, ''))}</a>`,
  ].filter(Boolean)

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8" />
<title>${esc(personal.name)} — ${esc(personal.title)} — CV</title>
<meta name="author" content="${esc(personal.name)}" />
<meta name="subject" content="Curriculum Vitae" />
<style>
  @page { size: A4; margin: 15mm 16mm 15mm 16mm; }
  * { box-sizing: border-box; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { margin: 0; font-family: "Segoe UI", Arial, Helvetica, sans-serif; font-size: 9.9pt; line-height: 1.45; color: #1d2019; }
  a { color: inherit; text-decoration: none; }
  header { padding-bottom: 10pt; border-bottom: 1.6pt solid #1d2019; }
  h1 { margin: 0; font-family: Georgia, "Times New Roman", serif; font-weight: 400; font-size: 25pt; letter-spacing: -0.2pt; line-height: 1.1; }
  .title { margin: 3pt 0 0; font-size: 12pt; font-weight: 600; color: #4b5636; }
  .positioning { margin: 3pt 0 0; font-size: 9pt; color: #555a4e; }
  .contact { margin: 7pt 0 0; font-size: 9pt; color: #33372e; }
  .profiles { margin-top: 2pt; }
  .contact span + span::before { content: "  |  "; color: #9aa08f; white-space: pre; }
  h2 { margin: 14pt 0 6pt; padding-bottom: 3pt; border-bottom: 0.6pt solid #c4c8bb; font-size: 10.5pt; font-weight: 700; letter-spacing: 0; text-transform: uppercase; color: #1d2019; break-after: avoid; }
  p { margin: 0 0 5pt; }
  table.skills { width: 100%; border-collapse: collapse; }
  table.skills th { width: 31%; text-align: left; vertical-align: top; padding: 2pt 8pt 2pt 0; font-weight: 600; }
  table.skills td { padding: 2pt 0; }
  .job { margin: 0 0 9pt; break-inside: avoid; }
  .job-head { display: flex; justify-content: space-between; gap: 12pt; align-items: baseline; }
  .job-head h3 { margin: 0; font-size: 10.5pt; font-weight: 700; }
  .job-head h3 .co { font-weight: 600; color: #4b5636; }
  .dates { font-size: 9pt; color: #44483d; white-space: nowrap; }
  .meta { margin: 1pt 0 3pt; font-size: 9pt; color: #555a4e; }
  ul { margin: 0; padding-left: 13pt; }
  li { margin: 0 0 1.8pt; }
  .edu { display: flex; justify-content: space-between; gap: 12pt; margin-bottom: 4pt; break-inside: avoid; }
  .edu b { font-weight: 600; }
</style></head>
<body>
  <header>
    <h1>${esc(personal.name)}</h1>
    <p class="title">${esc(personal.title)}</p>
    <p class="positioning">${personal.positioning.slice(1).map(esc).join(' · ')}</p>
    <p class="contact">${contact.map((c) => `<span>${c}</span>`).join('')}</p>
    <p class="contact profiles">${profiles.map((c) => `<span>${c}</span>`).join('')}</p>
  </header>

  <section>
    <h2>Professional Summary</h2>
    <p>${personal.summary.map(esc).join(' ')}</p>
  </section>

  <section>
    <h2>Technical Skills</h2>
    <table class="skills"><tbody>
      ${skills.map((g) => `<tr><th scope="row">${esc(g.title)}</th><td>${g.items.map(esc).join(', ')}</td></tr>`).join('\n      ')}
    </tbody></table>
  </section>

  <section>
    <h2>Professional Experience</h2>
    ${experience
      .map(
        (j) => `<div class="job">
      <div class="job-head"><h3>${esc(j.role)} — <span class="co">${esc(j.company)}</span></h3><span class="dates">${esc(j.period)}</span></div>
      <p class="meta">${esc(j.location)}${j.project ? ` · Project: ${esc(j.project)}` : ''}</p>
      <ul>${j.responsibilities.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
    </div>`,
      )
      .join('\n    ')}
  </section>

  <section>
    <h2>Education</h2>
    ${education
      .map((e) => `<div class="edu"><span><b>${esc(e.degree)}</b> — ${esc(e.institution)}</span><span class="dates">${esc(e.period)} · ${esc(e.location)}</span></div>`)
      .join('\n    ')}
  </section>

  <section>
    <h2>Languages</h2>
    <p>${languages.map((l) => `${esc(l.name)} (${esc(l.level)})`).join(' · ')}</p>
  </section>

  <section>
    <h2>LinkedIn Profile</h2>
    <p><a href="${esc(personal.linkedin)}">${esc(personal.linkedin)}</a></p>
  </section>
</body></html>`
}
