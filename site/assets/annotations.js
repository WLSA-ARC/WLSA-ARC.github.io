(() => {
  'use strict';
  const endpoint = document.querySelector('meta[name="arc-annotation-api"]')?.content;
  if (!endpoint) return;

  const byId = id => document.getElementById(id);
  const content = byId('markdownContent');
  const title = byId('markdownTitle');
  const dialog = byId('annotationDialog');
  const dialogTitle = byId('annotationTitle');
  const navigation = byId('annotationNavigation');
  const navButton = byId('openAnnotations');
  const rail = byId('annotationRail');
  const railTrack = byId('annotationRailTrack');
  const railStops = byId('annotationRailStops');
  const railProgress = byId('annotationRailProgress');
  const form = byId('annotationForm');
  const cancel = byId('cancelAnnotation');
  const submit = byId('publishAnnotation');
  const detail = byId('annotationDetail');
  const status = byId('annotationStatus');
  const listStatus = byId('annotationListStatus');
  const list = byId('annotationList');
  const older = byId('olderAnnotations');
  const retry = byId('retryAnnotations');
  const pen = byId('annotateSelection');
  const sections = new Map();
  const notes = new Map();
  const dateFormat = new Intl.DateTimeFormat('zh-CN', {dateStyle: 'medium', timeStyle: 'short'});
  const highlights = CSS.highlights;
  const textRuns = [];
  let entries = [];
  let fallbackTargets = new Set();
  let keyboardEntry;
  let articleText = '';
  let documentId;
  let cursor = null;
  let fetched = false;
  let loading = false;
  let posting = false;
  let selectionFrame = 0;
  let selectionPointer = null;
  let pendingPointer = null;
  let railFrame = 0;
  let railLayoutChanged = false;
  let activeRailNote = null;
  let selectedRange;
  let quoteDraft;
  let pendingPost;
  let composerBlock;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function indexArticle() {
    const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.length) continue;
      textRuns.push({node, start: articleText.length, end: articleText.length + node.length});
      articleText += node.data;
    }
  }

  function rangeFor(anchor) {
    const {quote, prefix, suffix} = anchor;
    let {start} = anchor;
    const contextMatches = index => articleText.slice(Math.max(0, index - prefix.length), index) === prefix &&
      articleText.slice(index + quote.length, index + quote.length + suffix.length) === suffix;

    if (!articleText.startsWith(quote, start) || !contextMatches(start)) {
      const first = articleText.indexOf(quote);
      if (first < 0) return null;
      start = first;
      if (articleText.indexOf(quote, first + 1) >= 0) {
        let match = -1;
        for (let index = first; index >= 0; index = articleText.indexOf(quote, index + 1)) {
          if (!contextMatches(index)) continue;
          if (match >= 0) return null;
          match = index;
        }
        if (match < 0) return null;
        start = match;
      }
    }

    const end = start + quote.length;
    const first = textRuns.find(run => run.end > start);
    const last = textRuns.find(run => run.end >= end);
    if (!first || !last) return null;
    const range = new Range();
    range.setStart(first.node, start - first.start);
    range.setEnd(last.node, end - last.start);
    return range;
  }

  function showDialog(view, label) {
    for (const section of [navigation, detail]) section.hidden = section !== view;
    dialogTitle.textContent = label;
    if (!dialog.open) dialog.showModal();
  }

  function drawSelectionPen() {
    selectionFrame = 0;
    pen.hidden = true;
    const selection = window.getSelection();
    if (!documentId || !form.hidden || !selection?.rangeCount || selection.isCollapsed || dialog.open) {
      selectionPointer = pendingPointer = null;
      return;
    }
    const range = selection.getRangeAt(0);
    if (!content.contains(range.startContainer) || !content.contains(range.endContainer) || !range.toString().trim()) return;
    const rects = [...range.getClientRects()].filter(box => box.width && box.height && box.bottom > 0 && box.top < innerHeight);
    if (!rects.length) return;
    const lineAt = point => point && rects.find(box => point.x >= box.left && point.x <= box.right &&
      point.y >= box.top && point.y <= box.bottom);
    if (lineAt(pendingPointer)) selectionPointer = pendingPointer;
    pendingPointer = null;
    const mouseLine = lineAt(selectionPointer);
    let x, y;
    if (mouseLine) {
      x = selectionPointer.x;
      y = mouseLine.top + mouseLine.height / 2;
    } else {
      const caret = range.cloneRange();
      caret.setStart(selection.focusNode, selection.focusOffset);
      caret.collapse(true);
      const box = caret.getBoundingClientRect();
      const edge = box.height && box.bottom > 0 && box.top < innerHeight ? box : rects.at(-1);
      x = edge.right;
      y = edge.top + edge.height / 2;
    }
    selectedRange = range.cloneRange();
    pen.style.left = Math.max(8, Math.min(innerWidth - 46, x + 10)) + 'px';
    pen.style.top = Math.max(8, Math.min(innerHeight - 46, y - 19)) + 'px';
    pen.hidden = false;
  }

  function queuePen() {
    if (!selectionFrame) selectionFrame = requestAnimationFrame(drawSelectionPen);
  }

  function closeComposer() {
    form.hidden = true;
    content.after(form);
    const block = composerBlock;
    composerBlock = null;
    quoteDraft = null;
    if (block) {
      block.tabIndex = -1;
      block.focus({preventScroll: true});
      const bounds = block.getBoundingClientRect();
      if (bounds.bottom <= 100 || bounds.top >= innerHeight) block.scrollIntoView({block: 'center', behavior: 'instant'});
    }
  }

  cancel.addEventListener('click', () => { if (!posting) closeComposer(); });
  form.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || posting) return;
    event.preventDefault();
    closeComposer();
  });

  pen.addEventListener('pointerdown', event => event.preventDefault());
  pen.addEventListener('click', () => {
    if (!selectedRange || !form.hidden) return;
    const raw = selectedRange.toString();
    const quote = raw.trim();
    if (!quote) return;
    const preceding = new Range();
    preceding.selectNodeContents(content);
    preceding.setEnd(selectedRange.startContainer, selectedRange.startOffset);
    const start = preceding.toString().length + raw.indexOf(quote);
    let section = '';
    for (const [id, heading] of sections) {
      if (selectedRange.comparePoint(heading, 0) > 0) break;
      section = id;
    }
    const end = start + quote.length;
    quoteDraft = {section, anchor: {start, quote, prefix: articleText.slice(Math.max(0, start - 48), start),
      suffix: articleText.slice(end, end + 48)}};
    let block = selectedRange.endContainer;
    if (block === content) block = content.childNodes[Math.max(0, selectedRange.endOffset - 1)];
    while (block && block.parentNode !== content) block = block.parentNode;
    composerBlock = block?.nodeType === Node.ELEMENT_NODE ? block : block?.previousElementSibling;
    if (!composerBlock) composerBlock = content.firstElementChild;
    if (!composerBlock) return;
    byId('annotationQuote').textContent = quote;
    submit.disabled = quote.length > 1000 || posting;
    status.textContent = quote.length > 1000 ? '请缩短选区至 1000 个字符以内。' : '';
    pen.hidden = true;
    window.getSelection().removeAllRanges();
    byId('annotationFeedback').textContent = '';
    composerBlock.after(form);
    form.hidden = false;
    form.elements.body.focus({preventScroll: true});
    form.elements.body.scrollIntoView({block: 'nearest', behavior: 'instant'});
  });
  document.addEventListener('selectionchange', queuePen);
  function followPointer(event) {
    if (event.pointerType !== 'mouse' || pen.contains(event.target) || !content.contains(event.target) ||
        window.getSelection()?.isCollapsed !== false) return;
    pendingPointer = {x: event.clientX, y: event.clientY};
    queuePen();
  }
  content.addEventListener('pointermove', followPointer, {passive: true});
  content.addEventListener('pointerup', followPointer);
  document.addEventListener('keyup', event => {
    if (!event.shiftKey || !event.key.startsWith('Arrow')) return;
    selectionPointer = pendingPointer = null;
    queuePen();
  });
  window.addEventListener('scroll', queuePen, {passive: true});
  window.addEventListener('resize', queuePen);
  byId('closeAnnotations').addEventListener('click', () => dialog.close());

  function showNotes(matches) {
    const rows = matches.map(({note}) => {
      const row = element('li', '');
      if (note.anchor) row.append(element('blockquote', note.anchor.quote, 'annotation-quote'));
      const meta = element('div', '', 'annotation-meta');
      const date = new Date(note.created_at);
      const time = element('time', dateFormat.format(date));
      time.dateTime = date.toISOString();
      meta.append(element('strong', note.name || '匿名'), time);
      row.append(meta, element('p', note.body, 'annotation-text'));
      return row;
    });
    const comments = element('ul', '');
    comments.append(...rows);
    detail.replaceChildren(comments);
    showDialog(detail, '原文批注');
  }

  function jump(entry) {
    if (dialog.open) dialog.close();
    keyboardEntry = entry;
    entry.target.tabIndex = -1;
    entry.target.focus({preventScroll: true});
    const rect = (entry.range || entry.target).getBoundingClientRect();
    window.scrollBy({top: rect.top - Math.max(100, innerHeight * 0.3), behavior: 'instant'});
    if (highlights && entry.range) {
      const active = new Highlight(entry.range);
      active.priority = 1;
      highlights.set('arc-annotation-active', active);
      window.setTimeout(() => {
        if (highlights.get('arc-annotation-active') === active) highlights.delete('arc-annotation-active');
      }, 1500);
    }
  }

  function entryLabel(entry) {
    const quote = entry.note.anchor?.quote.trim().replace(/\s+/g, ' ');
    const location = quote || entry.fallback.textContent.trim();
    return location.length > 72 ? location.slice(0, 72) + '…' : location;
  }

  function setActiveRailNote(noteId) {
    activeRailNote = noteId;
    for (const stop of railStops.children) {
      if (Number(stop.dataset.noteId) === activeRailNote) stop.setAttribute('aria-current', 'location');
      else stop.removeAttribute('aria-current');
    }
  }

  function updateRail() {
    railFrame = 0;
    const article = content.getBoundingClientRect();
    const percent = y => Math.max(0, Math.min(100, 100 * (y - article.top) / Math.max(1, article.height)));
    railProgress.style.setProperty('--rail-progress', percent(Math.max(100, innerHeight * 0.3)) + '%');
    if (!railLayoutChanged) return;
    railLayoutChanged = false;
    if (!railTrack.clientHeight) return;

    const stops = entries.map(entry => ({entry, position: percent((entry.range || entry.target).getBoundingClientRect().top)}))
      .sort((a, b) => a.position - b.position);
    const distance = 100 * 21 / railTrack.clientHeight;
    const groups = [];
    for (const stop of stops) {
      const group = groups.at(-1);
      if (group && stop.position - group[0].position < distance) group.push(stop);
      else groups.push([stop]);
    }
    railStops.replaceChildren(...groups.map(group => {
      const {entry, position} = group[0];
      const button = element('button', '', 'annotation-rail-stop');
      button.type = 'button';
      button.dataset.noteId = entry.note.id;
      button.style.setProperty('--rail-stop', position + '%');
      const labelText = group.length > 1 ? `${entryLabel(entry)}（附近 ${group.length} 条批注）` : entryLabel(entry);
      button.setAttribute('aria-label', '跳到批注：' + labelText);
      const label = element('span', entry.note.body, 'annotation-rail-label');
      label.id = 'annotation-rail-label-' + entry.note.id;
      button.setAttribute('aria-describedby', label.id);
      label.addEventListener('click', event => event.stopPropagation());
      button.append(label);
      button.addEventListener('click', () => {
        setActiveRailNote(entry.note.id);
        jump(entry);
      });
      return button;
    }));
    setActiveRailNote(activeRailNote);
  }

  function queueRail(layoutChanged = false) {
    railLayoutChanged ||= layoutChanged;
    if (!railFrame) railFrame = requestAnimationFrame(updateRail);
  }

  function drawNotes() {
    for (const target of fallbackTargets) target.classList.remove('annotation-legacy-mark');
    fallbackTargets = new Set();
    const ranges = [];
    entries = [...notes.values()].sort((a, b) => b.id - a.id).map(note => {
      const range = note.anchor ? rangeFor(note.anchor) : null;
      const fallback = sections.get(note.section) || title;
      const parent = range?.startContainer.parentElement;
      const target = parent?.closest('p,h1,h2,h3,h4,h5,h6,li,td,th,pre') || parent || fallback;
      if (range && highlights) ranges.push(range);
      else fallbackTargets.add(target);
      return {note, range, target, fallback};
    });
    for (const target of fallbackTargets) target.classList.add('annotation-legacy-mark');
    if (highlights) highlights.set('arc-annotation', new Highlight(...ranges));

    list.replaceChildren(...entries.map(entry => {
      const row = element('li', '');
      const button = element('button', entryLabel(entry));
      button.type = 'button';
      button.addEventListener('click', () => jump(entry));
      row.append(button);
      return row;
    }));
    queueRail(true);
    listStatus.textContent = entries.length || !fetched ? '' : '还没有批注。';
  }

  function matchesAt(event) {
    return entries.filter(entry => {
      if (!entry.range || !highlights) return entry.target.contains(event.target);
      if (!content.contains(event.target) || !entry.range.intersectsNode(event.target)) return false;
      return [...entry.range.getClientRects()].some(rect => event.clientX >= rect.left &&
        event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom + 5);
    });
  }

  function readMark(event) {
    if (form.contains(event.target) || !window.getSelection()?.isCollapsed || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const matches = matchesAt(event);
    if (!matches.length) return;
    event.preventDefault();
    showNotes(matches);
  }
  content.addEventListener('click', readMark);
  title.addEventListener('click', readMark);
  content.addEventListener('pointermove', event => {
    content.classList.toggle('annotation-over-text', event.pointerType === 'mouse' && matchesAt(event).length > 0);
  });
  content.addEventListener('pointerleave', () => content.classList.remove('annotation-over-text'));
  for (const target of [content, title]) {
    target.addEventListener('keydown', event => {
      if (event.key !== 'Enter' || keyboardEntry?.target !== event.target) return;
      event.preventDefault();
      showNotes([keyboardEntry]);
    });
  }

  async function request(options = {}, before = null) {
    const url = new URL(endpoint);
    url.searchParams.set('document', documentId);
    if (before !== null) url.searchParams.set('before', before);
    const response = await fetch(url, {...options, signal: AbortSignal.timeout(12000)});
    if (!response.ok) {
      const messages = {400: '请检查选区和批注内容。', 409: '请重新发布这条批注。', 429: '发布太频繁，请几分钟后再试。'};
      throw new Error(messages[response.status] || '批注服务暂不可用，请稍后重试。');
    }
    return response.json();
  }

  async function load(before = null, quiet = false) {
    if (loading) return;
    loading = true;
    if (!quiet) {
      retry.hidden = true;
      older.disabled = true;
      listStatus.textContent = '正在加载批注…';
    }
    try {
      const result = await request({}, before);
      const previousSize = notes.size;
      for (const note of result.annotations) notes.set(note.id, note);
      if (!quiet || (cursor === null && notes.size === result.annotations.length)) cursor = result.next;
      older.hidden = cursor === null;
      if (!quiet || notes.size !== previousSize) drawNotes();
      fetched = true;
      if (!notes.size) listStatus.textContent = '还没有批注。';
    } catch {
      if (!quiet) {
        listStatus.textContent = '暂时无法加载批注。';
        retry.hidden = false;
        retry.onclick = () => load(before);
      }
    } finally {
      loading = false;
      older.disabled = false;
    }
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (posting || !quoteDraft || quoteDraft.anchor.quote.length > 1000) return;
    const fields = new FormData(form);
    const body = fields.get('body').trim();
    if (!body) {
      status.textContent = '请输入批注内容。';
      return;
    }
    const data = {body, name: fields.get('nickname').trim(), ...quoteDraft};
    const signature = JSON.stringify(data);
    if (pendingPost?.signature !== signature) pendingPost = {signature, requestId: crypto.randomUUID()};
    posting = submit.disabled = cancel.disabled = true;
    status.textContent = '正在发布…';
    try {
      const note = await request({method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...data, requestId: pendingPost.requestId})});
      notes.set(note.id, note);
      if (form.elements.body.value.trim() === body) form.elements.body.value = '';
      pendingPost = undefined;
      closeComposer();
      drawNotes();
      byId('annotationFeedback').textContent = '批注已公开发布。';
    } catch (error) {
      status.textContent = error.name === 'Error' ? error.message : '发布暂未确认，请重试。';
    } finally {
      posting = false;
      cancel.disabled = false;
      submit.disabled = Boolean(quoteDraft && quoteDraft.anchor.quote.length > 1000);
    }
  });

  navButton.addEventListener('click', () => {
    showDialog(navigation, '批注导航');
    if (!fetched && !loading) load();
  });
  document.addEventListener('pointerdown', event => {
    if (activeRailNote !== null && !rail.contains(event.target)) setActiveRailNote(null);
  });
  older.addEventListener('click', () => load(cursor));
  content.addEventListener('arc:markdown-ready', event => {
    documentId = event.detail.id;
    indexArticle();
    for (const heading of content.querySelectorAll('h1[id],h2[id],h3[id],h4[id],h5[id],h6[id]')) {
      if (heading.id.length <= 512) sections.set(heading.id, heading);
    }
    rail.hidden = false;
    queueRail(true);
    window.addEventListener('scroll', () => queueRail(), {passive: true});
    window.addEventListener('resize', () => queueRail(true));
    new ResizeObserver(() => queueRail(true)).observe(content);
    load();
    const refresh = () => {
      if (!document.hidden && !posting) load(null, fetched);
    };
    window.setInterval(refresh, 45_000);
    document.addEventListener('visibilitychange', refresh);
  }, {once: true});
})();
