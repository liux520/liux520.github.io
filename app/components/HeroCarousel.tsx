'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import ResponsiveImage from './ResponsiveImage'

const slides = [
  '/background/scu-1.webp', '/background/scu-4.webp', '/background/scu-2.webp', '/background/scu-3.webp',
  '/background/my-1.webp', '/background/my-2.webp', '/background/hyt-1.webp', '/background/hyt-2.webp', '/background/hyt-3.webp',
]

type Incoming = { index: number; token: number; manual: boolean }

export default function HeroCarousel() {
  const rootRef = useRef<HTMLDivElement>(null)
  const mounted = useRef(false)
  const sequence = useRef(0)
  const failed = useRef(new Set<number>())
  const [current, setCurrent] = useState(0)
  const [incoming, setIncoming] = useState<Incoming | null>(null)
  const [currentReady, setCurrentReady] = useState(false)
  const [decoded, setDecoded] = useState(false)
  const [fading, setFading] = useState(false)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [inView, setInView] = useState(false)
  const [desktop, setDesktop] = useState(false)
  const [reduced, setReduced] = useState(true)
  const [saveData, setSaveData] = useState(false)
  const [interactive, setInteractive] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    mounted.current = true
    setInteractive(true)
    const desktopQuery = window.matchMedia('(min-width: 768px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMedia = () => {
      setDesktop(desktopQuery.matches)
      setReduced(motionQuery.matches)
    }
    const updateVisibility = () => setVisible(!document.hidden)
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean }
    }).connection
    setSaveData(Boolean(connection?.saveData))
    updateMedia()
    updateVisibility()
    desktopQuery.addEventListener('change', updateMedia)
    motionQuery.addEventListener('change', updateMedia)
    document.addEventListener('visibilitychange', updateVisibility)
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
    }, { threshold: 0 })
    if (rootRef.current) observer.observe(rootRef.current)

    return () => {
      mounted.current = false
      desktopQuery.removeEventListener('change', updateMedia)
      motionQuery.removeEventListener('change', updateMedia)
      document.removeEventListener('visibilitychange', updateVisibility)
      observer.disconnect()
    }
  }, [])

  // 也处理首张在接管页面前已经命中缓存、完成加载的情况。
  const readyCurrent = useCallback(async (image: HTMLImageElement) => {
    if (!image.complete || image.naturalWidth === 0) return
    try {
      await image.decode()
      if (mounted.current) setCurrentReady(true)
    } catch {
      // 背景失败不阻止姓名、简介或其他内容显示。
    }
  }, [])

  useEffect(() => {
    const image = rootRef.current?.querySelector<HTMLImageElement>('[data-current-image]')
    if (image) void readyCurrent(image)
  }, [current, readyCurrent])

  const failIncoming = useCallback((pending: Incoming) => {
    if (!mounted.current || pending.token !== sequence.current) return
    failed.current.add(pending.index)
    sequence.current += 1
    setIncoming(null)
    setDecoded(false)
    setFading(false)
    setNotice('This background could not load. The current image is retained.')
  }, [])

  const readyIncoming = useCallback(async (image: HTMLImageElement, pending: Incoming) => {
    try {
      await image.decode()
      if (image.naturalWidth === 0) throw new Error('Empty image')
      if (mounted.current && pending.token === sequence.current) setDecoded(true)
    } catch {
      failIncoming(pending)
    }
  }, [failIncoming])

  const requestSlide = useCallback((index: number, manual: boolean) => {
    if (incoming || index === current) return
    setNotice('')
    setDecoded(false)
    setFading(false)
    setIncoming({ index, manual, token: ++sequence.current })
  }, [current, incoming])

  const adjacentIndex = useCallback((direction: number) => {
    for (let offset = 1; offset < slides.length; offset += 1) {
      const index = (current + direction * offset + slides.length) % slides.length
      if (!failed.current.has(index)) return index
    }
    return current
  }, [current])

  const autoAllowed = desktop && !reduced && !saveData && !paused &&
    visible && inView && currentReady

  useEffect(() => {
    if (!autoAllowed || incoming) return
    const timer = window.setTimeout(() => requestSlide(adjacentIndex(1), false), 6000)
    return () => window.clearTimeout(timer)
  }, [autoAllowed, incoming, current, adjacentIndex, requestSlide])

  // 新图命中缓存也走相同的解码/错误处理；超时后不保留悬挂状态。
  useEffect(() => {
    if (!incoming || decoded) return
    const image = rootRef.current?.querySelector<HTMLImageElement>('[data-incoming-image]')
    if (image?.complete) {
      if (image.naturalWidth > 0) void readyIncoming(image, incoming)
      else failIncoming(incoming)
    }
    const timer = window.setTimeout(() => failIncoming(incoming), 15000)
    return () => window.clearTimeout(timer)
  }, [incoming, decoded, readyIncoming, failIncoming])

  useEffect(() => {
    if (!incoming || !decoded) return
    if (!visible || !inView || (!incoming.manual && !autoAllowed)) {
      setFading(false)
      return
    }
    const frame = window.requestAnimationFrame(() => setFading(true))
    const timer = window.setTimeout(() => {
      setCurrent(incoming.index)
      setCurrentReady(true)
      setIncoming(null)
      setDecoded(false)
      setFading(false)
    }, reduced ? 32 : 600)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [incoming, decoded, visible, inView, autoAllowed, reduced])

  return (
    <div ref={rootRef} className="absolute inset-0 bg-slate-950">
      <div aria-hidden="true" className="absolute inset-0">
        <ResponsiveImage
          src={slides[current]}
          alt=""
          kind="hero"
          priority={current === 0}
          loading="eager"
          data-current-image
          className="absolute inset-0 h-full w-full object-cover"
          onLoad={event => { void readyCurrent(event.currentTarget) }}
          onError={() => {
            failed.current.add(current)
            setNotice('The background is unavailable. Other content is ready.')
          }}
        />
        {incoming && (
          <div
            key={incoming.token}
            className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
              fading ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ResponsiveImage
              src={slides[incoming.index]}
              alt=""
              kind="hero"
              loading="eager"
              fetchPriority="low"
              data-incoming-image
              className="absolute inset-0 h-full w-full object-cover"
              onLoad={event => { void readyIncoming(event.currentTarget, incoming) }}
              onError={() => failIncoming(incoming)}
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-primary-950/75 to-slate-950/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(30,27,75,0.4)_100%)]" />
      </div>

      {interactive && (
        <div
          className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-slate-950/50 px-3 py-2 text-white"
          role="group"
          aria-label="Background images"
        >
          <button type="button" disabled={Boolean(incoming)}
            onClick={() => requestSlide(adjacentIndex(-1), true)}
            className="px-2 py-1 disabled:opacity-40" aria-label="Previous background">‹</button>
          {slides.map((id, index) => (
            <button key={id} type="button" disabled={Boolean(incoming)}
              onClick={() => requestSlide(index, true)}
              aria-label={`Background ${index + 1}`}
              aria-current={index === current ? 'true' : undefined}
              className={`h-6 w-3 rounded-full text-xs ${index === current ? 'text-white' : 'text-white/40'}`}
            >•</button>
          ))}
          <button type="button" disabled={Boolean(incoming)}
            onClick={() => requestSlide(adjacentIndex(1), true)}
            className="px-2 py-1 disabled:opacity-40" aria-label="Next background">›</button>
          {desktop && !reduced && !saveData && (
            <button type="button" onClick={() => setPaused(value => !value)}
              aria-pressed={paused} className="ml-1 px-2 py-1 text-xs">
              {paused ? 'Resume' : 'Pause'}
            </button>
          )}
        </div>
      )}
      <p role="status" className="sr-only">{notice}</p>
    </div>
  )
}
