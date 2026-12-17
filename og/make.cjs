// Builds og/og.html (1200x630 share card) from the site's own dot map, fonts and copy.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../src/data/map.ts'), 'utf8');
const dots = JSON.parse(src.match(/export const DOTS[^=]*=\s*(\[.*?\]);/s)[1]);
const f = (p) => 'data:font/woff2;base64,' + fs.readFileSync(path.resolve(__dirname, '../node_modules', p)).toString('base64');
const circles = dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.3"/>`).join('');
fs.writeFileSync(path.join(__dirname, 'og.html'), `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Antonio;src:url(${f('@fontsource-variable/antonio/files/antonio-latin-wght-normal.woff2')});font-weight:100 700}
@font-face{font-family:Hanken;src:url(${f('@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2')});font-weight:100 900}
html,body{margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:oklch(20.5% 0.04 155);color:oklch(96% 0.012 155);font-family:Hanken}
.glow{position:absolute;inset:0;background:radial-gradient(48% 70% at 80% 50%,color-mix(in oklab,oklch(41% 0.07 155) 55%,transparent) 0%,color-mix(in oklab,oklch(41% 0.07 155) 29.8%,transparent) 24.5%,color-mix(in oklab,oklch(41% 0.07 155) 10.7%,transparent) 46.8%,color-mix(in oklab,oklch(41% 0.07 155) 1.2%,transparent) 65.5%,transparent 72%)}
svg{position:absolute;right:70px;top:40px;height:550px;fill:oklch(41% 0.07 155)}
.copy{position:absolute;left:80px;top:72px;bottom:72px;width:620px;display:flex;flex-direction:column}
.mark{display:flex;align-items:center;gap:14px}.mark img{width:44px}
.name{font-family:Antonio;font-weight:700;font-size:30px;line-height:1}.sub{font-size:16px;color:oklch(80% 0.03 155);margin-top:4px;font-weight:450}
h1{margin:auto 0 0;font-family:Antonio;font-weight:700;font-size:92px;line-height:.98;letter-spacing:-.005em}
h1 span{color:oklch(85% 0.165 92)}
p{margin:26px 0 0;font-size:24px;color:oklch(80% 0.03 155);font-weight:450}
.line{position:absolute;left:0;right:0;bottom:0;height:3px;background:oklch(85% 0.165 92)}
</style></head><body><div class="glow"></div>
<svg viewBox="0 0 711 1000">${circles}</svg>
<div class="copy"><div class="mark"><img src="https://fairsecuritybd.com/images/logo.png" alt=""><div><div class="name">Fair Security</div><div class="sub">&amp; Logistics Services</div></div></div>
<h1>Trained guards<br>for <span>every district.</span></h1>
<p>Security guards across all 64 districts of Bangladesh</p></div>
<div class="line"></div></body></html>`);
