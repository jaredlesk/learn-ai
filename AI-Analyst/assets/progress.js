/* ==========================================================================
   From Opportunity to Pilot — module progress engine
   No dependencies. Works from a local web server; file:// support depends on
   the browser's localStorage policy, so the curriculum recommends a local
   server for reliable tracking.

   Storage shape (one key per module, written by that module's page):
     ai-analyst-curriculum:v1:lesson:<id> = {
       completed: boolean,
       completedAt: ISO string | null,
       note: string,
       updatedAt: ISO string
     }
   ========================================================================== */

(function () {
  'use strict';

  var PREFIX = 'ai-analyst-curriculum:v1:';
  var LESSON_PREFIX = PREFIX + 'lesson:';
  var EXPORT_FORMAT = 'ai-analyst-progress';
  var memory = new Map();
  var liveRegion = null;
  var toastTimer = null;

  /* ---------- storage ---------------------------------------------------- */

  var storageOk = (function () {
    try {
      var k = PREFIX + '__test';
      window.localStorage.setItem(k, '1');
      window.localStorage.removeItem(k);
      return true;
    } catch (err) {
      return false;
    }
  })();

  function readLesson(id) {
    var raw = null;
    try {
      raw = storageOk ? window.localStorage.getItem(LESSON_PREFIX + id) : memory.get(LESSON_PREFIX + id);
    } catch (err) {
      raw = memory.get(LESSON_PREFIX + id) || null;
    }
    if (!raw) return { completed: false, completedAt: null, note: '' };
    try {
      var value = JSON.parse(raw);
      return {
        completed: !!value.completed,
        completedAt: typeof value.completedAt === 'string' ? value.completedAt : null,
        note: typeof value.note === 'string' ? value.note : ''
      };
    } catch (err) {
      return { completed: false, completedAt: null, note: '' };
    }
  }

  function writeLesson(id, state) {
    var payload = JSON.stringify({
      completed: !!state.completed,
      completedAt: state.completedAt || null,
      note: typeof state.note === 'string' ? state.note : '',
      updatedAt: new Date().toISOString()
    });
    if (storageOk) {
      try {
        window.localStorage.setItem(LESSON_PREFIX + id, payload);
        return true;
      } catch (err) {
        storageOk = false;
      }
    }
    memory.set(LESSON_PREFIX + id, payload);
    return false;
  }

  function removeAllLessons() {
    memory.clear();
    if (!storageOk) return;
    try {
      Object.keys(window.localStorage)
        .filter(function (key) { return key.indexOf(LESSON_PREFIX) === 0; })
        .forEach(function (key) { window.localStorage.removeItem(key); });
    } catch (err) { /* ignore */ }
  }

  /* ---------- small helpers --------------------------------------------- */

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function pad(id) {
    var s = String(id);
    return s.length < 2 ? '0' + s : s;
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (err) {
      return '';
    }
  }

  function statusChip(done) {
    return '<span class="status-chip' + (done ? ' status-chip--done' : '') + '">' +
      (done ? '✓ Complete' : 'Not started') + '</span>';
  }

  function setText(selector, text) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), function (el) {
      el.textContent = text;
    });
  }

  function announce(message) {
    if (!liveRegion) {
      liveRegion = document.createElement('div');
      liveRegion.className = 'sr-only';
      liveRegion.setAttribute('aria-live', 'polite');
      document.body.appendChild(liveRegion);
    }
    liveRegion.textContent = '';
    window.setTimeout(function () { liveRegion.textContent = message; }, 40);
  }

  function toast(message) {
    var el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-visible'); }, 2200);
  }

  function debounce(fn, wait) {
    var timer = null;
    return function () {
      var args = arguments;
      var context = this;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () { fn.apply(context, args); }, wait);
    };
  }

  /* ---------- lesson page ------------------------------------------------ */

  function lessonCardHTML(state, opts, canSave) {
    var done = state.completed;
    var dateText = done && state.completedAt
      ? 'Completed ' + formatDate(state.completedAt)
      : 'Not marked complete yet.';
    return '' +
      '<div class="status-card" data-complete="' + done + '">' +
        '<div class="status-card__top">' +
          '<div>' +
            '<p class="status-card__eyebrow">Module status</p>' +
            '<h2 class="status-card__title">' + (done ? 'Module complete' : 'Mark this module complete') + '</h2>' +
          '</div>' +
          statusChip(done) +
        '</div>' +
        '<label class="status-toggle">' +
          '<input type="checkbox" data-complete-toggle' + (done ? ' checked' : '') + '>' +
          '<span>' +
            '<strong>I completed Module ' + esc(pad(opts.id)) + ': ' + esc(opts.title) + '</strong>' +
            '<span>Artifact complete, acceptance criteria met, and reflection written.</span>' +
          '</span>' +
        '</label>' +
        '<p class="status-card__date' + (done ? ' status-card__date--done' : '') + '" data-complete-date>' + esc(dateText) + '</p>' +
        '<label class="status-note">' +
          '<span>Note to future you (optional)</span>' +
          '<textarea rows="2" data-status-note placeholder="What clicked? What do you want to revisit?">' + esc(state.note) + '</textarea>' +
          '<em class="saved-flag" data-saved aria-live="polite"></em>' +
        '</label>' +
        '<p class="status-card__hint">Saved in this browser only. Use <strong>Export progress</strong> on the curriculum home page to back up or move your progress.' +
          (canSave ? '' : ' <strong>Saving is unavailable here — run the curriculum from a local server.</strong>') +
        '</p>' +
      '</div>';
  }

  function mountLesson(opts) {
    var id = pad(opts.id);
    var mounts = Array.prototype.slice.call(document.querySelectorAll('[data-status-mount]'));
    if (!mounts.length) return;

    var state = readLesson(id);

    function paint() {
      mounts.forEach(function (mount) {
        mount.innerHTML = lessonCardHTML(state, opts, storageOk);
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-lesson-chip]'), function (chip) {
        chip.classList.add('status-chip');
        chip.classList.toggle('status-chip--done', state.completed);
        chip.textContent = state.completed ? '✓ Complete' : 'Not started';
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-lesson-page]'), function (el) {
        el.setAttribute('data-complete', state.completed ? 'true' : 'false');
      });
      bind();
    }

    function bind() {
      mounts.forEach(function (mount) {
        var toggle = mount.querySelector('[data-complete-toggle]');
        var note = mount.querySelector('[data-status-note]');
        var saved = mount.querySelector('[data-saved]');

        if (toggle) {
          toggle.addEventListener('change', function () {
            state.completed = toggle.checked;
            state.completedAt = toggle.checked ? new Date().toISOString() : null;
            writeLesson(id, state);
            paint();
            announce(toggle.checked
              ? 'Module ' + id + ' marked complete.'
              : 'Module ' + id + ' marked not complete.');
          });
        }

        if (note) {
          var saveNote = debounce(function () {
            writeLesson(id, state);
            if (saved) {
              saved.textContent = storageOk ? 'Saved' : 'Not saved';
              window.setTimeout(function () { saved.textContent = ''; }, 1800);
            }
          }, 500);
          note.addEventListener('input', function () {
            state.note = note.value;
            if (saved) saved.textContent = '';
            saveNote();
          });
        }
      });
    }

    paint();

    window.addEventListener('storage', function (event) {
      if (event.key === LESSON_PREFIX + id) {
        state = readLesson(id);
        paint();
      }
    });
  }

  /* ---------- index page ------------------------------------------------- */

  function mountIndex() {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.lesson-card[data-lesson-id]'));
    if (!cards.length) return;

    function rows() {
      return cards.map(function (card) {
        return {
          id: pad(card.getAttribute('data-lesson-id')),
          hours: Number(card.getAttribute('data-hours')) || 0,
          phase: card.getAttribute('data-phase') || '',
          el: card,
          state: readLesson(pad(card.getAttribute('data-lesson-id')))
        };
      });
    }

    function render() {
      var all = rows();
      var done = all.filter(function (r) { return r.state.completed; });
      var totalHours = all.reduce(function (sum, r) { return sum + r.hours; }, 0);
      var doneHours = done.reduce(function (sum, r) { return sum + r.hours; }, 0);
      var percent = totalHours ? Math.round((doneHours / totalHours) * 100) : 0;
      var next = all.filter(function (r) { return !r.state.completed; })[0] || null;

      setText('[data-stat="lessons"]', done.length + ' / ' + all.length);
      setText('[data-stat="lessons-sub"]', done.length === all.length ? 'All modules complete' : (all.length - done.length) + ' modules to go');
      setText('[data-stat="hours"]', doneHours + ' h');
      setText('[data-stat="hours-sub"]', 'of ' + totalHours + ' hours');
      setText('[data-stat="percent"]', percent + '%');
      setText('[data-stat="percent-sub"]', 'of the ' + totalHours + '-hour program');
      setText('[data-stat="next"]', next ? 'M' + next.id : 'Done');
      setText('[data-stat="next-sub"]', next ? next.el.querySelector('h3').textContent.trim() : 'Revisit the capstone');

      var overall = document.querySelector('[data-overall-meter]');
      if (overall) overall.style.width = (totalHours ? (doneHours / totalHours) * 100 : 0) + '%';
      setText('[data-overall-label]', doneHours + ' of ' + totalHours + ' hours · ' + done.length + ' of ' + all.length + ' modules');

      all.forEach(function (r) {
        r.el.classList.toggle('is-complete', r.state.completed);
        r.el.setAttribute('data-complete', r.state.completed ? 'true' : 'false');
        var slot = r.el.querySelector('[data-lesson-status]');
        if (slot) slot.innerHTML = statusChip(r.state.completed);
      });

      Array.prototype.forEach.call(document.querySelectorAll('[data-phase-section]'), function (section) {
        var phase = section.getAttribute('data-phase-section');
        var phaseRows = all.filter(function (r) { return String(r.phase) === String(phase); });
        var phaseDone = phaseRows.filter(function (r) { return r.state.completed; });
        var phaseHours = phaseRows.reduce(function (sum, r) { return sum + r.hours; }, 0);
        var phaseDoneHours = phaseDone.reduce(function (sum, r) { return sum + r.hours; }, 0);
        var meter = section.querySelector('[data-phase-meter]');
        if (meter) meter.style.width = (phaseHours ? (phaseDoneHours / phaseHours) * 100 : 0) + '%';
        var label = section.querySelector('[data-phase-label]');
        if (label) label.textContent = phaseDone.length + ' of ' + phaseRows.length + (phaseRows.length === 1 ? ' module · ' : ' modules · ') + phaseDoneHours + ' of ' + phaseHours + ' h';
      });

      Array.prototype.forEach.call(document.querySelectorAll('[data-dash-phase]'), function (block) {
        var phase = block.getAttribute('data-dash-phase');
        var phaseRows = all.filter(function (r) { return String(r.phase) === String(phase); });
        var phaseDone = phaseRows.filter(function (r) { return r.state.completed; });
        var phaseHours = phaseRows.reduce(function (sum, r) { return sum + r.hours; }, 0);
        var phaseDoneHours = phaseDone.reduce(function (sum, r) { return sum + r.hours; }, 0);
        var meter = block.querySelector('[data-dash-meter]');
        if (meter) meter.style.width = (phaseHours ? (phaseDoneHours / phaseHours) * 100 : 0) + '%';
        var label = block.querySelector('[data-dash-label]');
        if (label) label.textContent = phaseDone.length + ' of ' + phaseRows.length + (phaseRows.length === 1 ? ' module · ' : ' modules · ') + phaseDoneHours + ' of ' + phaseHours + ' h';
      });

      setText('[data-topbar-progress]', done.length + ' / ' + all.length);

      var cta = document.querySelector('[data-continue]');
      if (cta) {
        var label = cta.querySelector('[data-continue-label]');
        var nextTitle = next ? next.el.querySelector('h3').textContent.trim() : '';
        setText('[data-continue-title]', next
          ? 'Module ' + next.id + ' — ' + nextTitle
          : 'All modules complete — rehearse the capstone demo');
        if (next) {
          var link = next.el.querySelector('h3 a');
          if (link) cta.setAttribute('href', link.getAttribute('href'));
          if (label) label.textContent = (done.length ? 'Continue with Module ' : 'Start Module ') + next.id + ': ' + nextTitle;
        } else {
          cta.setAttribute('href', '#lessons');
          if (label) label.textContent = 'All modules complete — rehearse the capstone demo';
        }
      }

      var start = document.querySelector('[data-start-link]');
      if (start) {
        if (next) {
          var startLink = next.el.querySelector('h3 a');
          if (startLink) start.setAttribute('href', startLink.getAttribute('href'));
          setText('[data-start-label]', done.length ? 'Continue Module ' + next.id : 'Start Module 01');
        } else {
          start.setAttribute('href', '#lessons');
          setText('[data-start-label]', 'Review the capstone');
        }
      }

      var storageWarning = document.querySelector('[data-storage-warning]');
      if (storageWarning) storageWarning.hidden = storageOk;

      var fileWarning = document.querySelector('[data-file-warning]');
      if (fileWarning) fileWarning.hidden = window.location.protocol !== 'file:';
    }

    render();

    window.addEventListener('storage', function (event) {
      if (event.key && event.key.indexOf(LESSON_PREFIX) === 0) render();
    });

    wireIndexActions();
  }

  /* ---------- export / import / reset ----------------------------------- */

  function exportProgress() {
    var lessons = {};
    Array.prototype.forEach.call(document.querySelectorAll('.lesson-card[data-lesson-id]'), function (card) {
      var id = pad(card.getAttribute('data-lesson-id'));
      lessons[id] = readLesson(id);
    });
    var payload = {
      format: EXPORT_FORMAT,
      version: 1,
      exportedAt: new Date().toISOString(),
      lessons: lessons
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'ai-analyst-progress.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast('Progress exported');
  }

  function importProgress(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result));
        if (data.format !== EXPORT_FORMAT || !data.lessons || typeof data.lessons !== 'object') {
          throw new Error('wrong format');
        }
        Object.keys(data.lessons).forEach(function (id) {
          var value = data.lessons[id];
          if (!value || typeof value !== 'object') return;
          writeLesson(pad(id), {
            completed: !!value.completed,
            completedAt: typeof value.completedAt === 'string' ? value.completedAt : null,
            note: typeof value.note === 'string' ? value.note : ''
          });
        });
        toast('Progress imported');
        window.setTimeout(function () { window.location.reload(); }, 500);
      } catch (err) {
        window.alert('That file is not a From Opportunity to Pilot progress export.');
      }
    };
    reader.readAsText(file);
  }

  function resetProgress() {
    if (!window.confirm('Reset all module progress in this browser? This cannot be undone.')) return;
    removeAllLessons();
    window.location.reload();
  }

  function wireIndexActions() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-export-progress]'), function (btn) {
      btn.addEventListener('click', exportProgress);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-import-progress]'), function (input) {
      input.addEventListener('change', function () {
        importProgress(input.files && input.files[0]);
        input.value = '';
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-reset-progress]'), function (btn) {
      btn.addEventListener('click', resetProgress);
    });
  }

  /* ---------- copy prompts ----------------------------------------------- */

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('[data-copy]') : null;
    if (!button) return;
    var container = button.closest('.prompt-card') || button.closest('.codeblock') || button.parentElement;
    var pre = container ? container.querySelector('pre') : null;
    if (!pre) return;
    var label = button.textContent;
    copyText(pre.innerText).then(function (ok) {
      button.textContent = ok ? 'Copied' : 'Select & copy';
      if (!ok) {
        var range = document.createRange();
        range.selectNodeContents(pre);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      window.setTimeout(function () { button.textContent = label; }, 1700);
    });
  });

  /* ---------- table of contents highlight ------------------------------- */

  function mountToc() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
    if (!links.length) return;
    var sections = links.map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    }).filter(Boolean);
    if (!sections.length) return;

    function highlight() {
      var current = null;
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= 140) current = section.id;
      });
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = sections[sections.length - 1].id;
      links.forEach(function (link) {
        link.classList.toggle('is-current', link.getAttribute('href') === '#' + current);
      });
    }

    var throttled = debounce(highlight, 80);
    window.addEventListener('scroll', throttled, { passive: true });
    window.addEventListener('resize', throttled);
    highlight();
  }

  /* ---------- boot ------------------------------------------------------- */

  document.addEventListener('DOMContentLoaded', function () {
    mountToc();
    if (document.querySelector('.lesson-card[data-lesson-id]')) mountIndex();
    if (!storageOk) {
      Array.prototype.forEach.call(document.querySelectorAll('[data-storage-warning]'), function (el) {
        el.hidden = false;
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-file-warning]'), function (el) {
      el.hidden = window.location.protocol !== 'file:';
    });
  });

  /* Public API — lesson pages call mountLesson in an inline script. */
  window.AnalystProgress = {
    version: 1,
    mountLesson: mountLesson,
    mountIndex: mountIndex,
    exportProgress: exportProgress,
    importProgress: importProgress,
    readLesson: readLesson
  };
})();
