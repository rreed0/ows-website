'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { navItems } from '@/lib/site-data';

const serviceLinks = navItems.filter((item) => item.href.startsWith('/services/'));

const primaryLinks = [
  { href: '/', label: 'Home' },
  { href: '/about-us', label: 'About Us' },
  { label: 'Services', links: serviceLinks },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/payment-portal', label: 'Payment Portal'},
  { href: '/contact', label: 'Contact' },
];

export function SiteNavigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const servicesItem = useRef<HTMLLIElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!servicesOpen) return;

    function dismissServices(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setServicesOpen(false);
      if (servicesItem.current?.contains(document.activeElement)) servicesButton.current?.focus();
    }

    document.addEventListener('keydown', dismissServices);
    return () => document.removeEventListener('keydown', dismissServices);
  }, [servicesOpen]);

  function closeMenus() {
    setMenuOpen(false);
    setServicesOpen(false);
  }

  return (
    <nav
      aria-label="Main navigation"
      className="border-t border-white/10 text-white"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen && !servicesOpen) {
          closeMenus();
          menuButton.current?.focus();
        }
      }}
    >
      <button
        ref={menuButton}
        type="button"
        aria-expanded={menuOpen}
        aria-controls="main-navigation-links"
        className="site-nav-link w-full justify-between px-4 sm:px-6 lg:hidden"
        onClick={(event) => {
          event.currentTarget.focus();
          setMenuOpen((open) => !open);
          setServicesOpen(false);
        }}
      >
        Menu
        <span aria-hidden="true" className="site-nav-chevron" />
      </button>

      <ul
        id="main-navigation-links"
        className={`${menuOpen ? 'block' : 'hidden'} mx-auto max-h-[65dvh] max-w-[100rem] overflow-y-auto px-4 pb-2 sm:px-6 lg:flex lg:max-h-none lg:items-center lg:justify-center lg:gap-4 lg:overflow-visible lg:pb-0 2xl:gap-5`}
      >
        {primaryLinks.map((item) => {
          if (item.links) {
            return (
              <li
                ref={servicesItem}
                key={item.label}
                className="relative"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
                }}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 1024px)').matches) {
                    setServicesOpen(true);
                  }
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) {
                    setServicesOpen(false);
                  }
                }}
              >
                <button
                  ref={servicesButton}
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="service-navigation-links"
                  data-active={item.links.some((link) => pathname === link.href)}
                  className="group site-nav-link w-full justify-between lg:w-auto lg:px-0"
                  onClick={(event) => {
                    event.currentTarget.focus();
                    setServicesOpen((open) => !open);
                  }}
                >
                  {item.label}
                  <span aria-hidden="true" className="site-nav-chevron group-aria-expanded:translate-y-0.5 group-aria-expanded:rotate-[225deg]" />
                </button>
                <ul
                  id="service-navigation-links"
                  hidden={!servicesOpen}
                  className="ml-3 border-l border-white/15 pl-2 lg:absolute lg:-left-3 lg:top-full lg:ml-0 lg:w-max lg:rounded-lg lg:border lg:border-slate-700 lg:bg-slate-950 lg:p-1 lg:shadow-lg"
                >
                  {item.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={pathname === link.href ? 'page' : undefined}
                        className="site-nav-link lg:whitespace-nowrap"
                        onClick={closeMenus}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          }

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className="site-nav-link lg:whitespace-nowrap lg:px-0"
                onClick={closeMenus}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
