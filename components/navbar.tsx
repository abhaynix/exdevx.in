import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import * as React from 'react'
import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'
import { MenuGlyph, MenuToggle, menuToggleClass } from '@/components/menu-toggle'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export type NavLink = { label: string; href: string; external?: boolean; icon?: React.ReactNode }
export type NavItem = { label: string; description?: string; href: string; icon?: React.ReactNode; active?: boolean }
export type NavGroup = { label: string; href?: string; items?: NavItem[]; columns?: 1 | 2; active?: boolean }

export function Navbar({
  logo,
  layout = 'menu',
  links = [],
  groups = [],
  actions,
  className,
}: {
  logo: React.ReactNode
  layout?: 'menu' | 'inline'
  links?: NavLink[]
  groups?: NavGroup[]
  actions?: React.ReactNode
  className?: string
}) {
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  React.useEffect(() => {
    const on = () => setScrolled(window.scrollY > 0)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        'sticky inset-x-0 top-0 z-50',
        className,
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-[20px] px-[20px] min-[880px]:grid min-[880px]:grid-cols-[1fr_auto_1fr]"
      >
        <div className="flex items-center justify-self-start">
          {logo}
        </div>

        {layout === 'inline' ? (
          <div className="hidden items-center justify-self-center gap-[24px] min-[880px]:flex">
            {groups.map((g) =>
              g.items?.length ? (
                <NavMenu key={g.label} group={g} />
              ) : (
                <Link
                  key={g.label}
                  to={g.href ?? '/'}
                  className={navLink}
                  data-active={g.active || undefined}
                  aria-current={g.active ? 'page' : undefined}
                >
                  {g.label}
                </Link>
              ),
            )}
          </div>
        ) : (
          <div />
        )}

        <div className="flex items-center justify-self-end gap-[12px]">
          {actions}
          {layout === 'menu' ? (
            <MenuDropdown links={links} />
          ) : (
            <MenuToggle open={mobileOpen} onClick={() => setMobileOpen((v) => !v)} className="min-[880px]:hidden" />
          )}
        </div>
      </nav>

      <AnimatePresence>
        {layout === 'inline' && mobileOpen && (
          <motion.div
            initial={{ opacity: 0, transform: 'translateY(-4px)' }}
            animate={{ opacity: 1, transform: 'translateY(0)' }}
            exit={{ opacity: 0, transform: 'translateY(-4px)' }}
            transition={{ duration: 0.15, ease: [0, 0, 0.2, 1] }}
            className="border-t border-[var(--outline)] bg-[var(--surface-container-low)] px-[20px] py-[20px] min-[880px]:hidden"
          >
            <div className="mx-auto flex max-w-[1200px] flex-col gap-[6px]">
              {groups.map((g) => (
                <div key={g.label}>
                  {g.items?.length ? (
                    <>
                      <p className="ds-code mb-[6px] px-[6px]">{g.label}</p>
                      <ul className="flex flex-col gap-[2px]">
                        {g.items.map((it) => (
                          <li key={it.href}>
                            <Link
                              to={it.href}
                              className={menuItem}
                              onClick={() => setMobileOpen(false)}
                              aria-current={it.active ? 'page' : undefined}
                            >
                              {it.icon}
                              <span className="text-[14px] font-medium">{it.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link
                      to={g.href ?? '/'}
                      className={cn(menuItem, 'min-h-11 items-center text-[16px]')}
                      onClick={() => setMobileOpen(false)}
                      aria-current={g.active ? 'page' : undefined}
                    >
                      {g.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="mt-[12px] border-t border-[var(--outline)] pt-[12px]">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 w-full items-center justify-center rounded-[6px] bg-[var(--primary)] px-[16px] text-[14px] font-medium text-[var(--on-primary)] transition-colors duration-150 hover:bg-[var(--primary-hover)] focus-ring"
                >
                  Let’s talk
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

const navLink =
  'inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap text-[14px] leading-[1.43] font-normal text-[var(--on-surface-variant)] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] outline-none hover:text-[var(--on-surface)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)] data-[active]:font-medium data-[active]:text-[var(--on-surface)]'

const menuItem =
  'flex items-start gap-[12px] rounded-[6px] px-[12px] py-[8px] text-[var(--on-surface-variant)] outline-none transition-colors duration-150 hover:bg-[var(--outline-hover)] hover:text-[var(--on-surface)] focus-visible:bg-[var(--outline-hover)] focus-visible:text-[var(--on-surface)] aria-[current=page]:bg-[var(--outline-hover)] aria-[current=page]:font-medium aria-[current=page]:text-[var(--on-surface)]'

const panel = 'rounded-[6px] bg-[var(--surface-container-low)] p-[6px] shadow-[var(--shadow-raised)]'

function MenuDropdown({ links }: { links: NavLink[] }) {
  const [open, setOpen] = React.useState(false)
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger aria-label={open ? 'Close menu' : 'Open menu'} className={menuToggleClass}>
        <MenuGlyph open={open} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 p-[6px] max-sm:w-[85dvw]">
        {links.map((l) => (
          <DropdownMenuItem
            key={l.href}
            className="px-[12px] py-[8px] text-[14px]"
            onSelect={(e) => (e.currentTarget as HTMLElement).querySelector('a')?.click()}
          >
            <Link to={l.href} tabIndex={-1} className="pointer-events-none flex items-center gap-[8px]">
              {l.icon}
              {l.label}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function NavMenu({ group }: { group: NavGroup; key?: React.Key }) {
  const [open, setOpenState] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)
  const openRef = React.useRef(false)
  const byHover = React.useRef(false)
  const closeTimer = React.useRef<number | undefined>(undefined)
  const menuId = React.useId()

  const setOpen = (v: boolean) => {
    openRef.current = v
    setOpenState(v)
  }
  const show = () => {
    window.clearTimeout(closeTimer.current)
    if (!openRef.current) byHover.current = true
    setOpen(true)
  }
  const hide = () => {
    if (!byHover.current) return
    closeTimer.current = window.setTimeout(() => setOpen(false), 120)
  }
  const toggle = () => {
    window.clearTimeout(closeTimer.current)
    if (openRef.current && byHover.current) {
      byHover.current = false
      return
    }
    byHover.current = false
    setOpen(!openRef.current)
  }

  React.useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        ref.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && hide()}
    >
      <button type="button" onClick={toggle} aria-expanded={open} aria-controls={menuId} data-active={group.active || undefined} className={navLink}>
        {group.label}
        <ChevronDown className="size-3.5 opacity-70" aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            initial={{ opacity: 0, transform: 'translateY(4px)' }}
            animate={{ opacity: 1, transform: 'translateY(0)' }}
            exit={{ opacity: 0, transform: 'translateY(4px)' }}
            transition={{ duration: 0.15, ease: [0, 0, 0.2, 1] }}
            className={cn(panel, 'absolute top-full left-0 mt-[8px]', group.columns === 2 ? 'grid w-[34rem] grid-cols-2 gap-[2px]' : 'w-[19rem]')}
          >
            {group.items!.map((it) => (
              <Link key={it.href} to={it.href} className={menuItem} onClick={() => setOpen(false)} aria-current={it.active ? 'page' : undefined}>
                {it.icon && <span className="mt-0.5 shrink-0 text-[var(--on-surface-variant)]">{it.icon}</span>}
                <span className="min-w-0">
                  <span className="block text-[14px] font-medium text-[var(--on-surface)]">{it.label}</span>
                  {it.description && <span className="mt-0.5 block text-[12px] leading-[1.5] text-[var(--on-surface-variant)]">{it.description}</span>}
                </span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
