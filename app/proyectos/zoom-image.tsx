'use client'

import Image from 'next/image'
import { useState } from 'react'

export function ZoomImage({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(false)

  const close = () => {
    setOpen(false)
    setZoom(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative block h-full w-full cursor-zoom-in"
        aria-label="Ampliar imagen"
      >
        <Image src={src} alt={alt} fill priority sizes="100vw" className="object-contain p-6 md:p-10" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 overflow-auto bg-black/90" onClick={close}>
          <div className="flex min-h-full min-w-full">
            <img
              src={src}
              alt={alt}
              onClick={(e) => {
                e.stopPropagation()
                setZoom(!zoom)
              }}
              className={
                zoom
                  ? 'm-auto w-[200vw] max-w-none cursor-zoom-out'
                  : 'm-auto max-h-screen max-w-full cursor-zoom-in object-contain'
              }
            />
          </div>
        </div>
      )}
    </>
  )
}
