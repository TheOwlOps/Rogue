/**
 * The DOM player: mounts an animated avatar into any element and drives the
 * engine with a requestAnimationFrame clock — the same playback semantics as
 * the reference component (bounded-delta clock, morphing state changes,
 * cycles that advance block by block, an engine that keeps breathing when
 * playback is paused). Framework-free: React, Vue, Svelte and vanilla chat
 * apps all consume this same player.
 *
 * ```ts
 * import { createAvatar } from '@theowlops/rogue-avatar-core'
 *
 * const avatar = createAvatar(document.querySelector('#bot')!, { size: 96 })
 * avatar.setPhase('thinking')
 * // …later…
 * avatar.setPhase('idle')
 * avatar.destroy()
 * ```
 */
import { accessoryOrNull, type AccessoryId } from './accessories.js'
import { CHAT_PHASE_EXPRESSIONS, phasePlan, type ChatPhase } from './chat.js'
import { defaultCycle, type Block } from './bot/cycles.js'
import { BotEngine, type Look } from './bot/engine.js'
import { EXPRESSION_BY_ID, DEFAULT_EXPRESSION, type BotExpression } from './bot/expressions.js'
import { pointerLook } from './bot/look.js'
import { DEMI_VIEWBOX, RAYON } from './bot/repere.js'
import {
  COLOR_BY_ID,
  DEFAULT_COLOR,
  DEFAULT_SHAPE,
  SHAPE_BY_ID
} from './bot/skins.js'
import { STATE_BY_ID, type StateId } from './bot/states.js'
import { renderFrame } from './render.js'

export interface AvatarOptions {
  /** Pixel size (square). Default 320. The svg scales to its container if the container is sized instead. */
  size?: number
  /** Initial animation state. Default `idle`. */
  state?: StateId
  /** Initial chat phase (wins over `state` when both are given). */
  phase?: ChatPhase
  /** Play a cycle of blocks instead of a single state. */
  cycle?: Block[]
  /** Shape id from the catalogue (`SHAPES`). Default `cercle`. */
  shape?: string
  /** Colour id from the catalogue (`COLORS`). Default `encre`. */
  color?: string
  /** Rest-expression id from the catalogue (`EXPRESSIONS`). Default `neutre`. */
  expression?: string
  /** Background colour the eyes see through to. Default `#f9f9f9`. */
  paper?: string
  /** Start with cycle playback paused (the avatar still breathes). Default false. */
  paused?: boolean
  /** The head follows the visitor's pointer from the start. Default false. */
  followPointer?: boolean
  /** Accessory worn from the start (`ACCESSORIES`). Default none. */
  accessory?: AccessoryId | string
  /**
   * Freeze at this instant (seconds into the state) and don't start the
   * animation loop — for thumbnails and static previews. Setters still
   * redraw the frozen frame.
   */
  frozenAt?: number
}

export interface AvatarHandle {
  /** Morph to a single animation state (leaves cycle mode). */
  setState(state: StateId): void
  /** Play a chat phase: a state or a looping cycle, per `CHAT_PHASE_PLANS`. */
  setPhase(phase: ChatPhase): void
  /** Loop a custom cycle of `{ state, duration }` blocks. */
  setCycle(blocks: Block[]): void
  /** Morph the body to a catalogue shape. */
  setShape(shapeId: string): void
  /** Recolour the body to a catalogue colour. */
  setColor(colorId: string): void
  /** Change the rest expression. */
  setExpression(expressionId: string): void
  /** Change the accessory (`ACCESSORIES` id, or `none`/unknown to take it off). */
  setAccessory(accessoryId: AccessoryId | string | null): void
  /** Aim the head (a `Look` target), or release it back to the state's own pose with `null`. */
  setLook(look: Look | null): void
  /**
   * Follow the visitor's pointer with the head, measured against this
   * avatar's own element. Only rest-face states are steered — elsewhere
   * the gaze IS the animation. Touch pointers are ignored.
   */
  followPointer(): void
  /** Stop following the pointer and release the head. */
  stopFollowPointer(): void
  /** Pause cycle advancement (the avatar keeps breathing and blinking). */
  pause(): void
  /** Resume cycle advancement from where it stopped. */
  resume(): void
  /** The state currently on the engine. */
  readonly state: StateId
  /** Stop the loop and empty the container. */
  destroy(): void
}

let uidCounter = 0

/* ------------------------------------------------------- shared ticker */
/**
 * One rAF loop drives every live player.
 *
 * Each avatar used to run its own loop, so a page (or a chat roster) with N
 * avatars paid N callbacks per frame — all waking even when most of them sit
 * on a static rest pose. A single module-level ticker fans each frame out to
 * the registered players instead; it starts with the first registration and
 * stops as soon as the last player is destroyed. Each player still keeps its
 * own bounded-delta clock — sharing the loop shares no timing state.
 */
type TickFn = (ms: number) => void
const tickTargets = new Set<TickFn>()
let tickerRaf = 0
let tickerRunning = false

function tickerLoop(ms: number) {
  if (tickTargets.size === 0) {
    tickerRunning = false
    tickerRaf = 0
    return
  }
  // Re-arm first, like the per-player loop did: a player destroyed from
  // inside its own step then simply misses the next fan-out.
  tickerRaf = requestAnimationFrame(tickerLoop)
  for (const step of [...tickTargets]) step(ms)
}

function startTicker(step: TickFn) {
  tickTargets.add(step)
  if (!tickerRunning) {
    tickerRunning = true
    tickerRaf = requestAnimationFrame(tickerLoop)
  }
}

function stopTicker(step: TickFn) {
  tickTargets.delete(step)
  if (tickTargets.size === 0 && tickerRunning) {
    cancelAnimationFrame(tickerRaf)
    tickerRunning = false
    tickerRaf = 0
  }
}

export function createAvatar(el: HTMLElement, opts: AvatarOptions = {}): AvatarHandle {
  const uid = `rogue-avatar-${++uidCounter}`
  const paper = opts.paper ?? '#f9f9f9'
  const VB = DEMI_VIEWBOX

  let ink = COLOR_BY_ID.get(opts.color ?? DEFAULT_COLOR)?.hex ?? '#0a0a0c'
  let accessory: AccessoryId = accessoryOrNull(opts.accessory ?? null) ?? 'none'
  const shapeRadii = SHAPE_BY_ID.get(opts.shape ?? DEFAULT_SHAPE)?.radii ?? null
  /** The avatar's own face: phases borrow a face, then give this one back. */
  let restExpressionId = opts.expression ?? DEFAULT_EXPRESSION
  const expression: BotExpression | null =
    EXPRESSION_BY_ID.get(restExpressionId) ?? null

  const engine = new BotEngine(RAYON, opts.state ?? 'idle', shapeRadii, expression)

  el.innerHTML =
    `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" ` +
    `viewBox="${-VB} ${-VB} ${VB * 2} ${VB * 2}" role="img" aria-label="bot avatar" style="display:block"></svg>`
  if (opts.size !== undefined) {
    el.style.width = `${opts.size}px`
    el.style.height = `${opts.size}px`
  }
  const svg = el.firstElementChild as SVGSVGElement

  /**
   * The last markup actually written. Sampling produces a fresh string every
   * call, but at low sampling rates (and on frozen frames re-drawn by setters)
   * consecutive frames are often identical — re-assigning `innerHTML` would
   * tear down and rebuild the whole SVG subtree for nothing, so the write
   * only happens when the markup really changed.
   */
  let lastMarkup: string | null = null
  const draw = (t: number) => {
    const markup = renderFrame(engine.sample(t), {
      ink,
      paper,
      uid,
      accessory,
      // Glasses live only on a rest face; the player knows the state.
      eyesVisible: STATE_BY_ID.get(engine.state)?.baseFace === true
    })
    if (markup === lastMarkup) return
    lastMarkup = markup
    svg.innerHTML = markup
  }

  /* ------------------------------------------------------------ playback */
  let clock = 0
  let last = 0
  /**
   * Adaptive sampling: the engine interpolates everything correctly, but only
   * for whoever samples it often enough — a blink lasts 0.18 s. So the draw
   * rate follows `engine.activity()`: every frame while anything is morphing,
   * blinking or animating, ~12 fps on a settled rest pose (the pose still
   * drifts and breathes, just slowly), waking early for the next blink.
   * Reduced motion opts out of the fast regime entirely: a fixed 250 ms
   * cadence, whatever the engine is doing.
   */
  let nextSampleAt = 0
  const reducedMotion =
    typeof matchMedia === 'function' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches
  let blocks: Block[] | null = null
  let blockIndex = 0
  let blockStart = 0
  let elapsedInBlock = 0
  let nextAt = Infinity
  let playing = !(opts.paused ?? false)

  function applyBlock(i: number, from = 0) {
    const b = blocks?.[i]
    if (!b) {
      nextAt = Infinity
      return
    }
    blockIndex = i
    blockStart = clock - from
    elapsedInBlock = from
    engine.setState(b.state, clock)
    nextAt = playing ? blockStart + b.duration : Infinity
  }

  function tick(ms: number) {
    // Bounded-delta scene clock: a hidden tab resumes without a time jump.
    const dt = last ? Math.min((ms - last) / 1000, 0.064) : 0
    last = ms
    clock += dt
    if (blocks && playing) {
      if (clock >= nextAt && blocks.length) {
        applyBlock((blockIndex + 1) % blocks.length)
      } else {
        elapsedInBlock = clock - blockStart
      }
    }
    // The gaze aims every tick, whatever the draw cadence: pointer tracking
    // must not inherit the rest pose's slow rate, or the head would lag
    // behind the cursor in visible steps.
    if (following) aim()
    if (clock < nextSampleAt) return
    draw(clock)
    if (reducedMotion) {
      nextSampleAt = clock + 0.25
    } else {
      const act = engine.activity(clock)
      nextSampleAt = clock + (act.full ? 0 : Math.min(act.wakeIn, 1 / 12))
    }
  }

  /* ------------------------------------------------------- pointer follow */
  let following = false
  let pointer: { x: number; y: number } | null = null

  const onPointerMove = (event: PointerEvent) => {
    // A lifted finger would leave the gaze pinned to the last touch point.
    if (event.pointerType === 'touch') return
    pointer = { x: event.clientX, y: event.clientY }
  }
  const onPointerGone = () => {
    pointer = null
  }

  /**
   * Aim at the pointer for this frame. Only the DOM measuring lives here;
   * the gaze rule itself is `pointerLook`. The rect is re-read every frame
   * (layouts shift), and a zero-size rect is skipped outright: normalising
   * by it would produce a NaN the engine would then keep forever.
   */
  function aim() {
    // Only rest-face states are steered: elsewhere the gaze IS the
    // animation (an orbit already sends the eyes around the sphere).
    if (!STATE_BY_ID.get(engine.state)?.baseFace || !pointer) {
      engine.setLook(null, clock)
      return
    }
    const box = el.getBoundingClientRect()
    if (!box.width || !box.height) return
    const demiW = Math.max(1, window.innerWidth / 2)
    const demiH = Math.max(1, window.innerHeight / 2)
    engine.setLook(
      pointerLook(
        (pointer.x - (box.left + box.width / 2)) / demiW,
        (pointer.y - (box.top + box.height / 2)) / demiH
      ),
      clock
    )
  }

  const frozen = opts.frozenAt !== undefined
  if (frozen) {
    draw(opts.frozenAt as number)
  } else {
    startTicker(tick)
  }
  const redrawFrozen = () => {
    if (frozen) draw(opts.frozenAt as number)
  }

  /* -------------------------------------------------------------- handle */
  const handle: AvatarHandle = {
    setState(state: StateId) {
      blocks = null
      nextAt = Infinity
      engine.setState(state, clock)
      redrawFrozen()
    },
    setPhase(phase: ChatPhase) {
      const plan = phasePlan(phase)
      if (plan.kind === 'state') handle.setState(plan.state)
      else handle.setCycle(plan.blocks)
      // Each phase also wears a face; `null` restores the avatar's own.
      const face = CHAT_PHASE_EXPRESSIONS[phase] ?? restExpressionId
      engine.setExpression(EXPRESSION_BY_ID.get(face) ?? null, clock)
      redrawFrozen()
    },
    setCycle(newBlocks: Block[]) {
      blocks = newBlocks.length ? newBlocks : null
      if (blocks) applyBlock(0)
      redrawFrozen()
    },
    setShape(shapeId: string) {
      engine.setShape(SHAPE_BY_ID.get(shapeId)?.radii ?? null, clock)
      redrawFrozen()
    },
    setColor(colorId: string) {
      ink = COLOR_BY_ID.get(colorId)?.hex ?? ink
      if (frozen) redrawFrozen()
      else draw(clock)
    },
    setExpression(expressionId: string) {
      restExpressionId = expressionId
      engine.setExpression(EXPRESSION_BY_ID.get(expressionId) ?? null, clock)
      redrawFrozen()
    },
    setLook(look: Look | null) {
      engine.setLook(look, clock)
      redrawFrozen()
    },
    setAccessory(accessoryId: AccessoryId | string | null) {
      accessory = accessoryOrNull(accessoryId) ?? 'none'
      if (frozen) redrawFrozen()
      else draw(clock)
    },
    followPointer() {
      if (following || frozen) return
      following = true
      window.addEventListener('pointermove', onPointerMove)
      document.addEventListener('pointerleave', onPointerGone)
      window.addEventListener('blur', onPointerGone)
    },
    stopFollowPointer() {
      if (!following) return
      following = false
      pointer = null
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerGone)
      window.removeEventListener('blur', onPointerGone)
      engine.setLook(null, clock)
    },
    pause() {
      playing = false
      nextAt = Infinity
    },
    resume() {
      playing = true
      if (blocks) applyBlock(blockIndex, elapsedInBlock)
    },
    get state() {
      return engine.state
    },
    destroy() {
      handle.stopFollowPointer()
      stopTicker(tick)
      el.innerHTML = ''
    }
  }

  // Initial playback mode: explicit cycle > phase > single state.
  if (opts.cycle) handle.setCycle(opts.cycle)
  else if (opts.phase) handle.setPhase(opts.phase)
  else if (opts.state) engine.setState(opts.state, 0)
  if (opts.followPointer) handle.followPointer()

  return handle
}

/** Convenience: the default showcase cycle (all catalogue states in order). */
export function showcaseCycle(): Block[] {
  return defaultCycle().blocks
}
