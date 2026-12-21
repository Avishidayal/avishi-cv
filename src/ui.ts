import {
  profile,
  stats,
  experience,
  projects,
  skills,
  education,
  certifications,
  languages,
  hobbies,
} from './data';

const downloadIcon = `<svg class="bh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const cherries = (cls = 'cherries') => `
<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true">
  <defs>
    <radialGradient id="cg" cx="35%" cy="32%" r="70%">
      <stop offset="0%" stop-color="#ff5a73"/>
      <stop offset="45%" stop-color="#c8102e"/>
      <stop offset="100%" stop-color="#6e0717"/>
    </radialGradient>
  </defs>
  <path d="M62 14 C58 38 46 58 36 78" fill="none" stroke="#5b7a2b" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M62 14 C68 40 78 58 86 72" fill="none" stroke="#5b7a2b" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M62 14 C74 4 94 4 104 14 C90 22 74 22 62 14 Z" fill="#79a83a"/>
  <path d="M64 14 C78 12 92 12 102 14" fill="none" stroke="#5b7a2b" stroke-width="1.4"/>
  <circle cx="34" cy="88" r="21" fill="url(#cg)"/>
  <circle cx="88" cy="83" r="21" fill="url(#cg)"/>
  <ellipse cx="27" cy="80" rx="6" ry="4" fill="#fff" opacity=".55" transform="rotate(-30 27 80)"/>
  <ellipse cx="81" cy="75" rx="6" ry="4" fill="#fff" opacity=".55" transform="rotate(-30 81 75)"/>
</svg>`;

const bow = `
<svg class="bow" viewBox="0 0 64 36" aria-hidden="true">
  <path d="M32 18 C22 4 4 2 4 14 C4 26 22 26 32 18 Z" />
  <path d="M32 18 C42 4 60 2 60 14 C60 26 42 26 32 18 Z" />
  <path d="M30 20 L22 34 L28 33 L31 22 Z M34 20 L42 34 L36 33 L33 22 Z" />
  <circle cx="32" cy="18" r="5" class="knot"/>
</svg>`;

const envelope = `
<svg class="envelope" viewBox="0 0 120 86" aria-hidden="true">
  <rect x="4" y="8" width="112" height="74" rx="8" fill="#fff"/>
  <path d="M6 12 L60 52 L114 12" fill="none" stroke="#f3c4cd" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="60" cy="50" r="12" fill="#b3122e"/><circle cx="60" cy="50" r="8" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/>
</svg>`;

const reveal = (i = 0) => `class="reveal" style="--d:${i * 70}ms"`;

function section(id: string, kicker: string, title: string, body: string, extra = '') {
  return `
  <section id="${id}" class="section ${extra}">
    <header class="sec-head reveal">
      <span class="kicker">${kicker}</span>
      <h2>${title}</h2>
      <span class="flourish"><i></i></span>
    </header>
    ${body}
  </section>`;
}

function hero() {
  const [first, ...rest] = profile.name.split(' ');
  return `
  <section id="top" class="hero">
    <div class="hero-text">
      <p class="hello reveal">hello, I'm</p>
      <h1 class="name reveal" style="--d:80ms">${first}<br /><em>${rest.join(' ')}</em></h1>
      <p class="role reveal" style="--d:160ms"><b>${profile.title}</b> · ${profile.tagline}</p>
      <p class="rotator reveal" style="--d:240ms">
        <span class="rot-label">known for</span>
        <span id="typed" class="typed"></span><span class="caret" aria-hidden="true"></span>
      </p>
      <div class="cta reveal" style="--d:320ms">
        <a class="btn solid" href="/resume.pdf" download="Avishi_Dayal_Resume.pdf">${downloadIcon} Download résumé</a>
        <a class="btn ghost" href="#contact">Say hello</a>
      </div>
      <p class="where reveal" style="--d:400ms">📍 ${profile.location}</p>
    </div>
    <div class="hero-art reveal" style="--d:200ms" aria-hidden="true">
      <div class="badge">
        <div class="ring"></div>
        ${cherries('cherries big')}
        <span class="mono">${profile.name.split(' ').map((w) => w[0]).join('')}</span>
      </div>
      <span class="sticker s1">ITIL</span>
      <span class="sticker s2">Citrix CVAD</span>
      <span class="sticker s3">MCS · PVS · FAS</span>
    </div>
  </section>
  <div class="scallop" aria-hidden="true"></div>
  <div class="stats">
    ${stats
      .map(
        (s, i) => `<div ${reveal(i)}><span class="stat-num" data-count="${s.value}">${s.value}</span><span class="stat-label">${s.label}</span></div>`,
      )
      .join('')}
  </div>`;
}

function about() {
  return section(
    'about',
    'a little about me',
    'Hello there',
    `<div class="letter reveal">
      ${bow}
      <p class="dear">Dear reader,</p>
      <p>${profile.summary}</p>
      <p class="regards">Warm regards,</p>
      <p class="sign">${profile.first}</p>
    </div>`,
  );
}

function work() {
  return section(
    'experience',
    'where I’ve worked',
    'Experience',
    `<ol class="timeline">${experience
      .map(
        (e, i) => `
      <li ${reveal(i)}>
        <span class="tl-dot"></span>
        <article class="card">
          <div class="card-top">
            <div>
              <h3>${e.role}</h3>
              <p class="org">${e.company} · ${e.place}</p>
            </div>
            <span class="pill ${e.period === 'Present' ? 'now' : ''}">${e.period === 'Present' ? '● Present' : e.period}</span>
          </div>
          <ul class="points">${e.points.map((p) => `<li>${p}</li>`).join('')}</ul>
        </article>
      </li>`,
      )
      .join('')}</ol>`,
  );
}

function projs() {
  return section(
    'projects',
    'things I’ve made',
    'Projects',
    `<div class="grid two">${projects
      .map(
        (p, i) => `
      <article class="card proj" ${reveal(i)}>
        <span class="proj-no">${String(i + 1).padStart(2, '0')}</span>
        <p class="date">${p.period}</p>
        <h3>${p.name}</h3>
        <p>${p.blurb}</p>
        <div class="chips">${p.tags.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
      </article>`,
      )
      .join('')}</div>`,
    'tinted',
  );
}

function skillset() {
  return section(
    'skills',
    'my toolkit',
    'Skills',
    `<div class="grid skills">${skills
      .map(
        (g, i) => `
      <div class="skill-card" ${reveal(i)}>
        <h3>${g.group}</h3>
        <div class="chips">${g.items.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
      </div>`,
      )
      .join('')}</div>`,
  );
}

function learning() {
  const edu = education
    .map(
      (e, i) => `
    <div class="edu" ${reveal(i)}>
      <span class="edu-year">${e.period}</span>
      <div>
        <h3>${e.degree}</h3>
        <p class="org">${e.school}</p>
      </div>
      <span class="score">${e.detail}</span>
    </div>`,
    )
    .join('');
  const certs = certifications
    .map(
      (c, i) => `
    <div class="cert" ${reveal(i)}>
      <svg class="rosette" viewBox="0 0 40 52" aria-hidden="true">
        <path d="M12 30 L6 50 L14 45 L18 52 L22 32 Z M28 30 L34 50 L26 45 L22 52 L18 32 Z" class="tails"/>
        <circle cx="20" cy="20" r="18" class="petal"/>
        <circle cx="20" cy="20" r="12" class="core"/>
        <path d="M14 20 l4 4 8-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div><h3>${c.name}</h3><p class="org">${c.by}</p></div>
    </div>`,
    )
    .join('');
  return section(
    'education',
    'always learning',
    'Education & Certifications',
    `<div class="grid two edu-wrap">
      <div class="card stack">${edu}</div>
      <div class="card stack">${certs}</div>
    </div>`,
    'tinted',
  );
}

function personal() {
  return section(
    'more',
    'beyond the desk',
    'A Few More Things',
    `<div class="grid two">
      <div class="card soft reveal">
        <h3>Languages</h3>
        <div class="chips big">${languages.map((l) => `<span class="chip">${l}</span>`).join('')}</div>
      </div>
      <div class="card soft reveal" style="--d:70ms">
        <h3>Hobbies & interests</h3>
        <div class="chips big">${hobbies.map((h) => `<span class="chip">${h}</span>`).join('')}</div>
      </div>
    </div>`,
  );
}

function contact() {
  const L = profile.links;
  return `
  <section id="contact" class="contact">
    <div class="contact-inner reveal">
      ${envelope}
      <span class="kicker light">let’s talk</span>
      <h2>Write to me</h2>
      <p>I’d love to hear about roles in enterprise support, Citrix and IT operations.</p>
      <div class="links">
        <a class="btn white" href="mailto:${L.email}">✉ ${L.email}</a>
        <a class="btn outline" href="tel:${L.phone.replace(/\s/g, '')}">☎ ${L.phone}</a>
      </div>
      <p class="where light">📍 ${profile.location}</p>
    </div>
  </section>`;
}

export function buildUI(root: HTMLElement) {
  root.innerHTML = `
  <nav class="nav" aria-label="Sections">
    <a class="brand" href="#top">${profile.first}<span class="dot">.</span></a>
    <div class="nav-links">
      <a href="#about">About</a>
      <a href="#experience">Experience</a>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#education">Education</a>
      <a href="#contact">Contact</a>
    </div>
    <a class="nav-cta" href="/resume.pdf" download="Avishi_Dayal_Resume.pdf">Résumé ↓</a>
  </nav>
  <main>
    ${hero()}
    ${about()}
    ${work()}
    ${projs()}
    ${skillset()}
    ${learning()}
    ${personal()}
    ${contact()}
  </main>
  <footer class="foot">© ${new Date().getFullYear()} ${profile.name} · ${profile.location}</footer>`;
}
