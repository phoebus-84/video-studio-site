// Editorial metadata only. Production media is prepared explicitly, never committed.
//
// What a visitor reads is in `description`, `made`, `shows` and `receipt`.
// Which file was selected, and where it stands in its production, is
// bookkeeping: `sourceVersion` and `source` are written to the credits file by
// tools/prepare-site-media.mjs and are shown only under "Source & credits";
// `status` is shown when a film is not an approved release.
//
// A `receipt` row is a fact on record: read from the film's files, its credits
// or its episode's spend ledger. A number nobody recorded is left out.
// The Films page's programme, in order. A film is on it when it names one of these as its `programme`;
// `order` places it within the section. Films without a programme stay here for the recipes that show them.
export const programmes = [
  { id: 'short-films', label: 'Short films', title: 'Short films.', line: 'Every frame directed.' },
  { id: 'series', label: 'Series', title: 'Series.', line: 'Episode one, episode fifty.' },
  { id: 'long-form', label: 'Long form', title: 'Long form.', line: 'An hour, for the price of a minute.' },
  { id: 'from-the-studio', label: 'From the studio', title: 'From the studio.', line: 'The studio, on itself.' },
];

export const showcase = [
  {
    id: 'light-hours', programme: 'short-films', order: 1, title: 'Light Hours', category: 'Science-fiction short', featured: true,
    format: '16:9', duration: 26, start: 236, posterAt: 16, hasAudio: true,
    recipe: '/recipes/blender-scene', edition: 'Complete film · 5 min 38 s', sourceVersion: 'Second photography · 1080p delivery', sourceDuration: '5 min 38 sec',
    description: 'Alone at the edge of the solar system, laying a road of radio beacons for the ships that will follow, a relay pilot loses contact with Earth for the fourteen days the Sun stands between them — and keeps talking anyway.',
    made: 'A pilot made from one picture: modelled, given a skeleton and three motions, then staged with her ship on sets built in Blender by script and filmed in 2.39:1. Her voice was designed from a description and every line synthesised; seven cues of score and every effect were written as code.',
    shows: 'A short film with an actor, sets, a voice and a score, every one of them made by the studio and kept as a file you can open — the Blender scenes, the rig, the score — and changed shot by shot.',
    visual: 'Twelve beacons blink in a line back towards the Sun; then the pilot, seen from behind in silhouette, sits at the cockpit window with the Sun and the line of beacons beyond.',
    technique: 'Blender sets · a rigged actor · a designed voice · a score in code',
    receipt: [
      { label: 'Length', value: '5 min 38 s · 2.39:1 in 1920 × 1080' },
      { label: 'Picture', value: 'Sets and staging in Blender; the actor modelled, rigged and moved through fal (Tripo, Hyper3D, Hunyuan Motion)' },
      { label: 'Voice', value: 'Designed from a description and synthesised with Qwen3-TTS; no real person’s voice' },
      { label: 'Music', value: 'Seven cues written in Strudel; effects designed in code' },
      { label: 'Paid generation', value: '$1.69 recorded in the film’s journal, as estimates, of a $6 budget' },
      { label: 'Licensed material', value: 'The Blue Marble, NASA (public domain)' },
    ],
    source: 'Library / light-hours / delivery / light-hours-1080p.mp4',
    credit: 'A short film made with the studio. Actor modelled with Tripo H3.1, rigged with Hyper3D and moved with Hunyuan Motion through fal; sets built and rendered in Blender 5.2.1. Voice designed with Qwen3-TTS VoiceDesign; no real person’s voice was cloned or imitated. Original score and effects written in Strudel. Earth on the ship’s screen: “The Blue Marble”, NASA / Apollo 17 crew, public domain.',
    credits: [
      { title: '“The Blue Marble” — NASA / Apollo 17 crew', url: 'https://commons.wikimedia.org/wiki/File:The_Blue_Marble_(remastered).jpg', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:The_Blue_Marble_(remastered).jpg' },
    ],
    audioDescription: 'The film’s theme, quiet and slow, under the ship’s sounds; the pilot’s voice once.',
    transcript: 'The beacons blink back along the road towards the Sun. The pilot looks out of the window at them, alone, and says it looks like the coast road.'
  },
  {
    id: 'un-piccolo-riparo', programme: 'short-films', order: 2, title: 'Un piccolo riparo', category: 'Animated short', featured: true,
    format: '16:9', duration: 29, start: 0, posterAt: 2, hasAudio: true,
    recipe: '/recipes/illustrated-story', edition: 'Complete film · 29 s', sourceVersion: 'First animated version · 1080p', sourceDuration: '29 sec',
    description: 'A small golden automaton, caught in the rain in a rose garden, leaves his umbrella to a fragile rosebud. Eight shots, no words.',
    made: 'Key frames painted with FLUX.2 [klein] and brought to life with Wan 2.2, both on a GPU in the operator’s own machine through ComfyUI. Rain, foley and a music box were synthesised in code. No paid service was called.',
    shows: 'A finished little film made entirely on your own hardware: a character held from shot to shot, a camera that knows where to look, and a sound built to match.',
    visual: 'Among red roses in the rain, a small brass automaton in a top hat plants his open umbrella beside a single rosebud, then tips his hat and walks away.',
    technique: 'FLUX.2 key frames · Wan 2.2 motion · local ComfyUI',
    receipt: [
      { label: 'Length', value: '29.5 s · 1920 × 1080, from clips made at 1024 × 576' },
      { label: 'Picture', value: 'Key frames with FLUX.2 [klein]; motion with Wan 2.2 — both through ComfyUI on a local GPU' },
      { label: 'Sound', value: 'Rain, foley and a music box synthesised in code' },
      { label: 'Paid generation', value: 'None: no paid service was called' },
    ],
    source: 'Library / un-piccolo-riparo / output',
    credit: 'An animated short made with the studio. Key frames generated with FLUX.2 [klein] 4B and animated with Wan 2.2 TI2V-5B in ComfyUI, on the operator’s machine. Rain, foley and the music box synthesised in code. No third-party material.',
    audioDescription: 'Rain on leaves and a small music box; no words.',
    transcript: 'Rain falls on a rose garden. A little golden automaton with an umbrella notices a rosebud bending under the rain, plants his umbrella beside it, tips his hat and walks away, wet and pleased.'
  },
  {
    id: 'il-soffione', programme: 'short-films', order: 4, title: 'Il soffione', category: 'Cut-paper short',
    format: '16:9', duration: 24, start: 28, posterAt: 12, hasAudio: true,
    recipe: '/recipes/create-a-character', edition: 'Complete film · 1 min 16 s', sourceVersion: 'First version · light copy', sourceDuration: '1 min 16 sec',
    description: 'Tobia, a street sweeper in a grey paper city, spares a dandelion between the cobblestones and blows on it: the next morning the city is yellow, and the Council makes him sweep all of it. Except one flower.',
    made: 'A stop-motion collage drawn entirely by code: paper stocks, jointed cut-out puppets and a rostrum camera that moves over the layers. The music box was written as code, and every paper sound was synthesised on the event it belongs to.',
    shows: 'A character the studio keeps: Tobia is a puppet in a kit, the same in this film and in every episode of his series.',
    visual: 'Dandelion seeds drift over grey paper rooftops; by morning the whole cut-paper street, tram and all, is yellow with flowers.',
    technique: 'Cut-paper collage in code · jointed puppets · a music box in Strudel',
    receipt: [
      { label: 'Length', value: '1 min 16 s · 1920 × 1080' },
      { label: 'Picture', value: 'Cut-paper collage and jointed puppets, drawn by code; no generative model' },
      { label: 'Sound', value: 'A music box written in Strudel; paper foley synthesised' },
      { label: 'Paid generation', value: 'None' },
    ],
    source: 'Library / il-soffione / output',
    credit: 'A cut-paper short made with the studio, inspired by Italo Calvino’s Marcovaldo; the tale is original. Picture drawn by code with the Tobia kit; music box written in Strudel; foley synthesised. Original designs only; no third-party material.',
    audioDescription: 'A music box over paper sounds: wind, seeds, a whistle; no words.',
    transcript: 'Tobia blows on the dandelion and its seeds fly over the rooftops. In the morning the city is yellow with flowers, and the foreman blows his whistle: sweep it all.'
  },
  {
    id: 'giulio-cesare', programme: 'series', order: 1, title: 'Julius Caesar: the man who changed Rome', category: 'History series', featured: true,
    format: '16:9', duration: 24, start: 23, posterAt: 8, hasAudio: true,
    recipe: '/recipes/repeatable-series', edition: 'Episode · 1 min 30 s', sourceVersion: 'Roma pills · episode render', sourceDuration: '1 min 30 sec',
    description: 'Ninety seconds on how Caesar’s victories and the power he gathered hastened the end of the Roman Republic — and why killing him did not bring it back.',
    made: 'Eleven photographic stills, generated and then animated, under a narrator’s voice synthesised on the machine from a licensed reference. The series fixes the format: sixteen by nine, ninety seconds, ten to twelve scenes, captions on.',
    shows: 'An episode of a format: the next emperor goes through the same rules, the same voice and the same captions as this one.',
    visual: 'Caesar in a red cloak above a camp in Gaul; then the night crossing of the Rubicon by torchlight, reflections on the water; then Caesar before his legions on a golden plain.',
    technique: 'Generated stills, animated · a cloned narrator · captions in the picture',
    receipt: [
      { label: 'Length', value: '1 min 30 s · 1920 × 1080' },
      { label: 'Picture', value: 'Eleven photographic stills (Codex), animated' },
      { label: 'Voice', value: 'A licensed reference narrator, cloned and synthesised locally (Qwen3-TTS)' },
      { label: 'Captions', value: 'English, in the picture' },
      { label: 'Read for it', value: 'Caesar, Suetonius, Plutarch, Appian; Goldsworthy, Beard' },
    ],
    source: 'Library / video-storici / roma-pills / giulio-cesare / output',
    credit: 'An episode of Roma pills made with the studio. Stills generated through Codex and animated; narration cloned from an authorised licensed reference and synthesised with Qwen3-TTS. Historical sources read for the script; none quoted on screen.',
    audioDescription: 'English narration; captions are part of the picture.',
    transcript: 'In 49 BCE Caesar crossed the Rubicon with his army, and Rome plunged into civil war. At Pharsalus he defeated Pompey.'
  },
  {
    id: 'la-nuvola-nel-secchio', programme: 'series', order: 2, title: 'La nuvola nel secchio', category: 'Cut-paper series', featured: true,
    format: '16:9', duration: 24, start: 44, posterAt: 13, hasAudio: true,
    recipe: '/recipes/repeatable-series', edition: 'Episode 7 · 1 min 40 s', sourceVersion: 'Le stagioni di Tobia · episode 7, light copy', sourceDuration: '1 min 40 sec',
    description: 'Every morning Tobia scrubs the pavement the starlings dirtied overnight under the tree at the stop. One evening, bent over the last stain, he sees their cloud reflected in his bucket — and looks up.',
    made: 'Paper collage in stop-motion, built in code from the series’ kit: the same puppet, the same street and the same music box as every episode, and new for this one a flock of 1,500 paper starlings. Every sound is a real recording.',
    shows: 'The seventh episode of a series with no words and no text on screen, made to the same standard as the first.',
    visual: 'At dusk a murmuration of paper starlings swirls over the cut-paper city and pours into the ginkgo by the stop until the tree is full of birds.',
    technique: 'Cut-paper stop-motion in code · a flock of 1,500 birds · recorded sound',
    receipt: [
      { label: 'Length', value: '1 min 40 s · 1920 × 1080 · 24 fps' },
      { label: 'Picture', value: 'Paper collage drawn by code from the series’ kit; no generative model' },
      { label: 'Music', value: 'The series’ music-box waltz, written in Strudel' },
      { label: 'Sound', value: '23 recordings from Freesound: 4 under CC BY 4.0, 19 under CC0' },
      { label: 'Paid generation', value: 'None' },
    ],
    source: 'Library / tobia / le-stagioni / 07-la-nuvola-nel-secchio / output',
    credit: 'Le stagioni di Tobia, episode 7, made with the studio. Picture drawn by code from the series kit; the series’ music box written in Strudel. Starling and city recordings from Freesound under CC BY 4.0 (below) and CC0.',
    credits: [
      { title: '“starling roost.mp3” — soundmary', url: 'https://freesound.org/people/soundmary/sounds/194946/', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      { title: '“Flocks of Starlings.WAV” — inchadney', url: 'https://freesound.org/people/inchadney/sounds/48417/', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      { title: '“Murmuration edit.wav” — dommygee', url: 'https://freesound.org/people/dommygee/sounds/254983/', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      { title: '“Tram Pass By with Evening Traffic” — _MC5_', url: 'https://freesound.org/people/_MC5_/sounds/713936/', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
    ],
    audioDescription: 'A starling murmuration and the evening city; the music box is silent through the big evening.',
    transcript: 'The starlings gather over the city at dusk, swirl in a great cloud above the billboard and pour into the tree at the stop until it is full.'
  },
  {
    id: 'meet-sergio', programme: 'from-the-studio', order: 1, title: 'Meet Sergio', category: 'Trailer',
    format: '16:9', duration: 24, start: 4, posterAt: 6, hasAudio: true, narration: true,
    recipe: '/recipes/music-in-code', edition: 'Complete film · 2 min 19 s', sourceVersion: '1080p delivery', sourceDuration: '2 min 19 sec',
    description: 'Asked to make its own advert and promise the moon, the studio introduces itself: a rapid reel of everything it makes, how it works in a terminal and a studio, what it remembers, and why the person stays the director.',
    made: 'One composition cut to an original score at 150 beats a minute. Three shots were animated with Wan 2.2 from stills generated for it; the rest of the reel is cut from films in the library. The voice was synthesised on the machine.',
    shows: 'The studio describing itself with its own work: every shot in the reel comes from a film it made.',
    visual: 'A cursor types a request in a dark terminal; then a fast reel — a spaceship corridor, an anime girl on a rooftop at sunset, a brass automaton among roses, a neon city.',
    technique: 'A reel cut to the score · Wan 2.2 · a voice synthesised locally',
    receipt: [
      { label: 'Length', value: '2 min 19 s · 1920 × 1080' },
      { label: 'Picture', value: 'Cut to the score from the library’s films; three shots animated with Wan 2.2' },
      { label: 'Voice', value: 'Synthesised locally (Qwen3-TTS)' },
      { label: 'Music', value: 'Original score written in Strudel' },
      { label: 'Paid generation', value: '$0.40 recorded in the film’s journal, as estimates, for the Wan 2.2 shots' },
      { label: 'Licensed material', value: 'NASA archive (public domain); Rick Hoppmann (CC BY 4.0); two CC0 sounds' },
    ],
    source: 'Library / meet-sergio / delivery / meet-sergio-1080p.mp4',
    credit: 'The studio’s trailer, made with the studio. Original Strudel score; voice synthesised with Qwen3-TTS; three shots animated with Wan 2.2 through fal from stills generated through Codex. Archive: NASA Apollo footage (public domain); “Cepaea nemoralis Footage” by Rick Hoppmann (CC BY 4.0); keyboard and dawn recordings by stu556 and BayTsai (CC0).',
    credits: [
      { title: '“Cepaea nemoralis Footage” — Rick Hoppmann', url: 'https://commons.wikimedia.org/wiki/File:Cepaea_nemoralis_Footage.webm', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      { title: '“Historic Apollo 11 Moon Landing Footage” — NASA', url: 'https://commons.wikimedia.org/wiki/File:Historic_Apollo_11_Moon_Landing_Footage.webm', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Historic_Apollo_11_Moon_Landing_Footage.webm' },
    ],
    audioDescription: 'English narration over a fast electronic score. English captions are available.',
    transcript: 'Hi. I’m Sergio. I’m a production studio, and I live in your terminal. Any style. Any world. Any kind of story.'
  },
  {
    id: 'nine-worlds', programme: 'from-the-studio', order: 2, title: 'Nine Worlds', category: 'Brand film',
    format: '16:9', duration: 25, start: 11.5, posterAt: 2.5, hasAudio: true,
    recipe: '/recipes/make-it-in-a-style', edition: 'Complete film · 1 min 8 s', sourceVersion: '1080p delivery', sourceDuration: '1 min 8 sec',
    description: 'A sentence typed on a page folds itself into a paper plane and flies through nine worlds, each drawn in one of the studio’s ready-made styles, until it lands and opens again as the page that names them.',
    made: 'Every frame drawn in code — Canvas, WebGL shaders and three.js — as a pure function of its number. One theme, re-orchestrated for each world, and every effect written as Strudel code. Nothing generated by a model.',
    shows: 'The nine styles that come with the studio, one after another, in a single unbroken flight.',
    visual: 'A red paper plane skims a woodblock-print wave, crosses a cut-paper town at dusk and a risograph city, then dives into a neon city in the rain.',
    technique: 'Drawn in code · nine styles · a score in Strudel',
    receipt: [
      { label: 'Length', value: '1 min 8 s · 1920 × 1080 · no words' },
      { label: 'Picture', value: 'Drawn in code: Remotion, Canvas 2D, WebGL shaders, three.js' },
      { label: 'Sound', value: 'Score and effects written in Strudel' },
      { label: 'Paid generation', value: 'None: nothing generated by a model' },
    ],
    source: 'Library / nine-worlds / delivery / nine-worlds-1080p.mp4',
    credit: 'A brand film made with the studio. Picture drawn in code with Remotion, Canvas 2D, WebGL and three.js; Fraunces and Inter type (SIL OFL). Score and effects written in Strudel. No third-party media.',
    audioDescription: 'One theme re-orchestrated for each world, with the plane’s whoosh; no words.',
    transcript: 'The paper plane flies through a woodblock sea, a cut-paper town, a risograph city and a neon city in the rain; each world is labelled with its style.'
  },
  {
    id: 'lontano', programme: 'short-films', order: 3, title: 'Lontano, a dicembre', category: 'Illustrated film', featured: true,
    format: '16:9', duration: 28, start: 151, posterAt: 23, hasAudio: true,
    recipe: '/recipes/illustrated-story', edition: 'Complete film · 4 min 14 s', sourceVersion: 'Complete film · v03', sourceDuration: '4 min 14 sec',
    description: 'Two windows across a rain-soaked alley, and a world that turns negative when the lights go out. An illustrated film cut to an original score.',
    made: 'Generated illustrations, held in fixed-camera compositions; only chosen elements move, by procedural animation. Gestures, light and cuts follow an original score composed in Strudel.',
    shows: 'A film that is not narration over pictures. There is no voice: the music leads, the camera stays still, and what moves in each shot was chosen.',
    visual: 'In a pale rose-and-plum negative world, two hands reach towards each other across the rain without quite touching.',
    technique: 'Generated illustrations · procedural animation · music-led editing',
    receipt: [
      { label: 'Length', value: '4 min 14 s · 1920 × 1080' },
      { label: 'Picture', value: 'Generated illustrations; animated by code' },
      { label: 'Sound', value: 'Original score composed in Strudel; no speech' },
    ],
    source: 'Experiment in ../tests/lontano-a-dicembre',
    credit: 'Generated illustrations and procedural animation from the Lontano, a dicembre experiment. Original score composed in Strudel. Shot composition studies reference Tsai Ming-liang; no downloaded trailer footage is included.',
    audioDescription: 'Instrumental piano and strings from the original score; no speech.',
    transcript: 'Instrumental score only. The visual sequence moves into an inverted-colour dream: rain hangs in the air and two hands approach one another across the alley.'
  },
  {
    id: 'ambient-kowloon', programme: 'long-form', order: 1, title: 'Kowloon, 1987', category: 'Ambient worlds', featured: true,
    format: '16:9', duration: 24, start: 18, posterAt: 12, hasAudio: true,
    recipe: '/recipes/ambient-world', edition: 'Complete film · 1 hour', sourceVersion: 'One-hour delivery · 16 October 2026, 10:28', sourceDuration: '1 hour',
    description: 'A room above a rainy city, for an hour. Neon, traffic, an aquarium and a television move inside one held composition.',
    made: 'One room in layers that move on their own: rain on the glass, the fish, the television. A short looping master was made and reviewed first; the hour is that master repeated without re-encoding, under a soundtrack assembled for the length from licensed music.',
    shows: 'A long film whose cost does not grow with its length: what is generated is the short master, and the hour is assembled on the machine.',
    visual: 'A warmly lit room looks onto rain-streaked windows and Hong Kong neon; a small television and a lit aquarium bring movement into the foreground.',
    technique: 'Layered motion · reusable master · long-form soundtrack',
    receipt: [
      { label: 'Length', value: '1 hour · the full film is published at 720p' },
      { label: 'Picture', value: 'One generated scene in moving layers; archive footage on the television' },
      { label: 'Paid generation', value: '$1.50 recorded in the episode’s journal, over 15 metered calls' },
      { label: 'Licensed material', value: '4 works, each with its licence: see credits' },
    ],
    source: 'Library / ambient-through-time / notti-di-citta / 01-kowloon-1987-pioggia',
    credit: 'Visual treatment from Ambient Through Time. Excerpt music: “The Long Goodbye” by flatwound (CC BY 2.5), trimmed from the final mix with short edge fades. Embedded television materials carry the credits below; retain their attribution and applicable share-alike terms when redistributing.',
    credits: [
      { title: '“The Long Goodbye” — flatwound', url: 'https://ccmixter.org/files/flatwound/14476', license: 'CC BY 2.5', licenseUrl: 'https://creativecommons.org/licenses/by/2.5/' },
      { title: '“Hong Kong Island Night Cityscape 2020” — Bert Brothers', url: 'https://commons.wikimedia.org/wiki/File:Hong_Kong_Island_Night_Cityscape_2020.webm', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
      { title: '“Hong Kong Skyline at Night” — andrew_annemarie (Flickr)', url: 'https://commons.wikimedia.org/wiki/File:Hong_Kong_Skyline_at_Night.webm', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      { title: '“Sydney Harbour time lapse March 2021” — SIB technology', url: 'https://commons.wikimedia.org/wiki/File:Sydney_Harbour_time_lapse_March_2021.webm', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' }
    ],
    audioDescription: 'Instrumental ambient music from the delivered mix; no narration.',
    transcript: 'Instrumental ambient music only. Rain, distant traffic, screen light and aquarium movement animate an otherwise still room.'
  },
  {
    id: 'jaromail', programme: 'series', order: 3, title: 'JaroMail: email comes home', category: 'Software explainers',
    format: '16:9', duration: 33, start: 37, posterAt: 16, hasAudio: true, narration: true,
    recipe: '/recipes/software-explainer', edition: 'Complete film · 3 min 47 s', sourceVersion: 'Latest rendered experiment · pixel v4', sourceDuration: '3 min 47 sec',
    description: 'How a Unix mail setup fits together, told with pixel characters, a large terminal and graphics that land on the word being spoken.',
    made: 'The agent read the JaroMail repository at one pinned commit and wrote the script from it. Diagrams and terminal scenes are drawn by code, the voice is synthesised on the machine, and the graphics are keyed to the measured time of the spoken words. The people and addresses in the demonstration are fictional (example.org).',
    shows: 'An explainer whose claims can be traced to the source it was made from. When the software changes, the commit moves and the film is made again from the same files.',
    visual: 'Pixel-art diagrams on a dark indigo field connect a mail server to Fetchmail, Maildir, NeoMutt, msmtp, Notmuch and GnuPG on the user’s machine.',
    technique: 'Repository research · local narration · word-synced Remotion',
    receipt: [
      { label: 'Length', value: '3 min 47 s · 1920 × 1080' },
      { label: 'Made from', value: 'dyne/JaroMail at commit 0aed1f2' },
      { label: 'Picture', value: 'Drawn by code: pixel characters, diagrams, terminal' },
      { label: 'Voice', value: 'Synthesised locally (Qwen3-TTS)' },
      { label: 'Captions', value: 'English, embedded in the full film' },
      { label: 'Licensed material', value: 'pixelarticons (MIT); Syne, JetBrains Mono, Pixelify Sans (OFL)' },
    ],
    source: 'Library / dyne / software / jaromail / jaromail-pixel-v4.mp4',
    credit: 'Source research: dyne/JaroMail at commit 0aed1f2. Dyne pixel character assets; pixelarticons by Gerrit Halfmann (MIT); Syne, JetBrains Mono and Pixelify Sans (OFL). Local Qwen3 narration, synthesised 8-bit effects and the series’ “2-am-debug-loop” soundtrack. Excerpt captions are retimed from the v4 SRT.',
    creditUrl: 'https://github.com/dyne/JaroMail/tree/0aed1f2',
    audioDescription: 'English narration over a quiet electronic music bed and 8-bit effects. English captions are available.',
    transcript: "JaroMail doesn't reinvent email. It wires together tools Unix has trusted for decades. Fetchmail brings new messages down from your server. Each one is saved as a plain file in a Maildir, a format any mail program can read. You read and write in NeoMutt. msmtp sends. Notmuch indexes everything for search, and GnuPG signs and encrypts. And jaro is the glue: one command, on top of small, readable shell scripts."
  },
  {
    id: 'nothing-is-only-one-thing', title: 'Nothing Is Only One Thing', category: 'Visual essays',
    format: '16:9', duration: 31, start: 39, posterAt: 19, hasAudio: true, narration: true,
    recipe: '/recipes/revise-with-confidence', edition: 'Complete film · 3 min 4 s', sourceVersion: 'Latest candidate · V006 · 5 November 2026', sourceDuration: '3 min 4 sec',
    status: 'A review candidate, not an approved release.',
    description: 'An essay on free software and shared culture that turns its own material inside out: an image becomes texture, then data, then geometry you could rebuild.',
    made: 'Generated images and clips meet real things: the source of a frei0r video filter, and that filter running on the film’s own frames. The edit is cut to the words of the narration and the beats of the music.',
    shows: 'A film that was re-edited from the start around a narration that did not change. The earlier cuts are still in the episode; nothing was overwritten to make this one.',
    visual: 'Foam breaks into pixels and traced edges. The source of a frei0r filter appears; those cells rise into a golden landscape in the palm of a hand, before the words USE, STUDY, SHARE and IMPROVE.',
    technique: 'Generated images & clips · real frei0r filters · word- and beat-led Remotion',
    receipt: [
      { label: 'Length', value: '3 min 4 s · 1920 × 1080' },
      { label: 'Picture', value: 'Generated images and clips (Wan 2.2); real frei0r filters and their source' },
      { label: 'Voice', value: 'Synthesised narration, reused unchanged from the previous cut' },
      { label: 'Paid generation', value: '$1.60 recorded in the episode’s journal, over 16 metered calls, across all its cuts' },
      { label: 'Captions', value: 'English and Italian, embedded in the full film' },
      { label: 'Music', value: 'Simio Sakrecoer, “Acid In My Lounge” — CC BY-NC-SA' },
    ],
    source: 'Library / dyne / open-culture / nothing-is-only-one-thing / output/v006',
    credit: 'Dyne / Open Culture. Images generated with Codex and clips with Wan 2.2; real frei0r filters and pixeliz0r.c source. V005 synthetic narration reused unchanged. Music: Simio Sakrecoer, “Acid In My Lounge” (CC BY-NC-SA; licence version not specified). The operator confirmed permission for website publication and full-film downloads. Credit the artist, respect the non-commercial and share-alike terms, and identify any changes when reusing the soundtrack. This soundtrack licence is not a blanket licence for the entire film. English captions retimed from the V006 SRT.',
    creditUrl: 'https://github.com/dyne/frei0r',
    audioDescription: 'English narration over Simio Sakrecoer’s electronic soundtrack. English captions are available.',
    transcript: 'An image becomes texture. Texture becomes data. The shape changes. A trace remains. Material you can inspect, translate, and pass on. Data becomes geometry. A surface can be rebuilt. A rule can be changed. Free software means the freedom to use, study, share and improve it. Not merely permission to look.'
  },
  {
    id: 'underwater', title: 'Below the surface', category: 'Editable 3D',
    format: '16:9', duration: 15, start: 0, posterAt: 4, hasAudio: false, recipe: '/recipes/blender-scene',
    edition: 'Complete study · 15 s', sourceVersion: '15-second Blender study', sourceDuration: '15 sec',
    description: 'Light through a moving ocean surface, and a shark passing under it. Fifteen seconds of Blender, built by script.',
    made: 'The agent wrote the scene as a Python script for Blender, which rebuilds the geometry, the materials and the animation. Cycles rendered it.',
    shows: 'What is kept is the scene, not only the video: the .blend opens in Blender, and a person can move the camera or change the light and render again.',
    visual: 'A pale shark swims below a rippling blue ocean surface, with shifting caustic light across its body.',
    technique: 'Blender · Geometry Nodes · Cycles',
    receipt: [
      { label: 'Length', value: '15 s · silent · published at 720p' },
      { label: 'Picture', value: 'Blender scene built by script: Geometry Nodes, Cycles' },
      { label: 'Paid generation', value: 'None: rendered on the machine' },
      { label: 'Kept', value: 'The editable .blend, beside the render' },
    ],
    source: 'Experiment in ../tests/blender-tutorial-OeQfq-Sc-lM',
    credit: 'Original procedural scene studying Regoliste’s underwater technique. No tutorial footage or third-party shark model is included.',
    creditUrl: 'https://www.youtube.com/watch?v=OeQfq-Sc-lM'
  },
  {
    id: 'sonnet', programme: 'series', order: 4, title: 'A poem becomes a place', category: 'Learning & poetry',
    format: '9:16', duration: 12, start: 14, posterAt: 6, hasAudio: true, narration: true, recipe: '/recipes/poetry-lesson',
    edition: 'Complete film · 54 s · vertical', sourceVersion: 'Sonnet 18 · vertical edition', sourceDuration: '54 sec',
    description: 'Shakespeare’s Sonnet 18 as a vertical lesson: the verse, what it means and a small guide on screen, in one composed frame.',
    made: 'One episode of a series with a fixed format: the room, the type, the guide and the pacing belong to the series, and the episode supplies the poem. The recital is synthesised, with music and effects mixed under it.',
    shows: 'A series: the format is decided once and each poem is an episode made to it. The format belongs to this channel; the studio ships no theme or template of it.',
    visual: 'A luminous museum room with a golden landscape, English verses and explanations, and an illustrated presenter.',
    technique: 'Series design · layered composition · vertical delivery',
    receipt: [
      { label: 'Length', value: '54 s · 1080 × 1920' },
      { label: 'Text', value: 'Sonnet 18, public domain, checked against Project Gutenberg ebook 1041' },
      { label: 'Voice', value: 'Synthesised locally; operator-authorised voices' },
      { label: 'Music and effects', value: '3 licensed works (CC BY 3.0, CC0) and locally synthesised effects: see credits' },
      { label: 'Captions', value: 'English, from the word timings of the recital' },
    ],
    source: 'Library / poesie-al-museo / sala-shakespeare',
    credit: 'Sonnet 18 by William Shakespeare (public-domain text, checked against Project Gutenberg ebook 1041). Generated visual treatment and locally synthesised English recital from Poesie al museo; operator-authorised voices. Music: “Reverie (small theme)” by _ghost, ccMixter, CC BY 3.0, looped and mixed in the source production. Wind and applause are declared CC0 in the channel’s source catalogue. Leaf rustle: nmscher (Freesound 85570), CC0; page turns: SpaceJoe (Freesound 484959), CC0. Shimmer and shadow-whoosh effects are locally synthesised. Original audio retained; the web excerpt adds short edge fades. English captions are derived from the source word timings and final edit offset.',
    credits: [
      { title: '“Reverie (small theme)” — _ghost', url: 'https://ccmixter.org/files/_ghost/25389', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
      { title: '“Ext-amb_Leaves-Rustle-in-tree.aif” — nmscher', url: 'https://freesound.org/people/nmscher/sounds/85570/', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      { title: '“Page Turns - 4” — SpaceJoe', url: 'https://freesound.org/people/SpaceJoe/sounds/484959/', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' }
    ],
    audioDescription: 'English recital of Sonnet 18 over the original music and effects. English captions are available.',
    transcript: "lease hath all too short a date: Sometime too hot the eye of heaven shines, And often is his gold complexion dimm'd, And every fair from fair sometime declines, By chance, or nature's changing"
  }
];
