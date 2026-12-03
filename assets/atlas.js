// Natural Earth outlines and example habitat pins; see output/design/atlas-sources.txt.
const CONTINENTS = ['north-america','south-america','europe','africa','asia','oceania','antarctica'];
const NAMES = ['North America','South America','Europe','Africa','Asia','Australia & Oceania','Antarctica'];
const animals = [
  ['bighorn','Bighorn sheep','north-america',-105.7,39.5,'Rocky Mountains, Colorado','ram','https://cpw.state.co.us/species/rocky-mountain-bighorn-sheep'],
  ['sea-lion','California sea lion','north-america',-122,36,'California coast','seal','https://www.fisheries.noaa.gov/species/california-sea-lion'],
  ['dolphin','Bottlenose dolphin','north-america',-118.7,32,'Southern California coast','dolphin','https://www.fisheries.noaa.gov/s3/2024-12/Pacific_SARs_Final_2023.pdf'],
  ['alligator','American alligator','north-america',-91,30,'Louisiana wetlands','alligator','https://coastal.la.gov/wp-content/uploads/2016/04/Attachment-C3-10-Alligator-HSI_July-2016.pdf'],
  ['jaguar','Jaguar','south-america',-62,-5,'Amazon Basin','jaguar','https://www.fws.gov/species/jaguar-panthera-onca'],
  ['capybara','Capybara','south-america',-56.5,-19,'Pantanal, Brazil','capybara','https://www.turismo.ms.gov.br/conheca-mato-grosso-do-sul/'],
  ['fox','Red fox','europe',-2,54,'Great Britain','fox','https://www.nhm.ac.uk/discover/the-secret-life-of-urban-foxes.html'],
  ['bear','Brown bear','europe',29,64,'Finland','bear','https://www.luontoon.fi/en/articles/wildlife-watching'],
  ['elephant','African elephant','africa',37.2,-2.7,'Amboseli, Kenya','elephant','https://kws.go.ke/park/amboseli-national-park/'],
  ['lion','Lion','africa',34.8,-2.3,'Serengeti, Tanzania','lion','https://www.tanzaniaparks.go.tz/uploads/publications/en-1666341420-TANAPA%20GENERAL%20BROCHURES%202020-WEBSITE.pdf'],
  ['panda','Giant panda','asia',103,31,'Sichuan mountains, China','panda','https://nationalzoo.si.edu/animals/giant-panda'],
  ['tiger','Tiger','asia',79,29.5,'Corbett landscape, India','tiger','https://ntca-next.ntca.gov.in/faqs'],
  ['koala','Koala','oceania',151,-29,'Eastern Australia','koala','https://australian.museum/learn/animals/mammals/koala/'],
  ['kangaroo','Red kangaroo','oceania',134,-25,'Arid mainland Australia','kangaroo','https://australian.museum/learn/animals/mammals/red-kangaroo/'],
  ['penguin','Emperor penguin','antarctica',166,-77,'Antarctic coastal sea ice','penguin','https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/'],
  ['weddell','Weddell seal','antarctica',78,-68.5,'Vestfold Hills, Antarctica','seal','https://www.antarctica.gov.au/about-antarctica/animals/seals/weddell-seal/']
];
const places = [
  ['grand-canyon','Grand Canyon','north-america',-112.1,36.1,'Arizona, United States','canyon','https://whc.unesco.org/en/list/75/'],
  ['yosemite','Yosemite','north-america',-119.5,37.7,'California, United States','mountain','https://whc.unesco.org/en/list/308/'],
  ['machu-picchu','Machu Picchu','south-america',-72.55,-13.16,'Andes, Peru','temple','https://whc.unesco.org/en/list/274/'],
  ['iguazu','Iguazú Falls','south-america',-54.44,-25.69,'Argentina & Brazil','waterfall','https://whc.unesco.org/en/list/303/'],
  ['paris','Paris by the Seine','europe',2.3,48.85,'Paris, France','tower','https://whc.unesco.org/en/list/600/'],
  ['acropolis','Acropolis','europe',23.73,37.97,'Athens, Greece','temple','https://whc.unesco.org/en/list/404/'],
  ['giza','Pyramids of Giza','africa',31.13,29.98,'Giza, Egypt','pyramid','https://whc.unesco.org/en/list/86/'],
  ['serengeti','Serengeti','africa',34.8,-2.3,'Tanzania','tree','https://whc.unesco.org/en/list/156/'],
  ['taj-mahal','Taj Mahal','asia',78.04,27.17,'Agra, India','dome','https://whc.unesco.org/en/list/252/'],
  ['great-wall','Great Wall','asia',116.02,40.36,'Northern China','wall','https://whc.unesco.org/en/list/438/'],
  ['opera-house','Sydney Opera House','oceania',151.22,-33.86,'Sydney, Australia','opera','https://whc.unesco.org/en/list/166/'],
  ['reef','Great Barrier Reef','oceania',147,-18.3,'Northeastern Australia','reef','https://whc.unesco.org/en/list/154/'],
  ['peninsula','Antarctic Peninsula','antarctica',-64,-66,'Antarctica','mountain','https://lantern.data.bas.ac.uk/items/3ff89aa4-4b18-498f-b1b2-56dfd6e54152/']
];
let instance = 0;
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const eyes = '<circle cx="-8" cy="0" r="2.3" fill="#24342b"/><circle cx="8" cy="0" r="2.3" fill="#24342b"/>';
const smile = '<path d="M-5 10Q0 15 5 10" fill="none"/>';

function head(type) {
  let art;
  const circle = (fill='#dca86a') => `<circle cx="-14" cy="-14" r="8" fill="${fill}"/><circle cx="14" cy="-14" r="8" fill="${fill}"/><ellipse cy="2" rx="21" ry="21" fill="${fill}"/>`;
  const muzzle = '<ellipse cy="10" rx="12" ry="9" fill="#fff1c8"/><path d="M-4 6L0 10 4 6Z" fill="#24342b"/>'+smile;
  if (type==='ram') art='<path d="M-14-14C-41-28-39 20-20 10C-12 6-21-6-27 2M14-14C41-28 39 20 20 10C12 6 21-6 27 2" fill="#e6cb91" stroke-width="6"/><path d="M-16-16Q0-23 16-16L13 15Q0 28-13 15Z" fill="#ad815f"/>'+eyes+muzzle;
  else if (type==='elephant') art='<ellipse cx="-19" rx="14" ry="22" fill="#b0b2d3"/><ellipse cx="19" rx="14" ry="22" fill="#b0b2d3"/><ellipse cy="-3" rx="18" ry="22" fill="#c8c9df"/><path d="M-6 7V26Q-5 35 4 30L11 25" fill="#c8c9df" stroke-width="10"/>'+eyes;
  else if (type==='dolphin') art='<path d="M-27 10Q-32-19-7-24Q15-28 21-8L34-3Q39 3 29 7L15 9Q-3 27-27 10Z" fill="#77c6dd"/><path d="M12 7L29 4"/><circle cx="7" cy="-6" r="2.6" fill="#24342b"/>';
  else if (type==='alligator') art='<path d="M-26-10L-20-20-11-16 0-22 10-17 21-20 27-9 33 5Q32 22 0 22T-32 5Z" fill="#9acb6c"/><ellipse cy="8" rx="28" ry="12" fill="#c9df8c"/><circle cx="-13" cy="-6" r="3" fill="#24342b"/><circle cx="13" cy="-6" r="3" fill="#24342b"/><path d="M-23 10Q0 17 23 10"/><path d="M-12 13L-9 19-6 14M8 14L11 19 14 13" fill="white"/>';
  else if (type==='fox') art='<path d="M-23 7L-24-27-7-14Q0-18 7-14L24-27 23 7 0 25Z" fill="#ed9956"/><path d="M-23 5L0 25 23 5 12 10 0 16-12 10" fill="#fff1d5"/>'+eyes+'<path d="M-4 15L0 20 4 15Z" fill="#24342b"/>';
  else if (type==='kangaroo') art='<ellipse cx="-11" cy="-23" rx="7" ry="18" fill="#d8a177" transform="rotate(-18 -11 -23)"/><ellipse cx="11" cy="-23" rx="7" ry="18" fill="#d8a177" transform="rotate(18 11 -23)"/><ellipse cy="3" rx="18" ry="22" fill="#d8a177"/>'+eyes+muzzle;
  else if (type==='koala') art='<circle cx="-20" cy="-13" r="13" fill="#a9bbc1"/><circle cx="20" cy="-13" r="13" fill="#a9bbc1"/><circle cx="-20" cy="-13" r="7" fill="#e6d6d7"/><circle cx="20" cy="-13" r="7" fill="#e6d6d7"/><ellipse cy="4" rx="21" ry="21" fill="#c1ced0"/>'+eyes+'<ellipse cy="9" rx="7" ry="10" fill="#455057"/>';
  else if (type==='penguin') art='<ellipse cy="1" rx="22" ry="27" fill="#38434b"/><path d="M-14-10Q-4-19 0-4Q4-19 14-10L14 14Q0 28-14 14Z" fill="#fff5d9"/>'+eyes+'<path d="M-6 7L0 14 6 7Z" fill="#f4ba42"/><path d="M-18 10L-13 20M18 10L13 20" stroke="#efb341" stroke-width="5"/>';
  else if (type==='seal') art='<ellipse cy="2" rx="25" ry="23" fill="#b2b6be"/><ellipse cy="10" rx="17" ry="11" fill="#e2dccb"/>'+eyes+'<ellipse cy="6" rx="4" ry="3" fill="#24342b"/><path d="M-10 9L-29 5M-10 14L-30 16M10 9L29 5M10 14L30 16"/>'+smile;
  else if (type==='capybara') art='<circle cx="-17" cy="-16" r="7" fill="#b88b62"/><circle cx="17" cy="-16" r="7" fill="#b88b62"/><rect x="-24" y="-15" width="48" height="39" rx="16" fill="#cda77a"/>'+eyes+'<ellipse cy="12" rx="16" ry="9" fill="#e3c5a0"/><path d="M-4 8L4 8M0 9V15"/>';
  else if (type==='lion') art='<path d="M0-31L10-25 22-25 25-14 32-5 26 6 26 19 13 24 4 31-7 26-21 25-25 12-32 2-26-9-25-22-12-25Z" fill="#ce884c"/>'+circle('#f2c561')+eyes+muzzle;
  else if (type==='panda') art=circle('#faf5dc')+'<circle cx="-14" cy="-14" r="8" fill="#41464b"/><circle cx="14" cy="-14" r="8" fill="#41464b"/><ellipse cx="-9" cy="1" rx="7" ry="9" fill="#41464b"/><ellipse cx="9" cy="1" rx="7" ry="9" fill="#41464b"/><circle cx="-8" r="2" fill="white"/><circle cx="8" r="2" fill="white"/>'+muzzle;
  else if (type==='jaguar'||type==='tiger') art=circle('#f6c165')+eyes+muzzle+(type==='jaguar'?'<path d="M-12-12h1M9-14h1M-16 7h1M16 8h1M0-15h1" stroke-width="5"/>':'<path d="M-19-8L-9-5M19-8L9-5M-20 5L-13 4M20 5L13 4M-4-18L0-10 4-18" stroke-width="4"/>');
  else art=circle()+eyes+muzzle;
  return `<g fill="none" stroke="#24342b" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round">${art}</g>`;
}

function landmark(type) {
  const art = {
    tower:'<path d="M0-31L-8 3-22 27H-8L0 11 8 27H22L8 3Z" fill="#ddb282"/><path d="M-12 9H12M-8-3H8M-5-14H5"/>',
    pyramid:'<path d="M-31 23L0-26 31 23Z" fill="#e4be67"/><path d="M0-26L10 23H31" fill="#d69f59"/>',
    temple:'<path d="M-29-10L0-28 29-10Z" fill="#e4bd82"/><path d="M-26 21V-8H26V21M-14-8V21M0-8V21M14-8V21M-30 23H30M-30 29H30" fill="#f1d5a7" stroke-width="5"/>',
    dome:'<path d="M-20-2Q-24-15 0-28Q24-15 20-2Z" fill="#f2d9e9"/><path d="M-25-2H25V26H-25ZM-33-18V26M33-18V26M-38 26H38" fill="#f3ebd1"/><path d="M-7 26V14Q0 3 7 14V26" fill="#7fbec3"/>',
    wall:'<path d="M-32 25V-9H-24V-17H-15V-9H-6V-17H3V-9H12V-17H21V-9H30V25Z" fill="#d0b5a0"/><path d="M-30 8H29M-15-7V8M5-7V8M-3 8V25M19 8V25"/>',
    opera:'<path d="M-32 23Q-23 1-27-17Q-7-9 0 23Q7-10 22-29Q18-3 32 23Z" fill="#f7e9c5"/><path d="M-32 27H34M-11 23Q-3 5 7-7"/>',
    reef:'<path d="M-24 26V-8M-24 6L-35-4M-24 15L-10-4M0 27V-20M0-3L-11-15M0 12L13-5M23 25V-7M23 10L33-2" stroke="#e99596" stroke-width="7"/><path d="M-37 30Q0 22 37 30" stroke="#69b9c0" stroke-width="5"/>',
    waterfall:'<path d="M-33-17H33V19H-33Z" fill="#9ac78b"/><path d="M-17-18Q-8-2-17 25H17Q7 1 17-18Z" fill="#8dcde1"/><path d="M-6-13V20M6-13V20" stroke="#f4f5dc"/><path d="M-30 29Q0 18 30 29" stroke="#7cbfd3" stroke-width="6"/>',
    canyon:'<path d="M-32-13L-15-20-5 5 4-9 19-18 32-11V27H-32Z" fill="#e2a277"/><path d="M-31-1H-15M11-2H31M-32 12H-9M12 12H31M-5 5L-9 28H7L4-9" fill="#a9d6df"/>',
    tree:'<path d="M0 27V-5M0 8L-13-4M0 0L17-11" stroke="#9c7048" stroke-width="7"/><path d="M-32-9Q-33-25-15-23Q-7-36 5-26Q28-34 34-15Q36-4 19-2H-20Q-31-1-32-9Z" fill="#8dc585"/>',
    mountain:'<path d="M-35 27L-9-25 8 5 20-13 36 27Z" fill="#adc5c2"/><path d="M-20-4L-9-25 3-5-8-10Z" fill="#f7f0d5"/><path d="M13-2L20-13 26-2" fill="#f7f0d5"/>'
  };
  return `<g fill="none" stroke="#24342b" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${art[type]||art.mountain}</g>`;
}
const project = (lon,lat,polar=false) => polar ? [500+(lat+90)*7*Math.sin(lon*Math.PI/180),250+(lat+90)*7*Math.cos(lon*Math.PI/180)] : [(lon+180)/360*1000,(90-lat)/180*500];

export function mountAtlas(host, {mode='animals'}={}) {
  const id=`atlas-${++instance}`;
  const controller = new AbortController();
  const signal=controller.signal;
  const isAnimal=mode!=='places';
  const entries=isAnimal?animals:places;
  let map, selected='', chosen='', frame=0, dead=false, currentBox=[-15,-10,1030,530];
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  host.innerHTML=`<div class="atlas-shell"><div class="atlas-toolbar">${isAnimal?`<div class="atlas-tabs" role="group" aria-label="Explore animals"><button type="button" data-view="continent" aria-pressed="true">By continent</button><button type="button" data-view="animal" aria-pressed="false">Choose an animal</button></div><div class="atlas-animal-picker" hidden><label for="${id}-animal">Who shall we meet?</label><select id="${id}-animal"><option value="">Choose an animal…</option>${[...entries].sort((a,b)=>a[1].localeCompare(b[1])).map(e=>`<option value="${e[0]}">${esc(e[1])}</option>`).join('')}</select></div>`:'<p class="atlas-invitation">A little spin around the world…</p>'}<button class="atlas-reset" type="button" hidden>↶ Back to the world</button></div><div class="atlas-continent-list" role="group" aria-label="Choose a continent">${CONTINENTS.map((c,i)=>`<button type="button" data-continent="${c}" aria-pressed="false">${NAMES[i]}</button>`).join('')}</div><p class="atlas-instruction" aria-live="polite">Pick a continent. Your ${isAnimal?'wildlife':'places'} adventure starts there!</p><div class="atlas-map-wrap"><div class="atlas-loading" role="status">Unfolding your atlas…</div></div><p class="atlas-map-note">${isAnimal?'Pins show example habitats, not an animal’s entire range.':'Landmark pins mark places to explore; coloring titles are coming soon.'} Simplified world outlines.</p><div class="atlas-discoveries" aria-label="${isAnimal?'Animals':'Places'} on this continent"></div><div class="atlas-detail" hidden></div><p class="atlas-credit">Made with <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth</a>.</p></div>`;
  const shell=host.firstElementChild;
  const $=selector=>shell.querySelector(selector);
  const on=(element,event,callback)=>element.addEventListener(event,callback,{signal});
  const icon=entry=>isAnimal?head(entry[6]):landmark(entry[6]);

  function detail(entry, focus=false) {
    chosen=entry[0];
    const panel=$('.atlas-detail');
    panel.hidden=false;
    panel.innerHTML=`<svg class="atlas-detail-icon" viewBox="-44 -46 88 92" aria-hidden="true">${icon(entry)}</svg><div><p class="atlas-location">${esc(entry[5])}</p><h4 tabindex="-1">${esc(entry[1])}</h4><p>Coloring titles coming soon. There’s a whole ${isAnimal?'wild':'wonderful'} world to put your colors into.</p><a href="${esc(entry[7])}" target="_blank" rel="noopener noreferrer">Explore the real ${isAnimal?'animal':'place'} ↗</a></div>`;
    shell.querySelectorAll('[data-entry]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.entry===chosen)));
    if(isAnimal) $('select').value=chosen;
    if(focus) panel.querySelector('h4').focus({preventScroll:true});
  }
  function setBox(target) {
    cancelAnimationFrame(frame);
    const start=[...currentBox], began=performance.now();
    const svg=$('.atlas-map');
    const tick=now=>{
      if(dead)return;
      const p=reduced.matches?1:Math.min(1,(now-began)/650), eased=1-Math.pow(1-p,3);
      currentBox=start.map((n,i)=>n+(target[i]-n)*eased);
      svg.setAttribute('viewBox',currentBox.join(' '));
      sizePins();
      if(p<1)frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
  }
  function sizePins() {
    const svg=$('.atlas-map');
    if(!svg)return;
    const rect=svg.getBoundingClientRect();
    const units=Math.max(currentBox[2]/Math.max(rect.width,1),currentBox[3]/Math.max(rect.height,1));
    const scale=Math.max(.18,units*.43);
    shell.querySelectorAll('.atlas-pin').forEach(pin=>pin.setAttribute('transform',`translate(${pin.dataset.x} ${pin.dataset.y}) scale(${scale})`));
  }
  function chooseContinent(key) {
    selected=key;chosen='';
    $('.atlas-detail').hidden=true;
    $('.atlas-reset').hidden=!key;
    $('.atlas-instruction').textContent=key?`${NAMES[CONTINENTS.indexOf(key)]} — tap ${isAnimal?'a little face':'a landmark'} to explore.${key==='antarctica'?' Looking down from above the South Pole!':''}`:`Pick a continent. Your ${isAnimal?'wildlife':'places'} adventure starts there!`;
    shell.querySelectorAll('[data-continent]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.continent===key)));
    if(!map) {renderDiscoveries();return;}
    const polar=key==='antarctica';
    shell.querySelectorAll('.atlas-land').forEach(path=>{
      const continent=map.continents.find(c=>c.id===path.dataset.land);
      path.setAttribute('d',polar&&continent.id==='antarctica'?continent.polarPath:continent.path);
      path.classList.toggle('atlas-land-muted',Boolean(key&&continent.id!==key));
      path.classList.toggle('atlas-land-selected',continent.id===key);
      path.hidden=polar&&continent.id!=='antarctica';
      path.style.display=path.hidden?'none':'';
      path.setAttribute('aria-pressed',String(continent.id===key));
    });
    shell.querySelector('.atlas-world-labels').style.display=key?'none':'';
    const pins=$('.atlas-pins');
    pins.innerHTML=key?entries.filter(e=>e[2]===key).map((e,i)=>{
      const [x,y]=project(e[3],e[4],polar);
      // Nearby habitats get small callouts; the ink dot always retains its actual location.
      const offset=key==='north-america'&&i===1?[-17,-24]:key==='north-america'&&i===2?[-5,23]:key==='africa'&&i===0?[-24,-9]:key==='africa'&&i===1?[24,14]:[0,-12];
      const pointX=x+offset[0],pointY=y+offset[1];
      return `<path class="atlas-leader" d="M${x},${y}L${pointX},${pointY}"/><circle class="atlas-habitat-dot" cx="${x}" cy="${y}" r="2"/><g class="atlas-pin" data-x="${pointX}" data-y="${pointY}" data-entry="${e[0]}" role="button" tabindex="0" aria-label="Explore ${esc(e[1])}, ${esc(e[5])}" aria-pressed="false"><title>${esc(e[1])} · ${esc(e[5])}</title><circle class="atlas-pin-halo" r="43"/><g class="atlas-pin-face">${icon(e)}</g></g>`;
    }).join(''):'';
    pins.querySelectorAll('[data-entry]').forEach(pin=>{
      const select=()=>detail(entries.find(e=>e[0]===pin.dataset.entry),true);
      on(pin,'click',select);on(pin,'keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();select();}});
    });
    renderDiscoveries();
    setBox(key?map.continents.find(c=>c.id===key).focus:[-15,-10,1030,530]);
  }
  function renderDiscoveries() {
    const list=$('.atlas-discoveries');
    list.innerHTML=selected?entries.filter(e=>e[2]===selected).map(e=>`<button type="button" class="atlas-discovery" data-entry="${e[0]}" aria-pressed="false"><svg viewBox="-44 -46 88 92" aria-hidden="true">${icon(e)}</svg><span>${esc(e[1])}<small>${esc(e[5])}</small></span></button>`).join(''):'';
    list.querySelectorAll('button').forEach(button=>on(button,'click',()=>detail(entries.find(e=>e[0]===button.dataset.entry),true)));
  }
  shell.querySelectorAll('[data-continent]').forEach(button=>on(button,'click',()=>chooseContinent(button.dataset.continent)));
  on($('.atlas-reset'),'click',()=>{if(isAnimal)$('select').value='';chooseContinent('');});
  if(isAnimal) {
    shell.querySelectorAll('[data-view]').forEach(button=>on(button,'click',()=>{
      shell.querySelectorAll('[data-view]').forEach(tab=>tab.setAttribute('aria-pressed',String(tab===button)));
      $('.atlas-animal-picker').hidden=button.dataset.view!=='animal';
      if(button.dataset.view==='animal')$('select').focus();
    }));
    on($('select'),'change',event=>{
      const entry=entries.find(e=>e[0]===event.target.value);
      if(entry){chooseContinent(entry[2]);detail(entry);}
    });
  }
  fetch(new URL('./atlas-world.json',import.meta.url),{signal}).then(response=>{
    if(!response.ok)throw new Error('Map unavailable');return response.json();
  }).then(data=>{
    if(dead)return;
    map=data;
    $('.atlas-map-wrap').innerHTML=`<svg class="atlas-map" viewBox="-15 -10 1030 530" role="group" aria-labelledby="${id}-title ${id}-description"><title id="${id}-title">Explore the seven continents</title><desc id="${id}-description">Choose a continent to zoom in and meet ${isAnimal?'animals in example habitats':'places around the world'}. The buttons above offer the same navigation.</desc><defs><pattern id="${id}-pencil" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-25)"><path d="M0 0V9" stroke="#fff6da" stroke-opacity=".3" stroke-width="3"/></pattern></defs><g class="atlas-lands">${map.continents.map(c=>`<path class="atlas-land" data-land="${c.id}" d="${c.path}" fill="${c.color}" role="button" tabindex="0" aria-label="Explore ${esc(c.name)}" aria-pressed="false"/>`).join('')}</g><g class="atlas-world-labels" aria-hidden="true">${map.continents.map(c=>`<text x="${c.label[0]}" y="${c.label[1]}" text-anchor="middle">${esc(c.name)}</text>`).join('')}</g><g class="atlas-pins"></g></svg>`;
    shell.querySelectorAll('.atlas-land').forEach(path=>{
      const select=()=>chooseContinent(path.dataset.land);
      on(path,'click',select);on(path,'keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();select();}});
    });
    chooseContinent(selected);
  }).catch(error=>{
    if(dead||error.name==='AbortError')return;
    $('.atlas-map-wrap').innerHTML='<p class="atlas-loading">The atlas couldn’t unfold just now. You can still choose a continent above to meet its discoveries.</p>';
    renderDiscoveries();
  });
  let observer;
  if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(sizePins);observer.observe(shell);}
  return ()=>{dead=true;controller.abort();cancelAnimationFrame(frame);observer?.disconnect();};
}
