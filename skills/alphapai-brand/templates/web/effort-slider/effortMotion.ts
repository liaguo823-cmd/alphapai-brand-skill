import { gsap } from 'gsap'

export type ThinkingEffort = 'simple' | 'medium' | 'deep'

export const EFFORT_VALUES: readonly ThinkingEffort[] = ['simple', 'medium', 'deep']
export const DEFAULT_PRESET_EFFORT = 'deep' as const
export const EFFORT_LABELS = { simple: 'Lite', medium: 'Ultra', deep: 'Frontier' } as const satisfies Record<ThinkingEffort, string>

export function clampEffortRatio(ratio: number): number {
  return Number.isFinite(ratio) ? Math.min(1, Math.max(0, ratio)) : 0.5
}

export function effortRatio(value: ThinkingEffort): number {
  return EFFORT_VALUES.indexOf(value) / 2
}

export function effortFromRatio(ratio: number): ThinkingEffort {
  return EFFORT_VALUES[Math.round(clampEffortRatio(ratio) * 2)]
}

export function getEffortGeometry(width: number, ratio: number) {
  const safeWidth = Math.max(0, width)
  const minimumFill = Math.min(32, safeWidth)
  const thumbX = Math.max(0, safeWidth - 32) * clampEffortRatio(ratio)
  return { thumbX, fillWidth: minimumFill + thumbX }
}

export function advanceEffortPhase(phase: number, ratio: number, velocity: number, dt: number): number {
  const intensity = clampEffortRatio(ratio)
  const speed = 0.11 + intensity * intensity * 0.75 + Math.min(3.5, Math.abs(velocity)) * 0.32
  return phase + speed * Math.max(0, dt)
}

/** Exact underdamped spring step: changing its target keeps position and velocity continuous. */
export function stepEffortSpring(position: number, velocity: number, target: number, dt: number, stiffness = 400, damping = 23) {
  if (dt <= 0) return { position, velocity }
  const decay = damping / 2
  const frequency = Math.sqrt(Math.max(0.000001, stiffness - decay * decay))
  const offset = position - target
  const coefficient = (velocity + decay * offset) / frequency
  const envelope = Math.exp(-decay * dt)
  const cosine = Math.cos(frequency * dt)
  const sine = Math.sin(frequency * dt)
  const displacement = envelope * (offset * cosine + coefficient * sine)
  const nextVelocity = envelope * (-decay * (offset * cosine + coefficient * sine) + frequency * (-offset * sine + coefficient * cosine))
  return { position: target + displacement, velocity: nextVelocity }
}

const fract = (value: number) => value - Math.floor(value)
export const effortHash = (value: number) => fract(Math.sin(value * 127.1 + 311.7) * 43758.5453)

/** Reference color progression follows the visible position, including during reversals. */
function effortHsl(hue: number, saturation: number, lightness: number): number[] {
  const h = ((hue % 360) + 360) % 360 / 60
  const s = saturation / 100
  const l = lightness / 100
  const chroma = (1 - Math.abs(2 * l - 1)) * s
  const x = chroma * (1 - Math.abs(h % 2 - 1))
  const offset = l - chroma / 2
  const channels = h < 1 ? [chroma, x, 0] : h < 2 ? [x, chroma, 0] : h < 3 ? [0, chroma, x]
    : h < 4 ? [0, x, chroma] : h < 5 ? [x, 0, chroma] : [chroma, 0, x]
  return channels.map(channel => Math.round((channel + offset) * 255))
}

export function getEffortColorStrength(ratio: number): number {
  const progress = clampEffortRatio(ratio) * 2
  const t = Math.min(1, progress)
  return t * t * (3 - 2 * t)
}

export function getEffortPalette(ratio: number, manyLevels = false): number[][] {
  const hue = 210 + clampEffortRatio(ratio) ** 2 * 8
  const strength = manyLevels ? Math.sqrt(getEffortColorStrength(ratio)) : getEffortColorStrength(ratio)
  const gray = [229, 231, 235]
  const colors = manyLevels
    ? [[27, 57, 106], effortHsl(hue, 48, 52), effortHsl(hue, 68, 69), effortHsl(hue + 3, 80, 74)]
    : [[35, 48, 66], effortHsl(hue - 12, 38, 47), effortHsl(hue, 66, 72), effortHsl(hue + 3, 78, 72)]
  return colors.map(stop => stop.map((channel, index) => Math.round(gray[index] + (channel - gray[index]) * strength)))
}

export function getEffortGradient(ratio: number, manyLevels = false): string {
  const offsets = [0, 28, 65, 100]
  const color = `linear-gradient(90deg, ${getEffortPalette(ratio, manyLevels).map((stop, index) => `rgb(${stop.join(', ')}) ${offsets[index]}%`).join(', ')})`
  if (manyLevels) return color
  const shade = .8 * getEffortColorStrength(ratio)
  return `linear-gradient(90deg, rgba(36, 39, 44, ${shade}) 0%, rgba(36, 39, 44, 0) 45%), ${color}`
}

export interface EffortField {
  update: (ratio: number, velocity: number) => void
  setReducedMotion: (reduced: boolean) => void
  setEnabled: (enabled: boolean) => void
  destroy: () => void
}

interface FieldOptions {
  canvas: HTMLCanvasElement
  burstCanvas?: HTMLCanvasElement
  initialRatio?: number
  manyLevels?: boolean
  reducedMotion?: boolean
}

const effortFieldStrength = (ratio: number, manyLevels: boolean) =>
  manyLevels ? getEffortColorStrength(ratio) : ratio >= 0.5 ? 1 : 0

/** Ultra keeps its light gradient; Frontier deepens into a blue pixel galaxy. */
export function createEffortField({ canvas, burstCanvas, initialRatio = 0.5, manyLevels = false, reducedMotion = false }: FieldOptions): EffortField {
  const context = canvas.getContext('2d')
  if (!context) return { update() {}, setReducedMotion() {}, setEnabled() {}, destroy() {} }
  const burstContext = burstCanvas?.getContext('2d') ?? null
  const document = canvas.ownerDocument
  const view = document.defaultView
  const control = canvas.parentElement
  let ratio = clampEffortRatio(initialRatio)
  let velocity = 0
  let phase = 0
  let width = 0
  let height = 0
  let scale = 1
  let reduced = reducedMotion
  let enabled = true
  let intersecting = true
  let dirty = true
  let destroyed = false
  let subscribed = false
  let frontier = effortFieldStrength(ratio, manyLevels)
  let frontierVelocity = 0
  let frontierTarget = frontier

  const canDraw = () => !destroyed && !document.hidden && intersecting && width > 0 && height > 0
    && !canvas.parentElement?.closest('[aria-hidden="true"], [inert]')
    && (canvas.checkVisibility ? canvas.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : Boolean(canvas.getClientRects().length))

  function clear() {
    context!.setTransform(1, 0, 0, 1, 0, 0)
    context!.clearRect(0, 0, canvas.width, canvas.height)
    if (burstContext && burstCanvas) {
      burstContext.setTransform(1, 0, 0, 1, 0, 0)
      burstContext.clearRect(0, 0, burstCanvas.width, burstCanvas.height)
    }
  }

  function readThemeBlue(): number[] {
    const color = view?.getComputedStyle?.(canvas).getPropertyValue('--theme-blue-100').trim() ?? ''
    const hex = /^#([\da-f]{6})$/i.exec(color)
    if (hex) return [0, 2, 4].map(offset => Number.parseInt(hex[1].slice(offset, offset + 2), 16))
    const rgb = /^rgba?\(\s*([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(color)
    return rgb ? rgb.slice(1, 4).map(channel => Math.max(0, Math.min(255, Number(channel)))) : [49, 95, 158]
  }

  function mixColor(from: readonly number[], to: readonly number[], amount: number): number[] {
    return from.map((channel, index) => Math.round(channel + (to[index] - channel) * amount))
  }

  function drawPixelStars(fillWidth: number, opacity: number, blue: readonly number[]) {
    const colors = [0.08, 0.3, 0.52, 0.74, 0.9].map(amount => `rgb(${mixColor(blue, [255, 255, 255], amount).join(', ')})`)
    const intensity = Math.max(0, (ratio - 0.5) * 2)
    const sizeScale = manyLevels ? 0.55 + 0.45 * intensity ** 2 : 1
    const columns = Math.max(1, Math.floor(fillWidth / 4))
    const rows = Math.max(1, Math.floor(height / 4))
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const index = row * columns + column
        const seed = effortHash(index + 7)
        const edge = (column + 0.5) / columns
        const density = Math.min(0.99, 0.14 + 0.8 * edge ** 1.4 + intensity * 0.05 * (0.4 + 0.6 * edge))
        if (seed > density) continue
        const x = (column + 0.5) * fillWidth / columns + (effortHash(index + 31) - 0.5) * 0.7
        const y = (row + 0.5) * height / rows + (effortHash(index + 47) - 0.5) * 0.6
        const twinkle = 0.3 + 0.7 * Math.sin(phase * (1.8 + seed * 3) + index * 1.618) ** 2
        const alpha = Math.min(1, opacity * (0.2 + 0.8 * edge) * twinkle * (1 + intensity * 0.18))
        const size = (seed > 0.55 ? 3.15 + edge * 0.55 : 1.1 + seed * 1.45 + edge * 0.35) * sizeScale
        const color = colors[Math.min(colors.length - 1, Math.floor(effortHash(index + 211) * colors.length))]
        const edgeRoom = 2 * Math.min(x, fillWidth - x, y, height - y)
        // Three small square layers keep the icy glow local, including at the fill edge.
        for (const [spread, glow] of [[3, 0.08], [1.8, 0.2], [1, 1]]) {
          const side = Math.min(size * spread, edgeRoom)
          context!.globalAlpha = alpha * glow
          context!.fillStyle = color
          context!.beginPath()
          context!.roundRect(x - side / 2, y - side / 2, side, side, Math.min(0.55, side * 0.22))
          context!.fill()
        }
      }
    }
  }

  function draw() {
    if (destroyed) return
    clear()
    const g = Math.min(1, Math.max(0, frontier))
    const depthProgress = Math.max(0, (ratio - 0.5) * 2)
    const depth = depthProgress * depthProgress * (3 - 2 * depthProgress)
    control?.style.setProperty('--effort-pixel-opacity', String(g * depth))
    if (!canDraw() || g < 0.0001) { dirty = false; return }
    context!.setTransform(scale, 0, 0, scale, 0, 0)
    const fillWidth = getEffortGeometry(width, ratio).fillWidth
    context!.save()
    context!.beginPath()
    context!.roundRect(0, 0, fillWidth, height, Math.min(fillWidth, height) / 2)
    context!.clip()
    const blue = readThemeBlue()
    if (depth > 0) {
      const background = context!.createLinearGradient(0, 0, fillWidth, 0)
      for (const [stop, amount] of [[0, 0.12], [0.5, 0.24], [1, 0.42]]) {
        background.addColorStop(stop, `rgb(${mixColor([0, 0, 0], blue, amount).join(', ')})`)
      }
      context!.globalAlpha = g * depth
      context!.fillStyle = background
      context!.fillRect(0, 0, fillWidth, height)
    }
    const sparkle = manyLevels ? 0.18 + 0.82 * depth ** 2 : 0.12 + 0.88 * depth
    drawPixelStars(fillWidth, g * sparkle, blue)
    context!.restore()
    context!.globalAlpha = 1
    dirty = false
  }

  function removeTicker() {
    if (!subscribed) return
    gsap.ticker.remove(tick)
    subscribed = false
  }

  function reconcile() {
    if (!canDraw() || !enabled) { removeTicker(); if (!enabled && dirty && canDraw()) draw(); return }
    const active = !reduced && (frontierTarget > 0 || Math.abs(frontier - frontierTarget) >= 0.0001 || Math.abs(frontierVelocity) >= 0.002)
    if (active && !subscribed) { gsap.ticker.add(tick); subscribed = true }
    if (!active) { removeTicker(); if (dirty) draw() }
  }

  function resize() {
    if (destroyed) return
    const bounds = canvas.getBoundingClientRect()
    width = bounds.width
    height = bounds.height
    scale = Math.min(2, view?.devicePixelRatio || 1)
    const backingWidth = Math.round(width * scale)
    const backingHeight = Math.round(height * scale)
    if (canvas.width !== backingWidth) canvas.width = backingWidth
    if (canvas.height !== backingHeight) canvas.height = backingHeight
    if (burstCanvas) {
      const burstBounds = burstCanvas.getBoundingClientRect()
      burstCanvas.width = Math.round(burstBounds.width * scale)
      burstCanvas.height = Math.round(burstBounds.height * scale)
    }
    dirty = true
    draw()
    reconcile()
  }

  function tick(_time: number, deltaMs: number) {
    if (!canDraw()) { removeTicker(); return }
    const dt = Math.max(0, Math.min(0.032, deltaMs / 1000))
    phase = advanceEffortPhase(phase, ratio, velocity, dt)
    const next = stepEffortSpring(frontier, frontierVelocity, frontierTarget, dt, 190, 25)
    frontier = next.position
    frontierVelocity = next.velocity
    if (Math.abs(frontier - frontierTarget) < 0.0001 && Math.abs(frontierVelocity) < 0.002) {
      frontier = frontierTarget
      frontierVelocity = 0
    }
    dirty = true
    draw()
    reconcile()
  }

  const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
  const intersectionObserver = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(entries => {
    intersecting = entries[0]?.isIntersecting ?? true
    dirty = true
    reconcile()
  }) : null
  resizeObserver?.observe(canvas)
  if (burstCanvas) resizeObserver?.observe(burstCanvas)
  intersectionObserver?.observe(canvas)
  if (!resizeObserver) view?.addEventListener('resize', resize)
  const onVisibilityChange = () => { dirty = true; reconcile() }
  document.addEventListener('visibilitychange', onVisibilityChange)
  resize()

  return {
    update(nextRatio, nextVelocity) {
      if (destroyed) return
      const next = clampEffortRatio(nextRatio)
      const target = effortFieldStrength(next, manyLevels)
      frontierTarget = target
      if (ratio !== next || velocity !== nextVelocity) dirty = true
      ratio = next
      velocity = Number.isFinite(nextVelocity) ? Math.max(-3.5, Math.min(3.5, nextVelocity)) : 0
      if (reduced) { frontier = target; frontierVelocity = 0 }
      if (dirty && canDraw()) draw()
      reconcile()
    },
    setReducedMotion(next) {
      if (destroyed) return
      reduced = next
      frontier = frontierTarget
      frontierVelocity = 0
      dirty = true
      draw()
      reconcile()
    },
    setEnabled(next) {
      if (destroyed) return
      enabled = next
      dirty = true
      draw()
      reconcile()
    },
    destroy() {
      if (destroyed) return
      destroyed = true
      removeTicker()
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
      view?.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      control?.style.removeProperty('--effort-pixel-opacity')
      clear()
    },
  }
}

export interface EffortMotion {
  setRatio: (ratio: number, immediate?: boolean) => void
  setPressed: (pressed: boolean) => void
  setReducedMotion: (reduced: boolean) => void
  destroy: () => void
}

interface MotionOptions {
  track: HTMLElement
  thumb: HTMLElement
  fill: HTMLElement
  initialRatio?: number
  manyLevels?: boolean
  reducedMotion?: boolean
  onFrame?: (ratio: number, velocity: number) => void
}

/** Animates data models, leaving Radix's own accessible thumb transforms untouched. */
export function createEffortMotion({ track, thumb, fill, initialRatio = 0.5, manyLevels = false, reducedMotion = false, onFrame }: MotionOptions): EffortMotion {
  const state = { ratio: clampEffortRatio(initialRatio), press: 1 }
  let targetRatio = state.ratio
  let reduced = reducedMotion
  let destroyed = false
  const slider = track.closest<HTMLElement>('[data-effort-slider]')
  let width = track.clientWidth
  let previousRatio = state.ratio
  let previousPress = state.press
  let deformation = 0
  let deformationVelocity = 0
  let previousDeformation = 0
  const deformationState = { value: 0 }
  const followDeformation = gsap.quickTo(deformationState, 'value', { duration: 0.09, ease: 'power2.out' })
  let stopElapsed = 0
  let wasMoving = false
  let hiddenSinceLastFrame = false
  let ratioTween: gsap.core.Tween | undefined
  let pressTween: gsap.core.Tween | undefined

  function render(velocity = 0) {
    const { thumbX, fillWidth } = getEffortGeometry(width, state.ratio)
    const stretch = Math.min(0.46, Math.abs(deformation))
    thumb.style.transform = `translate3d(${thumbX}px, 0, 0) scale(${state.press * (1 + stretch * 0.60)}, ${state.press * (1 - stretch * 0.38)}) skewX(${deformation * -8}deg)`
    fill.style.width = `${fillWidth}px`
    fill.style.background = getEffortGradient(state.ratio, manyLevels)
    // The canvas already blends navy over blue. A second fade exposes the gray track between tiers.
    fill.style.opacity = manyLevels ? '1' : 'calc(1 - var(--effort-pixel-opacity, 0))'
    const hue = String(210 + state.ratio * state.ratio * 8)
    track.style.setProperty('--effort-hue', hue)
    slider?.style.setProperty('--effort-hue', hue)
    slider?.style.setProperty('--effort-color-strength', `${getEffortColorStrength(state.ratio) * 100}%`)
    track.style.setProperty('--effort-ratio', String(state.ratio))
    onFrame?.(state.ratio, velocity)
  }

  function tick(_time: number, deltaMs: number) {
    if (destroyed || reduced) return
    if (track.ownerDocument.hidden || track.closest('[aria-hidden="true"], [inert]')) {
      hiddenSinceLastFrame = true
      return
    }
    if (hiddenSinceLastFrame) {
      hiddenSinceLastFrame = false
      previousRatio = state.ratio
      previousPress = state.press
      followDeformation.tween.pause()
      deformation = 0
      deformationVelocity = 0
      previousDeformation = 0
      deformationState.value = 0
      wasMoving = false
      render()
      return
    }
    if (state.ratio === previousRatio && state.press === previousPress && deformation === 0 && deformationVelocity === 0 && !wasMoving && !ratioTween?.isActive() && !pressTween?.isActive()) return
    const dt = Math.max(0.001, Math.min(0.05, deltaMs / 1000))
    const velocity = Math.max(-3.5, Math.min(3.5, (state.ratio - previousRatio) / dt))
    previousRatio = state.ratio
    previousPress = state.press
    const moving = Math.abs(velocity) > 0.008
    const currentDeformation = deformationState.value
    const sampledDeformationVelocity = (currentDeformation - previousDeformation) / dt
    if (moving) {
      stopElapsed = 0
      // Retarget from the currently rendered value; reversing never jumps shape.
      const target = velocity / 3.5 * 0.46
      deformation = currentDeformation
      deformationVelocity = sampledDeformationVelocity
      followDeformation(target, currentDeformation)
    } else {
      if (wasMoving) {
        stopElapsed = 0
        followDeformation.tween.pause()
        deformation = currentDeformation
        deformationVelocity = sampledDeformationVelocity
      }
      stopElapsed += dt
      const next = stepEffortSpring(deformation, deformationVelocity, 0, dt)
      deformation = next.position
      deformationVelocity = next.velocity
      if (stopElapsed >= 0.72) { deformation = 0; deformationVelocity = 0 }
      deformationState.value = deformation
    }
    deformation = Math.max(-0.46, Math.min(0.46, deformation))
    previousDeformation = deformation
    wasMoving = moving
    render(velocity)
  }

  const resize = () => { width = track.clientWidth; render() }
  const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
  const view = track.ownerDocument.defaultView
  resizeObserver?.observe(track)
  if (!resizeObserver) view?.addEventListener('resize', resize)
  render()
  gsap.ticker.add(tick)

  return {
    setRatio(nextRatio, immediate = false) {
      const next = clampEffortRatio(nextRatio)
      if (!immediate && next === targetRatio) return
      targetRatio = next
      ratioTween?.kill()
      if (reduced || immediate) {
        state.ratio = next
        if (reduced) previousRatio = next
        render()
      } else {
        ratioTween = gsap.to(state, { ratio: next, duration: 0.5, ease: 'power3.out', overwrite: 'auto' })
      }
    },
    setPressed(pressed) {
      pressTween?.kill()
      if (reduced) { state.press = 1; render(); return }
      pressTween = gsap.to(state, { press: pressed ? 0.96 : 1, duration: pressed ? 0.08 : 0.32, ease: pressed ? 'power2.out' : 'power3.out', overwrite: 'auto' })
    },
    setReducedMotion(next) {
      if (next === reduced) return
      reduced = next
      ratioTween?.kill()
      pressTween?.kill()
      state.ratio = targetRatio
      previousRatio = targetRatio
      state.press = 1
      followDeformation.tween.pause()
      deformation = 0
      deformationVelocity = 0
      previousDeformation = 0
      deformationState.value = 0
      render()
    },
    destroy() {
      if (destroyed) return
      destroyed = true
      ratioTween?.kill()
      pressTween?.kill()
      followDeformation.tween.kill()
      gsap.ticker.remove(tick)
      resizeObserver?.disconnect()
      view?.removeEventListener('resize', resize)
    },
  }
}
