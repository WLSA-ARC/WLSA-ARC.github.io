(() => {
  'use strict';
  const endpoint = document.querySelector('meta[name="arc-annotation-api"]')?.content;
  if (!endpoint) return;

  const byId = id => document.getElementById(id);
  const content = byId('markdownContent');
  const panel = byId('annotationPanel');
  const dialog = byId('annotationDialog');
  const layout = panel.parentElement;
  const open = byId('openAnnotations');
  const close = byId('closeAnnotations');
  const form = byId('annotationForm');
  const section = byId('annotationSection');
  const status = byId('annotationStatus');
  const listStatus = byId('annotationListStatus');
  const list = byId('annotationList');
  const older = byId('olderAnnotations');
  const retry = byId('retryAnnotations');
  const narrow = matchMedia('(max-width: 960px)');
  const sections = new Map();
  const notes = new Map();
  const dateFormat = new Intl.DateTimeFormat('zh-CN', {dateStyle: 'medium', timeStyle: 'short'});
  let documentId;
  let cursor = null;
  let fetched = false;
  let posting = false;
  let draft;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function drawNotes() {
    const rows = [...notes.values()].sort((first, second) => second.id - first.id);
    list.replaceChildren(...rows.map(note => {
      const row = element('li', '');
      const meta = element('div', '', 'annotation-meta');
      const time = new Date(note.created_at);
      meta.append(element('strong', note.name || '匿名'), element('time', dateFormat.format(time)));
      meta.lastChild.dateTime = time.toISOString();
      row.append(meta);
      const heading = sections.get(note.section);
      if (heading) {
        const link = element('a', heading.label, 'annotation-section-link');
        link.href = '#' + encodeURIComponent(note.section);
        link.addEventListener('click', event => {
          event.preventDefault();
          if (dialog.open) dialog.close();
          history.replaceState(null, '', link.hash);
          heading.node.scrollIntoView({block: 'start'});
          heading.node.tabIndex = -1;
          heading.node.focus({preventScroll: true});
        });
        row.append(link);
      } else {
        row.append(element('span', note.section ? '原小节已调整' : '整篇笔记', 'annotation-section-link'));
      }
      row.append(element('p', note.body, 'annotation-text'));
      return row;
    }));
    listStatus.textContent = rows.length || !fetched ? '' : '还没有注释。';
  }

  async function request(options = {}, before = null) {
    const url = new URL(endpoint);
    url.searchParams.set('document', documentId);
    if (before !== null) url.searchParams.set('before', before);
    const response = await fetch(url, {...options, signal: AbortSignal.timeout(12000)});
    const result = await response.json();
    if (!response.ok) {
      const messages = {400: '请检查小节和注释内容。', 409: '请重新发布这条注释。', 429: '发布太频繁，请几分钟后再试。'};
      throw new Error(messages[response.status] || '注释服务暂不可用，请稍后重试。');
    }
    return result;
  }

  async function load(before = null) {
    retry.hidden = true;
    older.disabled = true;
    listStatus.textContent = '正在加载注释…';
    try {
      const result = await request({}, before);
      for (const note of result.annotations) notes.set(note.id, note);
      cursor = result.next;
      older.hidden = cursor === null;
      fetched = true;
      drawNotes();
    } catch {
      listStatus.textContent = '暂时无法加载注释。';
      retry.hidden = false;
      retry.onclick = () => load(before);
    } finally {
      older.disabled = false;
    }
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (posting) return;
    const fields = new FormData(form);
    const body = fields.get('body').trim();
    if (!body) {
      status.textContent = '请输入注释内容。';
      return;
    }
    const data = {body, name: fields.get('nickname').trim(), section: section.value};
    const signature = JSON.stringify(data);
    if (draft?.signature !== signature) draft = {signature, requestId: crypto.randomUUID()};
    const submit = form.querySelector('button[type="submit"]');
    posting = submit.disabled = true;
    status.textContent = '正在发布…';
    try {
      const note = await request({method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...data, requestId: draft.requestId})});
      notes.set(note.id, note);
      if (form.elements.body.value.trim() === body) form.elements.body.value = '';
      draft = undefined;
      drawNotes();
      status.textContent = '注释已公开发布。';
    } catch (error) {
      status.textContent = error.name === 'Error' ? error.message : '发布暂未确认，请重试。';
    } finally {
      posting = submit.disabled = false;
    }
  });

  open.addEventListener('click', () => {
    if (!narrow.matches || dialog.open) return;
    dialog.append(panel);
    dialog.showModal();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    layout.append(panel);
  });
  narrow.addEventListener('change', () => {
    if (!narrow.matches && dialog.open) dialog.close();
  });
  older.addEventListener('click', () => load(cursor));

  content.addEventListener('arc:markdown-ready', event => {
    documentId = event.detail.id;
    for (const heading of content.querySelectorAll('h1[id],h2[id],h3[id],h4[id],h5[id],h6[id]')) {
      if (heading.id.length > 512) continue;
      const label = heading.innerText.trim().replace(/\s+/g, ' ');
      if (!label) continue;
      sections.set(heading.id, {node: heading, label});
      section.add(new Option(label, heading.id));
    }
    layout.classList.add('has-annotations');
    panel.hidden = open.hidden = false;
    load();
  }, {once: true});
})();
