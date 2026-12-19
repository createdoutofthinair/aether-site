import { useEffect, useRef, useState } from 'react'
import { AudioLines, VolumeX } from 'lucide-react'

// Slowly modulated, quiet open fifths. Nothing plays until explicitly enabled.
function atmosphere() {
  const context = new AudioContext()
  const master = context.createGain()
  master.gain.value = 0
  master.connect(context.destination)
  ;[110, 164.81, 220.24, 329.63, 493.88].forEach((frequency, i) => {
    const voice = context.createOscillator()
    const modulator = context.createOscillator()
    const depth = context.createGain()
    const level = context.createGain()
    voice.frequency.value = frequency
    level.gain.value = 0.024 / (1 + i)
    modulator.frequency.value = 0.042 + i * 0.008
    depth.gain.value = level.gain.value * 0.82
    modulator.connect(depth).connect(level.gain)
    voice.connect(level).connect(master)
    voice.start()
    modulator.start()
  })
  return { context, master }
}

export function Sound() {
  const synth = useRef<ReturnType<typeof atmosphere> | null>(null)
  const [enabled, setEnabled] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const sound = synth.current
    if (!sound) return
    const { context, master } = sound
    let timeout: number
    function update() {
      clearTimeout(timeout)
      const playing = enabled && !document.hidden
      if (playing) void context.resume()
      master.gain.setTargetAtTime(playing ? 1 : 0, context.currentTime, playing ? .75 : .09)
      if (!playing) timeout = window.setTimeout(() => void context.suspend(), 500)
    }
    update()
    document.addEventListener('visibilitychange', update)
    return () => {
      clearTimeout(timeout)
      document.removeEventListener('visibilitychange', update)
    }
  }, [enabled])
  useEffect(() => () => { void synth.current?.context.close() }, [])
  if (!window.AudioContext || failed) return null
  return <button className="icon" aria-label="Ambient sound" title={enabled ? 'Mute ambience' : 'Enable ambience'}
    aria-pressed={enabled} onClick={() => {
      try {
        synth.current ??= atmosphere()
        setEnabled(!enabled)
      } catch {
        setFailed(true)
      }
    }}>
    {enabled ? <AudioLines/> : <VolumeX/>}
  </button>
}
