(() => {
"use strict";
const project = document.querySelector("#build-portfolio");
if (!project) return;

const files = [
{
name:"index.html",
purpose:"The semantic structure and content of the portfolio. HTML describes meaning; it does not control the visual design.",
code:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Your Name is a web developer building clear, accessible websites and useful web applications.">
  <meta name="theme-color" content="#f7f7f1">
  <title>Your Name | Web Developer</title>
  <link rel="stylesheet" href="css/styles.css">
  <script src="js/main.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="#home" aria-label="Your Name, home">YN<span>.</span></a>
      <button class="menu-toggle" type="button"
        aria-expanded="false" aria-controls="primary-navigation">
        <span class="menu-toggle-label">Menu</span>
      </button>
      <nav class="navigation" id="primary-navigation"
        aria-label="Main navigation">
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#contact" class="nav-cta">Contact</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero section-space" id="home">
      <div class="container hero-grid">
        <div>
          <p class="eyebrow">WEB DEVELOPER · YOUR LOCATION</p>
          <h1>I build useful, thoughtful experiences for the web.</h1>
          <p class="hero-copy">I’m Your Name. I turn ideas and real problems
            into accessible, responsive websites and applications.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#projects">Explore my work</a>
            <a class="text-link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <aside class="hero-card" aria-label="Introduction">
          <p class="hero-card-label">CURRENT FOCUS</p>
          <h2>Learning by building.</h2>
          <p>I enjoy understanding how things work, solving problems and
            improving a project one thoughtful step at a time.</p>
          <span class="availability"><span aria-hidden="true"></span>
            Open to meaningful opportunities</span>
        </aside>
      </div>
    </section>

    <section class="section-space" id="projects" aria-labelledby="projects-title">
      <div class="container">
        <div class="section-heading">
          <div>
            <p class="eyebrow">SELECTED WORK</p>
            <h2 id="projects-title">Projects that show how I think.</h2>
          </div>
          <p class="section-intro">A few examples of what I have designed,
            built and learned. Replace these examples with your real work.</p>
        </div>
        <div class="project-grid">
          <article class="project-card">
            <div class="project-art project-art-one" aria-hidden="true"><span>01</span></div>
            <div class="project-content">
              <p class="project-type">WEB APPLICATION</p>
              <h3>Inventory dashboard</h3>
              <p>A stock tracking concept focused on clear workflows,
                accurate records and useful summaries.</p>
              <ul class="tag-list"><li>JavaScript</li><li>UI design</li><li>Data</li></ul>
              <div class="project-links">
                <a href="https://github.com/YOUR-USERNAME/YOUR-REPOSITORY">Source code</a>
                <a href="https://YOUR-LIVE-DEMO-URL">Live demo</a>
              </div>
            </div>
          </article>
          <article class="project-card">
            <div class="project-art project-art-two" aria-hidden="true"><span>02</span></div>
            <div class="project-content">
              <p class="project-type">RESPONSIVE WEBSITE</p>
              <h3>Business website</h3>
              <p>A responsive information site that helps visitors understand
                a service and take the next step.</p>
              <ul class="tag-list"><li>HTML</li><li>CSS</li><li>Accessibility</li></ul>
              <div class="project-links">
                <a href="https://github.com/YOUR-USERNAME/ANOTHER-REPOSITORY">Source code</a>
                <a href="https://ANOTHER-LIVE-DEMO-URL">Live demo</a>
              </div>
            </div>
          </article>
        </div>
        <p class="small-note">Only publish work you actually completed. Replace
          every sample title, description and link before sharing this site.</p>
      </div>
    </section>

    <section class="section-space about-section" id="about"
      aria-labelledby="about-title">
      <div class="container about-grid">
        <div>
          <p class="eyebrow">A LITTLE ABOUT ME</p>
          <h2 id="about-title">Curiosity, consistency and practical problem-solving.</h2>
        </div>
        <div class="about-copy">
          <p>Write a short, honest introduction. Explain what brought you to
            web development, the kinds of problems you enjoy and what you are
            currently learning.</p>
          <h3>What I work with</h3>
          <ul class="skills-list">
            <li>HTML and accessible page structure</li>
            <li>CSS, responsive layouts and design systems</li>
            <li>JavaScript and browser APIs</li>
            <li>Git, debugging and continuous learning</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section-space" id="contact" aria-labelledby="contact-title">
      <div class="container contact-panel">
        <p class="eyebrow">CONTACT</p>
        <h2 id="contact-title">Have a useful problem to solve?</h2>
        <p>For opportunities, collaborations or a conversation about a project,
          send me a message.</p>
        <a class="button button-primary"
          href="mailto:YOUR-EMAIL@example.com?subject=Hello%20from%20your%20portfolio">
          Email me
        </a>
        <p class="small-note">Replace the example email address with an address
          you are comfortable publishing.</p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p>© <span id="current-year">2026</span> Your Name. Built with care.</p>
      <a href="#home">Back to top ↑</a>
    </div>
  </footer>
</body>
</html>`,
explain:[
"<!doctype html> tells the browser to use modern HTML. The lang attribute helps assistive technology identify the document language.",
"The viewport meta tag makes the layout use the device width instead of a desktop-sized virtual viewport.",
"The description and title help identify the page in search results, browser tabs and link previews. Write accurate, specific text rather than keyword stuffing.",
"The stylesheet link and deferred JavaScript file use relative paths. defer downloads the script without blocking HTML parsing and runs it after the document is parsed.",
"The skip link lets keyboard users bypass repeated navigation. It becomes visible when focused.",
"header, nav, main, section and footer are semantic landmarks. They communicate the purpose of regions more clearly than generic div elements.",
"Only one h1 introduces the page. Section headings use h2 and card headings use h3, preserving a meaningful outline.",
"Navigation uses anchors because each item moves to a location. The menu toggle is a button because it changes interface state.",
"Project cards are articles because each project is a self-contained piece of content. Replace all example projects and links with genuine work.",
"mailto opens the visitor's email application. It is not a form backend and does not guarantee delivery.",
"Text in this file is intentionally sample content. Never publish invented experience, client results, testimonials or certifications."
],
test:"Open index.html directly. The page should show all sections in a logical order even before CSS loads. Click each navigation link and confirm it reaches the correct section. Use Tab and Shift+Tab to inspect keyboard order."
},
{
name:"css/styles.css",
purpose:"The responsive visual system: tokens, layout, components, hover/focus states and mobile navigation behaviour.",
code:`:root {
  color-scheme: light;
  --page: #f7f7f1;
  --surface: #fffefa;
  --ink: #202b25;
  --muted: #58645c;
  --accent: #2e5a43;
  --accent-dark: #214632;
  --line: #dce2d8;
  --tint: #edf3e9;
  --focus: #315f49;
  --radius: 1rem;
  --content: 70rem;
  --gutter: clamp(1rem, 4vw, 2rem);
  --space-section: clamp(3.5rem, 8vw, 7rem);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 5rem; }
body {
  margin: 0;
  background: var(--page);
  color: var(--ink);
  line-height: 1.65;
}
body, button, a { font-family: inherit; }
a { color: inherit; }
a:focus-visible, button:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 4px;
}
img { display: block; max-width: 100%; height: auto; }
button { font: inherit; }
.container {
  width: min(100% - 2 * var(--gutter), var(--content));
  margin-inline: auto;
}
.section-space { padding-block: var(--space-section); }
.skip-link {
  position: absolute;
  z-index: 10;
  top: .5rem;
  left: .5rem;
  padding: .7rem 1rem;
  transform: translateY(-160%);
  background: var(--ink);
  color: white;
  border-radius: .5rem;
}
.skip-link:focus { transform: translateY(0); }

.site-header {
  position: sticky;
  z-index: 5;
  top: 0;
  background: rgb(247 247 241 / 94%);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(12px);
}
.header-inner {
  min-height: 4.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.brand {
  font-size: 1.35rem;
  font-weight: 850;
  text-decoration: none;
  letter-spacing: -.06em;
}
.brand span { color: var(--accent); }
.navigation { display: flex; align-items: center; gap: 1.5rem; }
.navigation a { text-decoration: none; font-size: .92rem; font-weight: 650; }
.navigation a:hover, .project-links a:hover, .footer-inner a:hover {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: .2em;
}
.nav-cta {
  padding: .55rem .9rem;
  border: 1px solid var(--line);
  border-radius: 999px;
}
.menu-toggle {
  display: none;
  border: 1px solid var(--line);
  border-radius: .6rem;
  background: var(--surface);
  color: var(--ink);
  padding: .55rem .8rem;
  font-weight: 700;
}

.hero { background: var(--tint); }
.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(15rem, .65fr);
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);
}
.eyebrow, .project-type, .hero-card-label {
  margin: 0 0 .75rem;
  color: var(--accent);
  font-size: .72rem;
  font-weight: 800;
  letter-spacing: .13em;
}
h1, h2, h3, p { overflow-wrap: break-word; }
h1, h2, h3 { line-height: 1.12; letter-spacing: -.035em; }
h1 {
  max-width: 13ch;
  margin: 0;
  font-size: clamp(2.65rem, 7vw, 5.7rem);
}
h2 { margin: 0; font-size: clamp(2rem, 4.5vw, 3.5rem); }
h3 { margin: 0; font-size: 1.35rem; }
.hero-copy {
  max-width: 55ch;
  margin: 1.4rem 0 0;
  color: var(--muted);
  font-size: clamp(1rem, 2vw, 1.2rem);
}
.hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; margin-top: 1.7rem; }
.button {
  display: inline-flex;
  min-height: 2.9rem;
  align-items: center;
  justify-content: center;
  padding: .7rem 1.05rem;
  border: 1px solid transparent;
  border-radius: 999px;
  font-weight: 750;
  text-decoration: none;
}
.button-primary { background: var(--accent); color: white; }
.button-primary:hover { background: var(--accent-dark); }
.text-link { font-weight: 750; text-underline-offset: .2em; }
.hero-card {
  padding: clamp(1.3rem, 3vw, 2rem);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: 0 1rem 3rem rgb(32 43 37 / 7%);
}
.hero-card h2 { font-size: clamp(1.5rem, 3vw, 2.1rem); }
.hero-card > p:not(.hero-card-label) { color: var(--muted); }
.availability { display: flex; align-items: center; gap: .55rem; font-size: .8rem; font-weight: 700; }
.availability span { width: .55rem; height: .55rem; border-radius: 50%; background: #368455; }

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2rem;
}
.section-heading h2 { max-width: 18ch; }
.section-intro { max-width: 37ch; margin: 0; color: var(--muted); }
.project-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.2rem; }
.project-card {
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}
.project-art {
  min-height: 12rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  font-size: clamp(3rem, 7vw, 5rem);
  font-weight: 850;
  letter-spacing: -.08em;
}
.project-art-one { background: #dce9dc; }
.project-art-two { background: #e8e5d8; }
.project-content { padding: clamp(1rem, 3vw, 1.5rem); }
.project-type { font-size: .66rem; }
.project-content h3 { margin-bottom: .65rem; }
.project-content > p:not(.project-type) { color: var(--muted); }
.tag-list, .skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
  padding: 0;
  list-style: none;
}
.tag-list li {
  padding: .25rem .55rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: .75rem;
}
.project-links { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 1.2rem; }
.project-links a { color: var(--accent); font-size: .88rem; font-weight: 750; }
.small-note { color: var(--muted); font-size: .8rem; }

.about-section { background: var(--tint); }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem, 7vw, 6rem); }
.about-grid h2 { max-width: 15ch; }
.about-copy { max-width: 58ch; }
.about-copy p { margin-top: 0; color: var(--muted); }
.about-copy h3 { margin-top: 2rem; }
.skills-list { display: grid; gap: .4rem; }
.skills-list li::before { content: "✓"; margin-right: .6rem; color: var(--accent); font-weight: 800; }

.contact-panel {
  padding: clamp(1.5rem, 5vw, 3.5rem);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  text-align: center;
}
.contact-panel h2 { max-width: 18ch; margin-inline: auto; }
.contact-panel > p:not(.eyebrow) { max-width: 52ch; margin: 1rem auto 1.5rem; color: var(--muted); }
.contact-panel .small-note { margin-bottom: 0; }
.site-footer { border-top: 1px solid var(--line); }
.footer-inner { display: flex; justify-content: space-between; gap: 1rem; padding-block: 1.3rem; font-size: .82rem; }
.footer-inner p { margin: 0; color: var(--muted); }
.footer-inner a { font-weight: 700; }

@media (max-width: 48rem) {
  .hero-grid, .about-grid { grid-template-columns: 1fr; }
  .hero-card { max-width: 34rem; }
  .section-heading { align-items: start; flex-direction: column; gap: .8rem; }
}
@media (max-width: 38rem) {
  html { scroll-padding-top: 1rem; }
  .header-inner { min-height: 4rem; }
  .menu-toggle { display: inline-flex; }
  .navigation {
    position: absolute;
    top: calc(100% + .35rem);
    right: var(--gutter);
    left: var(--gutter);
    display: none;
    align-items: stretch;
    flex-direction: column;
    gap: 0;
    padding: .45rem;
    border: 1px solid var(--line);
    border-radius: .8rem;
    background: var(--surface);
    box-shadow: 0 .8rem 2rem rgb(32 43 37 / 12%);
  }
  .navigation.is-open { display: flex; }
  .navigation a { padding: .8rem; }
  .project-grid { grid-template-columns: 1fr; }
  .project-art { min-height: 9rem; }
  .footer-inner { align-items: flex-start; flex-direction: column; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}`,
explain:[
":root defines design tokens once. Changing --accent or --gutter updates the whole site consistently.",
"box-sizing:border-box makes declared widths include padding and borders, reducing unexpected overflow.",
"The container uses min() and a fluid gutter: it fills small screens but stops growing beyond the chosen reading width.",
"clamp() creates fluid type and spacing between sensible minimum and maximum values.",
"Grid is used for the hero and project collection because those layouts have two-dimensional relationships. Flexbox is used for one-dimensional groups such as navigation and action links.",
"The mobile navigation is hidden by default only at the narrow breakpoint. JavaScript adds is-open when the user activates the button.",
"Focus-visible outlines are intentionally obvious. Never remove keyboard focus without providing an equally visible replacement.",
"Colour contrast matters: check normal text against its background using an accessibility contrast checker.",
"The project cards use minmax(0, 1fr) and min-width:0 so long text is less likely to force horizontal overflow.",
"Reduced-motion preferences disable smooth scrolling for visitors who request less animation."
],
test:"Resize the browser down to 320px and up to a wide desktop. There should be no horizontal page scroll. Check that cards become one column on narrow screens, navigation becomes a menu, focus outlines remain visible and text does not overlap."
},
{
name:"js/main.js",
purpose:"A small progressive-enhancement script for the mobile navigation and current year. The content remains readable if JavaScript fails.",
code:`"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuButton && navigation) {
  function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuButton.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 38.001rem)").matches) {
      closeMenu();
    }
  });
}

const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}`,
explain:[
"The strict-mode directive enables stricter JavaScript parsing and catches some common mistakes.",
"querySelector finds the first matching element. The null checks mean the script will not throw if the menu markup is removed or changed.",
"closeMenu is a small reusable function so all close paths update both the visual class and aria-expanded state.",
"aria-expanded communicates the menu state to assistive technology. It must always match what is actually visible.",
"The click listener on the navigation closes the menu after a visitor follows a link.",
"Escape closes the menu and returns keyboard focus to the button, which gives keyboard users a predictable place to continue.",
"The outside-click handler closes the open menu when the visitor taps elsewhere. It does not intercept or cancel the other click.",
"The resize handler closes the mobile menu when the viewport becomes wider than the mobile breakpoint.",
"textContent is used for the year rather than innerHTML. The year is plain text and should not be interpreted as markup."
],
test:"At a narrow viewport, open and close the menu by touch, Enter and Space. Check aria-expanded in DevTools. Press Escape while open and confirm focus returns to the menu button. Widen the viewport and confirm the mobile menu state resets."
}
];

const section=document.createElement("section");
section.className="build-tutorial";
section.setAttribute("aria-labelledby","portfolio-tutorial-title");
const heading=document.createElement("div");
heading.className="build-tutorial-heading";
const kicker=document.createElement("p");kicker.className="build-project-kicker";kicker.textContent="FOLLOW-ALONG IMPLEMENTATION";
const title=document.createElement("h4");title.id="portfolio-tutorial-title";title.textContent="Build the portfolio: complete files and explanations";
const intro=document.createElement("p");intro.textContent="Create the folders below, add each file exactly as shown, then replace every sample name, email address and project link with your own real details. Read the explanation before moving to the next file.";
heading.append(kicker,title,intro);section.append(heading);

const setup=document.createElement("details");setup.className="build-setup";
const setupSummary=document.createElement("summary");setupSummary.textContent="Step 0 — Create your project folder";
const setupBody=document.createElement("div");setupBody.className="build-tutorial-body";
const setupText=document.createElement("p");setupText.textContent="Create this structure. Keep file and folder names exactly the same because the HTML references these paths.";
const tree=document.createElement("pre");tree.textContent="my-portfolio/\n├── index.html\n├── css/\n│   └── styles.css\n└── js/\n    └── main.js";
const commands=document.createElement("pre");commands.textContent="mkdir my-portfolio\ncd my-portfolio\nmkdir css js\ntouch index.html css/styles.css js/main.js\ngit init";
const note=document.createElement("p");note.textContent="On Windows PowerShell, create files with New-Item index.html, css/styles.css and js/main.js, or create them in your editor. Install Git separately if it is not already available.";
setupBody.append(setupText,tree,commands,note);setup.append(setupSummary,setupBody);section.append(setup);

files.forEach((file,index)=>{
 const details=document.createElement("details");details.className="build-file";if(index===0)details.open=true;
 const summary=document.createElement("summary");const fileTitle=document.createElement("span");fileTitle.textContent="File "+(index+1)+": "+file.name;const filePurpose=document.createElement("small");filePurpose.textContent=file.purpose;summary.append(fileTitle,filePurpose);details.append(summary);
 const body=document.createElement("div");body.className="build-tutorial-body";
 const explanationTitle=document.createElement("h5");explanationTitle.textContent="Understand the important parts";
 const explanationList=document.createElement("ol");file.explain.forEach(line=>{const li=document.createElement("li");li.textContent=line;explanationList.append(li)});
 const codeHeading=document.createElement("h5");codeHeading.textContent="Complete file";
 const pre=document.createElement("pre");pre.className="build-code";const code=document.createElement("code");code.textContent=file.code;pre.append(code);
 const copy=document.createElement("button");copy.type="button";copy.className="build-copy";copy.textContent="Copy "+file.name;
 copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(file.code);copy.textContent="Copied";}catch{copy.textContent="Select the code and copy it";}});
 const verify=document.createElement("div");verify.className="build-verify";const verifyHeading=document.createElement("h5");verifyHeading.textContent="Test this file";const verifyText=document.createElement("p");verifyText.textContent=file.test;verify.append(verifyHeading,verifyText);
 body.append(explanationTitle,explanationList,codeHeading,pre,copy,verify);details.append(body);section.append(details);
});
const finish=document.createElement("div");finish.className="build-tutorial-finish";
const finishTitle=document.createElement("h4");finishTitle.textContent="Run and verify the complete portfolio";
const finishText=document.createElement("p");finishText.textContent="Open index.html in a browser. For a more realistic local development environment, use the Live Server extension in VS Code or run a local static server. Test the deployed version separately from the local copy.";
const checklist=document.createElement("ul");
[
"Replace Your Name, location, biography, skills and sample projects.",
"Replace every example GitHub, demo and email URL. Remove any project that is not yours.",
"Check all links, page sections and the mobile menu.",
"Test keyboard navigation, visible focus, 200% zoom and a 320px viewport.",
"Check browser DevTools for JavaScript errors and failed network requests.",
"Compress any real images you add and provide useful alternative text.",
"Commit the finished work and deploy it to a static host over HTTPS."
].forEach(item=>{const li=document.createElement("li");li.textContent=item;checklist.append(li)});
finish.append(finishTitle,finishText,checklist);section.append(finish);
const phases=project.querySelector(".build-phases");
if(phases)phases.insertAdjacentElement("afterend",section);else project.append(section);
})();