<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  CHARACTERS,
  MOTIONS,
  createCharacterAvatar,
  renderCharacterSvg,
  type CharacterAvatarHandle,
  type MotionId
} from '@theowlops/rogue-avatar-core'

/**
 * The studio, character edition: pick one of the 30 Rogue characters,
 * dress it in a motion, copy a share link, export SVG/PNG. The whole
 * page is driven through the public SDK surface — the same calls a
 * chat app makes.
 */

function readHash() {
  const params = new URLSearchParams(location.hash.slice(1))
  const c = params.get('c')
  const m = params.get('m')
  return {
    character: CHARACTERS.some((x) => x.id === c) ? c! : 'daruma-do',
    motion: (MOTIONS.some((x) => x.id === m) ? m : 'dance') as MotionId
  }
}

const initial = readHash()
const character = ref(initial.character)
const motion = ref<MotionId>(initial.motion)
const backdrop = ref(true)
const copied = ref(false)
const stageHost = ref<HTMLElement | null>(null)

let stage: CharacterAvatarHandle | null = null
const tileHosts = new Map<string, HTMLElement>()
const tiles = new Map<string, CharacterAvatarHandle>()

function current() {
  return CHARACTERS.find((c) => c.id === character.value) ?? CHARACTERS[0]!
}

function syncHash() {
  history.replaceState(null, '', `#c=${character.value}&m=${motion.value}`)
}

function pick(id: string) {
  character.value = id
  stage?.setCharacter(id)
  syncHash()
}

function setMotion(next: MotionId) {
  motion.value = next
  stage?.setMotion(next)
  syncHash()
}

function randomize() {
  const c = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)]!
  const m = MOTIONS[Math.floor(Math.random() * MOTIONS.length)]!
  pick(c.id)
  setMotion(m.id)
}

async function copyLink() {
  syncHash()
  await navigator.clipboard.writeText(location.href)
  copied.value = true
  window.setTimeout(() => (copied.value = false), 1600)
}

function download(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  URL.revokeObjectURL(url)
}

function exportSvg() {
  const svg = renderCharacterSvg(character.value, motion.value, 0.8, {
    size: 1024,
    backdrop: backdrop.value
  })
  download(`${character.value}.svg`, new Blob([svg], { type: 'image/svg+xml' }))
}

function exportPng() {
  const svg = renderCharacterSvg(character.value, motion.value, 0.8, {
    size: 1024,
    backdrop: backdrop.value
  })
  const img = new Image()
  img.onload = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 1024
    canvas.getContext('2d')!.drawImage(img, 0, 0, 1024, 1024)
    canvas.toBlob((blob) => blob && download(`${character.value}.png`, blob))
  }
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

function setTileHost(id: string, el: unknown) {
  if (el instanceof HTMLElement) tileHosts.set(id, el)
  else tileHosts.delete(id)
}

onMounted(async () => {
  await nextTick()
  if (stageHost.value) {
    stage = createCharacterAvatar(stageHost.value, {
      character: character.value,
      motion: motion.value,
      size: 320,
      backdrop: backdrop.value
    })
  }
  CHARACTERS.forEach((c, i) => {
    const host = tileHosts.get(c.id)
    if (!host) return
    tiles.set(c.id, createCharacterAvatar(host, {
      character: c.id,
      motion: i % 3 === 0 ? 'bob' : 'idle',
      size: 84,
      backdrop: true,
      offset: i * 0.41
    }))
  })
})

onBeforeUnmount(() => {
  stage?.destroy()
  for (const t of tiles.values()) t.destroy()
})
</script>

<template>
  <div class="min-h-screen bg-[var(--paper)] px-4 py-6 text-[var(--ink)]">
    <div class="mx-auto w-full max-w-6xl">
      <div class="mb-1 flex items-baseline justify-between">
        <div class="flex gap-4 text-sm">
          <a href="characters.html" class="text-[var(--muted)] underline-offset-2 hover:underline">Characters</a>
          <a href="party.html" class="text-[var(--muted)] underline-offset-2 hover:underline">Party</a>
          <a href="chat.html" class="text-[var(--muted)] underline-offset-2 hover:underline">Chat</a>
          <a href="stage.html" class="text-[var(--muted)] underline-offset-2 hover:underline">Stage</a>
        </div>
        <span class="text-xs tracking-wide text-[var(--muted)]">ROGUE · STUDIO</span>
      </div>

      <h1 class="mt-3 text-center text-3xl font-bold">🎎 Rogue Studio</h1>
      <p class="mt-1 text-center text-sm text-[var(--muted)]">
        Chọn nhân vật, chọn điệu nhảy — 48 con, 15 chuyển động mượt.
      </p>

      <div class="mt-6 grid gap-6 lg:grid-cols-[380px_1fr]">
        <section class="rounded-3xl border border-[var(--line)] bg-white p-5 shadow-sm">
          <div ref="stageHost" class="mx-auto h-[320px] w-[320px] max-w-full"></div>
          <p class="mt-2 text-center text-lg font-bold">{{ current().name }}</p>
          <p class="text-center text-sm text-[var(--muted)]">
            {{ MOTIONS.find((m) => m.id === motion)?.name }}
          </p>
          <div class="mt-4 flex flex-wrap justify-center gap-2">
            <button type="button" class="cursor-pointer rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-sm font-medium transition hover:bg-black/5" @click="randomize">🎲 Ngẫu nhiên</button>
            <button type="button" class="cursor-pointer rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-sm font-medium transition hover:bg-black/5" @click="copyLink">{{ copied ? '✅ Đã chép' : '🔗 Chép link' }}</button>
            <button type="button" class="cursor-pointer rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-sm font-medium transition hover:bg-black/5" @click="exportSvg">⬇ SVG</button>
            <button type="button" class="cursor-pointer rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-sm font-medium transition hover:bg-black/5" @click="exportPng">⬇ PNG</button>
            <a :href="`stage.html#c=${character}`" class="rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-sm font-medium transition hover:bg-black/5">🎭 Lên Stage</a>
          </div>
          <div class="mt-5 flex flex-wrap justify-center gap-2">
            <button
              v-for="m in MOTIONS"
              :key="m.id"
              type="button"
              class="cursor-pointer rounded-full border px-3 py-1 text-sm font-medium transition"
              :class="motion === m.id
                ? 'border-[var(--ink)] bg-[var(--ink)] text-white'
                : 'border-[var(--line)] bg-white hover:bg-black/5'"
              @click="setMotion(m.id)"
            >
              {{ m.name }}
            </button>
          </div>
        </section>

        <section class="grid grid-cols-3 content-start gap-3 sm:grid-cols-4 xl:grid-cols-5">
          <button
            v-for="c in CHARACTERS"
            :key="c.id"
            type="button"
            class="cursor-pointer rounded-3xl border bg-white px-2 pt-3 pb-2 shadow-sm transition hover:shadow"
            :class="character === c.id ? 'border-[var(--ink)] ring-2 ring-[var(--ink)]/20' : 'border-[var(--line)]'"
            :title="c.name"
            @click="pick(c.id)"
          >
            <div :ref="(el) => setTileHost(c.id, el)" class="mx-auto h-[84px] w-[84px]"></div>
            <p class="mt-1 truncate text-center text-xs font-medium">{{ c.name }}</p>
          </button>
        </section>
      </div>

      <p class="mt-6 text-center text-xs leading-relaxed text-[var(--muted)]">
        42 daruma (kể cả 12 loài thú kiểu daruma) + 6 con đặc biệt, tất cả nhảy chung 15 chuyển động.<br />
        Powered by <code>@theowlops/rogue-avatar-core</code>.
      </p>
    </div>
  </div>
</template>
