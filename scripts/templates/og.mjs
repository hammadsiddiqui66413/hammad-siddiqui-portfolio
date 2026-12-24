/** 1200×630 social preview card in the site's visual language. */
export function renderOg({ personal }) {
  return `<!doctype html><html><head><meta charset="utf-8" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400&display=block" />
<style>
  html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:#0c0d0b;color:#ece7dc}
  .wrap{position:relative;width:1200px;height:630px;box-sizing:border-box;padding:64px 72px;font-family:"Inter Tight",system-ui,sans-serif}
  .cols{position:absolute;inset:0 72px;display:grid;grid-template-columns:repeat(12,1fr)}
  .cols div{border-left:1px solid #1f231c}.cols div:last-child{border-right:1px solid #1f231c}
  .glow{position:absolute;left:-200px;top:-260px;width:700px;height:700px;border-radius:50%;background:rgba(89,99,63,.28);filter:blur(120px)}
  .label{position:relative;font-family:"IBM Plex Mono",monospace;font-size:15px;letter-spacing:3px;text-transform:uppercase;color:#8d8d81}
  .label b{color:#a7b48e;font-weight:400}
  h1{position:relative;margin:52px 0 0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:104px;line-height:.95;letter-spacing:-2px}
  h1 em{color:#a7b48e}
  .foot{position:absolute;left:72px;right:72px;bottom:56px;display:flex;justify-content:space-between;border-top:1px solid #3a3f36;padding-top:22px}
  .name{font-family:"IBM Plex Mono",monospace;font-size:17px;letter-spacing:4px;color:#ece7dc}
</style></head><body><div class="wrap">
  <div class="glow"></div>
  <div class="cols">${'<div></div>'.repeat(12)}</div>
  <p class="label"><b>(00)</b> / ${personal.title} — ${personal.location}</p>
  <h1>Building reliable software.<br/><em>Solving complex problems.</em></h1>
  <div class="foot"><span class="name">${personal.brand}</span><span class="label">PHP · Laravel · REST APIs · MySQL · ReactJS</span></div>
</div></body></html>`
}
