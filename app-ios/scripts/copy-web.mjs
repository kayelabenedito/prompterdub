// Copies the web app (../index.html) into www/ so the native app always ships the same version as the site.
import { mkdirSync, copyFileSync } from 'node:fs';
mkdirSync(new URL('../www/', import.meta.url), { recursive: true });
copyFileSync(new URL('../../index.html', import.meta.url), new URL('../www/index.html', import.meta.url));
console.log('www/index.html atualizado');
