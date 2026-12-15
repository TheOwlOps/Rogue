<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  CHARACTERS,
  MOTIONS,
  createCharacterAvatar,
  type CharacterAvatarHandle,
  type MotionId
} from '@theowlops/rogue-avatar-core'

/**
 * The character studio: the whole 48-strong cast on one stage. Pick a
 * motion and every character plays it (each on its own phase offset, so
 * the crowd never moves in lockstep); click one and it celebrates.
 */

const motion = ref<MotionId>('dance')
const hosts = new Map<string, HTMLElement>()
const live = new Map<string, CharacterAvatarHandle>()
const timers = new Map<string, number>()

function setHost(id: string, el: unknown) {
  if (el instanceof HTMLElement) hosts.set(id, el)
  else hosts.delete(id)
}

async function build() {
  teardown()
  await nextTick()
  CHARACTERS.forEach((c, i) => {
    const host = hosts.get(c.id)
    if (!host) return
    live.set(c.id, createCharacterAvatar(host, {
      character: c.id,
      motion: motion.value,
      size: 132,
      backdrop: true,
      offset: i * 0.37
    }))
  })
}

function setMotion(next: MotionId) {
  motion.value = next
  for (const handle of live.values()) handle.setMotion(next)
}

function poke(id: string) {
  const handle = live.get(id)
  if (!handle) return
  handle.setMotion('celebrate')
  window.clearTimeout(timers.get(id))
  timers.set(id, window.setTimeout(() => handle.setMotion(motion.value), 2400))
}

function teardown() {
  for (const handle of live.values()) handle.destroy()
  live.clear()
  for (const timer of timers.values()) window.clearTimeout(timer)
  timers.clear()
}

onMounted(build)
onBeforeUnmount(teardown)
</script>

<template>
  <div class="min-h-screen bg-[var(--paper)] px-4 py-6 text-[var(--ink)]">
    <div class="mx-auto w-full max-w-6xl">
      <div class="mb-1 flex items-baseline justify-between">
        <div class="flex gap-4 text-sm">
          <a href="index.html" class="text-[var(--muted)] underline-offset-2 hover:underline">← Studio</a>
          <a href="party.html" class="text-[var(--muted)] underline-offset-2 hover:underline">Avatar Party</a>
          <a href="chat.html" class="text-[var(--muted)] underline-offset-2 hover:underline">Chat demo</a>
        </div>
        <span class="text-xs tracking-wide text-[var(--muted)]">ROGUE · CHARACTERS</span>
      </div>

      <h1 class="mt-3 text-center text-3xl font-bold">🎎 Dàn nhân vật Rogue</h1>
      <p class="mt-1 text-center text-sm text-[var(--muted)]">
        48 nhân vật · 15 chuyển động mượt · chớp mắt tự nhiên. Bấm vào một con để nó ăn mừng.
      </p>

      <div class="mt-4 flex flex-wrap items-center justify-center gap-2">
        <button
          v-for="m in MOTIONS"
          :key="m.id"
          type="button"
          class="cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition"
          :class="motion === m.id
            ? 'border-[var(--ink)] bg-[var(--ink)] text-white'
            : 'border-[var(--line)] bg-white hover:bg-black/5'"
          @click="setMotion(m.id)"
        >
          {{ m.name }}
        </button>
      </div>

      <div class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <button
          v-for="c in CHARACTERS"
          :key="c.id"
          type="button"
          class="cursor-pointer rounded-3xl border border-[var(--line)] bg-white px-2 pt-3 pb-2 shadow-sm transition hover:shadow"
          :title="`Chọc ${c.name}`"
          @click="poke(c.id)"
        >
          <div :ref="(el) => setHost(c.id, el)" class="mx-auto h-[132px] w-[132px]"></div>
          <p class="mt-1 truncate text-center text-sm font-medium">{{ c.name }}</p>
        </button>
      </div>

      <p class="mt-5 text-center text-xs leading-relaxed text-[var(--muted)]">
        24 daruma + Thạch Sao, Bé Cụt, Nấm Lùn, Bánh Bao + mèo, ếch, gấu, thỏ, cáo, gấu trúc, gà, bạch tuộc, ma, rô-bốt, cú, heo — một hệ chuyển động cho tất cả.<br />
        Powered by <code>@theowlops/rogue-avatar-core</code>.
      </p>
    </div>
  </div>
</template>
