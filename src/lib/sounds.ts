// ─── Web Audio API Sound Effects (Zero External Asset Overhead) ──────────────

class SoundEffectsManager {
  private ctx: AudioContext | null = null
  private enabled: boolean = true

  private getOrCreateContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    return this.ctx
  }

  // Runs synthesis only when AudioContext is unlocked; drops stale pre-gesture sounds (>250ms)
  private withRunningContext(fn: (ctx: AudioContext) => void) {
    if (!this.enabled) return
    const ctx = this.getOrCreateContext()
    if (!ctx) return

    if (ctx.state === 'running') {
      fn(ctx)
      return
    }

    const requestedAt = Date.now()
    ctx
      .resume()
      .then(() => {
        if (ctx.state === 'running' && this.enabled && Date.now() - requestedAt < 250) {
          fn(ctx)
        }
      })
      .catch(() => {
        // Autoplay blocked until user gesture — fail silently
      })
  }

  public isBlocked(): boolean {
    if (typeof window === 'undefined') return false
    const ctx = this.getOrCreateContext()
    return !ctx || ctx.state !== 'running'
  }

  public async unlock(): Promise<boolean> {
    const ctx = this.getOrCreateContext()
    if (!ctx) return false
    if (ctx.state === 'running') return true
    try {
      await ctx.resume()
      return (ctx.state as AudioContextState) === 'running'
    } catch {
      return false
    }
  }

  public toggleSound(): boolean {
    this.enabled = !this.enabled
    if (this.enabled) {
      this.playTap()
    }
    return this.enabled
  }

  public setEnabled(enabled: boolean) {
    this.enabled = enabled
  }

  public isEnabled(): boolean {
    return this.enabled
  }

  // Gentle subtle tactile pop when tapping an app icon
  public playTap() {
    this.withRunningContext((ctx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      const now = ctx.currentTime
      osc.frequency.setValueAtTime(600, now)
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.05)

      gain.gain.setValueAtTime(0.08, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.05)
    })
  }

  // Soft slide / whoosh frequency when an app opens
  public playOpen() {
    this.withRunningContext((ctx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'triangle'
      const now = ctx.currentTime
      osc.frequency.setValueAtTime(340, now)
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.12)

      gain.gain.setValueAtTime(0.06, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.12)
    })
  }

  // Soft return click sound
  public playBack() {
    this.withRunningContext((ctx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      const now = ctx.currentTime
      osc.frequency.setValueAtTime(520, now)
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.08)

      gain.gain.setValueAtTime(0.07, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.08)
    })
  }

  // Heavy mechanical click for monitor power button
  public playPowerClick() {
    this.withRunningContext((ctx) => {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'square'
      osc.frequency.setValueAtTime(140, now)
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.06)

      gain.gain.setValueAtTime(0.12, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.06)
    })
  }

  // Subtle retro 8-bit progress tick during boot sequence (only when AudioContext is active)
  public playBootTick(step: number, total: number) {
    if (!this.enabled) return
    const ctx = this.getOrCreateContext()
    if (!ctx || ctx.state !== 'running') return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    const ratio = total > 0 ? step / total : 0
    osc.type = 'square'
    osc.frequency.setValueAtTime(280 + ratio * 360, now)

    gain.gain.setValueAtTime(0.025, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.04)
  }

  // CRT Television turn-on sound / high-frequency degauss chime
  public playCrtOn() {
    this.withRunningContext((ctx) => {
      const now = ctx.currentTime

      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(120, now)
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.35)
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.7)

      gain.gain.setValueAtTime(0.01, now)
      gain.gain.linearRampToValueAtTime(0.08, now + 0.25)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.8)
    })
  }
}

export const sounds = new SoundEffectsManager()
