'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FiArrowRight, FiChevronDown, FiMapPin, FiMenu, FiPhoneCall, FiX } from 'react-icons/fi';
import { nav, site } from '@/lib/site';
import { services } from '@/data/services';

export default function Header() {
  const pathname = usePathname();
  // Menus remember the page they were opened on, so navigating closes them.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [servicesOpenOn, setServicesOpenOn] = useState<string | null>(null);
  const [servicesDesktopOpen, setServicesDesktopOpen] = useState(false);
  const open = openOn === pathname;
  const servicesOpen = servicesOpenOn === pathname;
  const setOpen = (fn: (v: boolean) => boolean) => setOpenOn(fn(open) ? pathname : null);
  const setServicesOpen = (fn: (v: boolean) => boolean) => setServicesOpenOn(fn(servicesOpen) ? pathname : null);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  useEffect(() => {
    setServicesDesktopOpen(false);
  }, [pathname]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 bg-night text-white">
      <div className="container-x flex h-[76px] items-center justify-between gap-4 border-b border-white/10">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Image src="/images/logo-1.png" alt={site.name} width={180} height={45} className="h-10 w-auto" preload />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          <a href={site.directions} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
            <FiMapPin className="text-brand" />
            <span className="border-b-2 border-brand pb-1 font-heading text-xs font-bold tracking-wider uppercase">
              {site.location}
            </span>
          </a>
          <a href={site.phoneHref} className="flex items-center gap-3">
            <FiPhoneCall className="text-lg text-brand" />
            <span className="leading-tight">
              <span className="block text-[10px] text-white/60">Call Us</span>
              <span className="font-heading text-sm font-bold">{site.phone}</span>
            </span>
          </a>
          <Link href="/contact#enquiry" className="btn-primary border border-white/20">
            Book Your Slot <FiArrowRight />
          </Link>
        </div>

        <button
          type="button"
          className="p-2 text-2xl lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Desktop nav */}
      <nav className="container-x hidden h-14 items-center gap-10 border-b border-white/10 lg:flex" aria-label="Main">
        {nav.map((item) =>
          item.href === '/services' ? (
            <div
              key={item.href}
              className="relative h-full"
              onMouseEnter={() => setServicesDesktopOpen(true)}
              onMouseLeave={() => setServicesDesktopOpen(false)}
              onFocus={() => setServicesDesktopOpen(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesDesktopOpen(false);
              }}
            >
              <Link
                href="/services"
                className={`flex h-full items-center gap-1.5 font-heading text-[13px] font-bold tracking-wide uppercase transition-colors hover:text-white ${
                  isActive('/services') ? 'text-white' : 'text-white/70'
                }`}
              >
                {item.label}
                <FiChevronDown className={`transition-transform ${servicesDesktopOpen ? 'rotate-180' : ''}`} />
                {isActive('/services') && <span className="absolute bottom-0 left-0 h-[3px] w-full bg-brand" />}
              </Link>
              <div
                className={`absolute top-full left-0 w-[560px] transition-all ${
                  servicesDesktopOpen ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'
                }`}
              >
                <ul className="grid grid-cols-2 gap-x-6 border-t-2 border-brand bg-night-2 p-6 shadow-2xl">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        onClick={() => setServicesDesktopOpen(false)}
                        className="flex items-center gap-2 py-2 text-sm text-white/75 transition hover:translate-x-1 hover:text-brand"
                      >
                        <span className="h-1.5 w-1.5 bg-brand" /> {s.shortName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex h-full items-center font-heading text-[13px] font-bold tracking-wide uppercase transition-colors hover:text-white ${
                isActive(item.href) ? 'text-white' : 'text-white/70'
              }`}
            >
              {item.label}
              {isActive(item.href) && <span className="absolute bottom-0 left-0 h-[3px] w-full bg-brand" />}
            </Link>
          ),
        )}
      </nav>

      {/* Mobile nav */}
      {open && (
        <div className="fixed inset-x-0 top-[76px] bottom-0 overflow-y-auto bg-night lg:hidden">
          <nav className="container-x flex flex-col py-4" aria-label="Mobile">
            {nav.map((item) =>
              item.href === '/services' ? (
                <div key={item.href} className="border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <Link href="/services" className="py-4 font-heading font-bold uppercase">
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle services"
                      aria-expanded={servicesOpen}
                      className="p-3"
                      onClick={() => setServicesOpen((v) => !v)}
                    >
                      <FiChevronDown className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  {servicesOpen && (
                    <ul className="pb-3 pl-3">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} className="block py-2 text-sm text-white/70">
                            {s.shortName}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`border-b border-white/10 py-4 font-heading font-bold uppercase ${
                    isActive(item.href) ? 'text-brand' : ''
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
            <a href={site.phoneHref} className="mt-6 flex items-center gap-3">
              <FiPhoneCall className="text-brand" /> {site.phone}
            </a>
            <a href={site.directions} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-3 text-sm text-white/70">
              <FiMapPin className="text-brand" /> {site.address}
            </a>
            <Link href="/contact#enquiry" className="btn-primary mt-6">
              Book Your Slot <FiArrowRight />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
