import { cpSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Use the WASM runtime from the installed SDK so its version always matches.
const source = fileURLToPath(new URL('../node_modules/@mediapipe/tasks-vision/wasm/', import.meta.url));
const destination = fileURLToPath(new URL('../public/mediapipe/wasm/', import.meta.url));
mkdirSync(destination, { recursive: true });
cpSync(source, destination, { recursive: true });
console.log('Local MediaPipe runtime prepared.');
