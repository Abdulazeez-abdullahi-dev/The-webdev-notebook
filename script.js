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