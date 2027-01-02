{
/* clips with a smaller copy, name-s.mp4, for phones */ const LIGHT = ['ballgame', 'dandd', 'deer', 'drift', 'drive', 'football', 'friends', 'gymgame', 'hoop', 'parade', 'school', 'slide'];
const $ = (id) => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const AGAIN = { bridge: 2, friends: 2, drift: 5, home: 2, dandd: 2, school: 2, drive: 3, eat: 2, cruise: 2, crowd: 2, fourway: 2, 'phone-street': 2, 'phone-pile': 2, 'phone-drive': 2, ballgame: 5, football: 6, gymgame: 5, hoop: 2, xmas: 2, deer: 3, 'make-clothes': 4, 'make-hair': 4, 'make-face': 4, 'make-mix': 4 } /* made again: a new address, so nobody is shown the old one */, late = (f) => (AGAIN[f] ? `?${AGAIN[f]}` : '');
const pic = (f, alt, cap, cls = '') => `<figure class="${cls}"><button class="see" type="button"><img src="media/${f}.jpg${late(f)}" alt="${alt}" loading="lazy" width="1600" height="900"></button><figcaption>${cap}</figcaption></figure>`;
$('places').innerHTML = [
  ['fourway', 'The four-way stop at Connell and 3rd with the bank and the bingo hall', 'Four-way stop, bank and bingo hall'],
  ['pool', 'The pool hall on Connell with the car wash past the corner', 'Pool hall and car wash'],
  ['chat', 'A huge chatpile rising behind the trees', 'The chatpiles', 'full'],
  ['koronis', 'Koronis Drug on Connell, with its sign out over the sidewalk', 'Koronis Drug'],
  ['betty', 'The white frame Betty’s Dairy Inn with its ice cream cone and sign', 'Betty’s Dairy Inn'],
  ['hayman', 'The way in to the football field, with Hayman Field in an arch of wire between two red posts', 'The way in to Hayman Field', 'full'],
  ['field', 'Inside the field, with the rock wall, the gate and the white Picher Gorillas building', 'Inside the field, by the rock wall'],
  ['gym', 'The gym on A Street, white with a long green roof, Picher-Cardin High School and home of the Gorillas painted across the front', 'The gym on A Street'],
  ['carbath', 'The brown brick car wash on Connell with Car Bath in yellow letters and the water tower behind it', 'The Car Bath on Connell'],
  ['ballfield', 'The baseball field, with painted boards of local businesses along the outfield fence and a chatpile behind it', 'The baseball field, with the local businesses’ boards on the fence'],
  ['wall', 'A tall chatpile with one side dug away, showing layers of gravel, gullies and a pinnacle on the rim', 'The south Connell chatpile, looking west', 'full'],
  ['fuzzy', 'Fuzzy’s, a tin building with wagon wheels out front', 'Fuzzy’s'],
  ['lion', 'Lion Supply on Main Street with a bottle machine by the door', 'Lion Supply'],
  ['cavein', 'A round cave-in partly filled with water in the flat chat by a chatpile', 'A cave-in out by the chatpiles'],
  ['ruins', 'Rows of broken concrete footings standing on flat chat', 'What was left of a mill'],
  ['pile', 'View over the town from the top of a tall chatpile', 'From the top of the chatpile', 'full'],
  ['bridge', 'The road going over an old bridge with concrete railings, a creek on either side and a big chatpile right behind it', 'Mineral Heights Hill Bridge', 'full'],
  ['raft', 'Four boys drifting across a pond on a homemade raft of white foam blocks and boards', 'Kids on a homemade raft'],
  ['sandlot', 'Boys playing flag football on an empty lot, with a man at quarterback', 'Flag football'],
  ['funeral', 'The long brick front of Paul Thomas Funeral Home', 'Paul Thomas Funeral Home'],
  ['tower', 'The white Picher water tower beside a pond', 'The water tower'],
  ['flock', 'A big flock of blackbirds wheeling in the evening sky over town, with chatpiles behind', 'Blackbirds over town in the fall', 'full'],
  ['home', 'A brick house on the left with a maroon coupe parked on the grass, and chatpiles rising past the end of the street', 'Home', 'full'],
].map((q) => pic(...q)).join('');
$('acts').innerHTML = [
  ['drift', 'A maroon coupe sliding sideways down snowy Connell past the bingo hall, then swinging its tail the other way and stopping across the road', 'Slide through the snow', 'Hold the emergency brake in a turn and the tail comes around. It works on dry streets too, but snow makes it easy. In winter there are slick patches of ice on the streets, and the ponds freeze hard enough to walk on. Snowmen turn up in a few front yards, and kids sled down the chatpiles and climb back up to go again.'],
  ['drive', 'Driving an orange 1969 fastback past the stores downtown', 'Drive around', 'Late-sixties fastbacks, two-tone pickups, motorcycles, bicycles: take nearly any of them. Friends can ride along, a crash leaves real dents, and people on foot jump out of the way when they can.'],
  ['', 'A car with its lights on in the evening', 'Cruise with the radio on', 'Turn on the radio in any car and a small YouTube window plays real hits of the 80s, and a few older favorites.', 'cruise'],
  ['football', 'A Picher quarterback throws deep under the lights and the end runs it in for a touchdown', 'Friday night football', 'Play any open position on either side, with full teams. Throw it soft or hard, cut, spin, break a tackle or dive for one, or just watch from the bleachers. The lights come on at seven.'],
  ['ballgame', 'A Little League batter hits the pitch and a runner comes down the line from third to score', 'Little League baseball', 'Everybody is a kid again. Take a place on the Miners or the Drillers. Throw a fastball, a curve or a slow ball, swing away or bunt, steal a base, slide in, or dive for one in the field. The computer’s kids fill in for whoever isn’t there.'],
  ['gymgame', 'A Gorilla takes a pass in the gym, drives past two Tigers and lays the ball in, and the crowd jumps up', 'Gorilla basketball', 'Five on five in the gym, with the bleachers full. Bring the ball up, pass, fake, shoot, block shots and steal the ball. Play any open position for the Gorillas or the Tigers, any time of year.'],
  ['', 'Two friends eating at the D&amp;D Drive-In', 'Eat at D&amp;D', 'Have a burger, an ice cream cone or a bottle of pop with friends.', 'eat'],
  ['hoop', 'A boy in a letterman jacket makes two shots in a row at the hoop by the school', 'Baskets, pool and bingo', 'Shoot baskets by the school, or play eight ball and two arcade machines at the pool hall. At the bingo hall everybody gets a free card, a caller draws the numbers, and the first to get a line yells “Bingo!” The town keeps the best scores.'],
  ['deer', 'A buck, three does and a fawn graze among fall trees, look up, and bound away', 'Go exploring', 'Deer graze in the woods and bolt if you come too close. Dogs and cats wander the yards, blackbirds flock overhead and hawks circle the chatpiles. There are ponds and back roads to find, too.'],
].map(([f, alt, t, s, still, wide]) => still ? `<div class="${wide ?? ''}"><figure><button class="see" type="button"><img src="media/${still}.jpg${late(still)}" alt="${alt}" loading="lazy" width="1600" height="900"></button></figure><h3>${t}</h3><p>${s}</p></div>` : `<div class="${wide ?? ''}"><figure class="clip"><video data-v="${f}" muted loop playsinline preload="none" poster="media/${f}.jpg${late(f)}" aria-label="${alt}">${LIGHT.includes(f) ? `<source src="media/${f}-s.mp4${late(f)}" type="video/mp4" media="(max-width:1000px)">` : ''}<source src="media/${f}.mp4${late(f)}" type="video/mp4"></video></figure><h3>${t}</h3><p>${s}</p></div>`).join('');
$('feasts').innerHTML = [['halloween', 'Trick-or-treaters dressed as a witch, a robot, a pumpkin and a ghost in front of a porch', 'Halloween'], ['xmas', 'A brick house in the snow with Christmas lights along the roof and a snowman in the front yard', 'Christmas'], ['fourth', 'Fireworks over a chatpile', 'Fourth of July']].map((q) => pic(...q)).join('');
$('screens').innerHTML = [['people', 'The list of people in town', 'Who’s in town'], ['controls', 'All the keys for walking, driving, talking and playing in one window', 'Every control, one key away'], ['map', 'The town map seen from above', 'Pick any spot on the map and go there'], ['memory', 'Writing a memory with a picture at a building', 'Saving a memory (this one is an example)'], ['photo', 'A group photo of thirteen people in front of the high school', 'A group photo'], ['crowd', 'A big crowd standing around outside', 'A test with 100 made-up players']].map((q) => pic(...q)).join('');
$('faces').innerHTML = [['make-face', 'The character screen with a red-bearded man and a page of faces to choose from', 'Pick a face'], ['make-mix', 'The character screen with a young woman and a second face mixed in', 'Mix in a second one'], ['make-hair', 'The character screen with a blonde girl and a page of hairstyles', 'Pick the hair'], ['make-clothes', 'The character screen with a boy in a letter jacket and dozens of tops to choose from', 'Pick the clothes']].map((q) => pic(...q)).join('');
$('phones').innerHTML = [['phone-street', 'In front of the high school on a phone'], ['phone-drive', 'Driving on a phone'], ['phone-pile', 'On a chatpile on a phone']].map(([f, alt]) => pic(f, alt, '')).join('');
$('keys').innerHTML = [['W A S D or arrows', 'Walk or drive'], ['Mouse', 'Look around'], ['Shift, Space', 'Run, jump'], ['Space, driving', 'Emergency brake: drift'], ['E', 'Get in a car, or talk'], ['C', 'Slide down a chatpile'], ['R', 'Join a race, or play football, baseball or basketball'], ['Enter', 'Chat'], ['Tab', 'See who’s in town'], ['J', 'Friends and messages'], ['B', 'Map'], ['M', 'Save a memory'], ['K', 'Show all controls'], ['Esc', 'Menu']].map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('');

const looks = [['fall', 'Fall day', 'The high school on a clear fall afternoon'], ['night', 'Night', 'The high school at night'], ['storm', 'Thunderstorm', 'The high school in a thunderstorm'], ['snow', 'Snow', 'The high school in the snow'], ['spring', 'Spring', 'The high school on a spring morning']];
$('frames').innerHTML = looks.map(([f, , alt], i) => `<img src="media/look-${f}.jpg?2" alt="${alt}" class="${i ? '' : 'on'}" ${i ? 'aria-hidden="true" ' : ''}loading="lazy">`).join('');
$('pick').innerHTML = looks.map(([, t], i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join('');
$('pick').onclick = (e) => { const all = [...$('pick').children], n = all.indexOf(e.target.closest('button')); if (n < 0) return; all.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); [...$('frames').children].forEach((m, i) => { m.classList.toggle('on', i === n); m.toggleAttribute('aria-hidden', i !== n); if (i !== n) m.setAttribute('aria-hidden', 'true'); }); };

// clips play while they are on screen; if the phone won't start them by itself, or motion is unwelcome, a play button shows
const button = (v) => { const box = v.parentElement; if (box.querySelector('.play')) return; const b = document.createElement('button'); b.className = 'play'; b.type = 'button'; b.setAttribute('aria-label', 'Play the clip'); b.onclick = () => { v.controls = true; v.play(); b.remove(); }; box.append(b); };
const first = (v) => !!v.closest('.first');
const eye = new IntersectionObserver((l) => { for (const { target: v, isIntersecting: on } of l) { if (!on) v.pause(); else if (!v.controls || first(v)) v.play()?.catch((e) => { if (e.name === 'NotAllowedError' && !first(v)) button(v); }); } }, { threshold: 0.25 });
for (const v of document.querySelectorAll('video')) { if (calm) { v.removeAttribute('autoplay'); v.pause(); if (!first(v)) button(v); } else eye.observe(v); }

const big = $('big');
document.addEventListener('click', (e) => { const b = e.target.closest('.see'); if (!b) return; const m = b.querySelector('img'), i = new Image(); i.src = m.src; i.alt = m.alt; $('bigbox').replaceChildren(i); $('bigsay').textContent = m.alt; big.showModal(); });
$('shut').onclick = () => big.close(); $('bigbox').onclick = () => big.close();

// asking for an invite: a form service sends it on by email, since these pages have no server of their own
const ask = $('ask'), TO = ask.action, told = ask.querySelector('.told');
const wrong = { 'ask-name': (v) => v ? '' : 'Please enter your name.', 'ask-email': (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Please enter an email address, like name@example.com.', 'ask-how': (v) => v ? '' : 'Please say a little about how you knew Picher.' };
const check = (id) => { const i = $(id), t = wrong[id](i.value.trim()); i.setAttribute('aria-invalid', !!t); $(id + '-no').textContent = t; return !t; };
for (const id of Object.keys(wrong)) $(id).addEventListener('input', () => { if ($(id).getAttribute('aria-invalid') === 'true') check(id); });
ask.onsubmit = async (e) => {
  e.preventDefault(); const bad = Object.keys(wrong).filter((id) => !check(id)); if (bad.length) { $(bad[0]).focus(); return; } const b = ask.querySelector('button'), v = Object.fromEntries(new FormData(ask)); if (b.disabled) return; b.disabled = true; b.textContent = 'Sending…'; told.className = 'told'; told.textContent = '';
  try {
    if (!v.botcheck) { delete v.botcheck; const r = await fetch(TO, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify({ ...v, name: v.name.trim(), email: v.email.trim(), message: v.message.trim() }), signal: AbortSignal.timeout(20000) }), q = await r.json().catch(() => ({})); if (!r.ok || String(q.success) !== 'true') throw new Error('not sent'); }
    const p = document.createElement('p'); p.className = 'done'; p.tabIndex = -1; p.textContent = `Thank you, ${v.name.trim()}. Your request is on its way. Watch ${v.email.trim()} for your invite, and look in the spam folder too. If you hear nothing within a week, write to support@picher1984.com.`; ask.replaceChildren(p); p.focus();
  } catch { b.disabled = false; b.textContent = 'Send my request'; told.className = 'told bad'; told.innerHTML = 'That didn’t go through. Try again in a minute, or write to <a href="mailto:support@picher1984.com">support@picher1984.com</a>.'; }
};
// the form is folded away until somebody asks for it, and a refresh folds it away again; a link sent to a friend still opens it
const box = $('askbox'), again = performance.getEntriesByType('navigation')[0]?.type === 'reload', unfold = () => { box.open = true; $('invite').scrollIntoView({ behavior: calm ? 'instant' : 'smooth' }); $('ask-name')?.focus({ preventScroll: true }); };
for (const a of document.querySelectorAll('a[href="#invite"]')) a.onclick = (e) => { e.preventDefault(); unfold(); };
if (location.hash === '#invite') { history.replaceState(null, '', location.pathname + location.search); if (!again) unfold(); }
// the pictures are put in after the page opens, so a link to one part of it has to be followed again
if (/^#[\w-]+$/.test(location.hash)) $(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
}
