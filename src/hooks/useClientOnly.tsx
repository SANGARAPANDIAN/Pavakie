'use client'

import { useState, useEffect } from 'react'

/**
 * Hook to prevent hydration mismatches by ensuring components 
 * only render client-specific content after hydration
 */
export function useClientOnly() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return isClient
}

/**
 * Component wrapper that prevents hydration mismatches
 * by rendering fallback content during SSR
 */
interface ClientOnlyProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function ClientOnly({ children, fallback = null }: ClientOnlyProps) {
  const isClient = useClientOnly()
  
  if (!isClient) {
    return <>{fallback}</>
  }
  
  return <>{children}</>
}
