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
  else if (id === 'my-notes') showView(id);
}
showView(location.hash === '#my-notes' ? 'my-notes' : 'guide');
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
