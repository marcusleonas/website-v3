// components/SingleImageLightbox.tsx
'use client'

import { useState, useCallback, useEffect } from 'react'

interface SingleImageLightboxProps {
  src: string
  alt?: string
  trigger?: React.ReactNode
  triggerClassName?: string
}

export default function SingleImageLightbox({
  src,
  alt = '',
  trigger,
  triggerClassName = '',
}: SingleImageLightboxProps) {
  const [open, setOpen] = useState(false)

  const openLightbox = useCallback(() => {
    setOpen(true)
  }, [])
  const closeLightbox = useCallback(() => {
    setOpen(false)
  }, [])

  // close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        closeLightbox()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, closeLightbox])

  return (
    <>
      {/* Trigger for opening the lightbox */}
      {trigger ? (
        <div className={triggerClassName} onClick={openLightbox}>
          {trigger}
        </div>
      ) : null}

      {/* Lightbox modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={closeLightbox}
        >
          {/* Close button positioned relative to overlay (top-right of viewport) */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-50 text-black text-3xl font-bold bg-white p-1 rounded hover:bg-neutral-200 w-10 h-10 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close image lightbox"
          >
            ×
          </button>

          <div className="relative max-w-full max-h-full" onClick={(e) => e.stopPropagation()}>
            <img src={src} alt={alt} className="max-w-full max-h-[90vh] object-contain rounded" />
          </div>
        </div>
      )}
    </>
  )
}
