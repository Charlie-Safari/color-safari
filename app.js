const categories = {
  stories: { title: 'Stories', description: 'Step inside a story you can make your own. Follow characters, discoveries, and unexpected turns, one coloring page at a time.' },
  puzzles: { title: 'Puzzles', description: 'For curious minds and colorful solutions. Explore coloring books with puzzles, hidden discoveries, and little mysteries woven into the pages.' },
  animals: { title: 'Animals', description: 'Meet the creatures that make our world wonderful. Explore wildlife, pets, habitats, and the places they call home.' },
  places: { title: 'Places', description: 'Pack your pencils and discover somewhere new. Explore places around the world through their landscapes, landmarks, and everyday details.' },
  spiritual: { title: 'Spiritual', description: 'Coloring books inspired by religion, faith, and spiritual traditions. A little space to slow down, reflect, and explore meaningful stories and symbols.' },
  adventures: { title: 'Adventures', description: 'Follow a whim into unexpected worlds. From imaginary places to discoveries beyond the everyday, there is always another adventure to color.' },
  heritage: { title: 'Heritage', description: 'Explore the people, places, traditions, and natural history that make a region its own. Discover a different heritage on every page, or spend a whole book exploring one region.' }
};
const $ = id => document.getElementById(id);
const homeTitle = 'Color Safari — A whole world. Your colors.';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let returnFocus;
let charlieFound = false;

function closeMenu(restoreFocus = false) {
  const focusWasInside = $('navigation').contains(document.activeElement);
  const wasOpen = $('navigation').classList.contains('open');
  $('navigation').classList.remove('open');
  $('menu-toggle').setAttribute('aria-expanded', 'false');
  if (restoreFocus && wasOpen && focusWasInside) $('menu-toggle').focus();
}
function route() {
  const key = location.hash.slice(1).toLowerCase();
  // These are destinations within the current page, including a selected trail.
  if (['collections', 'more-ways', 'charlie', 'main'].includes(key)) return;
  const category = Object.hasOwn(categories, key) ? categories[key] : undefined;
  const active = category ? key : 'home';
  document.querySelectorAll('#navigation a, [data-category]').forEach(link => {
    if (link.hash === `#${active}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  $('category-detail').hidden = !category;
  document.title = category ? `${category.title} — Coming soon | Color Safari` : homeTitle;
  closeMenu();
  if (category) {
    $('category-title').textContent = category.title;
    $('category-description').textContent = category.description;
    $('category-illustration').firstElementChild.setAttribute('href', `#${active}`);
    $('category-detail').className = `category-detail ${active}`;
    requestAnimationFrame(() => {
      $('category-detail').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
      $('category-title').focus({ preventScroll: true });
    });
  } else if (key === 'home') {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }
}
$('menu-toggle').addEventListener('click', () => {
  const open = $('navigation').classList.toggle('open');
  $('menu-toggle').setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  closeMenu();
  const key = link.hash.slice(1);
  if ((Object.hasOwn(categories, key) || key === 'home') && location.hash === link.hash) {
    event.preventDefault();
    route();
  }
}));
function setReveal(value) {
  $('jungle-scene').style.setProperty('--reveal', `${value}%`);
  $('color-reveal').value = value;
  $('color-reveal').setAttribute('aria-valuetext', `${value} percent in color`);
}
$('color-reveal').addEventListener('input', event => setReveal(Number(event.target.value)));
const revealHandle = document.querySelector('.reveal-edge span');
let revealPointer;
function dragReveal(event) {
  const bounds = $('jungle-scene').getBoundingClientRect();
  setReveal(Math.round(Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100))));
}
revealHandle.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  revealPointer = event.pointerId;
  revealHandle.setPointerCapture(event.pointerId);
  dragReveal(event);
});
revealHandle.addEventListener('pointermove', event => {
  if (event.pointerId === revealPointer) dragReveal(event);
});
function endReveal(event) {
  if (event.pointerId !== revealPointer) return;
  if (revealHandle.hasPointerCapture(event.pointerId)) revealHandle.releasePointerCapture(event.pointerId);
  revealPointer = undefined;
}
revealHandle.addEventListener('pointerup', endReveal);
revealHandle.addEventListener('pointercancel', endReveal);
revealHandle.addEventListener('lostpointercapture', () => { revealPointer = undefined; });

function showGuide(found = false) {
  returnFocus = document.activeElement;
  $('guide-panel').hidden = false;
  $('guide-toggle').setAttribute('aria-expanded', 'true');
  $('guide-title').textContent = found ? 'You found me!' : 'Hey, explorer!';
  $('guide-message').textContent = found
    ? 'Sharp eyes! I was peeking around that big leaf. I’ll be hiding somewhere in every Color Safari book. There’s always more to discover.'
    : 'Pick a trail and follow your curiosity. The books are coming soon, and you can already explore our little world.';
  $('guide-close').focus();
}
function closeGuide(restoreFocus = true) {
  $('guide-panel').hidden = true;
  $('guide-toggle').setAttribute('aria-expanded', 'false');
  if (restoreFocus) returnFocus?.focus({ preventScroll: true });
}
function giveHint() {
  closeGuide(false);
  $('jungle-scene').classList.add('hint-active');
  $('scene-status').textContent = 'Look just to the right of the waterfall. Charlie is peeking around a giant leaf!';
  $('jungle-scene').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' });
  $('hidden-charlie').focus({ preventScroll: true });
}
$('hidden-charlie').addEventListener('click', () => {
  charlieFound = true;
  $('jungle-scene').classList.remove('hint-active');
  $('jungle-scene').classList.add('charlie-found');
  $('scene-status').textContent = 'You found Charlie Safari!';
  $('charlie-hint').textContent = 'You found Charlie! Say hello again.';
  showGuide(true);
});
$('charlie-hint').addEventListener('click', () => charlieFound ? showGuide(true) : giveHint());
$('charlie-find').addEventListener('click', giveHint);
$('guide-hint').addEventListener('click', giveHint);
$('guide-toggle').addEventListener('click', () => $('guide-panel').hidden ? showGuide(charlieFound) : closeGuide());
$('guide-close').addEventListener('click', () => closeGuide());
$('guide-explore').addEventListener('click', () => closeGuide(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { closeMenu(true); if (!$('guide-panel').hidden) closeGuide(); }
});
window.addEventListener('hashchange', route);
$('year').textContent = new Date().getFullYear();
route();
