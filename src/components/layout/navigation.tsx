'use client'

import { MobileMenu } from '@/components/layout/mobile-menu'
import { NavigationDock } from '@/components/layout/navigation-dock'
import { QuickSearch } from '@/components/layout/quick-search'
import { Button } from '@/components/ui/button'
import { Link, usePathname } from '@/lib/navigation'
import { getSocialLinksForNav } from '@/lib/site-data'
import { type SiteNavigationKey, siteNavigation } from '@/lib/site-navigation'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import type { IconType } from 'react-icons'
import { FaLinkedin } from 'react-icons/fa6'
import {
  RiBook2Line,
  RiCloseLine,
  RiFileListLine,
  RiFolderLine,
  RiHomeLine,
  RiMenuLine,
  RiUserLine,
} from 'react-icons/ri'
import { LogoHorizontal } from '../common'

const navigationIcons: Record<SiteNavigationKey, IconType> = {
  home: RiHomeLine,
  about: RiUserLine,
  projects: RiFolderLine,
  certificates: RiFileListLine,
  books: RiBook2Line,
}

const getSocialIcon = (name: string) => {
  switch (name) {
    case 'Linkedin':
      return FaLinkedin
    default:
      return FaLinkedin
  }
}

const socialLinks = getSocialLinksForNav().map((link) => ({
  ...link,
  icon: getSocialIcon(link.name),
}))

// The header lists pages only: an href with `#` is a section of the home page
const headerPages = siteNavigation.filter((item) => !item.href.includes('#'))

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const t = useTranslations()

  const navigationItems = headerPages.map((item) => ({
    name: t(`navigation.${item.key}`),
    href: item.href,
    icon: navigationIcons[item.key],
  }))

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }

    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const navigationData = navigationItems.map((item) => ({
    name: item.name,
    href: item.href,
    icon: item.icon,
    isActive: isActive(item.href),
  }))

  return (
    <header className="pointer-events-none sticky top-0 z-50 h-[72px] px-3">
      <div className="pointer-events-auto mx-auto mt-3 flex w-fit max-w-full items-center justify-between gap-2 rounded-full border border-border/60 bg-card/90 p-1.5 pl-3 shadow-lg shadow-black/20 backdrop-blur-md max-md:w-full max-md:max-w-md">
        {/* Logo */}
        <Link
          href="/"
          className="flex min-h-11 items-center space-x-2 rounded-full group [-webkit-tap-highlight-color:transparent]"
        >
          <LogoHorizontal isPressable={true} />
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden items-center md:flex">
          <NavigationDock items={navigationData} />
        </nav>
        <div
          aria-hidden="true"
          className="hidden h-6 w-px shrink-0 bg-border md:block"
        />
        <div className="ml-auto md:ml-0">
          <QuickSearch pages={navigationItems} />
        </div>
        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className="h-11 w-11 shrink-0 rounded-full p-0 hover:bg-muted/50 md:hidden"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <RiCloseLine className="h-5 w-5" />
          ) : (
            <RiMenuLine className="h-5 w-5" />
          )}
          <span className="sr-only">Toggle menu</span>
        </Button>
      </div>

      {isOpen && (
        <MobileMenu
          items={navigationData}
          socials={socialLinks}
          onClose={() => setIsOpen(false)}
        />
      )}
    </header>
  )
}
