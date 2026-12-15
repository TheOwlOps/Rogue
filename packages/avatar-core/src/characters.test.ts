import { describe, expect, it } from 'vitest'
import {
  CHARACTERS,
  MOTIONS,
  PHASE_MOTIONS,
  blinkAt,
  characterOrThrow,
  renderCharacterSvg,
  sampleMotion
} from './characters.js'

describe('character roster', () => {
  it('ships 48 characters with unique ids', () => {
    expect(CHARACTERS).toHaveLength(48)
    expect(new Set(CHARACTERS.map((c) => c.id)).size).toBe(48)
  })

  it('keeps 42 daruma-style characters plus 6 specials', () => {
    expect(CHARACTERS.filter((c) => c.species === 'daruma')).toHaveLength(42)
    expect(CHARACTERS.filter((c) => c.species !== 'daruma')).toHaveLength(6)
  })

  it('renders every character as labelled SVG', () => {
    for (const c of CHARACTERS) {
      const svg = renderCharacterSvg(c, 'idle', 1.25)
      expect(svg).toContain('<svg')
      expect(svg).toContain(`aria-label="${c.name}"`)
      expect(svg).not.toContain('NaN')
      expect(svg).not.toContain('undefined')
    }
  })

  it('throws on an unknown character id', () => {
    expect(() => characterOrThrow('khong-co')).toThrow()
  })
})

describe('motions', () => {
  it('every motion stays finite and bounded over a long sweep', () => {
    for (const { id } of MOTIONS) {
      for (let t = 0; t < 30; t += 0.037) {
        const m = sampleMotion(id, t)
        for (const v of [m.x, m.y, m.rotation, m.scaleX, m.scaleY]) {
          expect(Number.isFinite(v)).toBe(true)
        }
        expect(Math.abs(m.x)).toBeLessThan(120)
        expect(m.y).toBeGreaterThan(-220)
        expect(m.scaleX).toBeGreaterThan(0.7)
        expect(m.scaleX).toBeLessThan(1.35)
        expect(m.scaleY).toBeGreaterThan(0.7)
        expect(m.scaleY).toBeLessThan(1.35)
      }
    }
  })

  it('motions are smooth — no teleporting between frames', () => {
    for (const { id } of MOTIONS) {
      if (id === 'spin') continue // a full turn wraps by design
      let prev = sampleMotion(id, 0)
      for (let t = 0.016; t < 12; t += 0.016) {
        const m = sampleMotion(id, t)
        expect(Math.abs(m.x - prev.x)).toBeLessThan(14)
        expect(Math.abs(m.y - prev.y)).toBeLessThan(22)
        expect(Math.abs(m.rotation - prev.rotation)).toBeLessThan(9)
        prev = m
      }
    }
  })

  it('jump crouches, flies, then squashes on landing', () => {
    const crouch = sampleMotion('jump', 0.1)
    const air = sampleMotion('jump', 0.45)
    const land = sampleMotion('jump', 0.8)
    expect(crouch.scaleY).toBeLessThan(1)
    expect(air.y).toBeLessThan(-90)
    expect(land.scaleY).toBeLessThan(1)
  })

  it('blink calendar closes and reopens', () => {
    const values = Array.from({ length: 400 }, (_, i) => blinkAt(i * 0.02))
    expect(Math.max(...values)).toBeGreaterThan(0.9)
    expect(Math.min(...values)).toBe(0)
  })

  it('every chat phase maps to a real motion', () => {
    const ids = new Set(MOTIONS.map((m) => m.id))
    for (const motion of Object.values(PHASE_MOTIONS)) {
      expect(ids.has(motion)).toBe(true)
    }
  })
})
