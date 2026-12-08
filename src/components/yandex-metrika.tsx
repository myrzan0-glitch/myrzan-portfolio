"use client"

import * as React from "react"
import Script from "next/script"
import { usePathname } from "next/navigation"

const COUNTER_ID = 114954067

declare global {
  interface Window {
    ym?: (id: number, method: string, ...args: unknown[]) => void
  }
}

/**
 * Yandex Metrika counter, as Yandex's snippet gives it. Next.js changes pages without a reload,
 * so after the first page (which `init` counts) each new path is sent as a hit of its own, with
 * the page it came from as the referrer.
 */
export function YandexMetrika() {
  const pathname = usePathname()
  const previous = React.useRef<string | null>(null)

  React.useEffect(() => {
    const url = window.location.href
    if (previous.current !== null && previous.current !== url) {
      window.ym?.(COUNTER_ID, "hit", url, { referer: previous.current, title: document.title })
    }
    previous.current = url
  }, [pathname])

  return (
    <>
      <Script id="yandex-metrika" strategy="afterInteractive">
        {`
          (function(m,e,t,r,i,k,a){
              m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
          })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${COUNTER_ID}', 'ym');

          ym(${COUNTER_ID}, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
        `}
      </Script>
      <noscript>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://mc.yandex.ru/watch/${COUNTER_ID}`} style={{ position: "absolute", left: "-9999px" }} alt="" />
        </div>
      </noscript>
    </>
  )
}
