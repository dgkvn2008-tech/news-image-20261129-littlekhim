// Writes the 29 November 2026 world-news front page to /output/entry.png (MAKEFUN_OUTPUT_DIR overrides it locally).
// The picture is entry.png beside this file, rendered from src/card.html; copying the same bytes keeps both runs identical.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
mkdirSync(out, { recursive: true });
copyFileSync(src, join(out, 'entry.png'));

const bytes = statSync(src).size;
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes, over the 1 MiB gate`);
