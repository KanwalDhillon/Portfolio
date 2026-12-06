'use strict';
(() => {
  const projects = window.portfolioProjects;
  const dialog = document.getElementById('case-dialog');
  const content = document.getElementById('case-content');
  const toast = document.getElementById('toast');
  const email = 'kanwaldhillon0267@gmail.com';
  const noteLabels = { role:'My contribution', decisions:'My design decisions', process:'My process', outcome:'My outcome', reflection:'My reflection' };
  const drafts = {};
  let currentProject = null;
  let lastTrigger = null;
  let toastTimer;

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const projectFromHash = hash => projects.find(project => hash === '#project/' + project.id);
  const projectById = id => projects.find(project => project.id === id);
  const notesKey = id => 'kanwal-portfolio-notes-v1-' + id;
  function readNotes(id) {
    if (drafts[id]) return drafts[id];
    let notes = {};
    try {
      const stored = JSON.parse(localStorage.getItem(notesKey(id)) || '{}');
      if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
        for (const key of Object.keys(noteLabels)) if (typeof stored[key] === 'string') notes[key] = stored[key];
      }
    } catch { /* Missing, blocked, or invalid storage leaves the case study usable. */ }
    drafts[id] = notes;
    return notes;
  }
  function notify(message) {
    (dialog.open ? dialog : document.body).appendChild(toast);
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 3500);
  }
  function noteFields(project) {
    const notes = readNotes(project.id);
    return Object.entries(noteLabels).map(([key,label]) => `<div class="notes-field"><label for="note-${key}">${label}</label><small id="prompt-${key}">${escapeHTML(project.prompts[key])}</small><textarea id="note-${key}" name="${key}" aria-describedby="prompt-${key}" placeholder="Write only what you actually did or observed.">${escapeHTML(notes[key] || '')}</textarea></div>`).join('');
  }
  function caseHTML(project) {
    const sections = ['Problem','Contribution','Decisions','Process','Screens','Outcome'];
    return `<div class="case-hero"><p class="eyebrow">${escapeHTML(project.course)}</p><h2 id="case-title">${escapeHTML(project.title)}</h2><p class="case-subtitle">${escapeHTML(project.subtitle)}</p><div class="case-meta"><div><span>CONTEXT</span><p>${escapeHTML(project.context)}</p></div><div><span>MY CONTRIBUTION</span><p>${escapeHTML(project.role)}</p></div><div><span>TOOLS / PLATFORM</span><p>${escapeHTML(project.tools)}</p></div></div></div>
    <nav class="case-nav" aria-label="Case study sections">${sections.map(label=>`<a href="#study-${label.toLowerCase()}" data-study-section="study-${label.toLowerCase()}">${label}</a>`).join('')}</nav>
    <div class="case-body">
      <section class="study-section" id="study-problem"><h3><span>01</span> The problem</h3><p class="evidence-label">${escapeHTML(project.problemLabel)}</p><p>${escapeHTML(project.problem)}</p></section>
      <section class="study-section" id="study-contribution"><h3><span>02</span> My contribution</h3><p>${escapeHTML(project.role)}</p><div class="role-note"><strong>Scope of this case study</strong>${escapeHTML(project.roleNote)}</div></section>
      <section class="study-section" id="study-decisions"><h3><span>03</span> Decisions &amp; observations</h3><p>Documented system decisions and visible interface choices are described below. The prompts invite my own reasoning where it hasn't been recorded yet.</p><div class="study-grid">${project.decisions.map(item=>`<div class="study-tile"><h4>${escapeHTML(item.title)}</h4><p>${escapeHTML(item.text)}</p><p class="reflection"><strong>My reflection to add:</strong> ${escapeHTML(item.prompt)}</p></div>`).join('')}</div></section>
      <section class="study-section" id="study-process"><h3><span>04</span> The process</h3><p class="evidence-label">${escapeHTML(project.processLabel)}</p><ol class="process-list">${project.process.map(step=>`<li><div><strong>${escapeHTML(step.title)}</strong><p>${escapeHTML(step.text)}</p></div></li>`).join('')}</ol></section>
      <section class="study-section" id="study-screens"><h3><span>05</span> Explore the screen</h3><p>Choose a focus to read the interface, or expand the original screen for a closer look.</p><div class="screen-explorer" id="screen-explorer"><div class="screen-stage"><img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.imageAlt)}" width="1920" height="1200"><button type="button" id="expand-screen" aria-expanded="false">Expand original screen ↗</button><p class="screen-caption">${escapeHTML(project.imageCaption)}</p></div><div class="screen-choices" role="group" aria-label="Screen observation focus">${project.observations.map((observation,index)=>`<button type="button" class="screen-choice" data-observation="${index}" aria-pressed="${index===0}"><span aria-hidden="true">0${index+1}</span>${escapeHTML(observation.label)}</button>`).join('')}<p id="screen-description" class="screen-description" aria-live="polite">${escapeHTML(project.observations[0].text)}</p></div></div></section>
      <section class="study-section" id="study-outcome"><h3><span>06</span> Outcome &amp; next step</h3><p>${escapeHTML(project.outcome)}</p><p class="notice">${escapeHTML(project.limitation)}</p><div class="role-note"><strong>What I could explore next</strong>${escapeHTML(project.next)}</div><details class="source-details"><summary>What this study is based on</summary><p>${escapeHTML(project.sources)}</p></details>
      <details class="notes-panel"><summary>Make this story mine — add my case-study notes</summary><p>Use these prompts to record your actual contribution, decisions, and learning. Notes saved here stay in this browser and are not published to the website. Download a copy to keep or use when updating your portfolio.</p><form id="notes-form"><div class="notes-fields">${noteFields(project)}</div><div class="notes-actions"><button type="submit" class="button dark">Save notes in this browser</button><button type="button" id="download-notes" class="button light">Download case-study draft <span aria-hidden="true">↓</span></button></div><p class="notes-status" id="notes-status" role="status">${Object.values(readNotes(project.id)).some(Boolean)?'Your previously entered notes are loaded.':'Your own project details can go here. Empty fields remain clearly marked in the downloaded draft.'}</p></form></details></section>
    </div>`;
  }
  function openProject(project) {
    currentProject = project;
    content.innerHTML = caseHTML(project);
    document.getElementById('case-position').textContent = `PROJECT ${project.number} / ${String(projects.length).padStart(2,'0')}`;
    document.getElementById('previous-project').hidden = projects.indexOf(project) === 0;
    document.getElementById('next-project').hidden = projects.indexOf(project) === projects.length - 1;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');
    dialog.scrollTop = 0;
    document.getElementById('close-case-icon').focus({preventScroll:true});
  }
  function route() {
    const project = projectFromHash(location.hash);
    if (project) openProject(project);
    else if (dialog.open) dialog.close();
  }
  function closeProject() {
    history.replaceState(null, '', location.pathname + location.search + '#work');
    if (dialog.open) dialog.close();
  }
  function collectNotes() {
    const values = {};
    for (const key of Object.keys(noteLabels)) values[key] = document.getElementById('note-' + key).value;
    drafts[currentProject.id] = values;
    return values;
  }
  function exportDraft(project, notes) {
    const note = key => notes[key]?.trim() || '[Add my actual details here.]';
    return `# ${project.title}\n\n${project.course}\n\n## Problem\n\n${project.problem}\n\n## My contribution\n\nDocumented context: ${project.role}\n\n${note('role')}\n\n## Design decisions\n\n${note('decisions')}\n\n## My process\n\n${note('process')}\n\n## Original screen\n\n${project.imageCaption}\n\n## Outcome\n\nAvailable evidence: ${project.outcome}\n\n${note('outcome')}\n\n## Reflection\n\n${note('reflection')}\n\n## Proposed next step\n\n${project.next}\n\n## Evidence and limits\n\n${project.sources}\n\n${project.limitation}\n\nPersonal notes are a draft and should be checked for accuracy before publishing.\n`;
  }

  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed',String(item === button)));
    let count = 0;
    document.querySelectorAll('.project-card').forEach(card => {card.hidden = filter !== 'all' && card.dataset.type !== filter; if (!card.hidden) count++;});
    document.getElementById('project-count').textContent = `Showing ${count} project${count === 1 ? '' : 's'}`;
  }));
  document.querySelectorAll('[data-project]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    const project = projectById(link.dataset.project);
    if (!project) return;
    lastTrigger = link;
    if (location.hash === '#project/' + project.id) openProject(project);
    else location.hash = 'project/' + project.id;
  }));
  document.getElementById('close-case').addEventListener('click', event => {event.preventDefault(); closeProject();});
  document.getElementById('close-case-icon').addEventListener('click', closeProject);
  dialog.addEventListener('cancel', event => {event.preventDefault(); closeProject();});
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    document.body.appendChild(toast);
    if (projectFromHash(location.hash)) history.replaceState(null, '', location.pathname + location.search + '#work');
    (lastTrigger || document.querySelector('[data-project]'))?.focus({preventScroll:true});
  });
  document.getElementById('previous-project').addEventListener('click', () => {
    const project = projects[projects.indexOf(currentProject) - 1];
    if (project) location.hash = 'project/' + project.id;
  });
  document.getElementById('next-project').addEventListener('click', () => {
    const project = projects[projects.indexOf(currentProject) + 1];
    if (project) location.hash = 'project/' + project.id;
  });
  content.addEventListener('click', event => {
    const sectionLink = event.target.closest('[data-study-section]');
    if (sectionLink) {event.preventDefault(); document.getElementById(sectionLink.dataset.studySection)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});return;}
    const observation = event.target.closest('[data-observation]');
    if (observation) {
      content.querySelectorAll('[data-observation]').forEach(button => button.setAttribute('aria-pressed',String(button === observation)));
      document.getElementById('screen-description').textContent = currentProject.observations[Number(observation.dataset.observation)].text;
    }
    if (event.target.closest('#expand-screen')) {
      const expanded = document.getElementById('screen-explorer').classList.toggle('full-screen-view');
      const button = document.getElementById('expand-screen');
      button.setAttribute('aria-expanded',String(expanded));
      button.textContent = expanded ? 'Return to compact view ↙' : 'Expand original screen ↗';
    }
    if (event.target.closest('#download-notes')) {
      const notes = collectNotes();
      const blob = new Blob([exportDraft(currentProject,notes)],{type:'text/markdown;charset=utf-8'});
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;link.download = currentProject.id + '-case-study-draft.md';
      document.body.appendChild(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      document.getElementById('notes-status').textContent = 'Case-study draft downloaded. Check your personal notes before using it in an application.';
    }
  });
  content.addEventListener('input', event => {
    if (event.target.matches('#notes-form textarea')) {
      collectNotes();
      document.getElementById('notes-status').textContent = 'Draft changed. Save in this browser or download a copy to keep your notes.';
    }
  });
  content.addEventListener('submit', event => {
    if (event.target.id !== 'notes-form') return;
    event.preventDefault();
    const notes = collectNotes();
    try {
      localStorage.setItem(notesKey(currentProject.id),JSON.stringify(notes));
      document.getElementById('notes-status').textContent = 'Saved in this browser. These notes are not published to the site; download a copy to keep them elsewhere.';
    } catch {
      document.getElementById('notes-status').textContent = 'This browser could not save your notes. They remain available in this session; download a copy to keep them.';
    }
  });
  document.getElementById('copy-email').addEventListener('click', async () => {
    try {await navigator.clipboard.writeText(email);notify('Email address copied.');}
    catch {window.prompt('Copy this email address:',email);}
  });
  window.addEventListener('hashchange',route);
  route();
  // Exposes pure helpers for validation without adding a browser dependency.
  window.portfolioUtilities = Object.freeze({escapeHTML,projectFromHash,exportDraft});
})();
