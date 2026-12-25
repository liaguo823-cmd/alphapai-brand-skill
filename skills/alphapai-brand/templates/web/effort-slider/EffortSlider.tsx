import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import * as Slider from '@radix-ui/react-slider'
import {
  clampEffortRatio,
  createEffortField,
  createEffortMotion,
  EFFORT_LABELS,
  EFFORT_VALUES,
  type EffortField,
  type EffortMotion,
  type ThinkingEffort,
} from './effortMotion'
import './EffortSlider.css'

export type { ThinkingEffort } from './effortMotion'

export type EffortSliderProps = {
  /** Inactive presets remain available to choose, without an active selection or particles. */
  active?: boolean
  onActivate?: () => void
  disabled?: boolean
  height?: number
  /** Overrides the live OS preference when supplied. */
  reducedMotion?: boolean
  /** Keep the accessible name when a parent already supplies the visible heading. */
  showHeading?: boolean
  /** Override the display labels while preserving the underlying effort values. */
  labels?: Readonly<Record<string, string>>
  /** Compact settings-row presentation; the standalone slider keeps its circular thumb. */
  presentation?: 'slider' | 'row'
} & (
  | { levelValues?: never; value?: ThinkingEffort; onValueChange?: (value: ThinkingEffort) => void }
  | { levelValues: readonly string[]; value: string; onValueChange: (value: string) => void }
)

interface Gesture {
  id: number
  committedValue: string
  offset: number
  originX: number
  moved: boolean
  target: Element
}

function useReducedMotion(override: boolean | undefined) {
  const [preference, setPreference] = useState(false)
  useEffect(() => {
    if (override !== undefined) return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setPreference(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [override])
  return override ?? preference
}

/** Previews continuous movement and commits only at an effort stop. */
export function EffortSlider(props: EffortSliderProps) {
  const { value, levelValues = EFFORT_VALUES, disabled = false, height = 30, reducedMotion, active = true, onActivate, showHeading = true, labels = EFFORT_LABELS, presentation = 'slider' } = props
  const manyLevels = presentation === 'slider' && (levelValues.length === 5 || levelValues.length === 6)
  const lastIndex = Math.max(1, levelValues.length - 1)
  const [localValue, setLocalValue] = useState<ThinkingEffort>('simple')
  const committedValue = value ?? localValue
  const committedRatio = active ? Math.max(0, levelValues.indexOf(committedValue)) / lastIndex : 0
  const [draftRatio, setDraftRatio] = useState(committedRatio)
  const draftRef = useRef(committedRatio)
  const committedRef = useRef(committedValue)
  const committedRatioRef = useRef(committedRatio)
  const propsRef = useRef(props)
  const disabledRef = useRef(disabled)
  const activeRef = useRef(active)
  const activateRef = useRef(onActivate)
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLSpanElement>(null)
  const thumbRef = useRef<HTMLSpanElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const burstCanvasRef = useRef<HTMLCanvasElement>(null)
  const motionRef = useRef<EffortMotion | null>(null)
  const fieldRef = useRef<EffortField | null>(null)
  const gestureRef = useRef<Gesture | null>(null)
  const mountedRef = useRef(false)
  const reduced = useReducedMotion(reducedMotion)
  const reducedRef = useRef(reduced)
  const headingId = useId()
  committedRef.current = committedValue
  committedRatioRef.current = committedRatio
  propsRef.current = props
  disabledRef.current = disabled
  activeRef.current = active
  activateRef.current = onActivate
  reducedRef.current = reduced

  const preview = useCallback((ratio: number, immediate = false) => {
    const next = clampEffortRatio(ratio)
    draftRef.current = next
    setDraftRatio(next)
    motionRef.current?.setRatio(next, immediate)
  }, [])

  const releaseCapture = useCallback((gesture: Gesture) => {
    if (gesture.target.hasPointerCapture?.(gesture.id)) gesture.target.releasePointerCapture(gesture.id)
  }, [])

  const cancelGesture = useCallback(() => {
    const gesture = gestureRef.current
    gestureRef.current = null
    if (gesture) releaseCapture(gesture)
    motionRef.current?.setPressed(false)
    preview(committedRatioRef.current, !activeRef.current)
  }, [preview, releaseCapture])

  const commit = useCallback((index: number) => {
    if (!mountedRef.current || disabledRef.current) return
    const current = propsRef.current
    const levels = current.levelValues ?? EFFORT_VALUES
    const next = levels[index]
    if (next === undefined) return
    const wasActive = activeRef.current
    if (!wasActive) activateRef.current?.()
    preview(index / Math.max(1, levels.length - 1))
    if (next === committedRef.current && wasActive) return
    if (current.levelValues) {
      current.onValueChange(next)
    } else {
      const presetValue = EFFORT_VALUES[index]
      if (current.value === undefined) {
        committedRef.current = presetValue
        setLocalValue(presetValue)
      }
      current.onValueChange?.(presetValue)
    }
    rootRef.current?.dispatchEvent(new CustomEvent<{ value: string }>('thinking-change', {
      bubbles: true,
      composed: true,
      detail: { value: next },
    }))
  }, [preview])

  useLayoutEffect(() => {
    const track = trackRef.current
    const thumb = thumbRef.current
    const fill = fillRef.current
    const canvas = canvasRef.current
    if (!track || !thumb || !fill || !canvas) return
    mountedRef.current = true
    const options = { initialRatio: draftRef.current, reducedMotion: reducedRef.current, manyLevels }
    const field = createEffortField({ canvas, burstCanvas: burstCanvasRef.current ?? undefined, ...options })
    field.setEnabled(!disabledRef.current && activeRef.current)
    fieldRef.current = field
    const motion = createEffortMotion({ track, thumb, fill, ...options, onFrame: field.update })
    motionRef.current = motion
    const view = track.ownerDocument.defaultView
    view?.addEventListener('blur', cancelGesture)
    return () => {
      mountedRef.current = false
      const gesture = gestureRef.current
      gestureRef.current = null
      if (gesture) releaseCapture(gesture)
      view?.removeEventListener('blur', cancelGesture)
      motionRef.current = null
      fieldRef.current = null
      motion.destroy()
      field.destroy()
    }
  }, [cancelGesture, releaseCapture, manyLevels])

  // Runs after every render so a parent can reject a controlled commit by keeping
  // the same value. Prop identity does not have to change to restore authority.
  useLayoutEffect(() => {
    if (gestureRef.current && (!active || gestureRef.current.committedValue !== committedValue)) {
      cancelGesture()
    } else if (!gestureRef.current) {
      if (draftRef.current !== committedRatio) preview(committedRatio, !active)
    }
  })

  useLayoutEffect(() => {
    motionRef.current?.setReducedMotion(reduced)
    fieldRef.current?.setReducedMotion(reduced || !active)
    fieldRef.current?.setEnabled(!disabled && active)
  }, [reduced, active, disabled])

  useEffect(() => {
    if (disabled && gestureRef.current) cancelGesture()
  }, [disabled, cancelGesture])

  function ratioAtPointer(clientX: number, offset = 0) {
    const bounds = trackRef.current?.getBoundingClientRect()
    if (!bounds || bounds.width <= 32) return draftRef.current
    return clampEffortRatio((clientX - bounds.left - 16 - offset) / (bounds.width - 32))
  }

  function onPointerDown(event: PointerEvent<HTMLSpanElement>) {
    if (disabled || !event.isPrimary || event.button !== 0 || gestureRef.current) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    if (!activeRef.current) activateRef.current?.()
    const target = event.target as Element
    const onThumb = !!target.closest('[data-effort-semantic-thumb]')
    const bounds = event.currentTarget.getBoundingClientRect()
    const center = bounds.left + 16 + Math.max(0, bounds.width - 32) * draftRef.current
    const offset = onThumb ? event.clientX - center : 0
    gestureRef.current = { id: event.pointerId, committedValue: committedRef.current, offset, originX: event.clientX, moved: false, target }
    motionRef.current?.setPressed(true)
    if (!onThumb) preview(ratioAtPointer(event.clientX))
  }

  function onPointerMove(event: PointerEvent<HTMLSpanElement>) {
    const gesture = gestureRef.current
    if (!gesture || event.pointerId !== gesture.id) return
    if (Math.abs(event.clientX - gesture.originX) > 1) gesture.moved = true
    if (gesture.moved) preview(ratioAtPointer(event.clientX, gesture.offset), true)
  }

  function onPointerUp(event: PointerEvent<HTMLSpanElement>) {
    const gesture = gestureRef.current
    if (!gesture || gesture.id !== event.pointerId) return
    const ratio = gesture.moved ? ratioAtPointer(event.clientX, gesture.offset) : draftRef.current
    gestureRef.current = null
    motionRef.current?.setPressed(false)
    commit(Math.round(ratio * lastIndex))
  }

  function onKeyDown(event: KeyboardEvent<HTMLSpanElement>) {
    if (event.key === 'Escape' && gestureRef.current) {
      event.preventDefault()
      event.stopPropagation()
      cancelGesture()
      return
    }
    const increments: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, PageUp: 1, ArrowLeft: -1, ArrowDown: -1, PageDown: -1 }
    if (!(event.key in increments) && event.key !== 'Home' && event.key !== 'End') return
    event.preventDefault()
    event.stopPropagation()
    if (disabled) return
    if (gestureRef.current) cancelGesture()
    const current = Math.round(draftRef.current * lastIndex)
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? lastIndex : Math.max(0, Math.min(lastIndex, current + increments[event.key]))
    commit(index)
  }

  const minimumHeight = presentation === 'row' ? 32 : 30
  const trackHeight = Number.isFinite(height) ? Math.max(minimumHeight, height) : minimumHeight
  const style = { '--effort-track-height': `${trackHeight}px`, '--effort-row-start-color': draftRatio > .12 ? '#f2f4f8' : undefined, '--effort-row-end-color': draftRatio > .9 ? '#f2f4f8' : undefined } as CSSProperties
  const draftValue = levelValues[Math.round(draftRatio * lastIndex)] ?? committedValue
  const displayLabels: Readonly<Record<string, string>> = labels
  const draftLabel = displayLabels[draftValue] ?? draftValue

  return (
    <div
      ref={rootRef}
      className="effort-slider"
      data-effort-slider
      data-model-levels={props.levelValues ? '' : undefined}
      data-many-levels={manyLevels ? levelValues.length : undefined}
      data-presentation={presentation}
      data-value={active ? draftValue : undefined}
      data-active={active ? "true" : "false"}
      data-committed-value={committedValue}
      data-disabled={disabled ? '' : undefined}
      data-reduced-motion={reduced ? 'true' : 'false'}
      style={style}
      onPointerDown={event => event.stopPropagation()}
      onClick={event => event.stopPropagation()}
    >
      <p className={`effort-slider__heading${showHeading && presentation !== 'row' ? '' : ' effort-slider__heading--hidden'}`} id={headingId}>Reasoning effort</p>
      <Slider.Root
        ref={trackRef}
        className="effort-slider__control"
        data-effort-track
        min={0}
        max={lastIndex}
        step={0.001}
        value={[draftRatio * lastIndex]}
        disabled={disabled}
        dir="ltr"
        onPointerDownCapture={onPointerDown}
        onPointerMoveCapture={onPointerMove}
        onPointerUpCapture={onPointerUp}
        onPointerCancelCapture={event => { if (event.pointerId === gestureRef.current?.id) cancelGesture() }}
        onLostPointerCapture={event => { if (event.pointerId === gestureRef.current?.id) cancelGesture() }}
        onKeyDownCapture={onKeyDown}
        onValueChange={values => { if (!gestureRef.current && values[0] !== undefined) commit(Math.round(values[0])) }}
      >
        <canvas ref={burstCanvasRef} className="effort-slider__burst" data-effort-burst aria-hidden="true" />
        <Slider.Track className="effort-slider__track">
          <span ref={fillRef} className="effort-slider__fill" />
          <canvas ref={canvasRef} className="effort-slider__field" data-effort-field aria-hidden="true" />
          <span className="effort-slider__stops" aria-hidden="true">
            {levelValues.map((item, index) => (
              <span key={item} data-effort-stop={item} data-filled={manyLevels && index / lastIndex < draftRatio ? "" : undefined}
                style={{ left: `${index / lastIndex * 100}%` }} />
            ))}
          </span>
          <span ref={thumbRef} className="effort-slider__thumb" data-effort-visual-thumb aria-hidden="true" />
          {presentation === 'row' && <span className="effort-slider__row-copy" aria-hidden="true"><span data-effort-row-label>Effort</span><span data-effort-current-value>{draftLabel}</span></span>}
        </Slider.Track>
        <Slider.Thumb
          className="effort-slider__semantic-thumb"
          data-effort-semantic-thumb
          data-composer-morph-autofocus={active ? "" : undefined}
          aria-labelledby={headingId}
          aria-disabled={disabled}
          aria-valuetext={active ? draftLabel : "Not selected"}
        />
      </Slider.Root>
      <div className="effort-slider__labels" aria-hidden={presentation === 'row' || undefined}>
        {levelValues.map((item, index) => (
          <button key={item} type="button" tabIndex={-1} disabled={disabled} aria-pressed={active && draftValue === item} onPointerDown={event => event.preventDefault()} onClick={() => commit(index)}>
            {displayLabels[item] ?? item}
          </button>
        ))}
      </div>
    </div>
  )
}

export default EffortSlider
