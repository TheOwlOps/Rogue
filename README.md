<div align="center">

# 🦉 Rogue — the living avatar for AI bots

**30 cute characters that think, work, type and celebrate — so your bot feels alive in any chat.**
24 daruma · Thạch Sao · Bé Cụt · Thạch Jelly · Nấm Lùn · Bánh Bao · **15 smooth motions**

[![▶ Open the studio](https://img.shields.io/badge/▶_Open_the_studio-3b93f0?style=for-the-badge)](https://theowlops.github.io/Rogue/)
[![💬 Chat with it](https://img.shields.io/badge/💬_Chat_with_it-0fa36b?style=for-the-badge)](https://theowlops.github.io/Rogue/chat.html)
[![🎭 Put it on stage](https://img.shields.io/badge/🎭_Put_it_on_stage-7c5cd6?style=for-the-badge)](https://theowlops.github.io/Rogue/stage.html)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

</div>

---

## ▶ Just try it — no install, no signup

**[theowlops.github.io/Rogue](https://theowlops.github.io/Rogue/)**

In the first minute you can:

- 🎎 **Pick a character in the Studio** — 30 hand-drawn characters, 15 motions; hit Random, copy a share link, export SVG/PNG
- 🎎 **Meet the [character cast](https://theowlops.github.io/Rogue/characters.html)** — the whole roster on one stage, every character playing the motion you pick; click one and it celebrates
- 🎉 **Crash the [Avatar Party](https://theowlops.github.io/Rogue/party.html)** — a dance floor of up to 30 characters, each with its own groove; conduct the whole floor with Dance / Chill / Celebrate
- 🎭 **Put yours on the [Stage](https://theowlops.github.io/Rogue/stage.html)** — one character, fullscreen, alive as a living wallpaper: it leans toward your cursor, drifts through calm motions and celebrates when you poke it. The studio share link (`#c=daruma-do`) opens YOUR character there
- 💬 **Chat with one** — the [chat demo](https://theowlops.github.io/Rogue/chat.html) runs a character through listening → thinking → working → typing → celebrating as it answers

## What makes it tick

- **Pure SVG, zero dependencies** — every frame is computed fresh by a clock-free TypeScript engine: same instant in, same pixels out, anywhere
- **Smooth by construction** — layered sines, squash-and-stretch landings, ease-in-out spins, a heartbeat pulse for love; every open-eyed face blinks on its own deterministic calendar, and the ground shadow shrinks as the character lifts
- **Built for chat** — drive it by what your bot is *doing*: `idle`, `listening`, `thinking`, `working`, `typing`, `speaking`, `happy`, `celebrating`, `error`, `sleeping`, `offline`. Each phase maps to a motion, so a working bot visibly *keeps moving* instead of spinning a loader
- **Deterministic** — freeze any character at any instant for thumbnails, exports or pixel-exact tests

The 15 motions: idle, bob, sway, wave, dance, jump, spin, squash, sleep, celebrate, think, love, dizzy, peek, march.

## For developers

```ts
import { createCharacterAvatar } from '@theowlops/rogue-avatar-core'

const bot = createCharacterAvatar(document.querySelector('#bot')!, {
  character: 'daruma-do', // any of the 30 ids in CHARACTERS
  size: 96
})
bot.setPhase('working')      // tools running
bot.setPhase('typing')       // answer streaming
bot.setPhase('celebrating')  // done 🎉
bot.setMotion('dance')       // or any of the 15 motions, directly
bot.setCharacter('be-cut')   // swap the character, keep the groove

import { renderCharacterSvg } from '@theowlops/rogue-avatar-core'
const svg = renderCharacterSvg('thach-sao-dao', 'celebrate', 0.8, { size: 256 })
```

React and Vue wrappers ship too (`<RogueAvatar character="daruma-do" phase="working" />`). Packages: [`avatar-core`](packages/avatar-core) · [`avatar-react`](packages/avatar-react) · [`avatar-vue`](packages/avatar-vue) · studio in [`apps/playground`](apps/playground).

Run it locally:

```bash
git clone https://github.com/TheOwlOps/Rogue.git && cd Rogue
pnpm install && pnpm dev     # studio at http://localhost:5190
pnpm test                    # character + motion test suite
```

## Vision

These characters are the faces of **Rogue**, an autonomous multi-agent orchestration runtime in the making: specialist agents that plan, delegate, execute and verify — and look alive while they do it. The avatar engine is the first shipped piece.

[MIT](LICENSE) © TheOwlOps and contributors.
