# MediaPipe assets

- `gesture_recognizer.task`: Google MediaPipe's official gesture recognition model, downloaded from https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task
- `wasm/`: generated from the installed `@mediapipe/tasks-vision` package by `scripts/prepare-assets.mjs`. This directory is not committed; `npm ci`, `npm run dev` and `npm run build` prepare it automatically.

These files are served by the local application so runtime use does not depend on a CDN or model download service. Upstream project and package: https://github.com/google-ai-edge/mediapipe
