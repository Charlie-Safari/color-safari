const categories = {
  stories: { title: 'Stories', headline: 'Every page has<br>a <em>story.</em>', description: 'Step inside a story you can make your own. The pictures and the tale unfold together, one coloring page at a time.', color: 'pink' },
  puzzles: { title: 'Puzzles', headline: 'A colorful twist.<br>A little <em>mystery.</em>', description: 'A place for curious minds and colorful solutions. Explore coloring books with puzzles woven into the pages.', color: 'yellow' },
  animals: { title: 'Animals', headline: 'Stay curious.<br>Go a little <em>wild.</em>', description: 'Meet the creatures that make our world wonderful. A collection inspired by animals, nature, and the places they call home.', color: 'green' },
  places: { title: 'Places', headline: 'Pack your pencils.<br>See the <em>world.</em>', description: 'Discover somewhere new without leaving your favorite chair. Explore places around the world through color and imagination.', color: 'blue' },
  spiritual: { title: 'Spiritual', headline: 'A quiet moment.<br>A deeper <em>journey.</em>', description: 'Coloring books inspired by religion, faith, and spiritual traditions. Space to slow down, reflect, and explore meaningful stories and symbols.', color: 'lilac' },
  adventures: { title: 'Adventures', headline: 'Follow a whim.<br>Find the <em>wonder.</em>', description: 'For the ideas that don’t fit into one little box. Unexpected worlds, playful discoveries, and whatever adventure comes next.', color: 'peach' },
  heritage: { title: 'Heritage', headline: 'Every place.<br>Its own <em>story.</em>', description: 'Explore the people, places, traditions, and natural history that make a region its own. Discover a different heritage on every page, or spend a whole book exploring one region.', color: 'mint' }
};
const $ = (id) => document.getElementById(id);
const heroTitle = $('hero-title');
const heroDescription = $('hero-description');
const initialTitle = heroTitle.innerHTML;
const initialDescription = heroDescription.textContent;
let returnFocus = null;

function route() {
  const key = location.hash.slice(1).toLowerCase();
  // #collections is an in-page destination, not a separate collection.
  if (key === 'collections') return;
  const category = categories[key];
  const active = category ? key : 'home';
  document.querySelectorAll('#navigation a').forEach(link => {
    if (link.hash === `#${active}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  heroTitle.innerHTML = category ? category.headline : initialTitle;
  heroDescription.textContent = category ? category.description : initialDescription;
  $('collection-grid').hidden = Boolean(category);
  $('category-detail').hidden = !category;
  $('collections-title').textContent = category ? `${category.title}. Coming soon.` : 'Where will your colors take you?';
  $('explore-button').textContent = category ? 'Discover the collection' : 'Explore the collections';
  if (category) {
    $('category-title').textContent = category.title;
    $('category-description').textContent = category.description;
    $('category-illustration').firstElementChild.setAttribute('href', `#${active}`);
    $('category-detail').className = `category-detail ${category.color}`;
  }
  document.title = category ? `${category.title} — Coming soon | Color Safari` : 'Color Safari — A little color. A whole new world.';
  $('navigation').classList.remove('open');
  $('menu-toggle').setAttribute('aria-expanded', 'false');
}

$('menu-toggle').addEventListener('click', () => {
  const open = $('navigation').classList.toggle('open');
  $('menu-toggle').setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => {
  const key = link.hash.slice(1);
  if (categories[key] || key === 'home') {
    // Wait until native anchor handling finishes, then bring the new view into sight.
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      heroTitle.setAttribute('tabindex', '-1');
      heroTitle.focus({ preventScroll: true });
    });
  }
}));

function showGuide(found = false) {
  returnFocus = document.activeElement;
  $('guide-panel').hidden = false;
  $('guide-toggle').setAttribute('aria-expanded', 'true');
  $('guide-title').textContent = found ? 'You found me!' : 'Hi, I’m Charlie!';
  $('guide-message').textContent = found
    ? 'Sharp eyes, explorer! I’ll be hiding somewhere in every Color Safari book. The books are coming soon, and the search is part of the adventure.'
    : 'Welcome to Color Safari. Pick a collection and see where your curiosity takes you. Everything is coming soon!';
  $('guide-close').focus();
  if (found) {
    document.body.classList.remove('found');
    requestAnimationFrame(() => document.body.classList.add('found'));
  }
}
function closeGuide() {
  $('guide-panel').hidden = true;
  $('guide-toggle').setAttribute('aria-expanded', 'false');
  returnFocus?.focus({ preventScroll: true });
}
function hint() {
  $('hint-message').textContent = 'Look in the little illustrated world at the top of the page. Someone in a safari hat is peeking out near the winding path…';
  closeGuide();
  $('hero-title').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  $('hidden-charlie').focus({ preventScroll: true });
}
$('guide-toggle').addEventListener('click', () => $('guide-panel').hidden ? showGuide() : closeGuide());
$('guide-close').addEventListener('click', closeGuide);
$('hidden-charlie').addEventListener('click', () => showGuide(true));
$('charlie-hint').addEventListener('click', hint);
$('guide-hint').addEventListener('click', hint);
$('guide-explore').addEventListener('click', closeGuide);
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !$('guide-panel').hidden) closeGuide(); });
window.addEventListener('hashchange', route);
$('year').textContent = new Date().getFullYear();
route();
