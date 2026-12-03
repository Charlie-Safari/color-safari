// Collection ideas are navigation topics, not released books or invented titles.
export const storyCharacters = [];

const topics = {
  puzzles: [
    ['hidden-objects', 'Hidden Objects', 'Look closely: tiny discoveries tucked into detailed coloring scenes.'],
    ['mazes', 'Mazes & Trails', 'Follow winding paths, find a way through, and color the journey.'],
    ['patterns', 'Patterns & Logic', 'Play with sequences, repeating shapes, and colorful little challenges.'],
    ['riddles', 'Riddles & Clues', 'Clues and mysteries woven into the pictures.']
  ],
  spiritual: [
    ['taoism', 'Taoism', 'Coloring stories and designs inspired by Taoism.'],
    ['christianity', 'Christianity', 'Coloring stories and designs inspired by Christianity.'],
    ['islam', 'Islam', 'Coloring stories and designs inspired by Islam.'],
    ['buddhism', 'Buddhism', 'Coloring stories and designs inspired by Buddhism.'],
    ['jainism', 'Jainism', 'Coloring stories and designs inspired by Jainism.'],
    ['shinto', 'Shinto', 'Coloring stories and designs inspired by Shinto.'],
    ['judaism', 'Judaism', 'Coloring stories and designs inspired by Judaism.'],
    ['zoroastrianism', 'Zoroastrianism', 'Coloring stories and designs inspired by Zoroastrianism.'],
    ['hinduism', 'Hinduism', 'Coloring stories and designs inspired by Hinduism.'],
    ['sacred-geometry', 'Sacred Geometry', 'Explore symmetry, repeating forms, and intricate geometric compositions.'],
    ['yantras', 'Yantras', 'Carefully structured geometric compositions to explore through color.']
  ],
  heritage: [
    ['festival-days', 'Festival Days', 'Regional celebrations, shared tables, decorations, and traditions. Day of the Dead and Diwali are starting inspirations.'],
    ['home-hearth', 'Home & Hearth', 'Step into a community through its homes, markets, music, crafts, and everyday details.'],
    ['monuments-makers', 'Monuments & Makers', 'A landmark opens a door to the surrounding region and the people who shape it. The Taj Mahal is one starting inspiration.'],
    ['first-worlds', 'Fossils & First Worlds', 'Explore a region through ancient landscapes, fossil discoveries, and prehistoric creatures. Colorado’s dinosaur idea starts here.'],
    ['living-landscapes', 'Living Landscapes', 'A region’s land, seasons, wildlife, and people, explored together through a connected collection.']
  ],
  adventures: [
    ['canopy-chaos', 'Canopy Chaos', 'Tangled branches, crowded treetops, and hundreds of little details. Can you find Charlie among the leaves?'],
    ['waterfall-wonders', 'Waterfall Wonders', 'Cascades, stepping stones, riverbanks, and leafy hideaways. Charlie is somewhere in the scene.'],
    ['hidden-ruins', 'Hidden Ruins', 'Imaginary vine-covered ruins and overgrown jungle paths, packed with things to discover. Find Charlie in the details.'],
    ['night-jungle', 'Night Jungle', 'An imaginative jungle after dark: mysterious shapes, patterned leaves, and secret hiding places for Charlie.']
  ],
  party: [
    ['afterglow', 'Afterglow', 'Our working name for the electronic-music collection: festival lights, dancing shapes, and rhythmic patterns.'],
    ['black-light', 'Black Light', 'Bold neon-friendly designs. UV-reactive printing and felt-style finishes are ideas we’re exploring for future physical books.'],
    ['groovy', 'Groovy', 'Psychedelic swirls, flowing forms, optical play, and wonderfully far-out patterns.']
  ]
};
const palettes = ['#f6bdd4', '#ffe879', '#bfe491', '#b9e1f4', '#d9c4f5', '#ffd1aa', '#abe5d3'];
const escapeText = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function topicButton(topic, index) {
  return `<button type="button" class="collection-topic" data-topic="${topic[0]}" aria-pressed="false" style="--topic-color:${palettes[index % palettes.length]}">${escapeText(topic[1])}</button>`;
}

export function mountCollection(host, {category}) {
  if (category === 'stories') return mountStories(host);
  const entries = topics[category] || [];
  const intro = {
    puzzles: 'Pick a little challenge.',
    spiritual: 'Choose a tradition or art form.',
    heritage: 'Every region has many ways in. Pick a thread to follow.',
    adventures: 'Every adventure is a find-Charlie challenge, with more advanced illustrations.',
    party: 'Choose your kind of colorful.'
  }[category];
  host.innerHTML = `<div class="collection-topics">
    <p class="collection-prompt handwritten">${intro}</p>
    ${category === 'heritage' ? `<fieldset class="heritage-formats"><legend>How would you like to explore?</legend><label><input type="radio" name="heritage-format" value="sampler" checked> A heritage sampler</label><label><input type="radio" name="heritage-format" value="region"> One whole region</label></fieldset><p class="heritage-format-note">A different place, tradition, or regional story on each page.</p>` : ''}
    <div class="collection-topic-list" role="group" aria-label="${escapeText(category)} topics">${entries.map(topicButton).join('')}</div>
    <div class="collection-selection" aria-live="polite"><p>Choose a topic to see what we’re planning.</p></div>
  </div>`;
  const selection = host.querySelector('.collection-selection');
  function choose(id) {
    const topic = entries.find(t => t[0] === id);
    if (!topic) return;
    host.querySelectorAll('[data-topic]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.topic === id)));
    selection.innerHTML = `<div class="selection-heading"><h4>${escapeText(topic[1])}</h4>${category === 'adventures' ? '<span class="collection-status">Advanced detail · Find Charlie</span>' : '<span class="collection-status">Collection in the sketchbook</span>'}</div><p>${escapeText(topic[2])}</p><p class="collection-empty">Titles and coloring pages are coming soon.</p>${category === 'adventures' ? '<a class="ink-link" href="#jungle-scene">Try the find-Charlie jungle preview</a>' : ''}`;
  }
  host.querySelectorAll('[data-topic]').forEach(button => button.addEventListener('click', () => choose(button.dataset.topic)));
  host.querySelectorAll('[name="heritage-format"]').forEach(input => input.addEventListener('change', () => {
    host.querySelector('.heritage-format-note').textContent = input.value === 'region'
      ? 'A whole book exploring one region’s people, places, traditions, and natural history.'
      : 'A different place, tradition, or regional story on each page.';
  }));
  return () => { host.replaceChildren(); };
}

function mountStories(host) {
  host.innerHTML = `<div class="story-shelf"><p class="collection-prompt handwritten">Same familiar faces. A different story every time.</p><p>Choose a character to explore their stories.</p><div class="story-character-list" role="group" aria-label="Story characters"></div><div class="story-titles" aria-live="polite"></div></div>`;
  const list = host.querySelector('.story-character-list');
  const titles = host.querySelector('.story-titles');
  if (!storyCharacters.length) {
    list.innerHTML = `<svg class="story-shelf-drawing" viewBox="0 0 520 115" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M25 97h470M62 94V27h42v67m9 0V15h35v79m13 0 12-67 36 7-10 60m48 0V20h40v74m10 0V32h32v62m32 0-8-69 37-3 8 72m18 0V14h34v80"/><path d="M74 39h18m30-12h17m121 8h15m95 1 14-1m35-8h16" stroke="#bb527d"/></g></svg>`;
    titles.innerHTML = '<h4>Meet the cast soon.</h4><p>The recurring characters and their titles are still being imagined. Their books will appear here as each character takes shape.</p>';
  } else {
    list.innerHTML = storyCharacters.map((character, i) => `<button type="button" class="collection-topic" data-character="${escapeText(character.id)}" aria-pressed="false" style="--topic-color:${palettes[i % palettes.length]}">${escapeText(character.name)}</button>`).join('');
    const select = id => {
      const character = storyCharacters.find(c => c.id === id);
      if (!character) return;
      list.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.character === id)));
      titles.innerHTML = `<h4>${escapeText(character.name)}’s stories</h4>${character.titles?.length ? `<ul>${character.titles.map(title => `<li>${escapeText(title)}</li>`).join('')}</ul>` : '<p>This character’s titles are coming soon.</p>'}`;
    };
    list.querySelectorAll('button').forEach(b => b.addEventListener('click', () => select(b.dataset.character)));
    select(storyCharacters[0].id);
  }
  return () => host.replaceChildren();
}
