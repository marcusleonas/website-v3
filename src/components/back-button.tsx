'use client'

import { useRouter } from 'next/navigation'
import React from 'react'

export function BackButton({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const router = useRouter()

  return (
    <button
      onClick={() => {
        router.back()
        router.refresh()
      }}
      className={className}
    >
      {children}
    </button>
  )
}
