'use client'

import Script from 'next/script'

export default function VisitCounter() {
  return (
    <>
      <Script
        id="busuanzi-counter"
        src="https://cdn.busuanzi.cc/busuanzi/3.6.9/busuanzi.min.js"
        strategy="lazyOnload"
      />
      <span className="block">
        本站总访问量<span id="busuanzi_site_pv">—</span>次
      </span>
    </>
  )
}
