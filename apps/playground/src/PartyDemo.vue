<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  CHARACTERS,
  createCharacterAvatar,
  type CharacterAvatarHandle,
  type CharacterDef,
  type MotionId
} from '@theowlops/rogue-avatar-core'

/**
 * The avatar party: a dance floor of Rogue characters — daruma, Thạch
 * Sao, Bé Cụt and friends — each with its own smooth-motion groove.
 * Click one and it celebrates; the buttons conduct the whole floor.
 */

const FUN_POOL: MotionId[] = [
  'dance', 'bob', 'sway', 'wave', 'jump', 'spin', 'squash', 'love', 'march', 'peek'
]
const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)]!
const counts = [8, 12, 16, 24, 36, 48]
const count = ref(12)
const bots = ref<CharacterDef[]>([])
const pokedId = ref<string | null>(null)

const hosts = new Map<string, HTMLElement>()
const live = new Map<string, CharacterAvatarHandle>()
const timers = new Map<string, number>()

function shuffledCast(): CharacterDef[] {
  const deck = [...CHARACTERS]
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j]!, deck[i]!]
  }
  return deck
}

function setHost(id: string, el: unknown) {
  if (el instanceof HTMLElement) hosts.set(id, el)
  else hosts.delete(id)
}

function groove(id: string) {
  const handle = live.get(id)
  if (!handle) return
  handle.setMotion(pick(FUN_POOL))
  timers.set(id, window.setTimeout(() => groove(id), 2200 + Math.random() * 2200))
}

function teardown() {
  for (const handle of live.values()) handle.destroy()
  live.clear()
  for (const timer of timers.values()) window.clearTimeout(timer)
  timers.clear()
}

async function buildFloor() {
  teardown()
  bots.value = shuffledCast().slice(0, count.value)
  await nextTick()
  bots.value.forEach((bot, i) => {
    const host = hosts.get(bot.id)
    if (!host) return
    live.set(bot.id, createCharacterAvatar(host, {
      character: bot.id,
      motion: pick(FUN_POOL),
      size: 104,
      backdrop: true,
      offset: i * 0.43
    }))
    timers.set(bot.id, window.setTimeout(() => groove(bot.id), 2000 + Math.random() * 2400))
  })
}

function conduct(motion: MotionId, thenGroove = true) {
  for (const [id, handle] of live) {
    window.clearTimeout(timers.get(id))
    handle.setMotion(motion)
    if (thenGroove) {
      timers.set(id, window.setTimeout(() => groove(id), 2600 + Math.random() * 900))
    }
  }
}

function poke(bot: CharacterDef) {
  const handle = live.get(bot.id)
  if (!handle) return
  window.clearTimeout(timers.get(bot.id))
  handle.setMotion('celebrate')
  pokedId.value = bot.id
  window.setTimeout(() => {
    if (pokedId.value === bot.id) pokedId.value = null
  }, 350)
  timers.set(bot.id, window.setTimeout(() => groove(bot.id), 2400))
}

onMounted(buildFloor)
onBeforeUnmount(teardown)
</script>

<template>
  <div class="min-h-screen bg-[var(--paper)] px-4 py-6 text-[var(--ink)]">
    <div class="mx-auto w-full max-w-5xl">
      <div class="mb-1 flex items-baseline justify-between">
        <div class="flex gap-4 text-sm">
          <a href="index.html" class="text-[var(--muted)] underline-offset-2 hover:underline">← Studio</a>
          <a href="characters.html" class="text-[var(--muted)] underline-offset-2 hover:underline">Characters</a>
          <a href="chat.html" class="text-[var(--muted)] underline-offset-2 hover:underline">Chat demo</a>
        </div>
        <span class="text-xs tracking-wide text-[var(--muted)]">ROGUE · CHARACTER PARTY</span>
      </div>

      <h1 class="mt-3 text-center text-3xl font-bold">🎉 Character Party</h1>
      <p class="mt-1 text-center text-sm text-[var(--muted)]">
        Daruma, Thạch Sao, Bé Cụt và cả dàn — mỗi con một điệu riêng. Bấm vào một con để nó ăn mừng.
      </p>

      <div class="mt-4 flex flex-wrap items-center justify-center gap-2">
        <button type="button" class="cursor-pointer rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-sm font-medium transition hover:bg-black/5" @click="conduct('dance')">💃 Dance all</button>
        <button type="button" class="cursor-pointer rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-sm font-medium transition hover:bg-black/5" @click="conduct('celebrate')">🎉 Celebrate</button>
        <button type="button" class="cursor-pointer rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-sm font-medium transition hover:bg-black/5" @click="conduct('sleep')">😌 Chill</button>
        <button type="button" class="cursor-pointer rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-sm font-medium transition hover:bg-black/5" @click="buildFloor">🎲 Shuffle the floor</button>
        <label class="ml-1 flex items-center gap-1.5 text-sm text-[var(--muted)]">
          Bots
          <select v-model.number="count" class="rounded-lg border border-[var(--line)] bg-white px-2 py-1.5 text-[var(--ink)]" @change="buildFloor">
            <option v-for="n in counts" :key="n" :value="n">{{ n }}</option>
          </select>
        </label>
      </div>

      <div class="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        <button
          v-for="bot in bots"
          :key="bot.id"
          type="button"
          class="cursor-pointer rounded-3xl border border-[var(--line)] bg-white px-2 pt-3 pb-2 shadow-sm transition hover:shadow"
          :class="pokedId === bot.id && 'scale-105'"
          :title="`Chọc ${bot.name}`"
          @click="poke(bot)"
        >
          <div :ref="(el) => setHost(bot.id, el)" class="mx-auto h-[104px] w-[104px]"></div>
          <p class="mt-1 truncate text-center text-sm font-medium">{{ bot.name }}</p>
        </button>
      </div>

      <p class="mt-5 text-center text-xs leading-relaxed text-[var(--muted)]">
        48 nhân vật · 15 chuyển động mượt · chớp mắt tự nhiên.<br />
        Powered by <code>@theowlops/rogue-avatar-core</code>.
      </p>
    </div>
  </div>
</template>
