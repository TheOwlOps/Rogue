/**
 * The character roster — Rogue's cast, replacing the old morphing-blob
 * cast on every character surface (party floor, character studio).
 *
 * Forty-eight hand-drawn SVG characters: a 24-strong daruma family, the
 * specials (Thạch Sao the peach jelly, Bé Cụt the penguin, Thạch Jelly,
 * Nấm Lùn the mushroom, Bánh Bao the steamed bun) and an animal troupe
 * (cat, frog, bear, rabbit, fox, panda, chick, octopus, ghost, robot,
 * owl, pig). Every character is a
 * pure function of (character, motion, time): the same instant in gives
 * the same pixels out, exactly like the engine underneath.
 *
 * Motions are smooth by construction — layered sines, squash-and-stretch
 * on landings, ease-in-out spins, a heartbeat pulse for love — and every
 * open-eyed face blinks on its own deterministic calendar.
 */
import type { ChatPhase } from './chat.js'

export type Species =
  | 'daruma' | 'peach' | 'penguin' | 'jelly' | 'mushroom' | 'bun'
  | 'cat' | 'frog' | 'bear' | 'rabbit' | 'fox' | 'panda'
  | 'chick' | 'octopus' | 'ghost' | 'robot' | 'owl' | 'pig'
export type FaceKind =
  | 'vui' | 'limdim' | 'nhaymat' | 'ngacnhien' | 'tim' | 'cuoilon'
  | 'ngu' | 'khoc' | 'gian' | 'kinh' | 'meo' | 'an'
export type AccessoryKind =
  | 'no' | 'hoa' | 'sao' | 'mam' | 'dau' | 'huongduong' | 'mulen'
  | 'giotnuoc' | 'taigau' | 'taimeo' | 'taitho' | 'vuongmien' | 'none'

export interface CharacterDef {
  id: string
  name: string
  species: Species
  /** Body colour. */
  color: string
  /** Darker shade for arms / ears / feet. */
  dark: string
  face: FaceKind
  accessory: AccessoryKind
}

const d = (
  id: string, name: string, color: string, dark: string,
  face: FaceKind, accessory: AccessoryKind
): CharacterDef => ({ id, name, species: 'daruma', color, dark, face, accessory })

export const CHARACTERS: readonly CharacterDef[] = [
  // The original daruma dozen.
  d('daruma-do', 'Daruma Đỏ', '#D93A3A', '#B02A2A', 'vui', 'no'),
  d('daruma-cham', 'Daruma Chàm', '#3B3F8F', '#2C2F6E', 'limdim', 'hoa'),
  d('daruma-cam', 'Daruma Cam', '#F28C28', '#D97316', 'nhaymat', 'sao'),
  d('daruma-bac-ha', 'Daruma Bạc Hà', '#35C69E', '#279B7C', 'ngacnhien', 'mam'),
  d('daruma-hong-dau', 'Daruma Hồng Dâu', '#FF8FA3', '#E56B84', 'tim', 'dau'),
  d('daruma-vang', 'Daruma Vàng', '#FFC93F', '#E5A90C', 'cuoilon', 'huongduong'),
  d('daruma-tim', 'Daruma Tím', '#B79CFF', '#9478E8', 'ngu', 'mulen'),
  d('daruma-xanh-duong', 'Daruma Xanh Dương', '#5AA9E6', '#3E87C4', 'khoc', 'giotnuoc'),
  d('daruma-nau-gau', 'Daruma Nâu Gấu', '#B07A4F', '#8A5A3B', 'gian', 'taigau'),
  d('daruma-trang-kinh', 'Daruma Trắng Kính', '#F4F1EA', '#D8D2C4', 'kinh', 'none'),
  d('daruma-den-meo', 'Daruma Đen Mèo', '#3A3A44', '#26262E', 'meo', 'taimeo'),
  d('daruma-xanh-la', 'Daruma Xanh Lá', '#6FCF6B', '#4CAF50', 'an', 'mam'),
  // Twelve more, same family, new colours and tempers.
  d('daruma-ngoc', 'Daruma Ngọc', '#2EC4B6', '#1F9E92', 'vui', 'hoa'),
  d('daruma-hong-phan', 'Daruma Hồng Phấn', '#FFC2D4', '#F29BBB', 'limdim', 'no'),
  d('daruma-socola', 'Daruma Sô-cô-la', '#7A4A2B', '#5D371E', 'cuoilon', 'taigau'),
  d('daruma-xam', 'Daruma Xám', '#9AA5B1', '#7C8794', 'ngu', 'mulen'),
  d('daruma-chanh', 'Daruma Chanh', '#E8E04A', '#CFC42E', 'nhaymat', 'mam'),
  d('daruma-tim-dam', 'Daruma Tím Đậm', '#6C4AB0', '#54388C', 'ngacnhien', 'sao'),
  d('daruma-bien-sau', 'Daruma Biển Sâu', '#2B6CB0', '#1F5288', 'vui', 'giotnuoc'),
  d('daruma-ruou', 'Daruma Rượu', '#9B2C4A', '#7A1F38', 'tim', 'vuongmien'),
  d('daruma-tho', 'Daruma Thỏ', '#F7E8F0', '#E3C6D8', 'vui', 'taitho'),
  d('daruma-vang-den', 'Daruma Vàng Đen', '#F2B705', '#3A3A44', 'gian', 'vuongmien'),
  d('daruma-mint-dam', 'Daruma Mint Đậm', '#1FA37A', '#157A5B', 'limdim', 'hoa'),
  d('daruma-dat', 'Daruma Đất', '#C96F4A', '#A85634', 'khoc', 'huongduong'),
  // The specials.
  { id: 'thach-sao-dao', name: 'Thạch Sao Đào', species: 'peach', color: '#FFB38A', dark: '#F28C5A', face: 'vui', accessory: 'sao' },
  { id: 'thach-sao-bac-ha', name: 'Thạch Sao Bạc Hà', species: 'peach', color: '#52DDBB', dark: '#35C69E', face: 'limdim', accessory: 'sao' },
  { id: 'be-cut', name: 'Bé Cụt', species: 'penguin', color: '#3D4E63', dark: '#2C3A4C', face: 'vui', accessory: 'none' },
  { id: 'thach-jelly', name: 'Thạch Jelly', species: 'jelly', color: '#7FE7C4', dark: '#43CDA9', face: 'limdim', accessory: 'sao' },
  { id: 'nam-lun', name: 'Nấm Lùn', species: 'mushroom', color: '#FF5A5F', dark: '#D93A3A', face: 'vui', accessory: 'none' },
  { id: 'banh-bao', name: 'Bánh Bao', species: 'bun', color: '#FFF8EE', dark: '#E8B06A', face: 'vui', accessory: 'mam' },
  // The animal troupe — twelve new species…
  { id: 'meo-cam', name: 'Mèo Cam', species: 'cat', color: '#FFB35C', dark: '#E8892B', face: 'meo', accessory: 'none' },
  { id: 'ech-xanh', name: 'Ếch Xanh', species: 'frog', color: '#7ED957', dark: '#4CAF50', face: 'cuoilon', accessory: 'mam' },
  { id: 'gau-nau', name: 'Gấu Nâu', species: 'bear', color: '#B07A4F', dark: '#8A5A3B', face: 'vui', accessory: 'none' },
  { id: 'tho-trang', name: 'Thỏ Trắng', species: 'rabbit', color: '#FFF6F8', dark: '#F2C6D8', face: 'nhaymat', accessory: 'hoa' },
  { id: 'cao-cam', name: 'Cáo Cam', species: 'fox', color: '#FF8A3D', dark: '#D96A1E', face: 'vui', accessory: 'none' },
  { id: 'gau-truc', name: 'Gấu Trúc', species: 'panda', color: '#FFFFFF', dark: '#33333D', face: 'limdim', accessory: 'mam' },
  { id: 'ga-vang', name: 'Gà Vàng', species: 'chick', color: '#FFE066', dark: '#F2B705', face: 'ngacnhien', accessory: 'none' },
  { id: 'bach-tuoc-tim', name: 'Bạch Tuộc Tím', species: 'octopus', color: '#C39BFF', dark: '#9B6FE8', face: 'vui', accessory: 'sao' },
  { id: 'ma-trang', name: 'Ma Trắng', species: 'ghost', color: '#F4F6FF', dark: '#C9D4F2', face: 'ngacnhien', accessory: 'none' },
  { id: 'ro-bot-xanh', name: 'Rô-bốt Xanh', species: 'robot', color: '#BFE3F2', dark: '#5AA9C9', face: 'kinh', accessory: 'none' },
  { id: 'cu-nau', name: 'Cú Nâu', species: 'owl', color: '#A9744F', dark: '#7E5233', face: 'vui', accessory: 'none' },
  { id: 'heo-hong', name: 'Heo Hồng', species: 'pig', color: '#FFC2D4', dark: '#F29BBB', face: 'tim', accessory: 'no' },
  // …and six of them in a second colourway.
  { id: 'meo-den', name: 'Mèo Đen', species: 'cat', color: '#4A4A58', dark: '#33333D', face: 'limdim', accessory: 'sao' },
  { id: 'ech-bac-ha', name: 'Ếch Bạc Hà', species: 'frog', color: '#8FE3C0', dark: '#35C69E', face: 'ngu', accessory: 'hoa' },
  { id: 'tho-tim', name: 'Thỏ Tím', species: 'rabbit', color: '#E4D7FF', dark: '#B79CFF', face: 'tim', accessory: 'no' },
  { id: 'cao-xam', name: 'Cáo Xám', species: 'fox', color: '#B9C4CE', dark: '#7C8794', face: 'nhaymat', accessory: 'giotnuoc' },
  { id: 'ga-hong', name: 'Gà Hồng', species: 'chick', color: '#FFD1DC', dark: '#FF8FA3', face: 'cuoilon', accessory: 'dau' },
  { id: 'bach-tuoc-hong', name: 'Bạch Tuộc Hồng', species: 'octopus', color: '#FFB3C7', dark: '#FF7FA5', face: 'nhaymat', accessory: 'hoa' }
]

export const CHARACTER_BY_ID: ReadonlyMap<string, CharacterDef> = new Map(
  CHARACTERS.map((c) => [c.id, c])
)

export function characterOrThrow(id: string): CharacterDef {
  const found = CHARACTER_BY_ID.get(id)
  if (!found) throw new Error(`unknown character: ${id}`)
  return found
}

/* ------------------------------------------------------------------ */
/* Motions — smooth, deterministic, a pure function of time.           */
/* ------------------------------------------------------------------ */

export type MotionId =
  | 'idle' | 'bob' | 'sway' | 'wave' | 'dance' | 'jump' | 'spin'
  | 'squash' | 'sleep' | 'celebrate' | 'think' | 'love' | 'dizzy'
  | 'peek' | 'march'

export const MOTIONS: readonly { id: MotionId; name: string }[] = [
  { id: 'idle', name: 'Thở nhẹ' },
  { id: 'bob', name: 'Nhún nhảy' },
  { id: 'sway', name: 'Đung đưa' },
  { id: 'wave', name: 'Vẫy chào' },
  { id: 'dance', name: 'Nhảy múa' },
  { id: 'jump', name: 'Nhảy cao' },
  { id: 'spin', name: 'Xoay vòng' },
  { id: 'squash', name: 'Ép mềm' },
  { id: 'sleep', name: 'Ngủ' },
  { id: 'celebrate', name: 'Ăn mừng' },
  { id: 'think', name: 'Suy nghĩ' },
  { id: 'love', name: 'Yêu' },
  { id: 'dizzy', name: 'Chóng mặt' },
  { id: 'peek', name: 'Ngó nghiêng' },
  { id: 'march', name: 'Bước đi' }
]

export interface MotionTransform {
  x: number
  y: number
  rotation: number
  scaleX: number
  scaleY: number
}

const TAU = Math.PI * 2
const sin = Math.sin
/** Smooth 0→1→0 hump over one period. */
const hump = (phase: number) => 0.5 - 0.5 * Math.cos(phase * TAU)
const easeInOut = (u: number) => u * u * (3 - 2 * u)

export function sampleMotion(motion: MotionId, t: number): MotionTransform {
  const base: MotionTransform = { x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1 }
  switch (motion) {
    case 'idle': {
      const b = sin(t * 1.6)
      return { ...base, y: b * 7, scaleY: 1 + b * 0.012, scaleX: 1 - b * 0.008 }
    }
    case 'bob': {
      const p = (t * 1.4) % 1
      const lift = hump(p)
      return { ...base, y: -lift * 34, scaleY: 1 + (lift - 0.5) * 0.05, scaleX: 1 - (lift - 0.5) * 0.04 }
    }
    case 'sway':
      return { ...base, rotation: sin(t * 1.8) * 6, x: sin(t * 1.8) * 14, y: Math.abs(sin(t * 1.8)) * -6 }
    case 'wave':
      return { ...base, rotation: sin(t * 3.2) * 9, y: sin(t * 1.6) * 6 }
    case 'dance': {
      const beat = t * 2.2
      const lift = Math.abs(sin(beat * Math.PI))
      return {
        x: sin(beat * Math.PI) * 22,
        y: -lift * 40,
        rotation: sin(beat * Math.PI) * 10,
        scaleX: 1 + (0.5 - lift) * 0.07,
        scaleY: 1 + (lift - 0.5) * 0.09
      }
    }
    case 'jump': {
      const p = (t * 0.9) % 1
      if (p < 0.18) { // crouch
        const u = easeInOut(p / 0.18)
        return { ...base, y: u * 16, scaleY: 1 - u * 0.14, scaleX: 1 + u * 0.1 }
      }
      if (p < 0.62) { // airborne
        const u = (p - 0.18) / 0.44
        const lift = sin(u * Math.PI)
        return { ...base, y: 16 - lift * 166, scaleY: 0.9 + lift * 0.18, scaleX: 1.06 - lift * 0.12, rotation: sin(u * TAU) * 4 }
      }
      const u = easeInOut((p - 0.62) / 0.38) // land and recover
      const squash = sin(u * Math.PI)
      return { ...base, y: squash * 14, scaleY: 1 - squash * 0.13, scaleX: 1 + squash * 0.09 }
    }
    case 'spin': {
      const p = (t * 0.55) % 1
      const turn = p < 0.7 ? easeInOut(p / 0.7) : 1
      return { ...base, rotation: turn * 360, y: -hump(Math.min(p / 0.7, 1)) * 26 }
    }
    case 'squash': {
      const s = sin(t * 2.6)
      return { ...base, scaleY: 1 + s * 0.1, scaleX: 1 - s * 0.08, y: -s * 10 }
    }
    case 'sleep': {
      const b = sin(t * 0.9)
      return { ...base, rotation: 3 + b * 2.5, y: b * 5, scaleY: 1 + b * 0.015 }
    }
    case 'celebrate': {
      const p = (t * 1.7) % 1
      const lift = hump(p)
      return {
        x: sin(t * 5.4) * 10,
        y: -lift * 92,
        rotation: sin(t * 3.4) * 13,
        scaleX: 1 - (lift - 0.5) * 0.06,
        scaleY: 1 + (lift - 0.5) * 0.08
      }
    }
    case 'think':
      return { ...base, rotation: -5 + sin(t * 1.1) * 3, y: sin(t * 2.2) * 4, x: sin(t * 0.55) * 8 }
    case 'love': {
      const beat = Math.pow(Math.abs(sin(t * 2.6)), 3)
      const s = 1 + beat * 0.07
      return { ...base, scaleX: s, scaleY: s, y: -beat * 14, rotation: sin(t * 1.3) * 4 }
    }
    case 'dizzy':
      return {
        x: sin(t * 2.1) * 26,
        y: sin(t * 4.2) * 8,
        rotation: sin(t * 2.1) * 16,
        scaleX: 1,
        scaleY: 1 + sin(t * 4.2) * 0.02
      }
    case 'peek': {
      const p = (t * 0.5) % 1
      const lean = p < 0.3 ? easeInOut(p / 0.3) : p < 0.7 ? 1 : 1 - easeInOut((p - 0.7) / 0.3)
      const dir = Math.floor(t * 0.5) % 2 === 0 ? 1 : -1
      return { ...base, x: lean * 64 * dir, rotation: lean * 11 * dir, y: lean * 10 }
    }
    case 'march': {
      const step = t * 3.4
      return {
        x: sin(step) * 10,
        y: -Math.abs(sin(step)) * 22,
        rotation: sin(step) * 7,
        scaleX: 1,
        scaleY: 1 + Math.abs(cos(step)) * 0.03
      }
    }
  }
}
const cos = Math.cos

/** Blink factor 0 (open) … 1 (closed), on a deterministic calendar. */
export function blinkAt(t: number, seed = 0): number {
  const period = 3.7
  const p = ((t + seed * 1.37) % period) / period
  if (p > 0.045) return 0
  return sin((p / 0.045) * Math.PI)
}

/** Chat phase → the motion the character plays while the bot is in it. */
export const PHASE_MOTIONS: Record<ChatPhase, MotionId> = {
  idle: 'idle',
  listening: 'sway',
  thinking: 'think',
  working: 'march',
  typing: 'bob',
  speaking: 'bob',
  happy: 'jump',
  celebrating: 'celebrate',
  error: 'dizzy',
  sleeping: 'sleep',
  offline: 'sleep'
}

/* ------------------------------------------------------------------ */
/* Markup — one cute SVG per character, face and accessory included.   */
/* ------------------------------------------------------------------ */

const INK = '#2B2118'

function heart(cx: number, cy: number, s: number, fill = '#FF6B8A'): string {
  return `<path d="M${cx} ${cy + s * 0.9} C${cx - s * 1.1} ${cy + s * 0.1} ${cx - s * 0.9} ${cy - s * 0.9} ${cx - s * 0.35} ${cy - s * 0.9} C${cx - s * 0.12} ${cy - s * 0.9} ${cx} ${cy - s * 0.55} ${cx} ${cy - s * 0.4} C${cx} ${cy - s * 0.55} ${cx + s * 0.12} ${cy - s * 0.9} ${cx + s * 0.35} ${cy - s * 0.9} C${cx + s * 0.9} ${cy - s * 0.9} ${cx + s * 1.1} ${cy + s * 0.1} ${cx} ${cy + s * 0.9} Z" fill="${fill}"/>`
}

function faceMarkup(kind: FaceKind, blink: number): string {
  const blush =
    '<circle cx="330" cy="566" r="52" fill="#FF9EB0"/><circle cx="694" cy="566" r="52" fill="#FF9EB0"/>'
  const eyeScale = Math.max(0.08, 1 - blink)
  const eyes = (r = 44) =>
    `<g transform="translate(0 ${512 * (1 - eyeScale)}) scale(1 ${eyeScale})">` +
    `<circle cx="402" cy="512" r="${r}" fill="${INK}"/><circle cx="622" cy="512" r="${r}" fill="${INK}"/>` +
    `<circle cx="419" cy="495" r="16" fill="#FFFFFF"/><circle cx="639" cy="495" r="16" fill="#FFFFFF"/></g>`
  const smile =
    `<path d="M458 596 Q512 668 566 596 Q512 630 458 596 Z" fill="${INK}"/>` +
    '<ellipse cx="512" cy="632" rx="28" ry="16" fill="#FF8FA3"/>'
  const closed =
    `<path d="M348 516 Q402 562 456 516" fill="none" stroke="${INK}" stroke-width="32" stroke-linecap="round"/>` +
    `<path d="M568 516 Q622 562 676 516" fill="none" stroke="${INK}" stroke-width="32" stroke-linecap="round"/>`
  switch (kind) {
    case 'vui': return blush + eyes() + smile
    case 'limdim':
      return blush + closed +
        `<ellipse cx="512" cy="606" rx="28" ry="38" fill="${INK}"/><ellipse cx="512" cy="628" rx="17" ry="14" fill="#FF8FA3"/>`
    case 'nhaymat':
      return blush +
        `<g transform="translate(0 ${512 * (1 - eyeScale)}) scale(1 ${eyeScale})"><circle cx="402" cy="512" r="44" fill="${INK}"/><circle cx="419" cy="495" r="16" fill="#FFFFFF"/></g>` +
        `<path d="M568 512 Q622 464 676 512" fill="none" stroke="${INK}" stroke-width="32" stroke-linecap="round"/>` +
        `<path d="M452 592 Q512 660 572 592" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round"/>` +
        '<path d="M486 626 Q512 690 538 626 Q512 644 486 626 Z" fill="#FF8FA3"/>'
    case 'ngacnhien':
      return blush + eyes(54) +
        `<ellipse cx="512" cy="614" rx="36" ry="46" fill="${INK}"/><ellipse cx="512" cy="640" rx="21" ry="16" fill="#FF8FA3"/>`
    case 'tim': return blush + heart(402, 512, 52) + heart(622, 512, 52) + smile
    case 'cuoilon':
      return blush + eyes() +
        `<path d="M438 588 Q512 700 586 588 Q512 634 438 588 Z" fill="${INK}"/><ellipse cx="512" cy="648" rx="38" ry="22" fill="#FF8FA3"/>`
    case 'ngu':
      return blush + closed +
        `<path d="M478 614 Q512 590 546 614" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/>` +
        '<text x="726" y="366" font-size="96" font-weight="bold" fill="#7FA8D9" font-family="sans-serif">Z</text>' +
        '<text x="798" y="292" font-size="64" font-weight="bold" fill="#A9C6E8" font-family="sans-serif">Z</text>'
    case 'khoc':
      return blush + eyes() +
        `<path d="M470 646 Q512 606 554 646" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/>` +
        '<path d="M330 560 Q290 640 330 676 Q370 640 330 560 Z" fill="#7FD8F7"/>' +
        '<path d="M694 560 Q654 640 694 676 Q734 640 694 560 Z" fill="#7FD8F7"/>'
    case 'gian':
      return blush +
        `<path d="M346 452 L456 492 M678 452 L568 492" stroke="${INK}" stroke-width="26" stroke-linecap="round"/>` +
        `<circle cx="402" cy="532" r="38" fill="${INK}"/><circle cx="622" cy="532" r="38" fill="${INK}"/>` +
        '<ellipse cx="512" cy="632" rx="42" ry="30" fill="#FF8FA3"/>'
    case 'kinh':
      return blush + eyes() + smile +
        `<circle cx="402" cy="512" r="86" fill="none" stroke="${INK}" stroke-width="22"/>` +
        `<circle cx="622" cy="512" r="86" fill="none" stroke="${INK}" stroke-width="22"/>` +
        `<path d="M488 512 L536 512" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>`
    case 'meo':
      return blush +
        `<ellipse cx="402" cy="512" rx="40" ry="54" fill="${INK}"/><ellipse cx="622" cy="512" rx="40" ry="54" fill="${INK}"/>` +
        '<circle cx="418" cy="488" r="15" fill="#FFFFFF"/><circle cx="638" cy="488" r="15" fill="#FFFFFF"/>' +
        `<path d="M452 606 Q482 640 512 606 Q542 640 572 606" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/>`
    case 'an':
      return blush + eyes() +
        `<ellipse cx="512" cy="622" rx="34" ry="42" fill="${INK}"/>` +
        '<circle cx="512" cy="742" r="74" fill="#D99A55"/>' +
        '<circle cx="480" cy="716" r="13" fill="#7A4A21"/><circle cx="540" cy="736" r="13" fill="#7A4A21"/>' +
        '<circle cx="500" cy="772" r="13" fill="#7A4A21"/>'
  }
}

function accessoryMarkup(kind: AccessoryKind, dark: string): string {
  switch (kind) {
    case 'none': return ''
    case 'no':
      return '<g transform="rotate(-16 330 252)">' +
        '<path d="M330 252 L238 196 Q214 252 238 308 Z" fill="#FF8FA3"/>' +
        '<path d="M330 252 L422 196 Q446 252 422 308 Z" fill="#FF8FA3"/>' +
        '<circle cx="330" cy="252" r="34" fill="#FF6B8A"/></g>'
    case 'hoa': {
      let petals = ''
      for (let i = 0; i < 5; i++) {
        const a = i * 1.2566
        const cx = 700 + 52 * Math.cos(a)
        const cy = 250 + 52 * Math.sin(a)
        petals += `<ellipse cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" rx="42" ry="30" fill="#FFB3C7" transform="rotate(${(a * 57.3).toFixed(0)} ${cx.toFixed(0)} ${cy.toFixed(0)})"/>`
      }
      return petals + '<circle cx="700" cy="250" r="34" fill="#FFD23F"/>'
    }
    case 'sao':
      return '<g transform="rotate(16 700 256)"><path d="M700 176 L726 236 L790 242 L740 282 L756 346 L700 310 L644 346 L660 282 L610 242 L674 236 Z" fill="#FFD23F" stroke="#F2B705" stroke-width="16" stroke-linejoin="round"/></g>'
    case 'mam':
      return '<path d="M512 188 Q506 124 452 98" fill="none" stroke="#2E9E6B" stroke-width="24" stroke-linecap="round"/>' +
        '<ellipse cx="424" cy="90" rx="62" ry="34" fill="#6FD598" transform="rotate(-28 424 90)"/>' +
        '<ellipse cx="542" cy="76" rx="56" ry="31" fill="#8FE3B0" transform="rotate(18 542 76)"/>'
    case 'dau':
      return '<path d="M700 330 C640 330 612 268 648 226 C676 194 724 194 752 226 C788 268 760 330 700 330 Z" fill="#FF4D6D"/>' +
        '<path d="M648 232 Q700 196 752 232 Q724 206 700 244 Q676 206 648 232 Z" fill="#35C69E"/>' +
        '<circle cx="676" cy="268" r="8" fill="#FFE3EC"/><circle cx="722" cy="282" r="8" fill="#FFE3EC"/>'
    case 'huongduong': {
      let petals = ''
      for (let i = 0; i < 10; i++) {
        const a = i * 0.6283
        const cx = 700 + 58 * Math.cos(a)
        const cy = 252 + 58 * Math.sin(a)
        petals += `<ellipse cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" rx="46" ry="28" fill="#FFC93F" transform="rotate(${(a * 57.3).toFixed(0)} ${cx.toFixed(0)} ${cy.toFixed(0)})"/>`
      }
      return petals + '<circle cx="700" cy="252" r="40" fill="#8A5A3B"/>'
    }
    case 'mulen':
      return '<path d="M330 300 Q512 120 694 300 L694 348 Q512 268 330 348 Z" fill="#7FA8D9"/>' +
        '<circle cx="512" cy="168" r="46" fill="#FFFFFF"/>'
    case 'giotnuoc':
      return '<path d="M700 168 Q632 268 700 322 Q768 268 700 168 Z" fill="#7FD8F7"/>'
    case 'taigau':
      return `<circle cx="300" cy="252" r="76" fill="${dark}"/><circle cx="724" cy="252" r="76" fill="${dark}"/>` +
        '<circle cx="300" cy="252" r="40" fill="#E8C39A"/><circle cx="724" cy="252" r="40" fill="#E8C39A"/>'
    case 'taimeo':
      return `<path d="M292 330 L262 168 L420 252 Z" fill="${dark}"/><path d="M732 330 L762 168 L604 252 Z" fill="${dark}"/>` +
        '<path d="M306 292 L292 216 L372 258 Z" fill="#FFB3C7"/><path d="M718 292 L732 216 L652 258 Z" fill="#FFB3C7"/>'
    case 'taitho':
      return '<ellipse cx="392" cy="150" rx="52" ry="128" fill="#F7E8F0" transform="rotate(-14 392 150)"/>' +
        '<ellipse cx="632" cy="150" rx="52" ry="128" fill="#F7E8F0" transform="rotate(14 632 150)"/>' +
        '<ellipse cx="392" cy="164" rx="26" ry="86" fill="#FFB3C7" transform="rotate(-14 392 164)"/>' +
        '<ellipse cx="632" cy="164" rx="26" ry="86" fill="#FFB3C7" transform="rotate(14 632 164)"/>'
    case 'vuongmien':
      return '<path d="M392 268 L392 168 L462 232 L512 140 L562 232 L632 168 L632 268 Z" fill="#FFD23F" stroke="#F2B705" stroke-width="16" stroke-linejoin="round"/>' +
        '<circle cx="512" cy="238" r="18" fill="#FF6B8A"/>'
  }
}

function bodyMarkup(c: CharacterDef, blink: number): string {
  const face = faceMarkup(c.face, blink)
  const acc = accessoryMarkup(c.accessory, c.dark)
  switch (c.species) {
    case 'daruma':
      return `<ellipse cx="192" cy="622" rx="62" ry="96" fill="${c.dark}" transform="rotate(20 192 622)"/>` +
        `<ellipse cx="832" cy="622" rx="62" ry="96" fill="${c.dark}" transform="rotate(-20 832 622)"/>` +
        `<path d="M512 176 C724 176 840 362 840 582 C840 782 702 880 512 880 C322 880 184 782 184 582 C184 362 300 176 512 176 Z" fill="${c.color}"/>` +
        '<ellipse cx="352" cy="356" rx="92" ry="48" fill="#FFFFFF" opacity="0.28" transform="rotate(-26 352 356)"/>' +
        '<circle cx="252" cy="716" r="16" fill="#FFD23F"/><circle cx="772" cy="716" r="16" fill="#FFD23F"/>' +
        '<ellipse cx="512" cy="508" rx="256" ry="218" fill="#FFF1DC"/>' +
        face +
        '<path d="M400 742 L448 742 L424 826 Z" fill="#FFD23F"/>' +
        '<path d="M488 742 L536 742 L512 836 Z" fill="#FFD23F"/>' +
        '<path d="M576 742 L624 742 L600 826 Z" fill="#FFD23F"/>' +
        acc
    case 'peach':
      return `<ellipse cx="182" cy="528" rx="92" ry="54" fill="${c.dark}" transform="rotate(-42 182 528)"/>` +
        `<ellipse cx="842" cy="528" rx="92" ry="54" fill="${c.dark}" transform="rotate(42 842 528)"/>` +
        `<ellipse cx="376" cy="862" rx="100" ry="46" fill="${c.dark}"/><ellipse cx="648" cy="862" rx="100" ry="46" fill="${c.dark}"/>` +
        `<path d="M512 206 C724 206 840 382 840 582 C840 764 702 856 512 856 C322 856 184 764 184 582 C184 382 300 206 512 206 Z" fill="${c.color}"/>` +
        '<ellipse cx="512" cy="706" rx="196" ry="132" fill="#FFFFFF" opacity="0.42"/>' +
        '<ellipse cx="350" cy="388" rx="100" ry="52" fill="#FFFFFF" opacity="0.55" transform="rotate(-26 350 388)"/>' +
        '<path d="M512 210 Q506 146 452 118" fill="none" stroke="#2E9E6B" stroke-width="24" stroke-linecap="round"/>' +
        '<ellipse cx="424" cy="108" rx="62" ry="34" fill="#6FD598" transform="rotate(-28 424 108)"/>' +
        '<ellipse cx="540" cy="92" rx="56" ry="31" fill="#8FE3B0" transform="rotate(18 540 92)"/>' +
        face + acc
    case 'penguin':
      return `<ellipse cx="190" cy="600" rx="64" ry="118" fill="${c.dark}" transform="rotate(22 190 600)"/>` +
        `<ellipse cx="846" cy="500" rx="64" ry="118" fill="${c.dark}" transform="rotate(-38 846 500)"/>` +
        '<ellipse cx="392" cy="884" rx="96" ry="42" fill="#FF9F2E"/><ellipse cx="632" cy="884" rx="96" ry="42" fill="#FF9F2E"/>' +
        `<path d="M512 196 C700 196 820 360 820 578 C820 776 688 872 512 872 C336 872 204 776 204 578 C204 360 324 196 512 196 Z" fill="${c.color}"/>` +
        '<ellipse cx="512" cy="612" rx="238" ry="262" fill="#FFFFFF"/>' +
        `<path d="M452 206 Q440 140 396 122 M512 196 Q512 126 512 104 M572 206 Q584 140 628 122" fill="none" stroke="${c.dark}" stroke-width="30" stroke-linecap="round"/>` +
        face.replace('cy="566"', 'cy="596"') +
        '<path d="M512 548 L566 588 Q512 632 458 588 Z" fill="#FF9F2E"/>' +
        '<path d="M512 700 L424 656 Q404 700 424 744 Z" fill="#4FD8B8"/>' +
        '<path d="M512 700 L600 656 Q620 700 600 744 Z" fill="#4FD8B8"/>' +
        '<circle cx="512" cy="700" r="30" fill="#35C69E"/>'
    case 'jelly':
      return `<ellipse cx="198" cy="648" rx="80" ry="50" fill="${c.dark}" transform="rotate(26 198 648)"/>` +
        `<ellipse cx="834" cy="556" rx="80" ry="50" fill="${c.dark}" transform="rotate(-48 834 556)"/>` +
        `<path d="M232 764 L232 524 Q232 248 512 248 Q792 248 792 524 L792 764 Q716 694 640 764 Q564 832 488 764 Q412 694 336 764 Q272 820 232 764 Z" fill="${c.color}"/>` +
        '<ellipse cx="366" cy="402" rx="96" ry="50" fill="#FFFFFF" opacity="0.5" transform="rotate(-24 366 402)"/>' +
        '<path d="M512 254 Q498 168 568 124" fill="none" stroke="#1E7A66" stroke-width="28" stroke-linecap="round"/>' +
        face + acc
    case 'mushroom':
      return '<ellipse cx="392" cy="894" rx="104" ry="42" fill="#8A5A3B"/><ellipse cx="632" cy="894" rx="104" ry="42" fill="#8A5A3B"/>' +
        '<path d="M348 520 H676 L714 796 Q722 868 636 868 H388 Q302 868 310 796 Z" fill="#FFF3DF"/>' +
        `<path d="M136 492 Q168 206 512 196 Q856 206 888 492 Q892 578 796 562 Q512 502 228 562 Q132 578 136 492 Z" fill="${c.color}"/>` +
        '<circle cx="326" cy="372" r="60" fill="#FFF3DF"/><circle cx="566" cy="302" r="76" fill="#FFF3DF"/>' +
        '<circle cx="726" cy="424" r="50" fill="#FFF3DF"/><circle cx="462" cy="446" r="36" fill="#FFF3DF"/>' +
        `<g transform="translate(0 150)">${face}</g>`
    case 'bun':
      return '<path d="M404 244 Q364 186 404 132 Q444 80 404 44" fill="none" stroke="#9CC8DE" stroke-width="30" stroke-linecap="round"/>' +
        '<path d="M620 244 Q580 186 620 132 Q660 80 620 44" fill="none" stroke="#9CC8DE" stroke-width="30" stroke-linecap="round"/>' +
        `<path d="M512 272 Q796 272 818 540 Q832 786 512 792 Q192 786 206 540 Q228 272 512 272 Z" fill="${c.color}"/>` +
        '<path d="M512 306 Q436 332 392 398 M512 306 Q472 356 464 420 M512 306 Q552 356 560 420 M512 306 Q588 332 632 398" fill="none" stroke="#E7CBA6" stroke-width="24" stroke-linecap="round"/>' +
        `<circle cx="512" cy="296" r="40" fill="${c.color}"/>` +
        face +
        `<path d="M246 772 H778 L748 912 Q742 958 690 958 H334 Q282 958 276 912 Z" fill="${c.dark}"/>` +
        '<rect x="206" y="736" width="612" height="76" rx="38" fill="#F4CE92"/>' +
        `<ellipse cx="202" cy="700" rx="72" ry="44" fill="${c.color}" transform="rotate(-28 202 700)"/>` +
        `<ellipse cx="832" cy="588" rx="72" ry="44" fill="${c.color}" transform="rotate(42 832 588)"/>`
    case 'cat':
    case 'frog':
    case 'bear':
    case 'rabbit':
    case 'fox':
    case 'panda':
    case 'chick':
    case 'pig':
    case 'owl': {
      const arms =
        `<ellipse cx="188" cy="616" rx="60" ry="98" fill="${c.dark}" transform="rotate(20 188 616)"/>` +
        `<ellipse cx="836" cy="616" rx="60" ry="98" fill="${c.dark}" transform="rotate(-20 836 616)"/>`
      const feet =
        `<ellipse cx="380" cy="872" rx="98" ry="44" fill="${c.dark}"/><ellipse cx="644" cy="872" rx="98" ry="44" fill="${c.dark}"/>`
      const body =
        `<path d="M512 190 C716 190 836 366 836 578 C836 776 700 872 512 872 C324 872 188 776 188 578 C188 366 308 190 512 190 Z" fill="${c.color}"/>` +
        '<ellipse cx="356" cy="368" rx="92" ry="48" fill="#FFFFFF" opacity="0.32" transform="rotate(-26 356 368)"/>'
      const belly = '<ellipse cx="512" cy="718" rx="180" ry="122" fill="#FFFFFF" opacity="0.55"/>'
      switch (c.species) {
        case 'cat':
          return `<path d="M828 700 Q962 640 928 480 Q914 410 850 428 Q900 560 792 620 Z" fill="${c.dark}"/>` +
            `<path d="M286 332 L262 156 L438 248 Z" fill="${c.color}"/><path d="M738 332 L762 156 L586 248 Z" fill="${c.color}"/>` +
            '<path d="M302 292 L292 206 L384 252 Z" fill="#FFB3C7"/><path d="M722 292 L732 206 L640 252 Z" fill="#FFB3C7"/>' +
            arms + feet + body + belly +
            '<path d="M372 250 Q512 214 652 250 M400 300 Q512 272 624 300" fill="none" stroke="' + c.dark + '" stroke-width="26" stroke-linecap="round" opacity="0.65"/>' +
            face +
            `<path d="M196 580 L330 606 M210 652 L332 632 M828 580 L694 606 M814 652 L692 632" stroke="${INK}" stroke-width="16" stroke-linecap="round" opacity="0.55"/>` +
            acc
        case 'frog':
          return arms + feet + body +
            '<ellipse cx="512" cy="716" rx="196" ry="128" fill="#FFF7D6"/>' +
            '<circle cx="330" cy="252" r="66" fill="' + c.color + '"/><circle cx="694" cy="252" r="66" fill="' + c.color + '"/>' +
            '<circle cx="330" cy="252" r="34" fill="#FFFFFF"/><circle cx="694" cy="252" r="34" fill="#FFFFFF"/>' +
            `<circle cx="330" cy="252" r="17" fill="${INK}"/><circle cx="694" cy="252" r="17" fill="${INK}"/>` +
            face + acc
        case 'bear':
          return `<circle cx="302" cy="268" r="88" fill="${c.color}"/><circle cx="722" cy="268" r="88" fill="${c.color}"/>` +
            '<circle cx="302" cy="268" r="46" fill="#E8C39A"/><circle cx="722" cy="268" r="46" fill="#E8C39A"/>' +
            arms + feet + body + belly +
            '<ellipse cx="512" cy="616" rx="130" ry="92" fill="#F3DFC2"/>' +
            face + acc
        case 'rabbit':
          return `<ellipse cx="386" cy="158" rx="60" ry="150" fill="${c.color}" transform="rotate(-13 386 158)"/>` +
            `<ellipse cx="638" cy="158" rx="60" ry="150" fill="${c.color}" transform="rotate(13 638 158)"/>` +
            '<ellipse cx="386" cy="176" rx="30" ry="104" fill="#FFB3C7" transform="rotate(-13 386 176)"/>' +
            '<ellipse cx="638" cy="176" rx="30" ry="104" fill="#FFB3C7" transform="rotate(13 638 176)"/>' +
            arms + feet + body +
            '<ellipse cx="512" cy="718" rx="180" ry="122" fill="#FFE9F1"/>' +
            face +
            '<rect x="486" y="636" width="52" height="56" rx="14" fill="#FFFFFF" stroke="#E8CBD8" stroke-width="8"/>' +
            '<path d="M512 640 L512 688" stroke="#E8CBD8" stroke-width="8"/>' +
            acc
        case 'fox':
          return `<path d="M820 760 Q980 700 946 520 Q928 420 836 470 Q884 620 764 680 Z" fill="${c.dark}"/>` +
            '<path d="M884 540 Q946 520 946 520 Q960 640 868 716 Q908 620 884 540 Z" fill="#FFFFFF"/>' +
            `<path d="M282 340 L250 140 L452 244 Z" fill="${c.color}"/><path d="M742 340 L774 140 L572 244 Z" fill="${c.color}"/>` +
            `<path d="M300 292 L286 196 L398 248 Z" fill="${c.dark}"/><path d="M724 292 L738 196 L626 248 Z" fill="${c.dark}"/>` +
            arms + feet + body +
            '<path d="M252 560 Q360 760 512 772 Q664 760 772 560 Q700 856 512 856 Q324 856 252 560 Z" fill="#FFFFFF"/>' +
            face + acc
        case 'panda':
          return `<circle cx="298" cy="264" r="92" fill="${c.dark}"/><circle cx="726" cy="264" r="92" fill="${c.dark}"/>` +
            arms + feet + body +
            `<ellipse cx="402" cy="512" rx="74" ry="96" fill="${c.dark}" transform="rotate(-18 402 512)"/>` +
            `<ellipse cx="622" cy="512" rx="74" ry="96" fill="${c.dark}" transform="rotate(18 622 512)"/>` +
            face + acc
        case 'chick':
          return `<ellipse cx="196" cy="612" rx="62" ry="104" fill="${c.dark}" transform="rotate(24 196 612)"/>` +
            `<ellipse cx="828" cy="612" rx="62" ry="104" fill="${c.dark}" transform="rotate(-24 828 612)"/>` +
            '<ellipse cx="392" cy="884" rx="92" ry="40" fill="#FF9F2E"/><ellipse cx="632" cy="884" rx="92" ry="40" fill="#FF9F2E"/>' +
            body + belly +
            `<path d="M452 204 Q436 132 388 114 M512 192 Q512 118 512 94 M572 204 Q588 132 636 114" fill="none" stroke="${c.dark}" stroke-width="30" stroke-linecap="round"/>` +
            face +
            '<path d="M512 566 L580 612 Q512 664 444 612 Z" fill="#FF9F2E"/>' +
            acc
        case 'pig':
          return `<path d="M832 620 Q920 600 896 528 Q880 478 828 500" fill="none" stroke="${c.dark}" stroke-width="30" stroke-linecap="round"/>` +
            `<ellipse cx="316" cy="262" rx="72" ry="52" fill="${c.dark}" transform="rotate(-34 316 262)"/>` +
            `<ellipse cx="708" cy="262" rx="72" ry="52" fill="${c.dark}" transform="rotate(34 708 262)"/>` +
            arms + feet + body + belly +
            face +
            '<ellipse cx="512" cy="616" rx="96" ry="68" fill="#FFA8C0"/>' +
            '<ellipse cx="478" cy="616" rx="17" ry="26" fill="#E56B84"/><ellipse cx="546" cy="616" rx="17" ry="26" fill="#E56B84"/>' +
            acc
        case 'owl':
          return `<path d="M300 300 L268 168 L404 240 Z" fill="${c.dark}"/><path d="M724 300 L756 168 L620 240 Z" fill="${c.dark}"/>` +
            `<ellipse cx="200" cy="620" rx="62" ry="116" fill="${c.dark}" transform="rotate(22 200 620)"/>` +
            `<ellipse cx="824" cy="620" rx="62" ry="116" fill="${c.dark}" transform="rotate(-22 824 620)"/>` +
            '<ellipse cx="420" cy="886" rx="74" ry="36" fill="#FF9F2E"/><ellipse cx="604" cy="886" rx="74" ry="36" fill="#FF9F2E"/>' +
            body +
            '<ellipse cx="512" cy="724" rx="188" ry="128" fill="#F3DFC2"/>' +
            '<path d="M404 700 Q440 736 476 700 Q512 736 548 700 Q584 736 620 700 M440 772 Q476 806 512 772 Q548 806 584 772" fill="none" stroke="' + c.dark + '" stroke-width="18" stroke-linecap="round" opacity="0.6"/>' +
            '<circle cx="402" cy="512" r="104" fill="#FFF6E8"/><circle cx="622" cy="512" r="104" fill="#FFF6E8"/>' +
            face +
            '<path d="M512 580 L558 620 Q512 666 466 620 Z" fill="#FF9F2E"/>' +
            acc
      }
      return ''
    }
    case 'octopus':
      return `<path d="M224 820 Q224 700 300 700 Q300 820 376 820 Q376 700 452 700 Q452 820 528 820 Q528 700 604 700 Q604 820 680 820 Q680 700 756 700 Q756 820 800 820 L800 540 Q800 212 512 212 Q224 212 224 540 Z" fill="${c.color}"/>` +
        '<ellipse cx="360" cy="392" rx="94" ry="50" fill="#FFFFFF" opacity="0.45" transform="rotate(-26 360 392)"/>' +
        `<circle cx="330" cy="330" r="30" fill="${c.dark}" opacity="0.55"/><circle cx="690" cy="300" r="24" fill="${c.dark}" opacity="0.55"/><circle cx="736" cy="430" r="34" fill="${c.dark}" opacity="0.45"/>` +
        `<ellipse cx="206" cy="620" rx="58" ry="92" fill="${c.dark}" transform="rotate(26 206 620)"/>` +
        `<ellipse cx="828" cy="540" rx="58" ry="92" fill="${c.dark}" transform="rotate(-46 828 540)"/>` +
        face + acc
    case 'ghost':
      return `<ellipse cx="196" cy="596" rx="74" ry="48" fill="${c.color}" transform="rotate(-30 196 596)"/>` +
        `<ellipse cx="836" cy="500" rx="74" ry="48" fill="${c.color}" transform="rotate(48 836 500)"/>` +
        `<path d="M240 852 L240 520 Q240 214 512 214 Q784 214 784 520 L784 852 Q712 772 640 852 Q568 928 496 852 Q424 772 352 852 Q288 922 240 852 Z" fill="${c.color}"/>` +
        '<ellipse cx="368" cy="400" rx="92" ry="50" fill="#FFFFFF" opacity="0.8" transform="rotate(-26 368 400)"/>' +
        face + acc
    case 'robot':
      return `<path d="M512 196 L512 116" stroke="${c.dark}" stroke-width="28" stroke-linecap="round"/>` +
        '<circle cx="512" cy="96" r="42" fill="#FF6B8A"/>' +
        `<rect x="150" y="470" width="64" height="150" rx="32" fill="${c.dark}"/><rect x="810" y="470" width="64" height="150" rx="32" fill="${c.dark}"/>` +
        `<ellipse cx="196" cy="680" rx="54" ry="92" fill="${c.dark}" transform="rotate(18 196 680)"/>` +
        `<ellipse cx="828" cy="680" rx="54" ry="92" fill="${c.dark}" transform="rotate(-18 828 680)"/>` +
        `<ellipse cx="388" cy="892" rx="100" ry="42" fill="${c.dark}"/><ellipse cx="636" cy="892" rx="100" ry="42" fill="${c.dark}"/>` +
        `<rect x="196" y="206" width="632" height="640" rx="240" fill="${c.color}"/>` +
        '<ellipse cx="360" cy="360" rx="96" ry="50" fill="#FFFFFF" opacity="0.6" transform="rotate(-26 360 360)"/>' +
        '<rect x="372" y="700" width="280" height="104" rx="52" fill="#FFFFFF" opacity="0.75"/>' +
        '<circle cx="442" cy="752" r="26" fill="#FF6B8A"/><circle cx="512" cy="752" r="26" fill="#FFD23F"/><circle cx="582" cy="752" r="26" fill="#35C69E"/>' +
        face + acc
  }
}

export interface CharacterRenderOptions {
  size?: number
  /** Soft ground shadow that shrinks as the character lifts. Default true. */
  shadow?: boolean
  /** Pastel disc backdrop. Default false (transparent). */
  backdrop?: boolean
}

/** One character, one motion, one instant → SVG markup. Pure. */
export function renderCharacterSvg(
  character: CharacterDef | string,
  motion: MotionId,
  t: number,
  options: CharacterRenderOptions = {}
): string {
  const c = typeof character === 'string' ? characterOrThrow(character) : character
  const m = sampleMotion(motion, t)
  const seed = CHARACTERS.indexOf(c)
  const blink = blinkAt(t, seed)
  const size = options.size ?? 256
  const lift = Math.max(0, -m.y)
  const shadowScale = Math.max(0.55, 1 - lift / 320)
  const shadow = options.shadow === false
    ? ''
    : `<ellipse cx="512" cy="916" rx="${(250 * shadowScale).toFixed(1)}" ry="36" fill="#22303C" opacity="${(0.12 * shadowScale).toFixed(3)}"/>`
  const backdrop = options.backdrop
    ? '<circle cx="512" cy="512" r="448" fill="#EAF2F8"/>'
    : ''
  const transform =
    `translate(${m.x.toFixed(2)} ${m.y.toFixed(2)}) ` +
    `rotate(${m.rotation.toFixed(2)} 512 560) ` +
    `translate(512 880) scale(${m.scaleX.toFixed(4)} ${m.scaleY.toFixed(4)}) translate(-512 -880)`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="${size}" height="${size}" role="img" aria-label="${c.name}">` +
    backdrop + shadow +
    `<g transform="${transform}">${bodyMarkup(c, blink)}</g></svg>`
}

/* ------------------------------------------------------------------ */
/* DOM player — mount a character and drive it by motion or phase.     */
/* ------------------------------------------------------------------ */

export interface CharacterAvatarOptions {
  character?: string
  motion?: MotionId
  size?: number
  backdrop?: boolean
  /** Phase offset in seconds, so a crowd never moves in lockstep. */
  offset?: number
}

export interface CharacterAvatarHandle {
  setCharacter(id: string): void
  setMotion(motion: MotionId): void
  setPhase(phase: ChatPhase): void
  destroy(): void
}

export function createCharacterAvatar(
  host: HTMLElement,
  options: CharacterAvatarOptions = {}
): CharacterAvatarHandle {
  let character = options.character ?? CHARACTERS[0]!.id
  let motion: MotionId = options.motion ?? 'idle'
  const size = options.size ?? 96
  const started = performance.now()
  let raf = 0
  let destroyed = false
  const reduced = typeof matchMedia !== 'undefined' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches

  const frame = () => {
    if (destroyed) return
    const t = reduced ? 0 : (performance.now() - started) / 1000 + (options.offset ?? 0)
    host.innerHTML = renderCharacterSvg(character, motion, t, {
      size,
      backdrop: options.backdrop
    })
    if (!reduced) raf = requestAnimationFrame(frame)
  }
  frame()

  return {
    setCharacter(id) { character = id; if (reduced) frame() },
    setMotion(next) { motion = next; if (reduced) frame() },
    setPhase(phase) { motion = PHASE_MOTIONS[phase]; if (reduced) frame() },
    destroy() { destroyed = true; cancelAnimationFrame(raf); host.innerHTML = '' }
  }
}
