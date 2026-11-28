// The five chapters of the site: the home's programme, the navigation and each page's "next" link read
// them from here. `still` is a committed picture in docs/public/stills/; `clip` is an optional silent
// loop in docs/public/showcase/clips/ (out of Git), shown only where the build has it.
export const chapters = [
  {
    slug: 'the-studio', nav: 'Studio', number: '01',
    title: 'The Studio', kicker: 'Where the work is',
    line: 'Every film, scene and shot laid out like a cutting room. Open the cut, change a frame, hear the score.',
    still: 'studio:cut', alt: 'The browser studio with a film open on its cut: picture, voice, score and effects tracks under a monitor.',
  },
  {
    slug: 'characters-and-locations', nav: 'Characters', number: '02',
    title: 'Characters & Locations', kicker: 'Who, and where',
    line: 'A cast that stays itself from the first episode to the fiftieth, and places built once and filmed from every side.',
    still: 'riparo-close', clip: 'riparo-close', alt: 'A small brass robot in a top hat, among red roses, under an umbrella.',
  },
  {
    slug: 'films-series-style', nav: 'Series', number: '03',
    title: 'Films, Series & Style', kicker: 'One film, or a hundred',
    line: 'A short film cut at three levels. A series whose twentieth episode is as good as its first. A look you can carry anywhere.',
    still: 'anime', clip: 'anime', alt: 'An anime schoolgirl with a red scarf on a rooftop railing above a vast city at sunset.',
  },
  {
    slug: 'the-crew', nav: 'Crew', number: '04',
    title: 'The Crew', kicker: 'What it shoots with',
    line: 'Blender for sets and actors, Wan and MiniMax for motion, Codex for pictures, Remotion for titles, archives for the real world.',
    still: 'lh-corridor', clip: 'lh-corridor', alt: 'A figure in an amber suit walks down a narrow white spaceship corridor towards a round hatch.',
  },
  {
    slug: 'the-lot', nav: 'Lot', number: '05',
    title: 'The Lot', kicker: 'Where it is kept',
    line: 'Renders that redo only what changed, spread over every machine you own. Text in Git, media in S3: the studio is yours.',
    still: 'kowloon', clip: 'kowloon', alt: 'A warm room above a rainy city at night: neon through the windows, a small television, an aquarium.',
  },
];

export const chapterBySlug = Object.fromEntries(chapters.map(chapter => [chapter.slug, chapter]));

/** The chapter after this one, round to the first. */
export function nextChapter(slug) {
  const at = chapters.findIndex(chapter => chapter.slug === slug);
  return chapters[(at + 1) % chapters.length];
}
