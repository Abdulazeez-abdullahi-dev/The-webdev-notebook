(() => {
"use strict";
const project = document.querySelector("#build-business-site");
if (!project || project.querySelector(".build-tutorial")) return;

const files = [
{
name:"index.html",
purpose:"Semantic content, service information, responsive navigation and a clearly labelled enquiry form.",
code:String.raw\`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Brightside Cleaning provides home and office cleaning in YOUR CITY. Request a quote.">
  <title>Brightside Cleaning | Home and office cleaning</title>
  <link rel="stylesheet" href="css/styles.css">
  <script src="js/main.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="#home">Brightside<span>.</span></a>
      <button class="menu-toggle" type="button" aria-expanded="false"
        aria-controls="primary-navigation">Menu</button>
      <nav id="primary-navigation" class="navigation" aria-label="Main navigation">
        <a href="#services">Services</a><a href="#process">How it works</a>
        <a href="#about">About</a><a class="nav-cta" href="#contact">Request a quote</a>
      </nav>
    </div>
  </header>
  <main id="main">
    <section class="hero section-space" id="home">
      <div class="container hero-grid">
        <div>
          <p class="eyebrow">HOME & OFFICE CLEANING · YOUR CITY</p>
          <h1>A cleaner space. A little more room to breathe.</h1>
          <p class="hero-copy">Reliable, thoughtful cleaning for busy homes
            and working spaces. Tell us what you need and we will help you
            choose the right service.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#contact">Request a quote</a>
            <a class="text-link" href="#services">Explore services</a>
          </div>
          <p class="trust-note">Clear communication · Flexible appointments · Careful work</p>
        </div>
        <aside class="hero-card" aria-label="Service area">
          <p class="card-label">WHERE WE WORK</p><h2>Your neighbourhood, made brighter.</h2>
          <p>Serving selected areas across YOUR CITY. Contact us to confirm
            availability for your address.</p><a href="#contact">Check your area →</a>
        </aside>
      </div>
    </section>
    <section class="section-space" id="services">
      <div class="container">
        <div class="section-heading">
          <div><p class="eyebrow">WHAT WE DO</p><h2>Cleaning that fits your space.</h2></div>
          <p class="section-intro">Choose a starting point. We confirm the details
            and provide a quote based on the work required.</p>
        </div>
        <div class="service-grid">
          <article class="service-card"><span class="service-number">01</span>
            <h3>Home cleaning</h3><p>Routine cleaning for living areas, kitchens
            and bathrooms.</p><a href="#contact">Ask about home cleaning</a></article>
          <article class="service-card"><span class="service-number">02</span>
            <h3>Deep cleaning</h3><p>A detailed clean for spaces that need extra
            attention. Scope is agreed before work begins.</p>
            <a href="#contact">Ask about deep cleaning</a></article>
          <article class="service-card"><span class="service-number">03</span>
            <h3>Office cleaning</h3><p>Practical cleaning plans for small offices
            and professional workspaces.</p><a href="#contact">Ask about office cleaning</a></article>
        </div>
      </div>
    </section>
    <section class="process-section section-space" id="process">
      <div class="container"><p class="eyebrow">A SIMPLE PROCESS</p>
        <h2>From first message to finished work.</h2>
        <ol class="process-list">
          <li><strong>Tell us what you need.</strong><span>Share your location,
            space type and preferred date.</span></li>
          <li><strong>Confirm the scope.</strong><span>Discuss the work, timing
            and quote before booking.</span></li>
          <li><strong>We do the work.</strong><span>The agreed service is completed
            and reviewed with you.</span></li>
        </ol>
      </div>
    </section>
    <section class="section-space" id="about">
      <div class="container about-grid">
        <div><p class="eyebrow">WHY BRIGHTSIDE</p><h2>Respect for your space and your time.</h2></div>
        <div class="about-copy"><p>We believe good service starts with listening.
          We confirm what is included, communicate clearly and treat each space with care.</p>
          <p>Replace this sample description with verifiable information about
          the real business, its team and its working practices.</p></div>
      </div>
    </section>
    <section class="section-space contact-section" id="contact">
      <div class="container contact-grid">
        <div><p class="eyebrow">LET'S TALK</p><h2>Tell us about your space.</h2>
          <p>This demo validates the form in your browser. It does not send or
          store submissions until you connect a real form service or backend.</p>
          <p><strong>Phone:</strong> <a href="tel:+2348000000000">+234 800 000 0000</a></p>
          <p><strong>Email:</strong> <a href="mailto:hello@example.com">hello@example.com</a></p>
        </div>
        <form class="contact-form" id="enquiry-form">
          <label for="customer-name">Your name</label>
          <input id="customer-name" name="name" autocomplete="name" required>
          <label for="customer-email">Email address</label>
          <input id="customer-email" name="email" type="email" autocomplete="email" required>
          <label for="service-choice">Service</label>
          <select id="service-choice" name="service" required>
            <option value="">Choose a service</option><option>Home cleaning</option>
            <option>Deep cleaning</option><option>Office cleaning</option><option>Not sure yet</option>
          </select>
          <label for="customer-message">Tell us a little more</label>
          <textarea id="customer-message" name="message" rows="4" minlength="10" required></textarea>
          <button class="button button-primary" type="submit">Prepare enquiry</button>
          <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
        </form>
      </div>
    </section>
  </main>
  <footer class="site-footer"><div class="container footer-inner">
    <p>© <span id="current-year">2026</span> Brightside Cleaning. Sample project.</p>
    <a href="#home">Back to top ↑</a>
  </div></footer>
</body>
</html>\`,
explain:[
"doctype, lang, charset and viewport establish modern browser behaviour, language and a usable mobile viewport.",
"The title and description identify the business in browser tabs and search previews. Replace the fictional business name, service and location with accurate details.",
"CSS and JavaScript use relative paths. The folder names must match the project tree exactly.",
"header, nav, main, section and footer provide semantic landmarks. The skip link lets keyboard users bypass repeated navigation.",
"Each section has a unique id and the navigation anchors point to those ids. Navigation therefore works without JavaScript.",
"Service cards use article because each is a self-contained content item. Replace sample descriptions with the real scope of each service.",
"The ordered process list communicates a sequence. Use real buttons for actions and anchors for navigation.",
"Each form label is explicitly associated with its control. Required and email input types enable browser constraint validation.",
"The form is only a front-end demonstration. It does not deliver customer enquiries. Connect a trusted form provider or backend before publishing it for a real business.",
"Replace the sample phone, email, city, business name and all claims. Never publish placeholder contact details or invented testimonials."
],
test:"Open index.html. Disable CSS briefly and confirm the content remains understandable. Click each navigation link, then Tab through every form field and check that labels and focus are visible."
},
{
name:"css/styles.css",
purpose:"Mobile-first design tokens, layout, cards, navigation, form styling and accessible focus states.",
code:String.raw\`:root {
  color-scheme: light;
  --page: #f7f8f5; --surface: #fff; --ink: #1f2b25;
  --muted: #5b675f; --accent: #276347; --accent-dark: #1d4b35;
  --tint: #eaf2ec; --line: #d9e2da; --focus: #174f36;
  --radius: 1rem; --content: 72rem;
  --gutter: clamp(1rem, 4vw, 2rem);
  --section-space: clamp(3.5rem, 8vw, 6.5rem);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 5rem; }
body { margin: 0; background: var(--page); color: var(--ink); line-height: 1.65; }
a { color: var(--accent); }
button, input, select, textarea { font: inherit; }
a:focus-visible, button:focus-visible, input:focus-visible,
select:focus-visible, textarea:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
.container { width: min(100% - 2 * var(--gutter), var(--content)); margin-inline: auto; }
.section-space { padding-block: var(--section-space); }
.skip-link { position: absolute; z-index: 10; top: .5rem; left: .5rem;
  padding: .7rem 1rem; transform: translateY(-160%); background: var(--ink);
  color: white; border-radius: .5rem; }
.skip-link:focus { transform: translateY(0); }
.site-header { position: sticky; z-index: 5; top: 0; background: rgb(247 248 245 / 95%);
  border-bottom: 1px solid var(--line); backdrop-filter: blur(12px); }
.header-inner { min-height: 4.5rem; display: flex; align-items: center;
  justify-content: space-between; gap: 1rem; }
.brand { color: var(--ink); font-size: 1.35rem; font-weight: 850;
  letter-spacing: -.06em; text-decoration: none; }
.brand span { color: var(--accent); }
.navigation { display: flex; align-items: center; gap: 1.4rem; }
.navigation a { color: var(--ink); font-size: .9rem; font-weight: 700; text-decoration: none; }
.navigation a:hover { color: var(--accent); text-decoration: underline; text-underline-offset: .2em; }
.nav-cta { padding: .55rem .85rem; border: 1px solid var(--line); border-radius: 999px; }
.menu-toggle { display: none; min-height: 2.7rem; padding: .5rem .8rem;
  border: 1px solid var(--line); border-radius: .6rem; background: var(--surface); color: var(--ink); }
.hero { background: var(--tint); }
.hero-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(15rem, .7fr);
  align-items: center; gap: clamp(2rem, 6vw, 5rem); }
.eyebrow, .card-label { margin: 0 0 .8rem; color: var(--accent);
  font-size: .72rem; font-weight: 850; letter-spacing: .13em; }
h1, h2, h3, p { overflow-wrap: break-word; }
h1, h2, h3 { line-height: 1.12; letter-spacing: -.035em; }
h1 { max-width: 13ch; margin: 0; font-size: clamp(2.6rem, 7vw, 5.5rem); }
h2 { margin: 0; font-size: clamp(2rem, 4.5vw, 3.3rem); }
h3 { margin: 0; font-size: 1.3rem; }
.hero-copy { max-width: 55ch; color: var(--muted); font-size: 1.1rem; }
.hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; margin-top: 1.5rem; }
.button { display: inline-flex; min-height: 2.9rem; align-items: center; justify-content: center;
  padding: .7rem 1rem; border: 1px solid transparent; border-radius: 999px;
  font-weight: 750; text-decoration: none; cursor: pointer; }
.button-primary { background: var(--accent); color: white; }
.button-primary:hover { background: var(--accent-dark); }
.text-link { font-weight: 750; text-underline-offset: .2em; }
.trust-note { margin-top: 1.5rem; color: var(--muted); font-size: .82rem; }
.hero-card { padding: clamp(1.3rem, 3vw, 2rem); border: 1px solid var(--line);
  border-radius: var(--radius); background: var(--surface); }
.hero-card h2 { font-size: clamp(1.5rem, 3vw, 2rem); }
.hero-card p:not(.card-label) { color: var(--muted); }
.section-heading { display: flex; align-items: end; justify-content: space-between;
  gap: 2rem; margin-bottom: 2rem; }
.section-heading h2 { max-width: 18ch; }
.section-intro { max-width: 38ch; margin: 0; color: var(--muted); }
.service-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.service-card { min-width: 0; padding: clamp(1.2rem, 3vw, 1.7rem);
  border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); }
.service-number { color: var(--accent); font-size: .8rem; font-weight: 850; }
.service-card h3 { margin-top: 1.5rem; }
.service-card p { color: var(--muted); }
.service-card a { font-size: .88rem; font-weight: 750; }
.process-section { background: var(--tint); }
.process-section h2 { max-width: 18ch; }
.process-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem; margin: 2rem 0 0; padding: 0; list-style: none; counter-reset: process; }
.process-list li { display: grid; align-content: start; gap: .5rem; padding: 1.2rem;
  border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); }
.process-list li::before { counter-increment: process; content: "0" counter(process);
  color: var(--accent); font-weight: 850; }
.process-list span, .about-copy p { color: var(--muted); }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem, 7vw, 6rem); }
.about-grid h2 { max-width: 15ch; }
.contact-section { background: var(--tint); }
.contact-grid { display: grid; grid-template-columns: minmax(0, .85fr) minmax(18rem, 1.15fr);
  gap: clamp(2rem, 6vw, 5rem); align-items: start; }
.contact-grid > div > p:not(.eyebrow) { color: var(--muted); }
.contact-form { display: grid; gap: .55rem; padding: clamp(1rem, 3vw, 1.5rem);
  border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); }
.contact-form label { margin-top: .45rem; font-size: .86rem; font-weight: 750; }
.contact-form input, .contact-form select, .contact-form textarea {
  width: 100%; min-width: 0; padding: .75rem; border: 1px solid #aebbb0;
  border-radius: .55rem; background: white; color: var(--ink); }
.contact-form textarea { resize: vertical; }
.form-status { min-height: 1.5em; margin: .2rem 0 0; color: var(--accent); font-size: .85rem; }
.site-footer { border-top: 1px solid var(--line); }
.footer-inner { display: flex; justify-content: space-between; gap: 1rem; padding-block: 1.3rem; font-size: .82rem; }
.footer-inner p { margin: 0; color: var(--muted); }
.footer-inner a { font-weight: 750; }
@media (max-width: 52rem) {
  .hero-grid, .about-grid, .contact-grid { grid-template-columns: 1fr; }
  .hero-card { max-width: 34rem; }
  .service-grid, .process-list { grid-template-columns: 1fr; }
  .section-heading { align-items: start; flex-direction: column; gap: .8rem; }
}
@media (max-width: 40rem) {
  html { scroll-padding-top: 1rem; }
  .header-inner { min-height: 4rem; }
  .menu-toggle { display: inline-flex; align-items: center; }
  .navigation { position: absolute; top: calc(100% + .35rem); right: var(--gutter); left: var(--gutter);
    display: none; align-items: stretch; flex-direction: column; gap: 0; padding: .45rem;
    border: 1px solid var(--line); border-radius: .8rem; background: var(--surface); }
  .navigation.is-open { display: flex; }
  .navigation a { padding: .8rem; }
  .footer-inner { align-items: flex-start; flex-direction: column; }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }\`,
explain:[
"CSS custom properties in :root are design tokens. Change a token once to update every component consistently.",
"box-sizing:border-box makes widths include padding and borders. The container combines fluid side gutters with a maximum reading width.",
"clamp() gives headings and spacing fluid sizes. Grid creates the hero and service layouts; media queries collapse them when columns become cramped.",
"minmax(0, 1fr) and min-width:0 help prevent long text from forcing grid columns wider than the screen.",
"Focus-visible outlines make keyboard position obvious. Never remove focus indicators without a clear replacement.",
"The mobile navigation is hidden until JavaScript adds is-open. The button's aria-expanded state must always match the menu's visible state.",
"Form controls use width:100% and min-width:0 so they fit their grid column. Labels remain visible rather than relying on placeholder text.",
"The reduced-motion query respects visitors who request less motion. The layout does not depend on animation to communicate information."
],
test:"Test at 320px, 375px, tablet and desktop widths. Confirm no horizontal page scroll, cards stack on narrow screens, the menu opens and keyboard focus remains visible."
},
{
name:"js/main.js",
purpose:"Accessible mobile menu, native form validation feedback and dynamic footer year.",
code:String.raw\`"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuButton && navigation) {
  function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }

  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    navigation.classList.toggle("is-open", !expanded);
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
    if (window.matchMedia("(min-width: 40.001rem)").matches) closeMenu();
  });
}

const enquiryForm = document.querySelector("#enquiry-form");
const formStatus = document.querySelector("#form-status");

if (enquiryForm && formStatus) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!enquiryForm.reportValidity()) return;

    formStatus.textContent =
      "The demo form is valid. Connect a secure form endpoint to deliver this enquiry.";
    enquiryForm.reset();
  });
}

const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}\`,
explain:[
"Strict mode catches some common JavaScript mistakes. querySelector locates elements, and null checks prevent errors if markup changes.",
"closeMenu updates both the visible class and aria-expanded. Screen readers rely on that state to understand whether the menu is open.",
"The menu button toggles its state. A real button already supports keyboard activation with Enter and Space.",
"Selecting a navigation link closes the menu. Escape also closes it and returns focus to the menu button.",
"The outside-click handler closes the menu without cancelling the visitor's click elsewhere. The resize handler resets mobile state on desktop.",
"reportValidity uses native browser validation for required fields, email format and minimum message length. It is useful client feedback, not a security boundary.",
"preventDefault stops this demo form from navigating. It does not send or save customer data. A production form needs a backend or trusted form provider, server-side validation, spam controls and a privacy notice.",
"textContent safely inserts a plain-text status. The footer year is updated without injecting HTML."
],
test:"Open the menu on a narrow viewport using touch, Enter and Space. Press Escape and confirm focus returns to Menu. Submit empty, invalid-email and valid form values. The demo must never claim an enquiry was sent."
}
];

const section = document.createElement("section");
section.className = "build-tutorial";
section.setAttribute("aria-labelledby", "business-tutorial-title");
const heading = document.createElement("div");
heading.className = "build-tutorial-heading";
const kicker = document.createElement("p");
kicker.className = "build-project-kicker";
kicker.textContent = "FOLLOW-ALONG IMPLEMENTATION";
const title = document.createElement("h4");
title.id = "business-tutorial-title";
title.textContent = "Build the business website: complete files and explanations";
const intro = document.createElement("p");
intro.textContent = "Build a responsive service-business website from an empty folder. Copy each complete file, understand the decisions, then replace the fictional business details. The enquiry form is a front-end demonstration until connected to a real submission service.";
heading.append(kicker, title, intro);
section.append(heading);

const setup = document.createElement("details");
setup.className = "build-setup";
const setupSummary = document.createElement("summary");
setupSummary.textContent = "Step 0 — Create the project folder";
const setupBody = document.createElement("div");
setupBody.className = "build-tutorial-body";
const setupText = document.createElement("p");
setupText.textContent = "Create this exact structure. The relative paths in index.html depend on these names.";
const tree = document.createElement("pre");
tree.textContent = "business-website/\\n├── index.html\\n├── css/\\n│   └── styles.css\\n└── js/\\n    └── main.js";
const commands = document.createElement("pre");
commands.textContent = "mkdir business-website\\ncd business-website\\nmkdir css js\\ntouch index.html css/styles.css js/main.js\\ngit init";
const setupNote = document.createElement("p");
setupNote.textContent = "On Windows PowerShell, create the files in your editor or use New-Item. No framework, package manager or build step is required.";
setupBody.append(setupText, tree, commands, setupNote);
setup.append(setupSummary, setupBody);
section.append(setup);

files.forEach((file, index) => {
  const details = document.createElement("details");
  details.className = "build-file";
  if (index === 0) details.open = true;
  const summary = document.createElement("summary");
  const fileTitle = document.createElement("span");
  fileTitle.textContent = "File " + (index + 1) + ": " + file.name;
  const purpose = document.createElement("small");
  purpose.textContent = file.purpose;
  summary.append(fileTitle, purpose);
  details.append(summary);

  const body = document.createElement("div");
  body.className = "build-tutorial-body";
  const explainHeading = document.createElement("h5");
  explainHeading.textContent = "Understand the important parts";
  const explainList = document.createElement("ol");
  file.explain.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    explainList.append(li);
  });
  const codeHeading = document.createElement("h5");
  codeHeading.textContent = "Complete file";
  const pre = document.createElement("pre");
  pre.className = "build-code";
  const code = document.createElement("code");
  code.textContent = file.code;
  pre.append(code);
  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "build-copy";
  copy.textContent = "Copy " + file.name;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(file.code);
      copy.textContent = "Copied";
    } catch {
      copy.textContent = "Select the code and copy it";
    }
  });
  const verify = document.createElement("div");
  verify.className = "build-verify";
  const verifyHeading = document.createElement("h5");
  verifyHeading.textContent = "Test this file";
  const verifyText = document.createElement("p");
  verifyText.textContent = file.test;
  verify.append(verifyHeading, verifyText);
  body.append(explainHeading, explainList, codeHeading, pre, copy, verify);
  details.append(body);
  section.append(details);
});

const finish = document.createElement("div");
finish.className = "build-tutorial-finish";
const finishTitle = document.createElement("h4");
finishTitle.textContent = "Run, test and prepare for launch";
const finishText = document.createElement("p");
finishText.textContent = "Open index.html locally or use a static development server. Replace all fictional information and connect the enquiry form before using this as a real business website.";
const checklist = document.createElement("ul");
[
"Replace the business name, city, service area, phone number and email.",
"Use accurate service descriptions, prices, credentials, guarantees and testimonials only.",
"Test all navigation anchors, phone links and email links.",
"Test 320px, 375px, tablet and desktop widths, plus 200% zoom.",
"Navigate every control with a keyboard and check visible focus.",
"Connect the form to a real backend or trusted provider; add server-side validation, spam protection and a privacy notice.",
"Check page title, description, favicon, image compression and meaningful alt text.",
"Check browser console and network errors, then test the deployed URL over HTTPS.",
"Commit the finished project with a focused Git commit and document how to run it."
].forEach((item) => {
  const li = document.createElement("li");
  li.textContent = item;
  checklist.append(li);
});
finish.append(finishTitle, finishText, checklist);
section.append(finish);

const phases = project.querySelector(".build-phases");
if (phases) phases.insertAdjacentElement("afterend", section);
else project.append(section);
})();