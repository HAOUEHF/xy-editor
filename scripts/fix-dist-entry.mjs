import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const target = resolve(process.cwd(), 'dist/xy-editor/index.esm.js');
const content = "import './xy-editor.esm.js';\nexport * from './xy-editor.esm.js';\n";

await mkdir(resolve(process.cwd(), 'dist/xy-editor'), { recursive: true });
await writeFile(target, content, 'utf8');
