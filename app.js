// ==========================================
// 1. Navegação e Menu Dropdown
// ==========================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
const githubDropdown = document.getElementById('githubDropdown');
const githubDropdownBtn = document.getElementById('githubDropdownBtn');

if (mobileMenuBtn && mainNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });
}

if (githubDropdown && githubDropdownBtn) {
  githubDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = githubDropdown.classList.toggle('open');
    githubDropdownBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!githubDropdown.contains(e.target)) {
      githubDropdown.classList.remove('open');
      githubDropdownBtn.setAttribute('aria-expanded', 'false');
    }
  });

  githubDropdown.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      githubDropdown.classList.remove('open');
      githubDropdownBtn.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('open');
    });
  });
}

// ==========================================
// 2. Sistema Bilíngue Completo (PT / EN)
// ==========================================
let currentLang = 'pt';
const ptOriginals = { text: new Map(), html: new Map() };

document.querySelectorAll('[data-i18n]').forEach((el) => {
  ptOriginals.text.set(el, el.textContent);
});
document.querySelectorAll('[data-i18n-html]').forEach((el) => {
  ptOriginals.html.set(el, el.innerHTML);
});

const enDict = {
  'brand.sub': 'Beginner Learning Portal',
  'nav.start': 'First Steps',
  'nav.history': 'History & Timeline',
  'nav.illustrations': 'Illustrations & Sheet Music',
  'nav.virtual': 'Virtual Drums',
  'nav.github': 'GitHub Projects',
  'nav.infographic': 'Infographic & AI',
  'nav.video': '▶ Video Tutorial',
  'menu.p1': '100 rudiments & hand coordination',
  'menu.p2t': 'Drum Fill Trainer ↗',
  'menu.p2': '100 drum fills in time',
  'menu.p3t': 'Rock Drum Trainer ↗',
  'menu.p3': '100 classic rock songs & beats',
  'menu.p4': 'Step-by-step full song studio',
  'menu.all': 'See full explanation of all 4 projects →',

  'hero.pill': '100% Free • Simple Language • Bilingual (PT / EN) • No Drum Kit Needed at Home',
  'hero.title': 'Learn Drums from Scratch, at Your Own Pace and Without Complication',
  'hero.lead': 'Never held a drumstick before? No problem! Here you learn the history of the instrument, see step-by-step posture and sheet-music illustrations, test real sounds on screen, and level up using <strong>4 free apps</strong> hosted on GitHub.',
  'hero.cta1': 'Start with First Steps',
  'hero.cta2': '🎨 View Illustrations & Sheet Music',
  'hero.cta3': '▶ Watch Video Tutorial',
  'hero.stat1': 'Integrated on GitHub',
  'hero.stat2': 'Exercises, Fills & Songs',
  'hero.stat3': 'Translated Portal & Apps',

  'trail.title': 'Your Learning Path',
  'trail.s1': 'Step 1',
  'trail.t1': 'Learn the basics & posture right here',
  'trail.d1': 'Meet the drum pieces, count "1, 2, 3, 4", explore illustrations and play the virtual kit.',
  'trail.s2': 'Step 2',
  'trail.t2': 'Loosen your hands in DrumPad Academy',
  'trail.d2': 'Practice alternating right and left hands without rushing.',
  'trail.s3': 'Step 3',
  'trail.t3': 'Learn Fills and Rock Grooves',
  'trail.d3': 'Use the Drum Fill Trainer and Rock Drum Trainer.',
  'trail.s4': 'Step 4',
  'trail.t4': 'Play a complete song: Epic!',
  'trail.d4': 'Challenge yourself with the Faith No More — Epic studio.',

  's1.kicker': 'For Total Beginners',
  's1.title': 'First Steps on the Drums (No Mystery)',
  's1.sub': 'Forget complicated jargon. Everything you need to start today is explained below in plain English.',
  's1.c1.title': '1. Meet the Main Pieces',
  's1.c1.p': 'A drum kit looks big, but 90% of songs use just <strong>3 pieces</strong>:',
  's1.c1.l1': '<strong>Bass Drum (Kick):</strong> The big floor drum. Played with your <em>right foot</em>. Makes a deep "BOOM" sound.',
  's1.c1.l2': '<strong>Snare Drum:</strong> The drum between your legs. Played with your <em>left hand</em>. Makes a crisp "CRACK".',
  's1.c1.l3': '<strong>Hi-Hat:</strong> Two closed cymbals on the left. Played with your <em>right hand</em> ("TSI-TSI").',
  's1.c1.l4': '<strong>Toms, Floor Tom & Crash:</strong> Used for <em>drum fills</em> and ending musical phrases.',

  's1.c2.title': '2. How to Hold Drumsticks',
  's1.c2.p': 'Never squeeze hard! The stick should bounce freely like a basketball:',
  's1.c2.l1': '<strong>Balance point:</strong> Hold the stick about one-third up from the bottom.',
  's1.c2.l2': '<strong>Light pinch:</strong> Rest it between your <em>thumb</em> and the first crease of your <em>index finger</em>.',
  's1.c2.l3': '<strong>Other fingers:</strong> Gently wrap around the stick without tension.',
  's1.c2.l4': '<strong>Posture:</strong> Sit with a straight back, relaxed shoulders, and knees at a 90°–100° angle.',

  's1.c3.title': '3. The Secret of Rhythm: Count to 4',
  's1.c3.p': 'Almost all rock and pop works by counting out loud: <strong>1 — 2 — 3 — 4</strong> non-stop.',
  's1.c3.l1': '<strong>On 1 and 3:</strong> Step on the <em>Bass Drum</em> ("BOOM").',
  's1.c3.l2': '<strong>On 2 and 4:</strong> Hit the <em>Snare</em> ("CRACK").',
  's1.c3.l3': '<strong>On 1, 2, 3 and 4:</strong> Tap the <em>Hi-Hat</em> ("TSI").',
  's1.c3.l4': '<strong>What is BPM?</strong> It means "beats per minute". Low BPM (60) is slow; high BPM (120) is fast. Always start slow!',

  'road.title': '📅 Simple 4-Week Roadmap (15 minutes a day)',
  'road.w1b': 'Week 1',
  'road.w1t': 'Loose Hands',
  'road.w1d': 'Practice alternating right and left hands on a pillow or Virtual Drums. Open <strong>DrumPad Academy</strong> on exercises 1 to 5.',
  'road.w2b': 'Week 2',
  'road.w2t': 'Your First Groove',
  'road.w2d': 'Combine kick (1 & 3) + snare (2 & 4) + hi-hat (1-2-3-4) at 65 BPM. Test short fills in <strong>DrumFill Academy</strong>.',
  'road.w3b': 'Week 3',
  'road.w3t': 'Rock Beats',
  'road.w3d': 'Open <strong>Rock Drum Trainer</strong>, pick easy songs (Level 1) and use the Loop A-B button to repeat tricky parts.',
  'road.w4b': 'Week 4',
  'road.w4t': 'Full Song',
  'road.w4d': 'Open <strong>Faith No More — Epic</strong> in <em>Simplified Mode</em> and play measure by measure to the end!',

  'hist.kicker': 'From Multiple Musicians to One Instrument',
  'hist.title': 'History of the Drum Kit & Timeline',
  'hist.sub': 'Did you know that before 1909 it took 3 or 4 separate musicians to play what one drummer plays alone today? Discover how the drum kit was born.',
  'hist.why.title': 'How Did the "Drum Kit" Start?',
  'hist.why.p1': 'In the 19th century, military bands and orchestras had one musician for the bass drum, another for the snare, and another for cymbals. In New Orleans theaters and clubs, space and budgets were tight—so drummers grouped everything around one chair, creating the "trap set".',
  'hist.why.p2': 'In Portuguese this set is called "bateria", and in English "drum kit" or "drum set" — a unified battery of percussion instruments.',
  'hist.key.title': 'The 1909 Invention That Changed Music',
  'hist.key.p1': 'The big breakthrough was the practical bass drum pedal patented by William F. Ludwig in 1909. With the right foot playing the bass drum, both hands were free to play snare, cymbals, and effects simultaneously.',
  'hist.key.p2': 'Soon after, the foot-operated hi-hat arrived, completing the 4-limb coordination that defines modern drumming.',
  'tl.heading': 'Timeline: How the Drum Kit Evolved Worldwide',
  'tl.1.t': 'Street Bands & "Double Drumming"',
  'tl.1.d': 'New Orleans musicians begin playing bass drum and snare together using a single stick or makeshift wooden pedals.',
  'tl.2.t': 'The Ludwig Pedal',
  'tl.2.d': 'William F. Ludwig patents the first modern spring-driven bass drum pedal. The modern drum kit is officially born.',
  'tl.3.t': 'Jazz Era & the Hi-Hat',
  'tl.3.d': 'The hi-hat stand and tunable toms appear. Drummers like Gene Krupa and Buddy Rich turn the drummer into a stage star.',
  'tl.4.t': 'Rock Explosion & Plastic Heads',
  'tl.4.d': 'Mylar plastic drumheads replace animal skin, handling heavy hitting. Ringo Starr, John Bonham, and Keith Moon define rock.',
  'tl.5.t': 'Arrival of Electronic Drums',
  'tl.5.d': 'Electronic pads (Simmons, Roland) and MIDI arrive, enabling silent headphone practice and studio-quality samples.',
  'tl.6.y': '2000–Today',
  'tl.6.t': 'Hybrid Kits, Mesh Heads & AI',
  'tl.6.d': 'Silent mesh drumheads, hybrid acoustic-electronic kits, and interactive AI learning platforms — just like this portal!',

  'guide.kicker': 'Complete Educational Guide',
  'guide.title': 'Drum Types, Accessories, Posture & Reading Sheet Music',
  'guide.sub': 'Explore the differences between acoustic and electronic drums, kit variations, essential gear, and step-by-step visual diagrams.',
  'comp.title': '🔊 Acoustic Drums vs. ⚡ Electronic Drums',
  'comp.ac.badge': 'Acoustic (Traditional)',
  'comp.ac.title': 'Natural sound of wood and bronze',
  'comp.ac.l1': '<strong>How it works:</strong> Sound comes from real vibration of drumheads, wooden shells, and bronze cymbals.',
  'comp.ac.l2': '<strong>Strength:</strong> Unmatched expression and dynamics; every hit naturally changes tone.',
  'comp.ac.l3': '<strong>Watch out:</strong> Very loud (95–115 dB). Apartments require mufflers or soundproofing.',
  'comp.ac.l4': '<strong>Best for:</strong> Live gigs, recording studios, houses with space, and classic feel.',
  'comp.el.badge': 'Electronic (Digital)',
  'comp.el.title': 'Silent practice with headphones',
  'comp.el.l1': '<strong>How it works:</strong> Sensors inside rubber or mesh pads trigger recorded studio sounds inside a module.',
  'comp.el.l2': '<strong>Strength:</strong> Practice late at night with headphones, compact footprint, easy USB/MIDI recording.',
  'comp.el.l3': '<strong>Watch out:</strong> Electronic cymbals feel different from metal cymbals; requires power.',
  'comp.el.l4': '<strong>Best for:</strong> Apartments, home beginners, and quick home-studio recording.',

  'kits.title': '🎛️ Main Drum Kit Variations',
  'kits.k1.t': 'Jazz / Bop Kit',
  'kits.k1.d': 'Small 18" kick, snare, 1 rack tom, 1 floor tom. Open, light sound and easy to carry.',
  'kits.k2.t': 'Standard Kit (Rock / Pop)',
  'kits.k2.d': 'The world’s most popular setup: 20"/22" kick, snare, 2 rack toms, 1 floor tom. Fits almost any style.',
  'kits.k3.t': 'Heavy / Double-Bass Kit',
  'kits.k3.d': 'Extra toms, extra cymbals, and two bass drums (or double pedal) for fast metal & hard rock.',
  'kits.k4.tag': 'Compact',
  'kits.k4.t': 'Cocktail / Hybrid Kit',
  'kits.k4.d': 'Mixes compact acoustic drums with electronic pads for small venues and modern live shows.',

  'illus.title': '🎨 Illustrations, Arrow Flows & Visual Guides',
  'il1.title': 'Drum Kit Anatomy (Top-Down View)',
  'il1.sub': 'Standard right-handed layout — where each piece sits around the throne',
  'il2.title': 'How to Sit & Proper Posture',
  'il2.sub': 'Angles that prevent back pain and give your feet solid control',
  'il3.title': 'How to Hold & Strike the Stick (Stroke Flow)',
  'il3.sub': 'Light fulcrum pinch + wrist motion and natural rebound',
  'il4.title': 'Essential Drummer Accessories',
  'il4.sub': 'Gear that helps you practice at home and protect your ears',
  'il5.title': 'Visual Guide to Reading Drum Sheet Music (No Fear!)',
  'il5.sub': 'In drum notation, each line/space is a drum piece — not do-re-mi pitch!',
  'il5.btn': '▶ Listen to this Example Measure',

  'svg.kick': 'KICK',
  'svg.snare': 'SNARE',
  'svg.floor': 'FLOOR TOM',
  'svg.hihat': 'HI-HAT',
  'svg.crash': 'CRASH',
  'svg.ride': 'RIDE',
  'svg.throne': 'THRONE',
  'svg.front': '▲ FRONT (AUDIENCE) ▲',
  'svg.leftfoot': 'Left Foot: Hi-Hat',
  'svg.rightfoot': 'Right Foot: Kick Pedal',
  'svg.spine': 'Straight Spine',
  'svg.shoulders': 'Relaxed shoulders',
  'svg.snareh': 'Snare at waist height',
  'svg.pedal': 'Heel free on pedal',
  'svg.gripTitle': '1. BALANCE POINT (FULCRUM)',
  'svg.fulcrum': 'Pinch: Thumb + Index (1/3)',
  'svg.butt': 'Leave ~2–3 fingers at butt',
  'svg.fingers': 'Other fingers rest lightly without squeezing',
  'svg.strokeTitle': '2. STROKE FLOW (DON’T HIT WITH YOUR SHOULDER!)',
  'svg.st1': '1. PREPARE',
  'svg.st1a': 'Rotate wrist',
  'svg.st1b': 'upward',
  'svg.st2': '2. STRIKE',
  'svg.st2a': 'Drop fast',
  'svg.st2b': 'to head center',
  'svg.st3': '3. REBOUND',
  'svg.st3a': 'Let the stick',
  'svg.st3b': 'bounce back!',
  'svg.acc1': 'Sticks 5A / 7A',
  'svg.acc1d': '5A is the best all-rounder',
  'svg.acc2': 'Practice Pad',
  'svg.acc2d': 'Silent hand training',
  'svg.acc3': 'Ear Protection',
  'svg.acc3d': 'Must-have for acoustic',
  'svg.acc4': 'Metronome',
  'svg.acc4d': 'Keeps steady timing',
  'svg.acc5': 'Kick Pedal',
  'svg.acc5d': 'Single or Double',
  'svg.acc6': 'Drum Throne',
  'svg.acc6d': 'Stable & adjustable',
  'svg.staffTitle': '5-LINE DRUM STAFF (BASIC 4/4 GROOVE)',
  'svg.mapHH': 'Hi-Hat (above 5th line)',
  'svg.mapSnare': 'Snare (3rd space)',
  'svg.mapKick': 'Bass Drum (1st space)',
  'svg.noteTip': 'Golden rule: "×" always means Cymbals (Hi-Hat/Crash/Ride) and solid dots mean Drums (Snare/Kick/Toms).',

  'vk.kicker': 'Try Now Without Installing Anything',
  'vk.title': 'Virtual Drum Kit for Beginners',
  'vk.sub': 'Click the pads below or use your computer keyboard. You can also turn on the <strong>Automatic Groove</strong> to hear how "1, 2, 3, 4" sounds in action!',
  'vk.demo': '▶ Play First Groove (1-2-3-4)',
  'vk.speed': 'Speed:',
  'vk.count': 'Count:',
  'vk.hint': '💡 Tip: click any piece above or press Space, A, S, D, Q, W, E, R on your keyboard.',
  'pad.q': 'Key Q',
  'pad.w': 'Key W',
  'pad.e': 'Key E',
  'pad.r': 'Key R',
  'pad.a': 'Key A',
  'pad.s': 'Key S',
  'pad.d': 'Key D',
  'pad.space': 'SPACE',
  'pad.crash': 'Crash Cymbal',
  'pad.crashd': 'Ends drum fills',
  'pad.tom1': 'Tom 1 (High)',
  'pad.tom1d': 'For fills',
  'pad.tom2': 'Tom 2 (Mid)',
  'pad.tom2d': 'For fills',
  'pad.ride': 'Ride Cymbal',
  'pad.rided': 'For choruses',
  'pad.hihat': 'Hi-Hat',
  'pad.hihatd': 'Right hand (1-2-3-4)',
  'pad.snare': 'Snare ("CRACK")',
  'pad.snared': 'Left hand (2 & 4)',
  'pad.kick': 'Kick ("BOOM")',
  'pad.kickd': 'Right foot (1 & 3)',
  'pad.floor': 'Floor Tom (Low)',
  'pad.floord': 'End of fills',

  'gh.kicker': 'GitHub Projects Menu',
  'gh.title': '4 Free Trainers to Level Up Your Drumming',
  'gh.sub': 'All four projects are live on the author’s GitHub (<strong>welles-abreu</strong>) with Portuguese & English support. See what each one does:',
  'gh.openApp': 'Open Online App ↗',
  'gh.viewCode': 'GitHub Code',

  'p1.badge': 'Project 1 • Hands & Basics',
  'p1.sub': 'Master of Rudiments',
  'p1.desc': '<strong>In plain English:</strong> It’s a gym for your hands. Before playing the whole kit, drummers train simple right/left sticking patterns (called <em>rudiments</em>) to build control and speed.',
  'p1.l1': '✅ <strong>100 progressive exercises</strong> from zero to advanced.',
  'p1.l2': '✅ Easy BPM speed control and exercise search.',
  'p1.l3': '✅ Button to mark each exercise as mastered.',

  'p2.badge': 'Project 2 • Transitions',
  'p2.title': 'Drum Fill Trainer',
  'p2.desc': '<strong>In plain English:</strong> A "fill" is that exciting roll around the drums right before a chorus. This app teaches <strong>100 drum fills</strong> without letting you lose the beat.',
  'p2.l1': '✅ <strong>Fill Only</strong> or <strong>Musical Context</strong> mode (3 bars groove + fill + crash).',
  'p2.l2': '✅ Tracks your max BPM speed record on every fill.',
  'p2.l3': '✅ Save and export your progress anytime.',

  'p3.badge': 'Project 3 • Repertoire',
  'p3.title': 'Rock Drum Trainer',
  'p3.desc': '<strong>In plain English:</strong> Time to play real rock beats! Features <strong>100 rock songs</strong> sorted by length and difficulty, starting with classics like <em>We Will Rock You</em>.',
  'p3.l1': '✅ Choose between <strong>Level 1, 2, or 3</strong> on the same song.',
  'p3.l2': '✅ <strong>Loop A-B</strong> to repeat only the tricky section.',
  'p3.l3': '✅ Built-in metronome and option to mute the guide track.',

  'p4.badge': 'Project 4 • Full Song',
  'p4.desc': '<strong>In plain English:</strong> A dedicated studio for one iconic song: <em>"Epic"</em> by Faith No More (87 BPM). Shows you exactly what to hit in every measure from start to finish.',
  'p4.l1': '✅ <strong>Simplified Mode</strong> (beginner-friendly) and <strong>Original Mode</strong>.',
  'p4.l2': '✅ Step measure by measure and use <strong>Auto +2 BPM</strong> to speed up gradually.',
  'p4.l3': '✅ Even includes a built-in video recorder for your practice!',

  'info.kicker': 'Behind the Scenes',
  'info.title': 'Infographic: The Portal, Projects & AI/Agents Workflow',
  'info.sub': 'See visually how this portal and the 4 menu apps were built using Artificial Intelligence and autonomous Agents.',
  'info.imgLabel': '🖼️ Illustrated Infographic (High Resolution)',
  'info.dlBtn': '⬇ Download Infographic (JPG)',
  'info.aiTitle': 'How AI and Agents Built Everything Step by Step',
  'ai.s1t': 'Human Idea & Pedagogy',
  'ai.s1d': 'The author set the goal: <strong>teach drums to total beginners</strong> using plain language and real practice instead of heavy theory.',
  'ai.s2t': 'Pedagogical Agent',
  'ai.s2d': 'Structured the 4-step path: <em>Hands (Rudiments) → Fills → Rock Grooves → Full Song (Epic)</em>, creating 300+ progressive lessons.',
  'ai.s3t': 'Browser Audio Agent',
  'ai.s3d': 'Instead of heavy MP3 files, programmed the <strong>Web Audio API</strong> to synthesize kick, snare, cymbals, and metronome in real time.',
  'ai.s4t': 'UI & Publishing Agent',
  'ai.s4d': 'Designed clear visual counters, bilingual PT/EN support, and published everything for free on <strong>GitHub Pages</strong>.',

  'tbl.title': 'Creation Summary for Each Menu Project',
  'tbl.h1': 'Project',
  'tbl.h2': 'Problem Solved',
  'tbl.h3': 'What AI Built',
  'tbl.r1a': 'Beginners don’t know where to start, history, posture, or sheet music.',
  'tbl.r1b': 'Jargon-free bilingual guide, SVG illustrations, virtual drums, infographic & video tutorial.',
  'tbl.r2a': 'Stiff hands and lack of right/left coordination.',
  'tbl.r2b': '100-rudiment engine with search, BPM control, and mastery tracking.',
  'tbl.r3a0': 'Drum Fill Trainer',
  'tbl.r3a': 'Students lose the beat when trying to play a drum fill.',
  'tbl.r3b': '100 fills with "Musical Context" mode (3 groove bars + fill + crash) & BPM records.',
  'tbl.r4a0': 'Rock Drum Trainer',
  'tbl.r4a': 'Low motivation when practicing only isolated drills.',
  'tbl.r4b': 'Catalog of 100 rock songs with 3 levels, A-B Loop, and metronome.',
  'tbl.r5a': 'Playing a full song feels impossible at first.',
  'tbl.r5b': 'Measure-by-measure studio with Simplified Mode, Auto +2 BPM & video recorder.',

  'vid.kicker': 'Step-by-Step Video Guide',
  'vid.title': 'Video Tutorial: How to Use the Portal & All 4 Projects',
  'vid.sub': 'Press play below for an animated, voice-narrated walkthrough (in Portuguese or English based on your language toggle) showing every screen.',
  'vid.bigPlay': '▶ Watch Video Tutorial',
  'vid.play': '▶ Play',
  'vid.restart': '↺ Restart',
  'vid.voice': '🔊 Voice Narration',
  'vid.sfx': '🥁 Drum Sounds',
  'vid.export': '⬇ Record & Download Video (.webm)',
  'vid.statusIdle': 'Click Play or choose a chapter below to start.',
  'vid.ch0': '1. Welcome to the Portal',
  'vid.ch1': '2. Virtual Drums (1-2-3-4)',
  'vid.ch2': '3. DrumPad Academy',
  'vid.ch3': '4. Drum Fill Trainer',
  'vid.ch4': '5. Rock Drum Trainer',
  'vid.ch5': '6. Faith No More: Epic & AI',

  'footer.sub': 'Beginner Learning Portal',
  'footer.desc': 'Integrated with <a href="https://github.com/welles-abreu" target="_blank" rel="noopener noreferrer">github.com/welles-abreu</a> projects. Built with AI & Agents.',
  'footer.f2': 'Drum Fill Trainer',
  'footer.f3': 'Rock Drum Trainer',

  'gm.kicker': '🎮 Your Module Progress',
  'gm.reset': '↺ Reset Score',
  'gm.med1': '🥉 Loose Hands',
  'gm.med2': '🥈 Fill Master',
  'gm.med3': '🥇 Rock Solid',
  'gm.med4': '🏆 Stage Legend',
  'gm.challenge': '🎯 Module Challenge (+100 XP)',
  'gm.done': '✔ Completed',
  'gm.q1': 'To build hand control without tension in DrumPad Academy, how should you start rudiments?',
  'gm.q1a': 'A) At maximum speed right away',
  'gm.q1b': 'B) Slowly at a low BPM, alternating Right and Left (R-L)',
  'gm.q1c': 'C) Squeezing the drumstick as hard as possible',
  'gm.q2': 'In the Drum Fill Trainer, what is "Musical Context" mode for?',
  'gm.q2a': 'A) Playing 3 groove bars + the fill + crash without losing the beat',
  'gm.q2b': 'B) Muting all drums to practice silently',
  'gm.q2c': 'C) Playing only the bass drum without hands',
  'gm.q3': 'Which feature in Rock Drum Trainer lets you repeat just the tricky part of a song?',
  'gm.q3a': 'A) Deleting all your stars',
  'gm.q3b': 'B) The A-B Loop feature',
  'gm.q3c': 'C) Skipping straight to Level 3 without practicing',
  'gm.q4': 'If you are a beginner wanting to play "Epic" (Faith No More) to the end without getting lost, how should you start?',
  'gm.q4a': 'A) In Original Mode straight at 150 BPM',
  'gm.q4b': 'B) In Simplified Mode, measure by measure, using Auto +2 BPM',
  'gm.q4c': 'C) Without counting the beats in the measure',
};

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'pt';
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'pt-BR';
  document.title = currentLang === 'en'
    ? 'Bateria Zero — Beginner Drum Learning Portal'
    : 'Bateria Zero — Portal de Aprendizagem para Iniciantes';

  document.getElementById('btnLangPt')?.classList.toggle('active', currentLang === 'pt');
  document.getElementById('btnLangEn')?.classList.toggle('active', currentLang === 'en');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (currentLang === 'en' && enDict[key]) {
      el.textContent = enDict[key];
    } else if (ptOriginals.text.has(el)) {
      el.textContent = ptOriginals.text.get(el);
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (currentLang === 'en' && enDict[key]) {
      el.innerHTML = enDict[key];
    } else if (ptOriginals.html.has(el)) {
      el.innerHTML = ptOriginals.html.get(el);
    }
  });

  // Atualiza links dos 4 apps no GitHub Pages para passar ?lang=en quando em Inglês
  document.querySelectorAll('a[data-app-url]').forEach((a) => {
    const base = a.getAttribute('data-app-url');
    a.href = currentLang === 'en' ? `${base}?lang=en` : base;
  });

  try {
    localStorage.setItem('bateria_zero_lang', currentLang);
  } catch (_) {}

  if (typeof renderVideoFrame === 'function') {
    renderVideoFrame(videoElapsed);
  }
  if (typeof updateGamificationHUD === 'function') {
    updateGamificationHUD();
  }
}

document.getElementById('btnLangPt')?.addEventListener('click', () => applyLanguage('pt'));
document.getElementById('btnLangEn')?.addEventListener('click', () => applyLanguage('en'));

// ==========================================
// 3. Motor de Áudio da Bateria (Web Audio API)
// ==========================================
let audioCtx = null;
let masterGain = null;
let mediaAudioDest = null;

function ensureAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.85;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function createNoiseBuffer(ctx, duration = 0.3) {
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function playDrumSound(type, volume = 1) {
  const ctx = ensureAudio();
  const now = ctx.currentTime;
  const dest = masterGain;

  if (type === 'kick') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
    gain.gain.setValueAtTime(1.0 * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.34);
  } else if (type === 'snare') {
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.22);
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 950;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.65 * volume, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(dest);
    noise.start(now);

    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.09);
    oscGain.gain.setValueAtTime(0.55 * volume, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(oscGain);
    oscGain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.12);
  } else if (type === 'hihat') {
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.08);
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6500;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.35 * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    noise.start(now);
  } else if (type === 'tom1' || type === 'tom2' || type === 'floor') {
    const startFreq = type === 'tom1' ? 210 : type === 'tom2' ? 155 : 105;
    const endFreq = type === 'tom1' ? 110 : type === 'tom2' ? 82 : 52;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.22);
    gain.gain.setValueAtTime(0.8 * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.3);
  } else if (type === 'crash' || type === 'ride') {
    const dur = type === 'crash' ? 0.85 : 0.45;
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, dur);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = type === 'crash' ? 5200 : 7200;
    filter.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime((type === 'crash' ? 0.55 : 0.35) * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    noise.start(now);
  }
}

// Botão de ouvir exemplo na Ilustração de Partitura
const btnPlaySheetExample = document.getElementById('btnPlaySheetExample');
if (btnPlaySheetExample) {
  btnPlaySheetExample.addEventListener('click', () => {
    ensureAudio();
    const stepMs = 600; // ~100 BPM
    [0, 1, 2, 3].forEach((beat) => {
      setTimeout(() => {
        playDrumSound('hihat', 0.8);
        if (beat === 0 || beat === 2) playDrumSound('kick', 0.95);
        if (beat === 1 || beat === 3) playDrumSound('snare', 0.85);
      }, beat * stepMs);
    });
  });
}

// ==========================================
// 4. Bateria Virtual Interativa & Levada 1-2-3-4
// ==========================================
const padElements = document.querySelectorAll('.drum-pad');
const lastHitLabel = document.getElementById('lastHitLabel');
const btnDemoBeat = document.getElementById('btnDemoBeat');
const portalBpmInput = document.getElementById('portalBpm');
const portalBpmVal = document.getElementById('portalBpmVal');

const soundLabels = {
  pt: {
    kick: 'Bumbo ("TUM") — Pé direito',
    snare: 'Caixa ("TÁ") — Mão esquerda',
    hihat: 'Chimbal ("TSI") — Mão direita',
    tom1: 'Tom 1 (Agudo)',
    tom2: 'Tom 2 (Médio)',
    floor: 'Surdo (Grave)',
    crash: 'Prato de Ataque',
    ride: 'Prato de Condução',
  },
  en: {
    kick: 'Kick ("BOOM") — Right foot',
    snare: 'Snare ("CRACK") — Left hand',
    hihat: 'Hi-Hat ("TSI") — Right hand',
    tom1: 'Tom 1 (High)',
    tom2: 'Tom 2 (Mid)',
    floor: 'Floor Tom (Low)',
    crash: 'Crash Cymbal',
    ride: 'Ride Cymbal',
  },
};

function triggerPad(sound) {
  playDrumSound(sound);
  const el = document.querySelector(`.drum-pad[data-sound="${sound}"]`);
  if (el) {
    el.classList.add('hit');
    setTimeout(() => el.classList.remove('hit'), 120);
  }
  if (lastHitLabel && soundLabels[currentLang][sound]) {
    const prefix = currentLang === 'en' ? '🎵 You played:' : '🎵 Você tocou:';
    lastHitLabel.textContent = `${prefix} ${soundLabels[currentLang][sound]}`;
  }
}

padElements.forEach((pad) => {
  pad.addEventListener('click', () => triggerPad(pad.dataset.sound));
});

const keyMap = {
  ' ': 'kick',
  'a': 'hihat',
  's': 'snare',
  'd': 'floor',
  'q': 'crash',
  'w': 'tom1',
  'e': 'tom2',
  'r': 'ride',
};

document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  const key = e.key.toLowerCase();
  if (keyMap[key]) {
    if (key === ' ') e.preventDefault();
    triggerPad(keyMap[key]);
  }
});

let demoTimer = null;
let demoStep = 0;

function updateBeatDots(activeBeat) {
  for (let i = 1; i <= 4; i++) {
    const dot = document.getElementById(`beatNum${i}`);
    if (dot) dot.classList.toggle('active', i === activeBeat);
  }
}

function startStopDemoBeat() {
  if (demoTimer) {
    clearInterval(demoTimer);
    demoTimer = null;
    updateBeatDots(0);
    btnDemoBeat.textContent = currentLang === 'en'
      ? '▶ Play First Groove (1-2-3-4)'
      : '▶ Ouvir Primeira Levada (1-2-3-4)';
    return;
  }

  ensureAudio();
  demoStep = 0;
  btnDemoBeat.textContent = currentLang === 'en'
    ? '⏹ Stop Automatic Groove'
    : '⏹ Parar Levada Automática';

  const runTick = () => {
    const beat = (demoStep % 4) + 1;
    updateBeatDots(beat);
    triggerPad('hihat');
    if (beat === 1 || beat === 3) triggerPad('kick');
    if (beat === 2 || beat === 4) triggerPad('snare');
    demoStep++;
  };

  runTick();
  const ms = Math.round((60 / Number(portalBpmInput.value)) * 1000);
  demoTimer = setInterval(runTick, ms);
}

if (btnDemoBeat) {
  btnDemoBeat.addEventListener('click', startStopDemoBeat);
}

if (portalBpmInput) {
  portalBpmInput.addEventListener('input', () => {
    portalBpmVal.textContent = portalBpmInput.value;
    if (demoTimer) {
      clearInterval(demoTimer);
      demoTimer = null;
      startStopDemoBeat();
    }
  });
}

// ==========================================
// 5. Vídeo Tutorial Animado & Narrado (PT / EN)
// ==========================================
const canvas = document.getElementById('tutorialCanvas');
const ctx2d = canvas ? canvas.getContext('2d') : null;
const videoOverlayPlay = document.getElementById('videoOverlayPlay');
const btnBigPlay = document.getElementById('btnBigPlay');
const btnVideoPlayPause = document.getElementById('btnVideoPlayPause');
const btnVideoRestart = document.getElementById('btnVideoRestart');
const videoSeek = document.getElementById('videoSeek');
const videoCurrentTime = document.getElementById('videoCurrentTime');
const videoTotalTime = document.getElementById('videoTotalTime');
const chkNarration = document.getElementById('chkNarration');
const chkDrumSfx = document.getElementById('chkDrumSfx');
const btnExportVideo = document.getElementById('btnExportVideo');
const videoStatusMsg = document.getElementById('videoStatusMsg');
const chapterBtns = document.querySelectorAll('.chapter-btn');

const CHAPTER_DURATION = 14;
const TOTAL_DURATION = CHAPTER_DURATION * 6;

const chaptersByLang = {
  pt: [
    {
      title: '1. Bem-vindo ao Portal Bateria Zero',
      accent: '#f59e0b',
      badge: 'PRIMEIROS PASSOS',
      narration: 'Bem-vindo ao Portal Bateria Zero! Aqui você aprende a história da bateria, postura, leitura de partitura e pratica sem precisar de bateria em casa.',
      bullets: [
        'Conheça a história, variações e diferença acústica vs eletrônica',
        'Veja ilustrações de postura, pegada na baqueta e partitura',
        'Siga o roteiro de 4 semanas integrado aos 4 apps do GitHub',
      ],
      urlPreview: 'Portal Bateria Zero • Primeiros Passos',
    },
    {
      title: '2. Bateria Virtual: Contando 1, 2, 3, 4',
      accent: '#fbbf24',
      badge: 'PRÁTICA IMEDIATA',
      narration: 'Na Bateria Virtual, clique nas peças ou use o teclado. Para fazer sua primeira levada, conte até quatro: bumbo no um e três, caixa no dois e quatro.',
      bullets: [
        'Espaço = Bumbo ("TUM") nos tempos 1 e 3',
        'Tecla S = Caixa ("TÁ") nos tempos 2 e 4',
        'Tecla A = Chimbal ("TSI") em todos os tempos',
      ],
      urlPreview: 'Bateria Virtual • Levada Automática (75 BPM)',
    },
    {
      title: '3. Projeto 1: DrumPad Academy (Rudimentos)',
      accent: '#f59e0b',
      badge: 'GITHUB: BateriaRudimentos',
      narration: 'No menu Projetos no GitHub, o primeiro passo é o DrumPad Academy. Ele traz cem exercícios para soltar as mãos alternando direita e esquerda.',
      bullets: [
        '100 rudimentos progressivos do básico ao avançado',
        'Ajuste a velocidade (BPM) bem devagar no começo',
        'Marque cada exercício como dominado conforme evolui',
      ],
      urlPreview: 'welles-abreu.github.io/BateriaRudimentos/',
    },
    {
      title: '4. Projeto 2: Treinador de Viradas',
      accent: '#3b82f6',
      badge: 'GITHUB: BateriaViradas',
      narration: 'O segundo projeto é o Treinador de Viradas. Ele ensina cem viradas pelos tambores com o modo Contexto Musical, para você nunca se perder no tempo.',
      bullets: [
        'Modo Só a Virada ou Contexto Musical (3 ritmos + virada)',
        'Salva seu recorde de velocidade (BPM máximo)',
        'Exporte e guarde seu progresso quando quiser',
      ],
      urlPreview: 'welles-abreu.github.io/BateriaViradas/',
    },
    {
      title: '5. Projeto 3: Treinador de Bateria Rock',
      accent: '#10b981',
      badge: 'GITHUB: BateriaRock',
      narration: 'O terceiro projeto é o Treinador de Bateria Rock. São cem músicas clássicas com três níveis de dificuldade e Loop A-B para repetir trechos.',
      bullets: [
        '100 músicas de rock separadas por tamanho e nível',
        'Nível 1 (fácil), Nível 2 (médio) e Nível 3 (completo)',
        'Loop A-B e metrônomo para treinar sem pressa',
      ],
      urlPreview: 'welles-abreu.github.io/BateriaRock/',
    },
    {
      title: '6. Projeto 4: Faith No More — Epic & IA',
      accent: '#f43f5e',
      badge: 'GITHUB: epic-drum-trainer',
      narration: 'Por fim, toque uma música inteira no estúdio da música Epic, do Faith No More! Tudo foi construído com inteligência artificial e agentes para facilitar seu aprendizado.',
      bullets: [
        'Modo Simplificado para iniciantes e Modo Original',
        'Avance compasso por compasso com Auto +2 BPM',
        'Criado com Agentes de IA: didática, áudio e código aberto',
      ],
      urlPreview: 'welles-abreu.github.io/epic-drum-trainer/',
    },
  ],
  en: [
    {
      title: '1. Welcome to Bateria Zero Portal',
      accent: '#f59e0b',
      badge: 'FIRST STEPS',
      narration: 'Welcome to Bateria Zero! Learn drum history, posture, drum sheet music, and practice right in your browser without owning a drum kit.',
      bullets: [
        'Explore drum history, kit types & acoustic vs electronic',
        'Visual guides for posture, stick grip, and sheet music',
        'Follow the 4-week plan connected to 4 GitHub apps',
      ],
      urlPreview: 'Bateria Zero Portal • First Steps',
    },
    {
      title: '2. Virtual Drums: Counting 1, 2, 3, 4',
      accent: '#fbbf24',
      badge: 'HANDS-ON PRACTICE',
      narration: 'On the Virtual Drums, click any pad or use your keyboard. For your first groove, count to four: kick on 1 and 3, snare on 2 and 4.',
      bullets: [
        'Spacebar = Kick ("BOOM") on beats 1 and 3',
        'Key S = Snare ("CRACK") on beats 2 and 4',
        'Key A = Hi-Hat ("TSI") on all four beats',
      ],
      urlPreview: 'Virtual Drums • Automatic Groove (75 BPM)',
    },
    {
      title: '3. Project 1: DrumPad Academy (Rudiments)',
      accent: '#f59e0b',
      badge: 'GITHUB: BateriaRudimentos',
      narration: 'In the GitHub Projects menu, step one is DrumPad Academy. It offers 100 exercises to loosen your hands alternating right and left.',
      bullets: [
        '100 progressive rudiments from beginner to pro',
        'Start slow with the easy BPM speed slider',
        'Mark each exercise as mastered as you improve',
      ],
      urlPreview: 'welles-abreu.github.io/BateriaRudimentos/?lang=en',
    },
    {
      title: '4. Project 2: Drum Fill Trainer',
      accent: '#3b82f6',
      badge: 'GITHUB: BateriaViradas',
      narration: 'Project two is the Drum Fill Trainer. Learn 100 drum fills with Musical Context mode so you never lose the beat during transitions.',
      bullets: [
        'Fill Only or Musical Context (3 groove bars + fill)',
        'Tracks your personal max BPM speed record',
        'Export and save your progress anytime',
      ],
      urlPreview: 'welles-abreu.github.io/BateriaViradas/?lang=en',
    },
    {
      title: '5. Project 3: Rock Drum Trainer',
      accent: '#10b981',
      badge: 'GITHUB: BateriaRock',
      narration: 'Project three is the Rock Drum Trainer. Practice 100 classic rock songs with three difficulty levels and A-B Loop for tricky sections.',
      bullets: [
        '100 rock songs sorted by length and difficulty',
        'Level 1 (easy), Level 2 (medium), and Level 3 (full)',
        'A-B Loop and metronome for relaxed practice',
      ],
      urlPreview: 'welles-abreu.github.io/BateriaRock/?lang=en',
    },
    {
      title: '6. Project 4: Faith No More — Epic & AI',
      accent: '#f43f5e',
      badge: 'GITHUB: epic-drum-trainer',
      narration: 'Finally, play a full song in the Faith No More Epic studio! Everything was built with Artificial Intelligence and Agents to make learning easy.',
      bullets: [
        'Simplified Mode for beginners and Original Mode',
        'Step measure by measure with Auto +2 BPM',
        'Built with AI Agents: pedagogy, browser audio & open code',
      ],
      urlPreview: 'welles-abreu.github.io/epic-drum-trainer/?lang=en',
    },
  ],
};

let isPlayingVideo = false;
let videoElapsed = 0;
let lastFrameTs = null;
let rafId = null;
let lastSpokenChapter = -1;
let lastSfxBeat = -1;

function formatSec(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = String(Math.floor(s / 60)).padStart(2, '0');
  const r = String(s % 60).padStart(2, '0');
  return `${m}:${r}`;
}

function speakChapter(idx) {
  if (!chkNarration || !chkNarration.checked) return;
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const chapters = chaptersByLang[currentLang];
  const utter = new SpeechSynthesisUtterance(chapters[idx].narration);
  utter.lang = currentLang === 'en' ? 'en-US' : 'pt-BR';
  utter.rate = 1.03;
  window.speechSynthesis.speak(utter);
}

function drawRoundedRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function renderVideoFrame(timeSec) {
  if (!ctx2d) return;
  const chapters = chaptersByLang[currentLang];
  const W = canvas.width;
  const H = canvas.height;
  const chIdx = Math.min(chapters.length - 1, Math.floor(timeSec / CHAPTER_DURATION));
  const ch = chapters[chIdx];
  const localT = timeSec - chIdx * CHAPTER_DURATION;
  const pulse = 0.5 + 0.5 * Math.sin(localT * 4.5);

  const grad = ctx2d.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#090d16');
  grad.addColorStop(1, '#121b2e');
  ctx2d.fillStyle = grad;
  ctx2d.fillRect(0, 0, W, H);

  ctx2d.fillStyle = ch.accent + '22';
  ctx2d.beginPath();
  ctx2d.arc(W * 0.78, H * 0.35, 220 + pulse * 18, 0, Math.PI * 2);
  ctx2d.fill();

  drawRoundedRect(ctx2d, 48, 34, W - 96, 56, 14, '#161f32', 'rgba(148,163,184,0.22)');
  ctx2d.fillStyle = '#ef4444'; ctx2d.beginPath(); ctx2d.arc(78, 62, 7, 0, Math.PI * 2); ctx2d.fill();
  ctx2d.fillStyle = '#f59e0b'; ctx2d.beginPath(); ctx2d.arc(102, 62, 7, 0, Math.PI * 2); ctx2d.fill();
  ctx2d.fillStyle = '#10b981'; ctx2d.beginPath(); ctx2d.arc(126, 62, 7, 0, Math.PI * 2); ctx2d.fill();

  ctx2d.fillStyle = '#cbd5e1';
  ctx2d.font = '600 20px Inter, sans-serif';
  ctx2d.fillText(ch.urlPreview, 160, 69);

  drawRoundedRect(ctx2d, 56, 118, 330, 38, 999, ch.accent + '26', ch.accent);
  ctx2d.fillStyle = ch.accent;
  ctx2d.font = '700 17px Inter, sans-serif';
  ctx2d.fillText(ch.badge, 76, 143);

  ctx2d.fillStyle = '#f8fafc';
  ctx2d.font = '700 38px Space Grotesk, Inter, sans-serif';
  ctx2d.fillText(ch.title, 56, 206);

  ch.bullets.forEach((b, i) => {
    const appear = Math.min(1, Math.max(0, (localT - i * 1.4) / 0.5));
    ctx2d.save();
    ctx2d.globalAlpha = appear;
    drawRoundedRect(ctx2d, 56, 240 + i * 76, 650, 60, 12, 'rgba(22, 31, 50, 0.9)', 'rgba(148,163,184,0.2)');
    ctx2d.fillStyle = ch.accent;
    ctx2d.font = '700 22px Inter, sans-serif';
    ctx2d.fillText('✓', 78, 278 + i * 76);
    ctx2d.fillStyle = '#e2e8f0';
    ctx2d.font = '500 20px Inter, sans-serif';
    ctx2d.fillText(b, 112, 278 + i * 76);
    ctx2d.restore();
  });

  drawRoundedRect(ctx2d, 745, 130, 480, 390, 20, '#0f1626', 'rgba(148,163,184,0.25)');
  const beatIdx = Math.floor(localT * 1.5) % 4;

  ctx2d.fillStyle = '#94a3b8';
  ctx2d.font = '700 16px Inter, sans-serif';
  ctx2d.fillText(currentLang === 'en' ? 'VISUAL DEMO' : 'DEMONSTRAÇÃO VISUAL', 775, 168);

  if (chIdx === 1 || chIdx === 2) {
    const labels = chIdx === 1
      ? (currentLang === 'en' ? ['1: KICK', '2: SNARE', '3: KICK', '4: SNARE'] : ['1: BUMBO', '2: CAIXA', '3: BUMBO', '4: CAIXA'])
      : (currentLang === 'en' ? ['1: RIGHT (R)', '2: LEFT (L)', '3: RIGHT (R)', '4: LEFT (L)'] : ['1: DIR (R)', '2: ESQ (L)', '3: DIR (R)', '4: ESQ (L)']);
    for (let i = 0; i < 4; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const px = 778 + col * 215;
      const py = 200 + row * 135;
      const active = i === beatIdx;
      drawRoundedRect(ctx2d, px, py, 195, 115, 14, active ? ch.accent : '#161f32', active ? '#ffffff' : 'rgba(148,163,184,0.25)');
      ctx2d.fillStyle = active ? '#0b0f19' : '#f8fafc';
      ctx2d.font = '700 21px Inter, sans-serif';
      ctx2d.fillText(labels[i], px + 22, py + 65);
    }
  } else {
    for (let i = 0; i < 4; i++) {
      const active = i === beatIdx;
      drawRoundedRect(ctx2d, 778 + i * 106, 210, 94, 94, 14, active ? ch.accent : '#161f32', 'rgba(148,163,184,0.25)');
      ctx2d.fillStyle = active ? '#0b0f19' : '#e2e8f0';
      ctx2d.font = '800 32px Space Grotesk, sans-serif';
      ctx2d.fillText(String(i + 1), 815 + i * 106, 268);
    }
    drawRoundedRect(ctx2d, 778, 340, 412, 64, 14, '#161f32', ch.accent);
    ctx2d.fillStyle = '#f8fafc';
    ctx2d.font = '600 19px Inter, sans-serif';
    const ctaTxt = chIdx === 5
      ? (currentLang === 'en' ? 'Simplified Mode • Auto +2 BPM' : 'Modo Simplificado • Auto +2 BPM')
      : (currentLang === 'en' ? 'Open via "GitHub Projects" Menu' : 'Clique no Menu "Projetos no GitHub"');
    ctx2d.fillText(ctaTxt, 805, 379);
  }

  const curX = 830 + Math.sin(localT * 1.8) * 110;
  const curY = 270 + Math.cos(localT * 1.4) * 55;
  ctx2d.fillStyle = '#ffffff';
  ctx2d.beginPath();
  ctx2d.moveTo(curX, curY);
  ctx2d.lineTo(curX + 20, curY + 14);
  ctx2d.lineTo(curX + 9, curY + 16);
  ctx2d.lineTo(curX + 14, curY + 28);
  ctx2d.lineTo(curX + 7, curY + 30);
  ctx2d.lineTo(curX + 2, curY + 18);
  ctx2d.lineTo(curX - 6, curY + 24);
  ctx2d.closePath();
  ctx2d.fill();

  drawRoundedRect(ctx2d, 48, H - 130, W - 96, 92, 14, 'rgba(5, 8, 17, 0.88)', 'rgba(245,158,11,0.35)');
  ctx2d.fillStyle = '#fcd34d';
  ctx2d.font = '700 15px Inter, sans-serif';
  ctx2d.fillText(currentLang === 'en' ? 'SUBTITLES' : 'LEGENDA', 72, H - 98);

  ctx2d.fillStyle = '#f8fafc';
  ctx2d.font = '500 22px Inter, sans-serif';
  const words = ch.narration.split(' ');
  let line1 = '';
  let line2 = '';
  words.forEach((w) => {
    if ((line1 + ' ' + w).length < 78 && !line2) {
      line1 = (line1 + ' ' + w).trim();
    } else {
      line2 = (line2 + ' ' + w).trim();
    }
  });
  ctx2d.fillText(line1, 72, H - 68);
  if (line2) ctx2d.fillText(line2, 72, H - 42);

  if (videoSeek) videoSeek.value = String((timeSec / TOTAL_DURATION) * 100);
  if (videoCurrentTime) videoCurrentTime.textContent = formatSec(timeSec);
  chapterBtns.forEach((b, idx) => b.classList.toggle('active', idx === chIdx));
}

function tickVideo(ts) {
  if (!isPlayingVideo) return;
  if (lastFrameTs === null) lastFrameTs = ts;
  const dt = (ts - lastFrameTs) / 1000;
  lastFrameTs = ts;
  videoElapsed += dt;

  const chapters = chaptersByLang[currentLang];
  if (videoElapsed >= TOTAL_DURATION) {
    videoElapsed = TOTAL_DURATION;
    renderVideoFrame(videoElapsed);
    pauseVideo();
    videoStatusMsg.textContent = currentLang === 'en'
      ? '✅ Video tutorial finished! Restart or open any project from the menu.'
      : '✅ Vídeo tutorial concluído! Você pode reiniciar ou abrir qualquer projeto no menu.';
    return;
  }

  const chIdx = Math.floor(videoElapsed / CHAPTER_DURATION);
  if (chIdx !== lastSpokenChapter) {
    lastSpokenChapter = chIdx;
    speakChapter(chIdx);
    videoStatusMsg.textContent = `${currentLang === 'en' ? 'Playing:' : 'Reproduzindo:'} ${chapters[chIdx].title}`;
  }

  const globalBeat = Math.floor(videoElapsed * 1.5);
  if (globalBeat !== lastSfxBeat) {
    lastSfxBeat = globalBeat;
    if (chkDrumSfx && chkDrumSfx.checked) {
      const b = globalBeat % 4;
      playDrumSound('hihat', 0.28);
      if (b === 0 || b === 2) playDrumSound('kick', 0.35);
      if (b === 1 || b === 3) playDrumSound('snare', 0.3);
    }
  }

  renderVideoFrame(videoElapsed);
  rafId = requestAnimationFrame(tickVideo);
}

function playVideo() {
  ensureAudio();
  isPlayingVideo = true;
  lastFrameTs = null;
  if (videoOverlayPlay) videoOverlayPlay.classList.add('hidden');
  if (btnVideoPlayPause) btnVideoPlayPause.textContent = currentLang === 'en' ? '⏸ Pause' : '⏸ Pausar';
  const chapters = chaptersByLang[currentLang];
  const chIdx = Math.min(chapters.length - 1, Math.floor(videoElapsed / CHAPTER_DURATION));
  if (chIdx !== lastSpokenChapter) {
    lastSpokenChapter = chIdx;
    speakChapter(chIdx);
  }
  rafId = requestAnimationFrame(tickVideo);
}

function pauseVideo() {
  isPlayingVideo = false;
  if (rafId) cancelAnimationFrame(rafId);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  if (btnVideoPlayPause) btnVideoPlayPause.textContent = currentLang === 'en' ? '▶ Resume' : '▶ Continuar';
}

function jumpToChapter(idx) {
  videoElapsed = idx * CHAPTER_DURATION;
  lastSpokenChapter = -1;
  lastSfxBeat = -1;
  renderVideoFrame(videoElapsed);
  const chapters = chaptersByLang[currentLang];
  if (isPlayingVideo) {
    lastSpokenChapter = idx;
    speakChapter(idx);
    videoStatusMsg.textContent = `${currentLang === 'en' ? 'Playing:' : 'Reproduzindo:'} ${chapters[idx].title}`;
  } else {
    playVideo();
  }
}

if (canvas) {
  if (videoTotalTime) videoTotalTime.textContent = formatSec(TOTAL_DURATION);
  renderVideoFrame(0);

  btnBigPlay?.addEventListener('click', playVideo);
  btnVideoPlayPause?.addEventListener('click', () => (isPlayingVideo ? pauseVideo() : playVideo()));
  btnVideoRestart?.addEventListener('click', () => {
    videoElapsed = 0;
    lastSpokenChapter = -1;
    lastSfxBeat = -1;
    playVideo();
  });

  videoSeek?.addEventListener('input', () => {
    videoElapsed = (Number(videoSeek.value) / 100) * TOTAL_DURATION;
    lastSpokenChapter = -1;
    renderVideoFrame(videoElapsed);
  });

  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => jumpToChapter(Number(btn.dataset.chapter)));
  });

  chkNarration?.addEventListener('change', () => {
    if (!chkNarration.checked && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  });

  let recorder = null;
  let recordedChunks = [];

  btnExportVideo?.addEventListener('click', () => {
    if (!window.MediaRecorder || !canvas.captureStream) {
      videoStatusMsg.textContent = currentLang === 'en'
        ? 'Your browser does not support automatic .webm recording. Use Chrome or Edge.'
        : 'Seu navegador não suporta gravação automática de vídeo (.webm). Use Chrome ou Edge.';
      return;
    }

    if (recorder && recorder.state === 'recording') {
      recorder.stop();
      return;
    }

    ensureAudio();
    if (!mediaAudioDest) {
      mediaAudioDest = audioCtx.createMediaStreamDestination();
      masterGain.connect(mediaAudioDest);
    }

    const canvasStream = canvas.captureStream(30);
    const combinedStream = new MediaStream([
      ...canvasStream.getVideoTracks(),
      ...mediaAudioDest.stream.getAudioTracks(),
    ]);

    recordedChunks = [];
    recorder = new MediaRecorder(combinedStream, { mimeType: 'video/webm' });

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) recordedChunks.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = currentLang === 'en'
        ? 'drum-portal-video-tutorial-en.webm'
        : 'video-tutorial-portal-bateria.webm';
      a.click();
      URL.revokeObjectURL(url);
      btnExportVideo.textContent = currentLang === 'en'
        ? '⬇ Record & Download Video (.webm)'
        : '⬇ Gravar e Baixar Vídeo (.webm)';
      videoStatusMsg.textContent = currentLang === 'en'
        ? '✅ Video (.webm) download started!'
        : '✅ Download do vídeo (.webm) iniciado!';
    };

    videoElapsed = 0;
    lastSpokenChapter = -1;
    lastSfxBeat = -1;
    recorder.start();
    btnExportVideo.textContent = currentLang === 'en'
      ? '⏹ Stop Recording & Download'
      : '⏹ Parar Gravação e Baixar';
    videoStatusMsg.textContent = currentLang === 'en'
      ? '🔴 Recording video tutorial... Click "Stop Recording" when ready to download.'
      : '🔴 Gravando vídeo tutorial... Clique em "Parar Gravação" quando quiser baixar (ou aguarde terminar).';
    if (!isPlayingVideo) playVideo();
  });
}

// ==========================================
// 6. Gamificação dos Módulos (XP, Medalhas & Desafios)
// ==========================================
const GAME_STORAGE_KEY = 'bateria_zero_gamification';
let completedModules = new Set();

try {
  const savedGame = JSON.parse(localStorage.getItem(GAME_STORAGE_KEY) || '[]');
  if (Array.isArray(savedGame)) {
    savedGame.forEach((m) => completedModules.add(m));
  }
} catch (_) {}

function saveGameState() {
  try {
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify([...completedModules]));
  } catch (_) {}
}

function getRankLabel(count) {
  const ranks = currentLang === 'en'
    ? [
        'Level: Curious Beginner',
        'Level: Rhythm Apprentice',
        'Level: Garage Drummer',
        'Level: Rock Contender',
        'Level: Bateria Zero Master! 🏆',
      ]
    : [
        'Nível: Iniciante Curioso',
        'Nível: Aprendiz do Ritmo',
        'Nível: Baterista de Garagem',
        'Nível: Roqueiro em Evolução',
        'Nível: Mestre Bateria Zero! 🏆',
      ];
  return ranks[Math.min(4, count)];
}

function updateGamificationHUD() {
  const count = completedModules.size;
  const xp = count * 100;
  const pct = Math.round((count / 4) * 100);

  const hudRank = document.getElementById('hudRank');
  const hudXp = document.getElementById('hudXp');
  const hudFill = document.getElementById('hudProgressFill');
  const hudTrack = document.getElementById('hudProgressTrack');

  if (hudRank) hudRank.textContent = getRankLabel(count);
  if (hudXp) hudXp.textContent = `${xp} / 400 XP`;
  if (hudFill) hudFill.style.width = `${pct}%`;
  if (hudTrack) hudTrack.setAttribute('aria-valuenow', String(pct));

  document.querySelectorAll('.medal-chip').forEach((chip) => {
    const id = chip.getAttribute('data-medal');
    const unlocked = completedModules.has(id);
    chip.classList.toggle('unlocked', unlocked);
    chip.classList.toggle('locked', !unlocked);
  });

  document.querySelectorAll('.module-quiz').forEach((quiz) => {
    const mod = quiz.getAttribute('data-module');
    const correct = quiz.getAttribute('data-correct');
    const isDone = completedModules.has(mod);
    const badge = quiz.querySelector('.quiz-badge-done');
    const fb = quiz.querySelector('.quiz-feedback');
    if (badge) badge.classList.toggle('hidden', !isDone);
    quiz.querySelectorAll('.quiz-opt').forEach((btn) => {
      const opt = btn.getAttribute('data-opt');
      btn.classList.toggle('correct', isDone && opt === correct);
      if (!isDone) btn.classList.remove('wrong');
    });
    if (fb) {
      if (isDone) {
        fb.textContent = currentLang === 'en'
          ? '🎉 +100 XP unlocked! Medal earned for this module.'
          : '🎉 +100 XP conquistados! Medalha deste módulo desbloqueada.';
        fb.style.color = '#34d399';
      } else {
        fb.textContent = '';
      }
    }
  });
}

document.querySelectorAll('.module-quiz').forEach((quiz) => {
  const mod = quiz.getAttribute('data-module');
  const correct = quiz.getAttribute('data-correct');
  const fb = quiz.querySelector('.quiz-feedback');

  quiz.querySelectorAll('.quiz-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.getAttribute('data-opt');
      if (chosen === correct) {
        ensureAudio();
        playDrumSound('snare', 0.65);
        playDrumSound('crash', 0.6);
        completedModules.add(mod);
        saveGameState();
        updateGamificationHUD();
      } else {
        ensureAudio();
        playDrumSound('tom2', 0.45);
        btn.classList.add('wrong');
        if (fb) {
          fb.textContent = currentLang === 'en'
            ? '💡 Almost! Re-read the module tips above and try another option.'
            : '💡 Quase! Dê uma olhada rápida na explicação acima e tente outra opção.';
          fb.style.color = '#fda4af';
        }
      }
    });
  });
});

document.getElementById('btnResetGame')?.addEventListener('click', () => {
  completedModules.clear();
  saveGameState();
  updateGamificationHUD();
});

// ==========================================
// 7. Ajuste de Tela (Auto / PC / Tablet / Celular)
//    & Tooltips Interativos (Para que serve + Como usar)
// ==========================================
const viewBtns = document.querySelectorAll('.view-btn');

function setViewMode(mode) {
  document.body.classList.remove('view-desktop', 'view-tablet', 'view-mobile');
  if (mode === 'desktop' || mode === 'tablet' || mode === 'mobile') {
    document.body.classList.add(`view-${mode}`);
  }
  viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.view === mode));
  try {
    localStorage.setItem('bateria_zero_view', mode);
  } catch (_) {}
}

viewBtns.forEach((btn) => {
  btn.addEventListener('click', () => setViewMode(btn.dataset.view));
});

try {
  const savedView = localStorage.getItem('bateria_zero_view');
  if (savedView) setViewMode(savedView);
} catch (_) {}

const tipData = {
  pt: {
    kick: { t: 'Bumbo ("TUM")', w: 'Dá o peso e a base grave da música (geralmente nos tempos 1 e 3).', h: 'Pise no pedal com o pé direito sem levantar o corpo do banco.' },
    snare: { t: 'Caixa ("TÁ")', w: 'Marca o contratempo forte do rock e pop (tempos 2 e 4).', h: 'Toque no centro da pele com a mão esquerda, deixando a baqueta quicar.' },
    hihat: { t: 'Chimbal ("TSI")', w: 'Mantém a pulsação constante (1-2-3-4) guiando a banda.', h: 'Pise leve no pedal esquerdo para mantê-lo fechado e bata com a mão direita.' },
    tom1: { t: 'Tom 1 (Agudo)', w: 'Usado no início das viradas para criar movimento melódico.', h: 'Toque alternando Direita e Esquerda (R-L) antes de descer para o Tom 2.' },
    tom2: { t: 'Tom 2 (Médio)', w: 'Faz a ponte intermediária nas viradas entre a caixa e o surdo.', h: 'Passe por ele no meio da virada mantendo o pulso firme.' },
    floor: { t: 'Surdo (Grave)', w: 'Dá o som mais encorpado no final das viradas ou em levadas pesadas.', h: 'Bata no centro da pele antes de atacar o prato Crash no tempo 1.' },
    crash: { t: 'Prato de Ataque (Crash)', w: 'Marca o início de um refrão ou o final explosivo de uma virada.', h: 'Bata na borda em movimento lateral (como varrendo) junto com o bumbo.' },
    ride: { t: 'Prato de Condução (Ride)', w: 'Substitui o chimbal em refrões mais abertos e no jazz.', h: 'Toque com a ponta da baqueta no meio do prato (ou na cúpula para som agudo).' },
    throne: { t: 'Banco (Throne)', w: 'Sustenta sua coluna e garante equilíbrio para mover os dois pés.', h: 'Regule a altura para que seus joelhos fiquem em 90° a 100° (nunca muito baixo).' },
    posture: { t: 'Postura & Como Sentar', w: 'Evita dores nas costas e cansaço nos braços e pernas.', h: 'Sente na metade da frente do banco, coluna ereta, ombros soltos e caixa na altura da cintura.' },
    fulcrum: { t: 'Pegada & Fulcro', w: 'Permite velocidade e controle sem apertar a baqueta.', h: 'Faça uma pinça leve entre polegar e indicador a 1/3 da base; os outros dedos só apoiam.' },
    stroke: { t: 'Fluxo do Golpe (Rebote)', w: 'Transforma o quique da pele em energia gratuita para o próximo toque.', h: 'Gire o pulso (não o ombro), toque o centro e deixe a baqueta voltar sozinha.' },
    sticks: { t: 'Baquetas (5A / 7A)', w: 'São a extensão das suas mãos para tocar tambores e pratos.', h: 'Comece com tamanho 5A (meio-termo ideal) e segure pelo ponto de equilíbrio.' },
    pad: { t: 'Pad de Estudo', w: 'Permite treinar rudimentos e velocidade em silêncio em qualquer lugar.', h: 'Coloque sobre uma mesa ou estante e pratique 10 min/dia com metrônomo.' },
    ear: { t: 'Protetor Auricular', w: 'Protege sua audição contra o volume alto da bateria acústica.', h: 'Use sempre que for tocar em bateria acústica real, mesmo em treinos curtos.' },
    metro: { t: 'Metrônomo', w: 'Funciona como um relógio musical para você não acelerar nem atrasar.', h: 'Comece em 60–70 BPM e só aumente quando tocar limpo por 1 minuto seguido.' },
    pedal: { t: 'Pedal de Bumbo', w: 'Converte o movimento do seu pé direito no golpe do batedor contra o bumbo.', h: 'Apoie a ponta do pé no meio da sapata e deixe a mola trazer o batedor de volta.' },
    sheet: { t: 'Partitura de Bateria (5 Linhas)', w: 'Mostra exatamente qual peça tocar em cada tempo sem precisar decorar tudo.', h: 'Procure os "×" para pratos no topo e as bolinhas para caixa (meio) e bumbo (base).' },
    viewSwitcher: { t: 'Ajuste de Tela (PC / Tablet / Celular)', w: 'Adapta o layout do portal para computador, tablet ou celular.', h: 'Deixe em "Auto" no uso normal ou clique em 🖥️, 📱 ou 📲 para ajustar.' },
    langSwitcher: { t: 'Seletor de Idioma (PT / EN)', w: 'Traduz todo o portal e também os 4 aplicativos vinculados para Inglês.', h: 'Clique em "🇺🇸 EN" para ler tudo em inglês ou "🇧🇷 PT" para voltar ao português.' },
    heroTrail: { t: 'Trilha de Evolução (4 Passos)', w: 'Mostra a ordem ideal para sair do zero até tocar músicas completas.', h: 'Siga do Passo 1 ao Passo 4 usando o menu "Projetos no GitHub".' },
    timeline: { t: 'Linha do Tempo da Bateria', w: 'Resume como a bateria evoluiu de 1890 até os kits eletrônicos e IA.', h: 'Leia em ordem cronológica para entender cada peça do instrumento.' },
    infographicImg: { t: 'Infográfico Ilustrado (IA e Agentes)', w: 'Explica visualmente como o portal e os 4 aplicativos foram construídos com IA.', h: 'Passe o olho pelas 3 colunas ou clique em "Baixar Infográfico" para guardar.' },
    videoPlayer: { t: 'Player de Vídeo Tutorial Interativo', w: 'Mostra passo a passo como usar o portal e cada um dos 4 projetos.', h: 'Clique em Play, escolha os capítulos abaixo ou clique em "Gravar e Baixar Vídeo".' },
  },
  en: {
    kick: { t: 'Bass Drum / Kick ("BOOM")', w: 'Provides the deep low-end foundation (usually on beats 1 and 3).', h: 'Press the pedal with your right foot while staying balanced on the throne.' },
    snare: { t: 'Snare Drum ("CRACK")', w: 'Drives the crisp backbeat in rock and pop (beats 2 and 4).', h: 'Hit the center of the head with your left hand and let the stick rebound.' },
    hihat: { t: 'Hi-Hat ("TSI")', w: 'Keeps the steady pulse (1-2-3-4) guiding the whole band.', h: 'Hold the left pedal down gently to keep it closed and tap with your right hand.' },
    tom1: { t: 'Tom 1 (High)', w: 'Starts drum fills with a bright, melodic descending sound.', h: 'Alternate Right and Left hands (R-L) before moving to Tom 2.' },
    tom2: { t: 'Tom 2 (Mid)', w: 'Bridges the snare and floor tom during drum fills.', h: 'Roll through it in the middle of a fill while keeping steady timing.' },
    floor: { t: 'Floor Tom (Low)', w: 'Adds deep power at the end of fills or in heavy grooves.', h: 'Strike the center right before hitting the Crash cymbal on beat 1.' },
    crash: { t: 'Crash Cymbal', w: 'Marks the start of a chorus or the explosive end of a fill.', h: 'Glance across the edge in a sweeping motion together with the kick drum.' },
    ride: { t: 'Ride Cymbal', w: 'Replaces the hi-hat in open choruses and jazz grooves.', h: 'Tap the middle bow with the stick tip (or the bell for a bright ping).' },
    throne: { t: 'Drum Throne', w: 'Supports your spine and keeps your balance free for both feet.', h: 'Adjust height so your knees sit at a 90°–100° angle (never too low).' },
    posture: { t: 'Posture & Sitting', w: 'Prevents back pain and fatigue in your arms and legs.', h: 'Sit on the front half of the throne, straight back, relaxed shoulders, snare at waist.' },
    fulcrum: { t: 'Stick Grip & Fulcrum', w: 'Gives speed and control without squeezing the stick.', h: 'Pinch lightly between thumb and index at 1/3 from the butt; other fingers just cradle.' },
    stroke: { t: 'Stroke Flow (Rebound)', w: 'Uses the natural bounce of the drumhead to save energy.', h: 'Turn from the wrist (not shoulder), strike the center, and let the stick bounce back.' },
    sticks: { t: 'Drumsticks (5A / 7A)', w: 'Your main tool to strike drums and cymbals cleanly.', h: 'Start with 5A (best all-around size) and hold at the 1/3 balance point.' },
    pad: { t: 'Practice Pad', w: 'Lets you train rudiments and hand speed silently anywhere.', h: 'Place on a desk or stand and practice 10 min/day with a metronome.' },
    ear: { t: 'Ear Protection', w: 'Protects your hearing from loud acoustic drum volume.', h: 'Always wear earplugs or earmuffs on an acoustic kit, even for short sessions.' },
    metro: { t: 'Metronome', w: 'Acts as a musical clock so you don’t speed up or slow down.', h: 'Start at 60–70 BPM and only speed up once you play cleanly for 1 full minute.' },
    pedal: { t: 'Kick Pedal', w: 'Transfers your right foot motion into the beater hitting the bass drum.', h: 'Place the ball of your foot mid-footboard and let the spring rebound the beater.' },
    sheet: { t: '5-Line Drum Notation', w: 'Shows exactly which piece to hit on each beat.', h: 'Look for "×" on top for cymbals and solid dots for snare (mid) and kick (bottom).' },
    viewSwitcher: { t: 'Screen Layout Switcher', w: 'Adapts the portal layout for Desktop, Tablet, or Mobile screens.', h: 'Keep on "Auto" or click 🖥️, 📱, or 📲 to switch view mode.' },
    langSwitcher: { t: 'Language Switcher (PT / EN)', w: 'Translates the entire portal and all 4 linked apps into English.', h: 'Click "🇺🇸 EN" for English or "🇧🇷 PT" to return to Portuguese.' },
    heroTrail: { t: '4-Step Learning Path', w: 'Shows the recommended order from total beginner to playing full songs.', h: 'Follow Step 1 through Step 4 using the "GitHub Projects" menu.' },
    timeline: { t: 'Drum Kit History Timeline', w: 'Summarizes how drums evolved from 1890s street bands to AI trainers.', h: 'Read chronologically to see how each drum piece was invented.' },
    infographicImg: { t: 'Illustrated Infographic (AI & Agents)', w: 'Visually explains how the portal and 4 apps were created with AI.', h: 'Explore the 3 sections or click "Download Infographic" to save it.' },
    videoPlayer: { t: 'Interactive Video Tutorial Player', w: 'Walks you step by step through the portal and all 4 projects.', h: 'Press Play, pick any chapter below, or click "Record & Download Video".' },
  },
};

const tooltipBox = document.getElementById('interactiveTooltip');
const tipTitleEl = document.getElementById('tipTitle');
const tipWhatLbl = document.getElementById('tipWhatLbl');
const tipWhatEl = document.getElementById('tipWhat');
const tipHowLbl = document.getElementById('tipHowLbl');
const tipHowEl = document.getElementById('tipHow');

function showTooltip(key, clientX, clientY) {
  const entry = tipData[currentLang]?.[key];
  if (!entry || !tooltipBox) return;
  tipTitleEl.textContent = entry.t;
  tipWhatLbl.textContent = currentLang === 'en' ? 'What it’s for:' : 'Para que serve:';
  tipWhatEl.textContent = entry.w;
  tipHowLbl.textContent = currentLang === 'en' ? 'How to use:' : 'Como usar:';
  tipHowEl.textContent = entry.h;
  tooltipBox.classList.remove('hidden');

  const pad = 14;
  const rect = tooltipBox.getBoundingClientRect();
  let x = clientX + pad;
  let y = clientY + pad;
  if (x + rect.width > window.innerWidth - 10) x = Math.max(10, clientX - rect.width - pad);
  if (y + rect.height > window.innerHeight - 10) y = Math.max(10, clientY - rect.height - pad);
  tooltipBox.style.left = `${x}px`;
  tooltipBox.style.top = `${y}px`;
}

function hideTooltip() {
  if (tooltipBox) tooltipBox.classList.add('hidden');
}

document.querySelectorAll('.tip-target, .drum-pad[data-sound]').forEach((el) => {
  const key = el.getAttribute('data-tip') || el.getAttribute('data-sound');
  if (!key) return;
  el.addEventListener('mouseenter', (e) => showTooltip(key, e.clientX, e.clientY));
  el.addEventListener('mousemove', (e) => showTooltip(key, e.clientX, e.clientY));
  el.addEventListener('mouseleave', hideTooltip);
});

// Inicializa idioma via ?lang=en ou localStorage
(function initLang() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  let saved = 'pt';
  try {
    saved = localStorage.getItem('bateria_zero_lang') || 'pt';
  } catch (_) {}
  const initial = urlLang === 'en' || urlLang === 'pt' ? urlLang : saved;
  if (initial === 'en') {
    applyLanguage('en');
  } else {
    updateGamificationHUD();
  }
})();
