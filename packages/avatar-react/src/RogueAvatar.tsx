import { useEffect, useRef } from 'react'
import {
  createCharacterAvatar,
  type CharacterAvatarHandle,
  type ChatPhase,
  type MotionId
} from '@theowlops/rogue-avatar-core'

export interface RogueAvatarProps {
  /** Character id from the core roster (`CHARACTERS`). Default 'daruma-do'. */
  character?: string
  /** What the bot is doing — the chat-app API. Wins over `motion`. */
  phase?: ChatPhase
  /** A single motion (15 available, see `MOTIONS` in core). */
  motion?: MotionId
  /** Pixel size (square). Default 96. */
  size?: number
  /** Pastel disc backdrop. Default false (transparent). */
  backdrop?: boolean
  className?: string
  style?: React.CSSProperties
}

/**
 * Animated Rogue character for React chat apps.
 *
 * ```tsx
 * <RogueAvatar character="daruma-do" phase={botBusy ? 'working' : 'idle'} size={40} />
 * ```
 */
export function RogueAvatar(props: RogueAvatarProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<CharacterAvatarHandle | null>(null)
  const { character = 'daruma-do', phase, motion, size = 96, backdrop } = props

  useEffect(() => {
    if (!hostRef.current) return
    const handle = createCharacterAvatar(hostRef.current, { character, size, backdrop })
    handleRef.current = handle
    return () => {
      handle.destroy()
      handleRef.current = null
    }
    // Mount once; live props are applied by the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    handleRef.current?.setCharacter(character)
  }, [character])

  useEffect(() => {
    const h = handleRef.current
    if (!h) return
    if (phase) h.setPhase(phase)
    else if (motion) h.setMotion(motion)
  }, [phase, motion])

  return (
    <div
      ref={hostRef}
      className={props.className}
      style={{ width: size, height: size, flex: 'none', ...props.style }}
    />
  )
}
