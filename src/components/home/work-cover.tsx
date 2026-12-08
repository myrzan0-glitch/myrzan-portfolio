import Image from "next/image"

/**
 * Home page covers for the selected case studies: a still mockup of each case's real screens on
 * the device the case uses: phones, or a MacBook for the desktop video consultation. No motion.
 */

export type CoverKind = "bi" | "ozen" | "technodom" | "video"

export function WorkCover({ kind }: { kind: CoverKind }) {
  switch (kind) {
    case "bi":
      return (
        <div className="cover" style={{ background: "#e9e9ec" }}>
          <Image
            src="/work/bi-mobile-search/cover-mockup.webp"
            alt="BI Group home with quick filters for city, price and rooms, on an iPhone"
            fill
            unoptimized
            className="object-cover"
          />
        </div>
      )
    case "ozen":
      return (
        <div className="cover" style={{ background: "#2c2c2e" }}>
          <Image
            src="/work/ozen-telegram-music/cover-mockup.webp"
            alt="Ōzen player in Telegram with the top chart and the Start farming button, on an iPhone"
            fill
            unoptimized
            className="object-cover"
          />
        </div>
      )
    case "technodom":
      return (
        <div className="cover" style={{ background: "#ece7e4" }}>
          <Image
            src="/work/technodom-credit/cover-mockup.webp"
            alt="Technodom offers from every partner bank with approved, calculating and refused statuses, on an Android phone"
            fill
            unoptimized
            className="object-cover"
          />
        </div>
      )
    case "video":
      return (
        <div className="cover" style={{ background: "#ececee" }}>
          <Image
            src="/work/bi-video-consultation/cover-mockup.webp"
            alt="BI Group consultation pop-up with the Video call tab selected, on a MacBook"
            fill
            unoptimized
            className="object-cover"
          />
        </div>
      )
  }
}
