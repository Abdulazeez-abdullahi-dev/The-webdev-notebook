"use strict";

// Cache the editor and list elements once, after the document has loaded.
const NOTES_KEY = 'fieldnotes.notes.v1';
const THEME_KEY = 'fieldnotes.theme';
const form = document.querySelector('#note-form');
const titleInput = document.querySelector('#note-title');
const bodyInput = document.querySelector('#note-body');
const formHeading = document.querySelector('#form-heading');
const saveButton = document.querySelector('#save-note');
const cancelButton = document.querySelector('#cancel-edit');
const noteList = document.querySelector('#saved-notes');
const emptyMessage = document.querySelector('#empty-notes');
const storageWarning = document.querySelector('#storage-warning');
const status = document.querySelector('#note-status');
const formatDate = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });

let editingId = null;
let notes = loadNotes();

function showStorageWarning(message) {
  storageWarning.textContent = message;
  storageWarning.hidden = !message;
}

// Treat missing or damaged storage as an empty list; keep valid entries if possible.
function loadNotes() {
  try {
    const stored = localStorage.getItem(NOTES_KEY);
    if (stored === null) return [];

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) throw new TypeError('Expected a note list');

    const seen = new Set();
    const valid = parsed.filter((note) => {
      if (!note || typeof note.id !== 'string' || seen.has(note.id) ||
          typeof note.title !== 'string' || !note.title.trim() ||
          typeof note.body !== 'string' || typeof note.createdAt !== 'string' ||
          !Number.isFinite(Date.parse(note.createdAt))) return false;
      seen.add(note.id);
      return true;
    });
    if (valid.length !== parsed.length) showStorageWarning('Some saved notes could not be read.');
    return valid.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  } catch {
    showStorageWarning('Saved notes could not be loaded from this browser.');
    return [];
  }
}

// Storage can be blocked or full. Leave current notes usable in memory if saving fails.
function saveNotes() {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    showStorageWarning('');
    return true;
  } catch {
    showStorageWarning('Changes could not be saved to this browser and may be lost on refresh.');
    return false;
  }
}

function noteButton(label, className, handler) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = label;
  button.addEventListener('click', handler);
  return button;
}

// Render all user-controlled strings as text, never as HTML.
function render() {
  const items = document.createDocumentFragment();
  for (const note of notes) {
    const item = document.createElement('li');
    item.className = 'note';
    const heading = document.createElement('h3');
    heading.textContent = note.title;
    const date = document.createElement('time');
    date.dateTime = new Date(note.createdAt).toISOString();
    date.textContent = formatDate.format(new Date(note.createdAt));
    const body = document.createElement('p');
    body.className = 'note-body';
    body.textContent = note.body;
    body.hidden = !note.body.trim();
    const actions = document.createElement('div');
    actions.className = 'actions';
    const edit = noteButton('Edit', 'button', () => startEditing(note.id));
    const remove = noteButton('Delete', 'button button-danger', () => deleteNote(note.id));
    edit.setAttribute('aria-label', `Edit note: ${note.title}`);
    remove.setAttribute('aria-label', `Delete note: ${note.title}`);
    actions.append(edit, remove);
    item.append(heading, date, body, actions);
    items.append(item);
  }
  noteList.replaceChildren(items);
  emptyMessage.hidden = notes.length > 0;
}

// Reuse the new-note form to update a note without changing its creation date.
function startEditing(id) {
  const note = notes.find((entry) => entry.id === id);
  if (!note) return;
  editingId = id;
  titleInput.setCustomValidity('');
  titleInput.value = note.title;
  bodyInput.value = note.body;
  formHeading.textContent = 'Edit note';
  saveButton.textContent = 'Update note';
  cancelButton.hidden = false;
  titleInput.focus();
}

// Confirm before removal, then move focus to a nearby control in the updated list.
function deleteNote(id) {
  const index = notes.findIndex((note) => note.id === id);
  if (index < 0 || !window.confirm('Delete this note? This cannot be undone.')) return;
  notes.splice(index, 1);
  if (editingId === id) resetForm();
  const saved = saveNotes();
  render();
  const neighbor = noteList.children[Math.min(index, notes.length - 1)];
  (neighbor?.querySelector('button') ?? titleInput).focus();
  status.textContent = saved ? 'Note deleted.' : 'Note removed for this session only.';
}

// Restore the editor to creation mode; cancellation never writes to storage.
function resetForm() {
  editingId = null;
  form.reset();
  titleInput.setCustomValidity('');
  formHeading.textContent = 'New note';
  saveButton.textContent = 'Save note';
  cancelButton.hidden = true;
}

// New notes go at the front; edits preserve the original date and position.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) {
    titleInput.setCustomValidity('Enter a title for your note.');
    titleInput.reportValidity();
    return;
  }
  const body = bodyInput.value;
  const isEditing = editingId !== null;
  if (isEditing) {
    notes = notes.map((note) => note.id === editingId ? { ...note, title, body } : note);
  } else {
    const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    notes.unshift({ id, title, body, createdAt: new Date().toISOString() });
  }
  const saved = saveNotes();
  resetForm();
  render();
  titleInput.focus();
  status.textContent = saved ? (isEditing ? 'Note updated.' : 'Note saved.') : 'Note kept for this session only.';
});

titleInput.addEventListener('input', () => titleInput.setCustomValidity(''));
cancelButton.addEventListener('click', () => {
  resetForm();
  titleInput.focus();
  status.textContent = 'Editing canceled.';
});
render();

// Section links still work as anchors without JavaScript. With JS, show one view at a time.
const sectionLinks = Array.from(document.querySelectorAll('[data-view]'));
function showView(id) {
  for (const link of sectionLinks) {
    const active = link.dataset.view === id;
    document.getElementById(link.dataset.view).hidden = !active;
    if (active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

for (const link of sectionLinks) {
  link.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    showView(link.dataset.view);
    if (location.hash === link.hash) {
      event.preventDefault();
      return;
    }
    // Keep the navigation in view when switching. Native hash navigation is the fallback.
    try {
      history.pushState(null, '', link.hash);
      event.preventDefault();
    } catch {
      // Some browser configurations restrict history changes for local files.
    }
  });
}

function syncView() {
  const id = location.hash.slice(1);
  if (!id || id === 'guide') showView('guide');
  else if (id === 'my-notes' || id === 'how-to-build') showView(id);
}
showView(location.hash === '#my-notes' ? 'my-notes' : location.hash === '#how-to-build' ? 'how-to-build' : 'guide');
window.addEventListener('hashchange', syncView);
window.addEventListener('popstate', syncView);

// Theme preference uses its own key so theme changes never modify notes.
const themeToggle = document.querySelector('#theme-toggle');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
}
try {
  applyTheme(localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light');
} catch {
  applyTheme('light');
}
themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Theme switching remains available for the current page.
  }
});

// Chapter completion is independent from personal notes and theme preferences.
const PROGRESS_KEY = 'fieldnotes.progress.v1';
const chapterCards = Array.from(document.querySelectorAll('[data-chapter]'));
const chapterButtons = Array.from(document.querySelectorAll('[data-chapter-toggle]'));
const progressSummary = document.querySelector('#progress-summary');
const progressPercent = document.querySelector('#progress-percent');
const progressBar = document.querySelector('#progress-bar');
const progressFill = document.querySelector('#progress-fill');
const progressNext = document.querySelector('#progress-next');
const continueButton = document.querySelector('#continue-learning');
const totalChapters = chapterCards.length;
let completedChapters = loadProgress();

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
    if (!Array.isArray(saved)) return new Set();
    return new Set(saved.filter((value) => Number.isInteger(value) && value >= 1 && value <= totalChapters));
  } catch {
    return new Set();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify([...completedChapters]));
    return true;
  } catch {
    progressNext.textContent = 'Progress is available for this session but could not be saved.';
    return false;
  }
}

function renderProgress() {
  const count = completedChapters.size;
  const percent = totalChapters ? Math.round((count / totalChapters) * 100) : 0;
  const nextCard = chapterCards.find((card) => !completedChapters.has(Number(card.dataset.chapter)));
  progressSummary.textContent = `${count} of ${totalChapters} lessons completed`;
  progressPercent.textContent = `${percent}%`;
  progressBar.setAttribute('aria-valuenow', String(count));
  progressBar.setAttribute('aria-valuemax', String(totalChapters));
  progressFill.style.width = `${percent}%`;
  progressNext.textContent = nextCard ? `Next: lesson ${nextCard.querySelector('.chapter').textContent} — ${nextCard.querySelector('h2').textContent}` : 'All lessons completed. Excellent work!';
  continueButton.textContent = nextCard ? (count ? 'Continue learning' : 'Start learning') : 'Review chapters';
  for (const card of chapterCards) {
    const number = Number(card.dataset.chapter);
    const done = completedChapters.has(number);
    card.classList.toggle('is-complete', done);
    const button = card.querySelector('[data-chapter-toggle]');
    button.setAttribute('aria-pressed', String(done));
    button.textContent = done ? 'Completed ✓' : 'Mark complete';
  }
}

for (const button of chapterButtons) {
  button.addEventListener('click', () => {
    const number = Number(button.dataset.chapterToggle);
    if (completedChapters.has(number)) completedChapters.delete(number);
    else completedChapters.add(number);
    saveProgress();
    renderProgress();
  });
}

continueButton.addEventListener('click', () => {
  const nextCard = chapterCards.find((card) => !completedChapters.has(Number(card.dataset.chapter)));
  const target = nextCard || chapterCards[0];
  if (!target) return;
  if (document.querySelector('#guide').hidden) {
    showView('guide');
    history.pushState(null, '', '#guide');
  }
  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  target.querySelector('[data-chapter-toggle]').focus({ preventScroll: true });
});

renderProgress();


// Five-question knowledge check with feedback for each answer.
const quizForm = document.querySelector('#knowledge-quiz');
const quizResult = document.querySelector('#quiz-result');
const quizFeedback = document.querySelector('#quiz-feedback');
const quizAnswers = {
  q1: { answer: 'b', explanation: 'A foreign key references a key in a related table and helps preserve referential integrity.' },
  q2: { answer: 'c', explanation: 'Protected actions must be checked in a trusted server or data layer. Frontend visibility is not security.' },
  q3: { answer: 'a', explanation: 'Reproducing the issue and reading the error gives you evidence before you change code.' },
  q4: { answer: 'b', explanation: 'Keyboard support and visible focus help people navigate without a mouse.' },
  q5: { answer: 'c', explanation: 'Add structure when it separates a genuine responsibility and makes the app easier to test or maintain.' }
};

quizForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(quizForm);
  let score = 0;
  const feedback = [];
  for (const [name, item] of Object.entries(quizAnswers)) {
    const correct = formData.get(name) === item.answer;
    if (correct) score += 1;
    feedback.push('<li><strong>' + (correct ? 'Correct.' : 'Review.') + '</strong> ' + item.explanation + '</li>');
  }
  quizResult.textContent = 'You scored ' + score + ' out of ' + Object.keys(quizAnswers).length + '. ' +
    (score === 5 ? 'Excellent work!' : 'Review the explanations and try again.');
  quizFeedback.innerHTML = feedback.join('');
  quizFeedback.hidden = false;
});

document.querySelector('#reset-quiz').addEventListener('click', () => {
  quizResult.textContent = '';
  quizFeedback.hidden = true;
  quizFeedback.replaceChildren();
});

 
// Sandboxed JavaScript practice lab. Learner code runs in a dedicated worker
// inside an iframe that has scripts enabled but no same-origin access.
const playgroundCode = document.querySelector('#playground-code');
const playgroundOutput = document.querySelector('#playground-output');
const playgroundFrame = document.querySelector('#playground-runner');
const runCodeButton = document.querySelector('#run-code');
const resetCodeButton = document.querySelector('#reset-code');
const clearOutputButton = document.querySelector('#clear-output');
const starterCode = playgroundCode ? playgroundCode.value : '';

if (playgroundFrame && playgroundCode && playgroundOutput) {
  playgroundFrame.srcdoc = "<!doctype html><html><head><meta charset=\"utf-8\"></head><body><script>\n\"use strict\";\nlet activeWorker = null;\nwindow.addEventListener(\"message\", (event) => {\n  if (event.source !== parent || !event.data || event.data.type !== \"RUN_NOTEBOOK_CODE\" || typeof event.data.code !== \"string\") return;\n  if (activeWorker) activeWorker.terminate();\n  const workerSource = `\n    self.onmessage = async (event) => {\n      const lines = [];\n      const safe = (value) => {\n        try { return typeof value === \"string\" ? value : JSON.stringify(value); }\n        catch { return String(value); }\n      };\n      const logger = {};\n      [\"log\", \"info\", \"warn\", \"error\"].forEach((level) => {\n        logger[level] = (...args) => lines.push((level === \"log\" ? \"\" : level.toUpperCase() + \": \") + args.map(safe).join(\" \"));\n      });\n      try {\n        await new Function(\"console\", event.data.code)(logger);\n      } catch (error) {\n        lines.push(\"Error: \" + (error && error.message ? error.message : String(error)));\n      }\n      self.postMessage({ type: \"NOTEBOOK_OUTPUT\", lines });\n    };\n  `;\n  const blobUrl = URL.createObjectURL(new Blob([workerSource], { type: \"text/javascript\" }));\n  activeWorker = new Worker(blobUrl);\n  URL.revokeObjectURL(blobUrl);\n  const worker = activeWorker;\n  const timeout = setTimeout(() => {\n    worker.terminate();\n    if (activeWorker === worker) activeWorker = null;\n    parent.postMessage({ type: \"NOTEBOOK_OUTPUT\", lines: [\"Stopped: execution exceeded 1.5 seconds.\"] }, \"*\");\n  }, 1500);\n  worker.onmessage = (message) => {\n    clearTimeout(timeout);\n    if (activeWorker === worker) activeWorker = null;\n    worker.terminate();\n    parent.postMessage(message.data, \"*\");\n  };\n  worker.onerror = (error) => {\n    clearTimeout(timeout);\n    if (activeWorker === worker) activeWorker = null;\n    worker.terminate();\n    parent.postMessage({ type: \"NOTEBOOK_OUTPUT\", lines: [\"Worker error: \" + error.message] }, \"*\");\n  };\n  worker.postMessage({ code: event.data.code });\n});\n</script></body></html>";
  window.addEventListener('message', (event) => {
    if (event.source !== playgroundFrame.contentWindow || !event.data ||
        event.data.type !== 'NOTEBOOK_OUTPUT' || !Array.isArray(event.data.lines)) return;
    playgroundOutput.textContent = event.data.lines.map((line) => String(line)).join('\n') || 'Code ran without console output.';
    runCodeButton.disabled = false;
    runCodeButton.textContent = 'Run code';
  });
  runCodeButton.addEventListener('click', () => {
    playgroundOutput.textContent = 'Running…';
    runCodeButton.disabled = true;
    runCodeButton.textContent = 'Running…';
    playgroundFrame.contentWindow.postMessage({ type: 'RUN_NOTEBOOK_CODE', code: playgroundCode.value }, '*');
  });
  resetCodeButton.addEventListener('click', () => {
    playgroundCode.value = starterCode;
    playgroundOutput.textContent = 'Example restored. Run the code to see its output.';
    runCodeButton.disabled = false;
    runCodeButton.textContent = 'Run code';
    playgroundCode.focus();
  });
  clearOutputButton.addEventListener('click', () => {
    playgroundOutput.textContent = 'Output cleared.';
  });
}



// Per-lesson interactive checkpoints. Each item is [question, option A, option B,
// option C, correct option index, hint, explanation].
const lessonCheckpointQuestions = {
 31: [
  ["What is DNS responsible for?", "Resolving a domain name to a network address", "Encrypting the page contents", "Rendering HTML", 0, "Think about how a browser finds the server for a human-readable domain.", "DNS helps resolve a domain name to the network address used to reach its server. TLS protects traffic; the browser renders the response."],
  ["What does an HTTP response commonly contain?", "Only a screenshot", "A status code, headers and a body", "A DNS record only", 1, "Look for the three parts that describe the outcome, metadata and returned content.", "An HTTP response includes a status code, headers and often a body containing HTML, JSON, an image or another resource."]
 ],
 32: [
  ["What does the current working directory determine?", "Which folder terminal commands act in", "Which browser is installed", "The computer's screen size", 0, "It is the folder your terminal is currently operating inside.", "Commands such as mkdir, npm and ls operate relative to the current working directory."],
  ["What is npm primarily used for in a Node project?", "Drawing page layouts", "Managing packages and project scripts", "Resolving domain names", 1, "It works with dependencies and commands declared in project metadata.", "npm installs and manages packages and runs scripts defined in package.json."]
 ],
 11: [
  ["What does git add do?", "Creates a remote repository", "Selects changes for the next commit", "Uploads changes to GitHub", 1, "It changes what is in the staging area.", "git add stages selected changes. git commit records them locally; git push sends commits to a remote."],
  ["Why inspect git diff --staged?", "To review exactly what the next commit will contain", "To delete unstaged files", "To publish a website", 0, "It shows the contents already selected for the next snapshot.", "Reviewing the staged diff helps prevent unrelated or sensitive changes from entering a commit."]
 ],
 33: [
  ["Which element is best for the page's main content?", "main", "span", "b", 0, "Choose the semantic landmark that identifies the dominant content of the document.", "The main element identifies the document's dominant content. It improves structure and navigation for assistive technology."],
  ["For an action such as submitting a form, which element should you use?", "An anchor with href=\"#\"", "A button", "A paragraph with a click handler", 1, "One element is designed for actions and supports keyboard activation by default.", "Use a button for actions and an anchor for navigation to a resource or location."]
 ],
 6: [
  ["Which layout tool is designed primarily for one-dimensional alignment?", "Flexbox", "Grid", "The CSS cascade", 0, "Think about arranging items in one row or one column.", "Flexbox is suited to one-dimensional layouts; Grid is designed for rows and columns together."],
  ["Why use CSS custom properties?", "To replace HTML elements", "To store reusable design values", "To disable the cascade", 1, "They let several rules share the same value, such as spacing or colour.", "Custom properties centralise reusable values and make consistent updates easier."]
 ],
 29: [
  ["What is a good reason to add a responsive breakpoint?", "A specific screen width is popular", "The content or layout needs to change to remain usable", "To hide all navigation on phones", 1, "Let the content determine when the layout becomes cramped.", "Breakpoints should respond to content needs, not arbitrary device labels."],
  ["Which is a meaningful keyboard accessibility check?", "Use Tab and confirm focus is visible and order is logical", "Check only the page background colour", "Disable the keyboard", 0, "Try completing the same task without a mouse.", "Keyboard testing reveals focus, order and operability issues that resizing alone cannot detect."]
 ],
 12: [
  ["When should you prefer const?", "Whenever the binding will not be reassigned", "Only inside loops", "When you want a variable to become global", 0, "The choice concerns reassignment of the binding, not whether an object can ever change.", "Use const by default when the binding is not reassigned; use let when reassignment is needed."],
  ["What is the difference between return and console.log?", "They always do the same thing", "return provides a function result; console.log writes diagnostic output", "console.log ends every function", 1, "One gives a value back to the caller; the other writes to the developer console.", "A returned value can be used by other code. Logging is for inspection and does not replace returning a result."]
 ],
 13: [
  ["Which array method creates a new array by transforming each item?", "find", "map", "reduce", 1, "Imagine converting each product object into its product name.", "map applies a transformation to each item and returns a new array."],
  ["Which method is a natural fit for calculating a basket total?", "reduce", "filter", "find", 0, "The operation combines many item values into one accumulated result.", "reduce accumulates an array into one value, such as the sum of item prices."]
 ],
 14: [
  ["Which DOM property is the safer default for inserting user-provided plain text?", "innerHTML", "textContent", "outerHTML", 1, "Choose the property that treats the value as text rather than markup.", "textContent inserts plain text. innerHTML parses markup and can create cross-site scripting risks with untrusted content."],
  ["Which event should a form usually handle for submission?", "submit", "mouseover", "resize", 0, "This event also supports pressing Enter in a form field.", "Handling submit supports keyboard and button submission consistently."]
 ],
 15: [
  ["Does fetch reject its promise automatically for an HTTP 404 response?", "Yes, every non-200 response rejects", "No, check response.ok", "Only if JSON is invalid", 1, "A response can be received successfully at the network level even when the status indicates an error.", "fetch normally resolves for HTTP error statuses. Check response.ok and handle unsuccessful statuses explicitly."],
  ["What does await do inside an async function?", "Pauses that function until a promise settles", "Stops the browser permanently", "Converts every error into null", 0, "It lets asynchronous code be written in a sequential style.", "await pauses the async function until the promise settles; rejected promises can be handled with try/catch."]
 ],
 17: [
  ["Which HTTP method is normally used to retrieve a resource?", "POST", "GET", "DELETE", 1, "Choose the method whose usual purpose is reading data.", "GET is used to retrieve a representation of a resource and should not perform destructive actions."],
  ["What does a 500 status generally indicate?", "A server-side failure", "A successful response", "A client-side validation error", 0, "It belongs to the server-error class of status codes.", "5xx statuses indicate that the server failed to fulfil an apparently valid request."]
 ],
 1: [
  ["What is the purpose of npm run build in a Vite project?", "Start the development server", "Create optimised production assets", "Install Node.js", 1, "It prepares the project for deployment rather than local development.", "The build script creates deployable assets, commonly in the dist directory."],
  ["Why inspect package.json in a new project?", "It describes dependencies and available scripts", "It contains the browser's cookies", "It stores all rendered HTML", 0, "It is the project's package and script manifest.", "package.json records project metadata, dependencies and scripts such as dev and build."]
 ],
 2: [
  ["What does the React entry file commonly do?", "Creates the root and renders the App component", "Defines every CSS rule", "Creates the Git remote", 0, "Follow the import chain from the HTML script to the root render call.", "The entry point typically imports createRoot and App, then renders App into the HTML root element."],
  ["Should you normally edit files inside node_modules?", "Yes, for every feature", "No, edit project source and dependency configuration instead", "Only to change page text", 1, "Installed dependency files can be replaced on reinstall or update.", "Keep application changes in your source files; node_modules contains installed packages."]
 ],
 3: [
  ["What are React props?", "Read-only inputs passed from a parent component", "A browser storage system", "A replacement for HTML attributes in all cases", 0, "They let a parent configure a child component.", "Props pass data from parent to child and should be treated as read-only."],
  ["Why do rendered list items need stable keys?", "To give React a reliable identity for items between renders", "To encrypt the list", "To sort the list alphabetically", 0, "Keys help React match items when the list changes.", "Stable keys help React track which items were added, removed or reordered."]
 ],
 4: [
  ["How should you update state based on its previous value?", "Mutate the state variable directly", "Use the setter's updater function", "Change the DOM manually", 1, "The updater receives the latest previous value.", "The updater form such as setCount(current => current + 1) avoids relying on a potentially stale render value."],
  ["What should you do when updating an array in React state?", "Create a new array with the intended change", "Push into the existing array and keep the same reference", "Edit the DOM instead", 0, "React state should be treated as immutable.", "Create a new array using methods such as map, filter or spread so React can observe the changed reference."]
 ],
 16: [
  ["Where should shared state usually live?", "In the closest common parent that coordinates the components", "In every child independently", "Only in localStorage", 0, "Choose the smallest shared ancestor that needs to coordinate the data.", "Lifting state to the closest common parent gives sibling components a single source of truth."],
  ["When should you avoid an effect?", "When deriving a value that can be calculated during render", "When subscribing to an external event source", "When synchronising with a browser API", 0, "Not every calculation is an external side effect.", "Derived values should normally be calculated during render; effects are for synchronising with external systems."]
 ],
 5: [
  ["Why can a nested client-side route fail when refreshed?", "The host may not be configured to serve the app entry point for that path", "React removes the route after one click", "The browser cannot load URLs with slashes", 0, "A refresh sends a request to the server for that path.", "The hosting platform needs a fallback or rewrite so direct route requests serve the application entry point."],
  ["What should you generally use for internal React Router navigation?", "A router Link component", "A button that changes window title only", "A plain paragraph", 0, "Use the router-aware navigation component for client-side paths.", "Link updates client-side navigation while keeping the URL meaningful and accessible."]
 ],
 18: [
  ["Why validate request data in an Express route or service?", "Because clients can bypass browser-side validation", "Because HTML cannot contain forms", "Because JSON is always invalid", 0, "Treat every incoming request as untrusted.", "Server-side validation protects the application even when requests do not come from your own interface."],
  ["What is middleware in Express?", "A function that runs in the request-response pipeline", "A database table", "A CSS selector", 0, "Middleware can parse, inspect or modify a request before the final handler.", "Middleware runs in order and can handle concerns such as parsing, authentication, logging and errors."]
 ],
 19: [
  ["What does a foreign key do?", "Enforces a relationship to a referenced row", "Encrypts a database backup", "Sorts every query", 0, "It links a row to a valid key in another table or the same table.", "A foreign key enforces referential integrity between related records."],
  ["Why use parameterized SQL queries?", "To keep input values separate from SQL syntax", "To make every query return all rows", "To avoid using database indexes", 0, "The database receives values separately instead of treating them as executable query text.", "Parameterized queries reduce SQL injection risk and handle values correctly."]
 ],
 26: [
  ["What is a common goal of database normalization?", "Reduce duplicated facts and update anomalies", "Put every field in one text column", "Remove all relationships", 0, "Think about preventing the same fact being stored inconsistently in many places.", "Normalization organises data to reduce unnecessary repetition and anomalies."],
  ["Why wrap a stock change and its movement record in one transaction?", "So both changes succeed or fail together", "To make the page load faster in every case", "To avoid validating quantities", 0, "The two writes represent one logical business operation.", "A transaction preserves consistency when related writes must be atomic."]
 ],
 7: [
  ["What does Row Level Security control?", "Which rows a database role can access or change", "Which CSS files load", "How React renders components", 0, "It enforces access policies at the database row boundary.", "RLS applies database policies to rows for the current role and request context."],
  ["Where should a Supabase service-role key be kept?", "In browser JavaScript", "On a trusted server only", "In a public GitHub README", 1, "This credential has elevated privileges and must not be exposed to visitors.", "A service-role key can bypass ordinary RLS protections and belongs only in trusted server-side configuration."]
 ],
 8: [
  ["Why show a distinct empty state after a successful fetch?", "An empty result is different from a failed request", "An empty list means the network is offline", "It hides all errors", 0, "The request may have succeeded and returned zero records.", "Loading, empty, success and error are distinct states and should be communicated clearly."],
  ["What should happen when an async result arrives after a component no longer needs it?", "Avoid applying stale state updates", "Always overwrite the newest data", "Reload the whole browser", 0, "Use cleanup or cancellation to stop obsolete work affecting the current view.", "Cleanup or an active flag/AbortController prevents stale asynchronous work from updating an obsolete view."]
 ],
 9: [
  ["When should an interface show a save-success message?", "After the persistence request succeeds", "Before sending the request", "Whenever the button is clicked", 0, "The server or database must confirm the change first.", "Only report success after the operation succeeds; handle and display failures honestly."],
  ["Why must an update or delete query target a specific record?", "To avoid changing unintended rows", "To make SQL case-sensitive", "To disable database constraints", 0, "A missing or incorrect filter can affect many records.", "Use precise identifiers and appropriate authorization checks to scope mutations safely."]
 ],
 20: [
  ["What is authentication?", "Establishing who the user is", "Deciding which action a user may perform", "Styling a login form", 0, "It answers the identity question.", "Authentication establishes identity; authorization decides whether that identity may perform an action."],
  ["What does HTTP 403 generally mean?", "The request is forbidden for this user", "The user is not authenticated in every case", "The server successfully created a resource", 0, "The server understood the request but refuses permission.", "403 indicates insufficient permission; 401 indicates missing or invalid authentication credentials."]
 ],
 27: [
  ["Where should role permissions be enforced?", "On the server or database for each protected action", "Only by hiding buttons in the browser", "Only in CSS", 0, "A user can alter client-side code and send requests directly.", "The trusted boundary must enforce permissions; UI hiding is only a usability measure."],
  ["What does least privilege mean?", "Give each role only the access it needs", "Give every user administrator access", "Allow access until a problem occurs", 0, "Minimise the authority granted to each account.", "Least privilege reduces the impact of mistakes or compromised accounts."]
 ],
 21: [
  ["What is the main purpose of a pull request?", "Propose changes for review before merging", "Delete the main branch", "Replace all automated tests", 0, "It creates a reviewable conversation around a set of commits.", "A pull request supports discussion, review and checks before integrating work."],
  ["What should you do when resolving a merge conflict?", "Inspect both versions and create the intended combined result", "Always accept the first version", "Delete the conflicted file", 0, "Git cannot decide which overlapping edits express the intended behaviour.", "Review the conflicting changes in context, resolve deliberately and run relevant tests."]
 ],
 22: [
  ["What is a good first step when debugging a bug?", "Reproduce it and record the exact behaviour", "Rewrite the entire application", "Ignore the error message", 0, "Reliable debugging begins with evidence and a repeatable case.", "Reproduction gives a stable starting point for isolating the cause and verifying the fix."],
  ["What does a unit test normally focus on?", "A small isolated function or unit of behaviour", "The entire deployed user journey", "The production DNS provider", 0, "It checks one focused piece without requiring the whole system.", "Unit tests isolate small pieces; integration and end-to-end tests cover broader interactions."]
 ],
 28: [
  ["What is a regression test?", "A test that helps ensure a previously fixed defect does not return", "A test that only checks page colours", "A test that deletes old records", 0, "It captures behaviour that previously broke.", "Add a regression test for a defect so future changes are checked against it."],
  ["What should guide test coverage priorities?", "Requirements and the risk of failure", "The number of files in the project", "Only the easiest functions to test", 0, "Focus first on behaviour whose failure would matter most.", "Risk-based testing prioritises critical workflows, boundaries, permissions and failure cases."]
 ],
 30: [
  ["Where should a business rule such as 'cannot issue more than available stock' live?", "In a testable business/service layer enforced by the trusted backend", "Only in a button's click handler", "Only in a CSS class", 0, "The rule must apply regardless of which interface sends the request.", "Business rules belong in a trusted, reusable layer so every entry point follows the same rule."],
  ["When is an abstraction worth adding?", "When it reduces real duplication or coupling", "Whenever a project has more than one file", "Before understanding the problem", 0, "Abstractions have a maintenance cost and should solve a real problem.", "Keep architecture simple until a clear boundary or repeated responsibility justifies an abstraction."]
 ],
 10: [
  ["Are VITE_ prefixed frontend environment variables secret?", "Yes, always", "No, values bundled into frontend code are public", "Only in production", 1, "Anyone can inspect the JavaScript delivered to a browser.", "Frontend build variables are exposed in public assets; never put private credentials in them."],
  ["What does a successful production build prove?", "The build process completed, but live workflows still need testing", "The application has no bugs", "The database permissions are correct", 0, "Build success is not the same as a working production system.", "After deployment, smoke-test routes, forms, API calls, permissions and error handling."]
 ],
 23: [
  ["What does DNS do for a custom domain?", "Directs the domain toward the relevant network destination", "Encrypts the page body", "Runs React components", 0, "DNS is part of finding where a domain should resolve.", "DNS records help direct requests for a domain; HTTPS/TLS separately protects traffic in transit."],
  ["What should you do immediately after a release?", "Smoke-test important real user workflows", "Assume a successful build means everything works", "Delete the previous deployment", 0, "Verify the live app from a user's point of view.", "Check critical journeys, direct routes, forms, API calls and logs after deployment."]
 ],
 24: [
  ["What makes a portfolio project convincing?", "A working solution with clear decisions, tests and documentation", "A large list of technologies without a working demo", "A copied tutorial with no explanation", 0, "Show evidence that you can solve and explain a real problem.", "A strong project demonstrates a complete user problem, implementation choices, testing and a reproducible setup."],
  ["What should acceptance criteria describe?", "Observable conditions that show a user story is complete", "The colour palette only", "The developer's preferred editor", 0, "They turn a broad story into testable outcomes.", "Acceptance criteria make expected behaviour clear enough to build and verify."]
 ],
 25: [
  ["Which practice best checks whether you can use a concept independently?", "Close the reference and rebuild or explain it from memory", "Read the same page repeatedly without trying", "Copy the example exactly", 0, "This is retrieval practice: produce the idea without looking.", "Retrieval and application reveal what you can recall and use, beyond simple familiarity."],
  ["What is a useful response when you get stuck?", "Reduce the problem to a small, testable question", "Change many unrelated files at once", "Stop recording what you tried", 0, "Make the unknown smaller so you can test one hypothesis.", "Small questions, evidence and recorded attempts make debugging and learning more effective."]
 ]
};

function loadCheckpointRecords() {
  try {
    const value = JSON.parse(localStorage.getItem('fieldnotes.checkpoints.v1') || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

const checkpointRecords = loadCheckpointRecords();

function saveCheckpointRecords() {
  try {
    localStorage.setItem('fieldnotes.checkpoints.v1', JSON.stringify(checkpointRecords));
  } catch {
    // The checkpoint remains usable for this session if browser storage is unavailable.
  }
}

function buildLessonCheckpoint(card, lessonId, questions) {
  const content = card.querySelector('.lesson-content');
  if (!content || content.querySelector('.lesson-checkpoint')) return;

  const panel = document.createElement('section');
  panel.className = 'lesson-checkpoint';
  panel.setAttribute('aria-labelledby', 'checkpoint-title-' + lessonId);

  const heading = document.createElement('h3');
  heading.id = 'checkpoint-title-' + lessonId;
  heading.textContent = 'Test yourself';
  panel.append(heading);

  const intro = document.createElement('p');
  intro.className = 'checkpoint-intro';
  intro.textContent = 'Answer both questions. You need both correct to pass; you can retry at any time.';
  panel.append(intro);

  const form = document.createElement('form');
  form.className = 'checkpoint-form';
  const feedback = document.createElement('ol');
  feedback.className = 'checkpoint-feedback';
  feedback.hidden = true;
  feedback.setAttribute('aria-live', 'polite');

  questions.forEach((question, questionIndex) => {
    const fieldset = document.createElement('fieldset');
    fieldset.className = 'checkpoint-question';
    const legend = document.createElement('legend');
    legend.textContent = (questionIndex + 1) + '. ' + question[0];
    fieldset.append(legend);

    question.slice(1, 4).forEach((option, optionIndex) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'lesson-' + lessonId + '-question-' + questionIndex;
      input.value = String(optionIndex);
      label.append(input, document.createTextNode(option));
      fieldset.append(label);
    });

    const hint = document.createElement('details');
    hint.className = 'checkpoint-hint';
    const hintSummary = document.createElement('summary');
    hintSummary.textContent = 'Show hint';
    const hintText = document.createElement('p');
    hintText.textContent = question[5];
    hint.append(hintSummary, hintText);
    fieldset.append(hint);
    form.append(fieldset);
  });

  const actions = document.createElement('div');
  actions.className = 'checkpoint-actions';
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'button';
  submit.textContent = 'Check answers';
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.className = 'button button-secondary';
  retry.textContent = 'Try again';
  retry.hidden = true;
  actions.append(submit, retry);
  form.append(actions, feedback);
  panel.append(form);

  const result = document.createElement('p');
  result.className = 'checkpoint-result';
  result.setAttribute('role', 'status');
  result.setAttribute('aria-live', 'polite');
  panel.append(result);

  const previous = checkpointRecords[lessonId];
  if (previous && previous.passed) {
    panel.classList.add('is-passed');
    result.textContent = 'Previously passed: ' + previous.score + '/' + questions.length + '. Retake to practise again.';
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const answers = questions.map((question, index) => {
      const selected = form.querySelector('input[name="lesson-' + lessonId + '-question-' + index + '"]:checked');
      return selected ? Number(selected.value) : null;
    });

    if (answers.some((answer) => answer === null)) {
      result.textContent = 'Please answer both questions before checking.';
      result.classList.remove('is-success', 'is-error');
      return;
    }

    let score = 0;
    feedback.replaceChildren();
    questions.forEach((question, index) => {
      const correct = answers[index] === question[4];
      if (correct) score += 1;
      const item = document.createElement('li');
      item.className = correct ? 'answer-correct' : 'answer-incorrect';
      const title = document.createElement('strong');
      title.textContent = correct ? 'Correct. ' : 'Not quite. Correct answer: ';
      const answer = document.createElement('span');
      answer.textContent = question[1 + question[4]] + ' ';
      const explanation = document.createElement('p');
      explanation.textContent = question[6];
      item.append(title);
      if (!correct) item.append(answer);
      item.append(explanation);
      feedback.append(item);
    });

    const passed = score === questions.length;
    result.textContent = 'You scored ' + score + '/' + questions.length + '. ' +
      (passed ? 'Checkpoint passed — excellent work.' : 'Review the explanations and try again.');
    result.classList.toggle('is-success', passed);
    result.classList.toggle('is-error', !passed);
    feedback.hidden = false;
    retry.hidden = false;
    submit.disabled = true;
    if (passed) {
      panel.classList.add('is-passed');
      checkpointRecords[lessonId] = { score, passed: true, completedAt: new Date().toISOString() };
      saveCheckpointRecords();
    }
  });

  retry.addEventListener('click', () => {
    form.reset();
    feedback.replaceChildren();
    feedback.hidden = true;
    result.textContent = '';
    result.classList.remove('is-success', 'is-error');
    retry.hidden = true;
    submit.disabled = false;
    const firstAnswer = form.querySelector('input[type="radio"]');
    if (firstAnswer) firstAnswer.focus();
  });

  content.append(panel);
}

document.querySelectorAll('.lesson-card[data-chapter]').forEach((card) => {
  const lessonId = Number(card.dataset.chapter);
  const questions = lessonCheckpointQuestions[lessonId];
  if (questions) buildLessonCheckpoint(card, lessonId, questions);
});
