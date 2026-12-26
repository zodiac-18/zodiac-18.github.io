import { useEffect, useRef } from 'react'

// Hero専用の音声波形。ゆっくり呼吸する程度に動き、画面外・reduced-motionでは静止する。
export default function Waveform() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let visible = true
    let start = performance.now()

    const draw = (now) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (canvas.width !== w * dpr) { canvas.width = w * dpr; canvas.height = h * dpr }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const t = reduced ? 1.2 : (now - start) / 1000
      // 最初の数秒だけ少し大きく、その後は静かな呼吸に落ち着く
      const settle = reduced ? 0 : Math.exp(-t / 2.5)
      const amp = h * (0.16 + 0.22 * settle)
      const bars = Math.floor(w / 7)
      const dark = document.documentElement.getAttribute('data-theme') === 'dark'
      ctx.fillStyle = dark ? 'rgba(120,180,255,0.55)' : 'rgba(0,102,204,0.45)'
      for (let i = 0; i < bars; i++) {
        const x = i / bars
        const envelope = Math.sin(x * Math.PI) ** 1.5
        const v = Math.sin(x * 22 + t * 0.9) * 0.55
          + Math.sin(x * 47 - t * 0.6) * 0.3
          + Math.sin(x * 9 + t * 0.35) * 0.45
        const bh = Math.max(2, Math.abs(v) * amp * envelope * 2)
        ctx.beginPath()
        ctx.roundRect(i * 7 + 1, (h - bh) / 2, 3, bh, 2)
        ctx.fill()
      }
    }

    const loop = (now) => { draw(now); if (visible && !reduced) raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)

    const io = new IntersectionObserver(([e]) => {
      const was = visible
      visible = e.isIntersecting
      if (visible && !was && !reduced) { start = performance.now() - 4000; raf = requestAnimationFrame(loop) }
      if (!visible) cancelAnimationFrame(raf)
    })
    io.observe(canvas)
    const onResize = () => draw(performance.now())
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', onResize) }
  }, [])

  return <canvas ref={ref} className="hero-wave" aria-hidden="true" />
}
