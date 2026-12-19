'use client'

import { useRouter } from '@/lib/navigation'
import { getContactEmail, getWhatsAppUrl, site } from '@/lib/site-data'
import { homeSections } from '@/lib/site-navigation'
import { useTranslations } from 'next-intl'
import { useMemo } from 'react'
import type * as React from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { RiHashtag, RiMailLine, RiWhatsappLine } from 'react-icons/ri'
import { toast } from 'sonner'

type Icon = React.ComponentType<{ className?: string }>
export type QuickSearchGroup = 'pages' | 'sections' | 'actions'

export interface QuickSearchItem {
  id: string
  group: QuickSearchGroup
  label: string
  keywords: string
  icon: Icon
  run: () => void
}

export interface QuickSearchPage {
  name: string
  href: string
  icon: Icon
}

function openExternal(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer')
}

// Everything the quick search can find: pages, home sections and actions.
export function useQuickSearchItems(
  pages: QuickSearchPage[]
): QuickSearchItem[] {
  const t = useTranslations('search')
  const tNav = useTranslations('navigation')
  const router = useRouter()

  return useMemo<QuickSearchItem[]>(() => {
    const email = getContactEmail()
    const copyEmail = async () => {
      try {
        await navigator.clipboard.writeText(email)
      } catch {
        toast.error(t('emailCopyFailed'))
        return
      }
      toast.success(t('emailCopied'))
    }
    return [
      ...pages.map((page) => ({
        id: `page-${page.href}`,
        group: 'pages' as const,
        label: page.name,
        keywords: '',
        icon: page.icon,
        run: () => router.push(page.href),
      })),
      ...homeSections.map((section) => ({
        id: `section-${section.id}`,
        group: 'sections' as const,
        label: tNav(`sections.${section.key}`),
        keywords: '',
        icon: RiHashtag,
        run: () => router.push(`/#${section.id}`),
      })),
      {
        id: 'action-email',
        group: 'actions' as const,
        label: t('actions.copyEmail'),
        keywords: 'email e-mail contato',
        icon: RiMailLine,
        run: copyEmail,
      },
      {
        id: 'action-whatsapp',
        group: 'actions' as const,
        label: t('actions.whatsapp'),
        keywords: 'whatsapp conversar contato',
        icon: RiWhatsappLine,
        run: () => openExternal(getWhatsAppUrl()),
      },
      {
        id: 'action-linkedin',
        group: 'actions' as const,
        label: t('actions.linkedin'),
        keywords: 'linkedin',
        icon: FaLinkedin,
        run: () => openExternal(site.social.linkedin.url),
      },
      {
        id: 'action-github',
        group: 'actions' as const,
        label: t('actions.github'),
        keywords: 'github',
        icon: FaGithub,
        run: () => openExternal(site.social.github.url),
      },
    ]
  }, [pages, router, t, tNav])
}
