import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Which optional media this build has. Films and loops live in docs/public/showcase/, out of Git;
// a clone without them builds, and every place that would play one shows its still instead.
const showcase = (path: string) => fileURLToPath(new URL(`../../public/showcase/${path}`, import.meta.url));
const has = (...paths: string[]) => paths.every(path => existsSync(showcase(path)));

export interface Media {
  /** Meet Sergio: the whole film with sound, and the silent opening loop the home plays under its title. */
  hero: { film: boolean; loop: boolean; captions: boolean };
  /** The cut editor's screen demo. */
  editor: { film: boolean; captions: boolean };
  /** Silent loops a chapter can play in place of its still. */
  clips: string[];
}

declare const data: Media;
export { data };

export default {
  watch: ['../../public/showcase/**/*'],
  load(): Media {
    const clipsDir = showcase('clips');
    return {
      hero: { film: has('meet-sergio-full.mp4', 'meet-sergio-full.jpg'), loop: has('meet-sergio-loop.mp4'), captions: has('meet-sergio-full.vtt') },
      editor: { film: has('cut-editor.mp4', 'cut-editor.jpg'), captions: has('cut-editor.vtt') },
      clips: existsSync(clipsDir) ? readdirSync(clipsDir).filter(f => f.endsWith('.mp4')).map(f => f.slice(0, -4)).sort() : [],
    };
  },
};
