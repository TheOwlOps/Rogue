/**
 * `@theowlops/rogue-avatar-core` — public API.
 *
 * Thirty hand-drawn SVG characters (24 daruma plus Thạch Sao, Bé Cụt,
 * Thạch Jelly, Nấm Lùn and Bánh Bao) sharing 15 smooth, deterministic
 * motions. Mount one with `createCharacterAvatar` and drive it by chat
 * phase (`setPhase`) or motion (`setMotion`); render a single instant
 * anywhere with `renderCharacterSvg`.
 */
export {
  CHARACTERS,
  CHARACTER_BY_ID,
  MOTIONS,
  PHASE_MOTIONS,
  blinkAt,
  characterOrThrow,
  createCharacterAvatar,
  renderCharacterSvg,
  sampleMotion,
  type AccessoryKind,
  type CharacterAvatarHandle,
  type CharacterAvatarOptions,
  type CharacterDef,
  type CharacterRenderOptions,
  type ChatPhase,
  type FaceKind,
  type MotionId,
  type MotionTransform,
  type Species
} from './characters.js'
