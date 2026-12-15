<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  createCharacterAvatar,
  type CharacterAvatarHandle,
  type ChatPhase,
  type MotionId
} from '@theowlops/rogue-avatar-core'

/**
 * Animated Rogue character for Vue chat apps.
 *
 * ```vue
 * <RogueAvatar character="daruma-do" :phase="botBusy ? 'working' : 'idle'" :size="40" />
 * ```
 */
const props = withDefaults(
  defineProps<{
    /** Character id from the core roster (`CHARACTERS`). */
    character?: string
    /** What the bot is doing — the chat-app API. Wins over `motion`. */
    phase?: ChatPhase
    /** A single motion (15 available, see `MOTIONS` in core). */
    motion?: MotionId
    /** Pixel size (square). */
    size?: number
    /** Pastel disc backdrop. */
    backdrop?: boolean
  }>(),
  { character: 'daruma-do', size: 96 }
)

const host = ref<HTMLElement | null>(null)
let handle: CharacterAvatarHandle | null = null

onMounted(() => {
  if (!host.value) return
  handle = createCharacterAvatar(host.value, {
    character: props.character,
    size: props.size,
    backdrop: props.backdrop
  })
  if (props.phase) handle.setPhase(props.phase)
  else if (props.motion) handle.setMotion(props.motion)
})

watch(
  () => props.character,
  (c) => handle?.setCharacter(c)
)
watch(
  () => [props.phase, props.motion] as const,
  ([phase, motion]) => {
    if (!handle) return
    if (phase) handle.setPhase(phase)
    else if (motion) handle.setMotion(motion)
  }
)

onBeforeUnmount(() => {
  handle?.destroy()
  handle = null
})
</script>

<template>
  <div ref="host" :style="{ width: `${size}px`, height: `${size}px`, flex: 'none' }" />
</template>
