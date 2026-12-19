'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';

const NAV_ITEMS = [
  { href: '#about-sttp', label: 'Overview' },
  { href: '#schedule', label: '6-Day Schedule' },
  { href: '#speakers', label: 'Resource Persons' },
  { href: '#institution', label: 'Institution & Dept' },
  { href: '#committee', label: 'Committee' },
  { href: '#registration', label: 'Registration & Contact', isCta: true },
] as const;

export function Navbar() {
  const rawId = useId();
  const menuId = `site-menu-${rawId.replace(/:/g, '')}`;

  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  const [activeHref, setActiveHref] = useState<string>('');

  // Conditionally load Popover API polyfill only in older browsers lacking native support
  useEffect(() => {
    if (
      typeof HTMLElement !== 'undefined' &&
      !Object.hasOwn(HTMLElement.prototype, 'popover')
    ) {
      import('@oddbird/popover-polyfill').catch(() => {});
    }
  }, []);

  // Intrinsic-width responsive navigation (Modern Web Guidance navbar pattern)
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lastHeaderWidth = 0;
    let isCurrentlyWide = false;
    let rafId = 0;

    const syncNavLayout = () => {
      const currentWidth = header.clientWidth;
      if (!isCurrentlyWide && currentWidth <= lastHeaderWidth && lastHeaderWidth !== 0) {
        lastHeaderWidth = currentWidth;
        return;
      }
      lastHeaderWidth = currentWidth;

      let wasOpen = false;
      try {
        wasOpen = menu.matches(':popover-open');
      } catch {
        wasOpen = menu.classList.contains(':popover-open');
      }

      header.classList.add('is-measuring', 'is-wide');
      menu.removeAttribute('popover');

      const fitsInline = inner.scrollWidth <= inner.clientWidth;
      isCurrentlyWide = fitsInline;

      if (!fitsInline) {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (
          wasOpen &&
          'showPopover' in menu &&
          typeof (menu as HTMLElement & { showPopover?: () => void }).showPopover === 'function'
        ) {
          try {
            (menu as HTMLElement & { showPopover: () => void }).showPopover();
          } catch {
            // Ignore transient polyfill state
          }
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    const ro = new ResizeObserver(() => syncNavLayout());
    ro.observe(header);
    ro.observe(menu);
    syncNavLayout();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  // Track visible section for aria-current indicator
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const sections = NAV_ITEMS.map((item) => document.querySelector(item.href)).filter(
      (el): el is Element => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-22% 0px -60% 0px', threshold: [0.1, 0.4] }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    const header = headerRef.current;
    const menu = menuRef.current;
    if (!header || !menu) return;
    if (!header.classList.contains('is-wide') && menu.hasAttribute('popover')) {
      try {
        if (
          menu.matches(':popover-open') &&
          typeof (menu as HTMLElement & { hidePopover?: () => void }).hidePopover === 'function'
        ) {
          (menu as HTMLElement & { hidePopover: () => void }).hidePopover();
        }
      } catch {
        // Ignore if already closed
      }
    }
  };

  return (
    <header ref={headerRef} className="site-header">
      <div ref={innerRef} className="container header-inner">
        <a className="site-brand" href="#top">
          <Image
            src="/assets/sairam-crest.png"
            alt="Sri Sairam Engineering College crest"
            width={301}
            height={301}
          />
          <span>GEN-TWIN</span>
          <span className="brand-tag">6-Day STTP</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            aria-controls={menuId}
            {...({
              popovertarget: menuId,
              popovertargetaction: 'toggle',
            } as Record<string, string>)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id={menuId}
            className="site-menu"
            {...({ popover: 'auto' } as Record<string, string>)}
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = !('isCta' in item && item.isCta) && activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={'isCta' in item && item.isCta ? 'nav-cta-link' : undefined}
                    aria-current={isCurrent ? 'location' : undefined}
                    onClick={handleLinkClick}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
