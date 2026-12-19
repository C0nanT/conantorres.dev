'use client'

import { Button } from '@/components/ui/button'
import { matchesAllWords } from '@/lib/search-match'
import { cn } from '@/lib/styling'
import { useTranslations } from 'next-intl'
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import type * as React from 'react'
import { RiSearchLine } from 'react-icons/ri'
import {
  type QuickSearchGroup,
  type QuickSearchItem,
  type QuickSearchPage,
  useQuickSearchItems,
} from './use-quick-search-items'

interface QuickSearchProps {
  pages: QuickSearchPage[]
}

const GROUPS: QuickSearchGroup[] = ['pages', 'sections', 'actions']

export function QuickSearch({ pages }: QuickSearchProps) {
  const t = useTranslations('search')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const baseId = useId()
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const close = useCallback(() => dialogRef.current?.close(), [])

  const open = useCallback(() => {
    setQuery('')
    setActiveIndex(0)
    dialogRef.current?.showModal()
    setIsOpen(true)
  }, [])

  // Ctrl+K / ⌘K opens, and closes when already open.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() === 'k' &&
        (event.ctrlKey || event.metaKey) &&
        !event.altKey &&
        !event.shiftKey
      ) {
        event.preventDefault()
        if (dialogRef.current?.open) {
          close()
        } else {
          open()
        }
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, close])

  const items = useQuickSearchItems(pages)

  // Grouped in a fixed order, so arrow keys follow what is on screen.
  const results = useMemo(() => {
    const matching = items.filter((item) =>
      matchesAllWords(`${item.label} ${item.keywords}`, query)
    )
    return GROUPS.flatMap((group) =>
      matching.filter((item) => item.group === group)
    )
  }, [items, query])

  const activeItem = results[activeIndex]
  const optionId = useCallback((id: string) => `${baseId}-${id}`, [baseId])

  useEffect(() => {
    if (!(isOpen && activeItem)) {
      return
    }
    document
      .getElementById(optionId(activeItem.id))
      ?.scrollIntoView({ block: 'nearest' })
  }, [isOpen, activeItem, optionId])

  const choose = (item: QuickSearchItem) => {
    close()
    item.run()
  }

  const handleInputKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (results.length === 0) {
        return
      }
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActiveIndex(
        (index) => (index + step + results.length) % results.length
      )
    } else if (event.key === 'Enter' && activeItem) {
      event.preventDefault()
      choose(activeItem)
    }
  }

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      close()
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-11 w-11 shrink-0 rounded-full p-0 hover:bg-muted/50 md:w-auto md:gap-2 md:px-3"
        aria-label={t('open')}
        aria-keyshortcuts="Control+K Meta+K"
        onClick={open}
      >
        <RiSearchLine className="h-5 w-5" aria-hidden="true" />
        <kbd className="hidden font-mono text-xs text-muted-foreground md:inline">
          {t('hint')}
        </kbd>
      </Button>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Esc already closes a modal dialog; the click is only a backdrop shortcut */}
      <dialog
        ref={dialogRef}
        aria-label={t('title')}
        onClose={() => setIsOpen(false)}
        onClick={handleBackdropClick}
        className="m-auto mt-[12vh] w-[calc(100%-1.5rem)] max-w-xl overflow-hidden rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-background/70 backdrop:backdrop-blur-sm"
      >
        {isOpen && (
          <div className="flex max-h-[70dvh] flex-col">
            <div className="flex items-center gap-3 border-border/60 border-b px-4">
              <RiSearchLine
                className="h-5 w-5 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                // biome-ignore lint/a11y/noAutofocus: the dialog exists to be typed in
                autoFocus={true}
                type="text"
                role="combobox"
                aria-expanded={true}
                aria-controls={`${baseId}-list`}
                aria-activedescendant={
                  activeItem ? optionId(activeItem.id) : undefined
                }
                aria-autocomplete="list"
                aria-label={t('label')}
                placeholder={t('placeholder')}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActiveIndex(0)
                }}
                onKeyDown={handleInputKeyDown}
                autoComplete="off"
                spellCheck={false}
                className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
              />
              <button
                type="button"
                onClick={close}
                aria-label={t('close')}
                className="shrink-0 rounded border border-border/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground hover:text-foreground"
              >
                Esc
              </button>
            </div>
            {/* biome-ignore lint/a11y/useFocusableInteractive: focus stays on the input */}
            <div
              id={`${baseId}-list`}
              // biome-ignore lint/a11y/useSemanticElements: ARIA combobox pattern
              role="listbox"
              aria-label={t('label')}
              className="overflow-y-auto p-2"
            >
              {GROUPS.map((group) => {
                const groupItems = results.filter(
                  (item) => item.group === group
                )
                if (groupItems.length === 0) {
                  return null
                }
                return (
                  <div
                    key={group}
                    // biome-ignore lint/a11y/useSemanticElements: group inside a listbox
                    role="group"
                    aria-labelledby={`${baseId}-group-${group}`}
                  >
                    <p
                      id={`${baseId}-group-${group}`}
                      className="px-3 pt-2 pb-1 font-mono text-[10px] text-muted-foreground uppercase tracking-[0.2em]"
                    >
                      {t(`groups.${group}`)}
                    </p>
                    {groupItems.map((item) => {
                      const Icon = item.icon
                      const isActive = item === activeItem
                      return (
                        // biome-ignore lint/a11y/useKeyWithClickEvents: ARIA combobox option, the input handles the keys
                        <div
                          key={item.id}
                          id={optionId(item.id)}
                          // biome-ignore lint/a11y/useSemanticElements: ARIA combobox option
                          role="option"
                          aria-selected={isActive}
                          tabIndex={-1}
                          onMouseMove={() =>
                            setActiveIndex(results.indexOf(item))
                          }
                          onClick={() => choose(item)}
                          className={cn(
                            'flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm',
                            isActive
                              ? 'bg-detail/15 text-foreground'
                              : 'text-muted-foreground'
                          )}
                        >
                          <Icon
                            className={cn(
                              'h-4 w-4 shrink-0',
                              isActive && 'text-detail'
                            )}
                          />
                          {item.label}
                        </div>
                      )
                    })}
                  </div>
                )
              })}
              {results.length === 0 && (
                <p className="px-3 py-8 text-center text-muted-foreground text-sm">
                  {t('empty', { query: query.trim() })}
                </p>
              )}
            </div>
            <p className="sr-only" aria-live="polite">
              {t('results', { count: results.length })}
            </p>
          </div>
        )}
      </dialog>
    </>
  )
}
