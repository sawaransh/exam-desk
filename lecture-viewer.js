const byId = id => document.getElementById(id);
const subject = document.body.dataset.subject;
const isErm = subject === 'erm';
const isCao = subject === 'cao';
const lectureName = subject ? subject + '-lectures' : 'lectures';
const key = studyProfile.prefix+'cognitive-exam-desk.' + lectureName + '.v1';
const lecturePage = lectureName + '.html';
const deckLabel = deck => deck.section || (isErm || isCao ? 'Unit ' : 'Lecture ') + deck.number;
const pageLabel = deck => (deck.section || deck.pageMode) ? 'Page' : 'Slide';
const pageCount = deck => `${deck.count} ${pageLabel(deck).toLowerCase()}s`;
const sourcePdf = byId('lecture-pdf');
const formulaButton = byId('lecture-formula-button');
const formulaSheets = new Map([...document.querySelectorAll('dialog[data-formula-deck]')]
  .map(sheet => [sheet.dataset.formulaDeck, sheet]));
formulaButton?.addEventListener('click', () => formulaSheets.get(position.deck?.id)?.showModal());
const position = {deck:null, slide:1};
const documents = new Map();
const image = byId('lecture-slide');
const scroller = byId('slides-viewport');
const transcript = byId('lecture-transcript');
const jump = byId('slide-number');
const picker = byId('lecture-picker');
const links = new Map();
const panel = byId('slide-panel');
const fullscreen = byId('slide-fullscreen');
const thumbnails = byId('lecture-thumbnails');
const thumbnailHome = thumbnails.parentElement;
const fullscreenWorkspace = panel.querySelector('.fullscreen-workspace');
const pagesToggle = byId('fullscreen-pages');
let railOpen = true;
let inlineSlides = false;
try { railOpen = localStorage.getItem('exam-desk.fullscreen-pages') !== 'closed'; } catch {}
function displayRail() {
  thumbnails.hidden = !railOpen;
  pagesToggle.setAttribute('aria-expanded',String(railOpen));
  pagesToggle.textContent = (railOpen ? 'Hide ' : 'Show ') + pageLabel(position.deck).toLowerCase() + 's';
  if (railOpen) {
    showThumbnails();
    markThumbnail();
  }
}
pagesToggle.addEventListener('click',()=>{
  railOpen = !railOpen;
  try { localStorage.setItem('exam-desk.fullscreen-pages',railOpen ? 'open' : 'closed'); } catch {}
  displayRail();
});
const deckPanel = byId('lecture-decks');
const browseDecks = byId('browse-decks');
const browseSlides = byId('browse-slides');
const normalSizes = image.sizes;
let thumbnailDeck;
let activeThumbnail;
let preloaded;
let expanded = false;
let previousScroll = 0;
let nativeFullscreenStarted = false;
let visits = {last:null, slides:{}};

try {
  const stored = JSON.parse(localStorage.getItem(key) || 'null');
  if (stored && stored.slides && typeof stored.slides === 'object') visits = stored;
} catch {
  // Navigation still works when browser storage is unavailable.
}

function slideLink(deck, slide) {
  return lecturePage + '?' + new URLSearchParams({deck:deck.id,slide});
}

function validSlide(value, deck) {
  const slide = Number(value);
  return Number.isInteger(slide) && slide >= 1 && slide <= deck.count ? slide : null;
}

function rememberSlide() {
  visits.last = position.deck.id;
  visits.slides[position.deck.id] = position.slide;
  links.get(position.deck.id).href = slideLink(position.deck,position.slide);
  try { localStorage.setItem(key,JSON.stringify(visits)); } catch {}
}

function slideAsset(deck,slide) {
  return `${deck.id}/${slide}.webp`;
}

function slideDrawing(deck,slide) {
  const figure = deck.figures?.[slide];
  return figure?.slide || figure?.diagram;
}

function setSlideImage(img,deck,slide) {
  if (deck.chapters) {
    img.removeAttribute('srcset');
    img.src = 'lectures/' + slideAsset(deck,slide);
    return;
  }
  const drawing = slideDrawing(deck,slide);
  if (drawing) {
    img.removeAttribute('srcset');
    img.src = drawing;
  } else {
    const asset = slideAsset(deck,slide);
    img.srcset = `slide-previews/screen/${asset} 840w, lectures/${asset} 1600w`;
    img.src = `lectures/${asset}`;
  }
}

const scrollButton = document.createElement('button');
scrollButton.type = 'button';
scrollButton.className = 'secondary';
scrollButton.textContent = 'Scroll slides';
scrollButton.setAttribute('aria-controls','slides-viewport');
byId('slide-fullscreen').before(scrollButton);
const pages = document.createElement('div');
pages.className = 'reader-pages';
scroller.append(pages);
let continuous = false;
let renderedDeck;
let scrollFrame;
try { continuous = localStorage.getItem('exam-desk.continuous-slides') === 'true'; } catch {}

function setReadingMode() {
  panel.classList.toggle('continuous-reader',continuous);
  scrollButton.setAttribute('aria-pressed',String(continuous));
  pages.hidden = !continuous;
  if (continuous && renderedDeck !== position.deck) {
    renderedDeck = position.deck;
    const fragment = document.createDocumentFragment();
    for (let n=1; n<=renderedDeck.count; n++) {
      const figure = document.createElement('figure');
      const label = document.createElement('figcaption');
      label.textContent = pageLabel(renderedDeck) + ' ' + n;
      const img = document.createElement('img');
      img.alt = label.textContent + ' · ' + renderedDeck.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.sizes = normalSizes;
      setSlideImage(img,renderedDeck,n);
      figure.append(label,img);
      fragment.append(figure);
    }
    pages.replaceChildren(fragment);
  }
}

function scrollToPage() {
  const figure = pages.children[position.slide-1];
  if (figure) scroller.scrollTop = figure.offsetTop - pages.offsetTop;
}

scrollButton.addEventListener('click',()=>{
  continuous = !continuous;
  try { localStorage.setItem('exam-desk.continuous-slides',String(continuous)); } catch {}
  setReadingMode();
  showSlide(position.slide);
});

scroller.addEventListener('scroll',()=>{
  if (!continuous || scrollFrame) return;
  scrollFrame = requestAnimationFrame(()=>{
    scrollFrame = 0;
    if (!continuous || !pages.children.length) return;
    const threshold = scroller.scrollTop + pages.offsetTop + Math.min(60,scroller.clientHeight/4);
    let n = 1;
    for (const item of pages.children) {
      if (item.offsetTop > threshold) break;
      n++;
    }
    const current = scroller.scrollHeight-scroller.clientHeight-scroller.scrollTop < 2 ? pages.children.length : Math.max(1,n-1);
    if (current !== position.slide) showSlide(current,true,true);
  });
});

const zoomSelect=byId('slide-zoom');
const customZoom=new Option();
customZoom.hidden=true;
zoomSelect.add(customZoom);
let magnification=1;
let pinch;
let safariScale=1;

// The single image is fitted to both axes. In continuous mode each page
// occupies a row, with a height limit in the desktop reader.
function showZoom() {
  const fit=zoomSelect.value==='fit';
  magnification=fit ? 1 : Number(zoomSelect.value)/100;
  image.classList.toggle('is-zoomed',!fit);
  image.sizes=fit && !inFullscreen() ? normalSizes : '1600px';
  pages.style.width=magnification*100+'%';
  pages.style.setProperty('--reader-scale',magnification);
  image.style.width=fit ? '' : magnification*100+'%';
  if (!fit && image.naturalWidth) {
    const style=getComputedStyle(scroller);
    const width=scroller.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
    const height=scroller.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);
    const fitted=Math.min(width,height*image.naturalWidth/image.naturalHeight,image.naturalWidth);
    image.style.width=fitted*magnification+'px';
    image.style.margin='auto';
  } else image.style.margin='';
}
image.addEventListener('load',()=>{if(!continuous) showZoom()});
new ResizeObserver(()=>{if(magnification>1) showZoom()}).observe(scroller);

function zoomAt(factor,x,y,oldX=x,oldY=y) {
  const percent=Math.max(100,Math.min(400,Math.round(100*magnification*factor)));
  const anchor=continuous ? (document.elementFromPoint(x,y)?.closest('.reader-pages figure') ||
    pages.children[position.slide-1]) : image;
  if (!anchor) return;
  const before=anchor.getBoundingClientRect();
  if (!before.width || !before.height) return;
  const value=percent===100?'fit':String(percent);
  if (![...zoomSelect.options].some(option=>option!==customZoom && option.value===value)) {
    customZoom.value=value;
    customZoom.text=percent+'%';
  }
  zoomSelect.value=value;
  zoomSelect.dispatchEvent(new Event('change'));
  const after=anchor.getBoundingClientRect();
  // Keep the point between the fingertips stationary as the page reflows.
  scroller.scrollBy({
    left:after.left+(oldX-before.left)*after.width/before.width-x,
    top:after.top+(oldY-before.top)*after.height/before.height-y,
    behavior:'instant'
  });
}

scroller.addEventListener('wheel',event=>{
  if (!event.ctrlKey || !event.cancelable) return;
  event.preventDefault();
  zoomAt(Math.exp(-event.deltaY*0.01),event.clientX,event.clientY);
},{passive:false});

function touchZoom(event) {
  if (event.touches.length!==2) {pinch=null;return;}
  if(event.cancelable) event.preventDefault();
  const [a,b]=event.touches;
  const distance=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
  const x=(a.clientX+b.clientX)/2, y=(a.clientY+b.clientY)/2;
  if (pinch && distance) zoomAt(distance/pinch.distance,x,y,pinch.x,pinch.y);
  pinch=distance ? {distance,x,y} : null;
}
for (const type of ['touchstart','touchmove','touchend','touchcancel']) {
  scroller.addEventListener(type,touchZoom,{passive:false});
}
// Safari trackpads send gesture events instead of ctrl-wheel.
for (const type of ['gesturestart','gesturechange','gestureend']) {
  scroller.addEventListener(type,event=>{
    event.preventDefault();
    if (!pinch && type==='gesturechange' && event.scale>0) {
      zoomAt(event.scale/safariScale,event.clientX,event.clientY);
    }
    safariScale=type==='gesturechange' ? event.scale : 1;
  },{passive:false});
}

function loadImage() {
  const {deck,slide} = position;
  byId('slide-error').hidden = true;
  image.hidden = false;
  image.alt = `${pageLabel(deck)} ${slide} of ${deck.count} from ${deck.title}`;
  setSlideImage(image,deck,slide);
  scroller.scrollTo(0,0);
}

function warmNextSlide() {
  const {deck,slide} = position;
  const connection = navigator.connection;
  if (slide >= deck.count || connection?.saveData || connection?.effectiveType?.includes('2g')) return;
  const folder = !deck.chapters && image.currentSrc.includes('/slide-previews/screen/') ? 'slide-previews/screen' : 'lectures';
  const url = new URL(slideDrawing(deck,slide+1) || `${folder}/${slideAsset(deck,slide+1)}`,location.href).href;
  if (preloaded?.src === url) return;
  preloaded = new Image();
  preloaded.fetchPriority = 'low';
  preloaded.src = url;
}

function markThumbnail() {
  activeThumbnail?.removeAttribute('aria-current');
  activeThumbnail = thumbnails.children[position.slide - 1];
  if (!activeThumbnail) return;
  activeThumbnail.setAttribute('aria-current','page');
  if (thumbnails.hidden) return;
  const item = activeThumbnail.getBoundingClientRect();
  const sidebar = thumbnails.getBoundingClientRect();
  if (item.top < sidebar.top) thumbnails.scrollTop -= sidebar.top - item.top;
  if (item.bottom > sidebar.bottom) thumbnails.scrollTop += item.bottom - sidebar.bottom;
}

function showThumbnails() {
  const {deck} = position;
  if (thumbnailDeck === deck) return;
  thumbnailDeck = deck;
  const fragment = document.createDocumentFragment();
  for (let slide=1; slide<=deck.count; slide++) {
    const link = document.createElement('a');
    link.href = slideLink(deck,slide);
    link.className = 'slide-thumbnail';
    const thumb = document.createElement('img');
    thumb.loading = 'lazy';
    thumb.decoding = 'async';
    thumb.alt = '';
    thumb.src = slideDrawing(deck,slide) || `slide-previews/thumb/${slideAsset(deck,slide)}`;
    const label = document.createElement('span');
    label.textContent = `${pageLabel(deck)} ${slide}`;
    link.append(thumb,label);
    link.addEventListener('click',event=>{
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showSlide(slide);
      if (!inFullscreen() && matchMedia('(max-width: 900px)').matches) panel.scrollIntoView({block:'start'});
    });
    fragment.append(link);
  }
  thumbnails.replaceChildren(fragment);
}

function setSlideSidebar(showSlides) {
  deckPanel.hidden = showSlides;
  thumbnails.hidden = !showSlides;
  browseDecks.setAttribute('aria-pressed',String(!showSlides));
  browseSlides.setAttribute('aria-pressed',String(showSlides));
  if (showSlides) {
    showThumbnails();
    markThumbnail();
  }
}

function inFullscreen() {
  return expanded || document.fullscreenElement === panel;
}

function syncFullscreen() {
  const active = inFullscreen();
  fullscreen.setAttribute('aria-pressed',String(active));
  fullscreen.textContent = active ? 'Exit full screen' : 'Full screen';
  showZoom();
}

function setExpanded(value) {
  if (expanded === value) return;
  if (value) previousScroll = window.scrollY;
  expanded = value;
  panel.classList.toggle('is-expanded',value);
  document.body.classList.toggle('slide-view-expanded',value);
  for (const element of document.querySelectorAll('body > .skip, body > .top, .lecture-layout > .sidebar, #lecture-viewer > :not(#slide-panel)')) {
    element.inert = value;
  }
  pagesToggle.hidden = !value;
  if (value) {
    inlineSlides = !thumbnails.hidden;
    fullscreenWorkspace.prepend(thumbnails);
    displayRail();
  } else {
    thumbnailHome.append(thumbnails);
    setSlideSidebar(inlineSlides);
  }
  syncFullscreen();
  if (!value) window.scrollTo({top:previousScroll,behavior:'instant'});
  fullscreen.focus({preventScroll:true});
}

function onFullscreenChange() {
  if (document.fullscreenElement === panel) {
    nativeFullscreenStarted = true;
    if (!expanded) document.exitFullscreen().catch(()=>{});
  } else if (nativeFullscreenStarted) {
    nativeFullscreenStarted = false;
    setExpanded(false);
    syncFullscreen();
  }
}

function exitSlideFullscreen() {
  setExpanded(false);
  if (document.fullscreenElement === panel) document.exitFullscreen().catch(()=>{});
}

function toggleFullscreen() {
  if (inFullscreen()) {
    exitSlideFullscreen();
    return;
  }
  // Expand synchronously so embedded apps and restricted browsers always show the result.
  setExpanded(true);
  if (document.fullscreenEnabled && panel.requestFullscreen) {
    panel.requestFullscreen().catch(()=>{});
  }
}

async function showText() {
  if (!transcript.open) return;
  const {deck,slide} = position;
  const target = byId('slide-text');
  if (!documents.has(deck.id)) {
    documents.set(deck.id,fetch(`lectures/${deck.id}/text.json`).then(response=>{
      if (!response.ok) throw new Error('Text unavailable');
      return response.json();
    }));
  }
  target.textContent = 'Loading slide text…';
  try {
    const slides = await documents.get(deck.id);
    if (position.deck !== deck || position.slide !== slide) return;
    target.textContent = slides[slide-1] || 'No selectable text was recovered from this slide. View the slide image above.';
    if (subject === 'ucs553' && slides[slide-1]) javaReader.format(target);
  } catch {
    documents.delete(deck.id);
    if (position.deck === deck && position.slide === slide) target.textContent = 'Slide text is unavailable. Close and reopen this panel to retry.';
  }
}

function showSlide(slide, updateAddress=true, fromScroll=false) {
  if (!validSlide(slide,position.deck)) return;
  position.slide = slide;
  const {deck} = position;
  byId('slide-status').textContent = `${pageLabel(deck)} ${slide} of ${deck.count}`;
  byId('slide-prev').disabled = slide === 1;
  byId('slide-next').disabled = slide === deck.count;
  if (subject === 'ucs553') javaReader.update(deck,slide);
  jump.max = deck.count;
  jump.value = slide;
  const pdf = isErm ? `erm-assets/${encodeURIComponent(deck.filename)}` : `lecture-pdfs/${deck.id}.pdf`;
  sourcePdf.href = `${pdf}#page=${slide}`;
  if (continuous) {
    byId('slide-error').hidden = true;
    if (!fromScroll) scrollToPage();
  } else loadImage();
  if (!thumbnails.hidden) {
    showThumbnails();
    markThumbnail();
  }
  showText();
  rememberSlide();
  if (updateAddress) history.replaceState(null,'',slideLink(deck,slide));
}

function showDeck(deck, slide, fromClick=false) {
  position.deck = deck;
  if (formulaButton) {
    const sheet = formulaSheets.get(deck.id);
    formulaButton.hidden = !sheet;
    if (sheet) formulaButton.setAttribute('aria-controls', sheet.id);
    else formulaButton.removeAttribute('aria-controls');
  }
  const original = byId('lecture-original');
  if (original) {
    const presentation = deck.filename.match(/\.pptx?$/i);
    original.hidden = !presentation;
    if (presentation) original.href = 'lecture-originals/' + deck.id + presentation[0].toLowerCase();
  }
  setReadingMode();
  const resource = pageLabel(deck);
  const unit = resource.toLowerCase();
  panel.classList.toggle('is-portrait', Boolean(deck.portrait));
  byId('lecture-number').textContent = deckLabel(deck);
  byId('lecture-count').textContent = pageCount(deck);
  browseSlides.textContent = resource + 's';
  thumbnails.setAttribute('aria-label',resource + 's in the current deck');
  byId('slide-prev').textContent = 'Previous ' + unit;
  byId('slide-next').textContent = 'Next ' + unit;
  transcript.querySelector('summary').textContent = 'Read ' + unit + ' text';
  byId('lecture-pdf-label').textContent = deck.section || (isCao && deck.filename.endsWith('.pdf'))
    ? 'Open original PDF' : isCao ? 'Open PDF copy' : 'Open original slide (PDF)';
  scroller.setAttribute('aria-label',resource + ' image');
  byId('lecture-title').textContent = deck.title;
  byId('lecture-source').textContent = `Source file · ${deck.filename}`;
  byId('lecture-source').title = deck.filename;
  byId('slide-zoom').value = 'fit';
  showZoom();
  for (const [id,link] of links) {
    if (id === deck.id) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  picker.value = deck.id;

  if (fromClick) history.pushState(null,'',slideLink(deck,slide));
  showSlide(slide,false);
  if (fromClick && matchMedia('(max-width: 740px)').matches) byId('lecture-viewer').focus();
}

function restoreLocation() {
  const params = new URLSearchParams(location.search);
  const deck = lectureCatalog.find(item=>item.id === params.get('deck'))
    || lectureCatalog.find(item=>item.id === visits.last) || lectureCatalog[0];
  const slide = validSlide(params.get('slide'),deck) || validSlide(visits.slides[deck.id],deck) || 1;
  if (params.get('deck') !== deck.id || params.get('slide') !== String(slide)) {
    history.replaceState(null,'',slideLink(deck,slide));
  }
  showDeck(deck,slide);
}

function setupLectureSidebarResize(sidebar) {
  const layout = sidebar.parentElement;
  const preference = 'exam-desk.lecture-sidebar-width.v1';
  const minimum = 176;
  const defaultWidth = 228;
  const maximum = 440;
  const desktop = matchMedia('(min-width: 901px)');
  let width = defaultWidth;
  let maxWidth = maximum;
  let drag;

  try {
    const stored = Number(localStorage.getItem(preference));
    if (stored >= minimum && stored <= maximum) width = stored;
  } catch { /* Resizing works for the current page without browser storage. */ }

  sidebar.id = 'lecture-sidebar';
  const handle = document.createElement('div');
  handle.className = 'lecture-sidebar-resize';
  handle.tabIndex = 0;
  handle.setAttribute('role', 'separator');
  handle.setAttribute('aria-label', 'Lecture sidebar width');
  handle.setAttribute('aria-orientation', 'vertical');
  handle.setAttribute('aria-controls', sidebar.id);
  handle.setAttribute('aria-valuemin', String(minimum));
  handle.title = 'Drag to resize. Double-click to reset.';
  sidebar.after(handle);
  layout.classList.add('has-lecture-resize');

  function update() {
    const current = Math.min(width, maxWidth);
    layout.style.setProperty('--lecture-sidebar-width', current + 'px');
    handle.setAttribute('aria-valuemax', String(maxWidth));
    handle.setAttribute('aria-valuenow', String(current));
    handle.setAttribute('aria-valuetext', current + ' pixels');
  }

  function setWidth(next) {
    width = Math.round(Math.min(maxWidth, Math.max(minimum, next)));
    update();
  }

  function save() {
    try { localStorage.setItem(preference, String(width)); } catch {}
  }

  function finishDrag(event) {
    if (drag?.pointer !== event.pointerId) return;
    drag = undefined;
    layout.classList.remove('is-resizing-lecture');
    save();
  }

  handle.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = {pointer: event.pointerId, x: event.clientX, width: sidebar.offsetWidth};
    handle.setPointerCapture(event.pointerId);
    layout.classList.add('is-resizing-lecture');
    event.preventDefault();
  });
  handle.addEventListener('pointermove', event => {
    if (drag?.pointer === event.pointerId) setWidth(drag.width + event.clientX - drag.x);
  });
  handle.addEventListener('lostpointercapture', finishDrag);
  handle.addEventListener('dblclick', () => {
    setWidth(defaultWidth);
    save();
  });
  handle.addEventListener('keydown', event => {
    const step = event.shiftKey ? 32 : 8;
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = sidebar.offsetWidth - step; break;
      case 'ArrowRight': next = sidebar.offsetWidth + step; break;
      case 'Home': next = minimum; break;
      case 'End': next = maxWidth; break;
      default: return;
    }
    event.preventDefault();
    setWidth(next);
    save();
  });

  new ResizeObserver(([entry]) => {
    if (!desktop.matches) return;
    maxWidth = Math.max(minimum, Math.min(maximum, Math.floor(entry.contentRect.width * .4)));
    update();
  }).observe(layout);
  update();
}

setupLectureSidebarResize(thumbnailHome);

const deckList = byId('lecture-list');
const deckGroups = new Map();
for (const deck of lectureCatalog) {
  if (deck.group && !deckGroups.has(deck.group)) {
    const section = document.createElement('section');
    section.className = 'lecture-group';
    if (deck.group.startsWith('RMD Notes')) section.classList.add('rmd-group');
    const heading = document.createElement('h3');
    heading.textContent = deck.group;
    const options = document.createElement('optgroup');
    options.label = deck.group;
    section.append(heading);
    deckList.append(section);
    picker.append(options);
    deckGroups.set(deck.group, {section, options});
  }
  const group = deckGroups.get(deck.group);
  const link = document.createElement('a');
  link.className = 'paper-tab lecture-link';
  link.href = slideLink(deck,validSlide(visits.slides[deck.id],deck) || 1);
  const label = document.createElement('span');
  label.className = 'lecture-link-meta';
  label.textContent = `${deckLabel(deck)} · ${pageCount(deck)}`;
  const title = document.createElement('strong');
  title.className = 'tab-name';
  title.textContent = deck.title;
  link.append(label,title);
  link.addEventListener('click',event=>{
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (position.deck === deck) {
      byId('lecture-viewer').focus();
      return;
    }
    showDeck(deck,validSlide(visits.slides[deck.id],deck) || 1,true);
  });
  links.set(deck.id,link);
  (group?.section || deckList).append(link);
  const choice = document.createElement('option');
  choice.value = deck.id;
  choice.textContent = `${deckLabel(deck)} · ${deck.title}`;
  (group?.options || picker).append(choice);
}

picker.addEventListener('change',event=>{
  const deck = lectureCatalog.find(item=>item.id === event.target.value);
  if (deck) showDeck(deck,validSlide(visits.slides[deck.id],deck) || 1,true);
});
byId('lecture-search').addEventListener('input',event=>{
  const normalize = text => text.toLowerCase().replace(/–/g,'-');
  const terms = normalize(event.target.value).trim().split(/\s+/);
  let visible = 0;
  for (const [index,deck] of lectureCatalog.entries()) {
    const available = normalize(`${deck.group || deckLabel(deck)} ${deck.title} ${deck.filename}`);
    const match = terms.every(term=>available.includes(term));
    links.get(deck.id).hidden = !match;
    picker.options[index+1].hidden = !match;
    picker.options[index+1].disabled = !match;
    if (match) visible++;
  }
  for (const {section, options} of deckGroups.values()) {
    const empty = !section.querySelector('.lecture-link:not([hidden])');
    section.hidden = empty;
    options.hidden = empty;
  }
  byId('no-lectures').hidden = visible > 0;
  picker.disabled = visible === 0;
  picker.value = links.get(position.deck.id).hidden ? '' : position.deck.id;
});
browseDecks.addEventListener('click',()=>setSlideSidebar(false));
browseSlides.addEventListener('click',()=>setSlideSidebar(true));
fullscreen.addEventListener('click',toggleFullscreen);
document.addEventListener('fullscreenchange',onFullscreenChange);
document.addEventListener('keydown',event=>{
  if (event.key === 'Escape' && expanded && document.fullscreenElement !== panel && !event.defaultPrevented) exitSlideFullscreen();
  if (!inFullscreen() || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target.closest('input, select, [role="combobox"], [role="listbox"]')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showSlide(position.slide + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
image.addEventListener('load',warmNextSlide);
byId('slide-prev').addEventListener('click',()=>showSlide(position.slide-1));
byId('slide-next').addEventListener('click',()=>showSlide(position.slide+1));
byId('slide-jump').addEventListener('submit',event=>{
  event.preventDefault();
  showSlide(jump.valueAsNumber);
});
byId('slide-zoom').addEventListener('change',showZoom);
byId('retry-slide').addEventListener('click',loadImage);
image.addEventListener('error',()=>{
  image.hidden = true;
  byId('slide-error').hidden = false;
});
transcript.addEventListener('toggle',showText);
scroller.addEventListener('keydown',event=>{
  if (event.target !== scroller || image.classList.contains('is-zoomed')) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showSlide(position.slide + (event.key === 'ArrowLeft' ? -1 : 1));
});
window.addEventListener('popstate',restoreLocation);
restoreLocation();
setSlideSidebar(!['cao', 'c2c', 'ds', 'ml', 'ucs503', 'ucs553'].includes(subject) && !matchMedia('(max-width: 900px)').matches);
