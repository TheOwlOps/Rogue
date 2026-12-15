<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  CHARACTERS,
  createCharacterAvatar,
  type CharacterAvatarHandle,
  type MotionId
} from '@theowlops/rogue-avatar-core'

/**
 * The Stage, character edition: one Rogue character, fullscreen, alive.
 * It drifts through calm motions on its own, leans toward the visitor's
 * cursor, and celebrates when poked. The character comes from the same
 * `#c=` share link the studio writes, so a copied link opens YOUR
 * character here. `bg=light` flips the stage to paper.
 */

function readHash() {
  const params = new URLSearchParams(location.hash.slice(1))
  const c = params.get('c')
  return {
    character: CHARACTERS.some((x) => x.id === c) ? c! : 'thach-sao-dao',
    dark: params.get('bg') !== 'light'
  }
}

const cfg = readHash()
const character = ref(cfg.character)
const dark = ref(cfg.dark)
const paper = computed(() => (dark.value ? '#0b0b10' : '#f9f9f9'))
const host = ref<HTMLElement | null>(null)
const lean = ref('translate(0px, 0px) rotate(0deg)')

const ROTATION: MotionId[] = ['idle', 'sway', 'idle', 'wave', 'idle', 'love', 'idle', 'peek']
let avatar: CharacterAvatarHandle | null = null
let rotationTimer = 0
let pokeTimer = 0
let raf = 0
let targetX = 0
let targetY = 0
let curX = 0
let curY = 0
let step = 0

function currentName() {
  return CHARACTERS.find((c) => c.id === character.value)?.name ?? 'Rogue'
}

function drift() {
  avatar?.setMotion(ROTATION[step % ROTATION.length]!)
  step++
  rotationTimer = window.setTimeout(drift, 4200)
}

function poke() {
  window.clearTimeout(rotationTimer)
  window.clearTimeout(pokeTimer)
  avatar?.setMotion('celebrate')
  pokeTimer = window.setTimeout(drift, 2600)
}

function nextCharacter(dir: 1 | -1) {
  const i = CHARACTERS.findIndex((c) => c.id === character.value)
  const next = CHARACTERS[(i + dir + CHARACTERS.length) % CHARACTERS.length]!
  character.value = next.id
  avatar?.setCharacter(next.id)
  history.replaceState(null, '', `#c=${next.id}${dark.value ? '' : '&bg=light'}`)
  poke()
}

function onPointer(e: PointerEvent) {
  targetX = (e.clientX / window.innerWidth - 0.5) * 44
  targetY = (e.clientY / window.innerHeight - 0.5) * 26
}

function leanLoop() {
  curX += (targetX - curX) * 0.045
  curY += (targetY - curY) * 0.045
  lean.value = `translate(${curX.toFixed(1)}px, ${curY.toFixed(1)}px) rotate(${(curX * 0.14).toFixed(2)}deg)`
  raf = requestAnimationFrame(leanLoop)
}

onMounted(() => {
  if (host.value) {
    avatar = createCharacterAvatar(host.value, {
      character: character.value,
      motion: 'idle',
      size: Math.min(520, Math.floor(Math.min(window.innerWidth, window.innerHeight) * 0.72))
    })
  }
  drift()
  leanLoop()
  window.addEventListener('pointermove', onPointer)
})

onBeforeUnmount(() => {
  avatar?.destroy()
  window.clearTimeout(rotationTimer)
  window.clearTimeout(pokeTimer)
  cancelAnimationFrame(raf)
  window.removeEventListener('pointermove', onPointer)
})
</script>

<template>
  <div
    class="flex min-h-screen flex-col text-[var(--ink)] transition-colors duration-700"
    :style="{ background: paper }"
    @click="poke"
  >
    <div class="flex items-baseline justify-between px-4 py-4" @click.stop>
      <div class="flex gap-4 text-sm">
        <a href="index.html" class="underline-offset-2 hover:underline" :class="dark ? 'text-white/60' : 'text-[var(--muted)]'">← Studio</a>
        <a href="characters.html" class="underline-offset-2 hover:underline" :class="dark ? 'text-white/60' : 'text-[var(--muted)]'">Characters</a>
        <a href="party.html" class="underline-offset-2 hover:underline" :class="dark ? 'text-white/60' : 'text-[var(--muted)]'">Party</a>
      </div>
      <span class="text-xs tracking-wide" :class="dark ? 'text-white/50' : 'text-[var(--muted)]'">ROGUE · STAGE</span>
    </div>

    <div class="flex flex-1 items-center justify-center">
      <div :style="{ transform: lean }" class="will-change-transform">
        <div ref="host"></div>
      </div>
    </div>

    <div class="pb-8 text-center" @click.stop>
      <p class="text-xl font-bold" :class="dark ? 'text-white' : ''">{{ currentName() }}</p>
      <p class="mt-1 text-sm" :class="dark ? 'text-white/60' : 'text-[var(--muted)]'">
        Chạm vào nó để ăn mừng · nó nghiêng theo con trỏ của anh
      </p>
      <div class="mt-4 flex justify-center gap-2">
        <button type="button" class="cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition hover:opacity-80" :class="dark ? 'border-white/25 text-white' : 'border-[var(--line)] bg-white'" @click="nextCharacter(-1)">← Con trước</button>
        <button type="button" class="cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition hover:opacity-80" :class="dark ? 'border-white/25 text-white' : 'border-[var(--line)] bg-white'" @click="dark = !dark">{{ dark ? '☀️ Nền sáng' : '🌙 Nền tối' }}</button>
        <button type="button" class="cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition hover:opacity-80" :class="dark ? 'border-white/25 text-white' : 'border-[var(--line)] bg-white'" @click="nextCharacter(1)">Con tiếp →</button>
      </div>
    </div>
  </div>
</template>
