'use client'

import * as FancyButton from '@/components/common/fancy-button'
import { Link } from '@/lib/navigation'
import { usePathname } from '@/lib/navigation'
import { cn } from '@/lib/styling'
import { useEffect, useState } from 'react'
import type * as React from 'react'

function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return prefersReducedMotion
}

interface NavigationDockProps {
  items: Array<{
    name: string
    href: string
    icon: React.ComponentType<{ className?: string }>
    isActive: boolean
  }>
  className?: string
}

export function NavigationDock({ items, className }: NavigationDockProps) {
  const prefersReducedMotion = useReducedMotion()
  const currentPathname = usePathname()

  const handleLinkClick = (
    href: string,
    isActive: boolean,
    event: React.MouseEvent
  ) => {
    if (isActive || currentPathname === href) {
      event.preventDefault()
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="mx-2 flex max-w-full items-center relative">
      <div
        className={cn('mx-auto flex gap-1 relative', className)}
        role="toolbar"
        aria-label="Navigation dock"
      >
        {items.map((item) => {
          const Icon = item.icon
          const isActive = item.isActive

          return (
            <div
              key={item.href}
              className={cn(
                'relative flex items-center justify-center h-11 rounded-full group flex-shrink-0',
                prefersReducedMotion
                  ? 'transition-none'
                  : 'transition-all duration-500 ease-out',
                'min-w-11'
              )}
            >
              <FancyButton.Root
                size="sm"
                asChild={true}
                variant={isActive ? 'basic' : 'ghost'}
                className={cn(
                  'relative h-11 w-full gap-0 overflow-hidden rounded-full',
                  isActive
                    ? 'border-detail/40 bg-detail/15 px-4 text-detail hover:bg-detail/20 hover:text-detail'
                    : 'px-0',
                  prefersReducedMotion
                    ? 'transition-none'
                    : 'transition-all duration-500 ease-out'
                )}
              >
                <Link
                  href={item.href}
                  prefetch={true}
                  onClick={(e) => handleLinkClick(item.href, isActive, e)}
                  className={cn(
                    'flex items-center justify-center py-2 relative z-10 w-full',
                    prefersReducedMotion
                      ? 'transition-none'
                      : 'transition-all duration-500 ease-out'
                  )}
                >
                  <FancyButton.Icon as={Icon} />
                  <span
                    className="grid"
                    style={{
                      gridTemplateColumns: isActive ? '1fr' : '0fr',
                      marginLeft: isActive ? '0.5rem' : 0,
                      opacity: isActive ? 1 : 0,
                      transition: prefersReducedMotion
                        ? 'none'
                        : 'grid-template-columns 500ms ease-out, margin 500ms ease-out',
                    }}
                  >
                    <span className="min-w-0 overflow-hidden whitespace-nowrap text-sm font-medium">
                      {item.name}
                    </span>
                  </span>
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-50 -translate-x-full animate-[shine_2s_ease-in-out_infinite] motion-reduce:animate-none" />
                  )}
                </Link>
              </FancyButton.Root>
              {!isActive && (
                <div
                  className={cn(
                    'absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-popover border border-border px-3 py-2 text-xs text-foreground shadow-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none z-[100]',
                    prefersReducedMotion
                      ? 'transition-none'
                      : 'transition-opacity duration-200'
                  )}
                  role="tooltip"
                >
                  {item.name}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
