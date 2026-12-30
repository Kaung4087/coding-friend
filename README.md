# Coding Friend

An offline-first VS Code extension that listens for coding errors on save and narrates them using OS-level text-to-speech.

## Status: v0.1 (Proof of Concept)
- [x] Extension scaffold with TypeScript + `esbuild`
- [x] `Coding Friend: Toggle Mute` command with status notifications
- [x] On-save Diagnostics API listener logging Error-level diagnostics to the Output channel

## Roadmap
- [ ] `gatekeeper.ts` — Debouncing and error deduplication
- [ ] `translator.ts` — Convert raw compiler messages to plain English
- [ ] `speaker.ts` — Local Windows TTS narration
- [ ] Package & publish to the VS Code Marketplace

## Local Development
1. `npm install`
2. `npm run build`
3. Press `F5` in VS Code to launch the Extension Development Host