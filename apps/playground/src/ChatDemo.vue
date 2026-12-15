<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  CHARACTERS,
  createCharacterAvatar,
  type CharacterAvatarHandle,
  type ChatPhase
} from '@theowlops/rogue-avatar-core'

/**
 * The chat demo, character edition: a Rogue character living in a chat.
 * Send a message and it listens, thinks, works, types, then celebrates —
 * every phase is a motion from the character system, driven through the
 * public SDK (`createCharacterAvatar` + `setPhase`).
 */

interface Msg { from: 'bot' | 'user'; text: string }

const PHASES: Array<{ id: ChatPhase; label: string; status: string }> = [
  { id: 'idle', label: 'Idle', status: 'Online' },
  { id: 'listening', label: 'Listening', status: 'Đang nghe…' },
  { id: 'thinking', label: 'Thinking', status: 'Đang nghĩ…' },
  { id: 'working', label: 'Working', status: 'Đang làm…' },
  { id: 'typing', label: 'Typing', status: 'Đang gõ…' },
  { id: 'speaking', label: 'Speaking', status: 'Đang nói…' },
  { id: 'happy', label: 'Happy', status: 'Vui rồi' },
  { id: 'celebrating', label: 'Celebrating', status: 'Xong rồi 🎉' },
  { id: 'error', label: 'Error', status: 'Có gì đó sai' },
  { id: 'sleeping', label: 'Sleeping', status: 'Đi ngủ 💤' }
]

const REPLIES = [
  'Xong rồi anh! Em làm xong, kiểm tra lại hai lần, mọi thứ khớp hết. ✅',
  'Câu này hay nè — trả lời ngắn là được, trả lời dài là em có ý kiến riêng đó.',
  'Em tìm, em so, em tự nghi ngờ một lần — đây là bản em tin nhất.',
  'Hoàn thành! Pháo giấy là bắt buộc, em quyết vậy đó. 🎉',
  'Để em lo. Em sẽ mang về thứ cụ thể, không phải cái nhún vai kèm gạch đầu dòng đâu.'
]

const character = ref('daruma-do')
const host = ref<HTMLElement | null>(null)
const scroller = ref<HTMLElement | null>(null)
const messages = ref<Msg[]>([
  { from: 'bot', text: 'Chào anh! Em là nhân vật Rogue sống trong khung chat nè. Nhắn gì đó, hoặc bấm các phase bên dưới, xem em chuyển động theo việc em đang làm.' }
])
const input = ref('')
const status = ref('Online')
const activePhase = ref<ChatPhase>('idle')
const busy = ref(false)

let avatar: CharacterAvatarHandle | null = null
const timers: number[] = []

function currentName() {
  return CHARACTERS.find((c) => c.id === character.value)?.name ?? 'Rogue'
}

function setPhase(phase: ChatPhase) {
  activePhase.value = phase
  status.value = PHASES.find((p) => p.id === phase)?.status ?? phase
  avatar?.setPhase(phase)
}

function pickCharacter(id: string) {
  character.value = id
  avatar?.setCharacter(id)
  avatar?.setPhase('happy')
  window.setTimeout(() => setPhase('idle'), 1400)
}

async function scrollDown() {
  await nextTick()
  if (scroller.value) scroller.value.scrollTop = scroller.value.scrollHeight
}

function later(fn: () => void, ms: number) {
  timers.push(window.setTimeout(fn, ms))
}

function send() {
  const text = input.value.trim()
  if (!text || busy.value) return
  input.value = ''
  busy.value = true
  messages.value.push({ from: 'user', text })
  void scrollDown()
  setPhase('listening')
  later(() => setPhase('thinking'), 700)
  later(() => setPhase('working'), 1700)
  later(() => setPhase('typing'), 2700)
  later(() => {
    messages.value.push({
      from: 'bot',
      text: REPLIES[Math.floor(Math.random() * REPLIES.length)]!
    })
    void scrollDown()
    setPhase('celebrating')
  }, 3800)
  later(() => {
    setPhase('idle')
    busy.value = false
  }, 6200)
}

onMounted(() => {
  if (host.value) {
    avatar = createCharacterAvatar(host.value, {
      character: character.value,
      size: 76,
      backdrop: true
    })
  }
})

onBeforeUnmount(() => {
  avatar?.destroy()
  for (const t of timers) window.clearTimeout(t)
})
</script>

<template>
  <div class="min-h-screen bg-[var(--paper)] px-4 py-6 text-[var(--ink)]">
    <div class="mx-auto flex w-full max-w-2xl flex-col">
      <div class="mb-1 flex items-baseline justify-between">
        <div class="flex gap-4 text-sm">
          <a href="index.html" class="text-[var(--muted)] underline-offset-2 hover:underline">← Studio</a>
          <a href="characters.html" class="text-[var(--muted)] underline-offset-2 hover:underline">Characters</a>
          <a href="party.html" class="text-[var(--muted)] underline-offset-2 hover:underline">Party</a>
          <a href="stage.html" class="text-[var(--muted)] underline-offset-2 hover:underline">Stage</a>
        </div>
        <span class="text-xs tracking-wide text-[var(--muted)]">ROGUE · CHAT</span>
      </div>

      <section class="mt-3 overflow-hidden rounded-3xl border border-[var(--line)] bg-white shadow-sm">
        <header class="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3">
          <div ref="host" class="h-[76px] w-[76px] shrink-0"></div>
          <div class="min-w-0 flex-1">
            <p class="truncate text-lg font-bold">{{ currentName() }}</p>
            <p class="text-sm text-[var(--muted)]">{{ status }}</p>
          </div>
          <select
            :value="character"
            class="max-w-[170px] rounded-lg border border-[var(--line)] bg-white px-2 py-1.5 text-sm"
            @change="pickCharacter(($event.target as HTMLSelectElement).value)"
          >
            <option v-for="c in CHARACTERS" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
        </header>

        <div ref="scroller" class="flex h-[380px] flex-col gap-2 overflow-y-auto px-4 py-4">
          <div
            v-for="(m, i) in messages"
            :key="i"
            class="max-w-[82%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed"
            :class="m.from === 'user'
              ? 'self-end bg-[var(--ink)] text-white'
              : 'self-start bg-black/5'"
          >
            {{ m.text }}
          </div>
        </div>

        <form class="flex gap-2 border-t border-[var(--line)] px-4 py-3" @submit.prevent="send">
          <input
            v-model="input"
            class="min-w-0 flex-1 rounded-full border border-[var(--line)] px-4 py-2 text-sm outline-none focus:border-[var(--ink)]"
            placeholder="Nhắn cho nhân vật…"
          />
          <button
            type="submit"
            class="cursor-pointer rounded-full bg-[var(--ink)] px-4 py-2 text-sm font-medium text-white transition hover:opacity-85 disabled:opacity-40"
            :disabled="busy"
          >
            Gửi
          </button>
        </form>
      </section>

      <div class="mt-4 flex flex-wrap justify-center gap-2">
        <button
          v-for="p in PHASES"
          :key="p.id"
          type="button"
          class="cursor-pointer rounded-full border px-3 py-1 text-sm font-medium transition"
          :class="activePhase === p.id
            ? 'border-[var(--ink)] bg-[var(--ink)] text-white'
            : 'border-[var(--line)] bg-white hover:bg-black/5'"
          @click="setPhase(p.id)"
        >
          {{ p.label }}
        </button>
      </div>

      <p class="mt-5 text-center text-xs leading-relaxed text-[var(--muted)]">
        Mỗi phase là một chuyển động: nghĩ thì nghiêng đầu, làm thì bước đi, xong thì ăn mừng.<br />
        Powered by <code>@theowlops/rogue-avatar-core</code>.
      </p>
    </div>
  </div>
</template>
