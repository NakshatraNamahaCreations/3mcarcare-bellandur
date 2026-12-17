import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight, FiChevronRight, FiClock, FiMapPin, FiPhone } from 'react-icons/fi';
import {
  TbAtom,
  TbBrush,
  TbBug,
  TbDiamond,
  TbDroplet,
  TbLayoutGrid,
  TbPalette,
  TbShieldCheck,
  TbSpray,
  TbSun,
} from 'react-icons/tb';
import type { ServiceIcon as IconName } from '@/data/services';
import { site, whatsappLink } from '@/lib/site';

const icons = {
  shield: TbShieldCheck,
  atom: TbAtom,
  gem: TbDiamond,
  sun: TbSun,
  bug: TbBug,
  spray: TbSpray,
  brush: TbBrush,
  oil: TbDroplet,
  palette: TbPalette,
  grid: TbLayoutGrid,
};

export function ServiceIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} />;
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  dark,
  align = 'center',
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  dark?: boolean;
  align?: 'center' | 'left';
}) {
  const center = align === 'center';
  return (
    <div className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} mb-12`}>
      <p className={`eyebrow ${center ? 'eyebrow-center' : ''}`}>{eyebrow}</p>
      <h2 className={`mt-4 text-3xl leading-tight font-extrabold sm:text-4xl ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {children && (
        <div className={`mt-4 space-y-3 text-[15px] leading-relaxed ${dark ? 'text-white/70' : 'text-muted'}`}>{children}</div>
      )}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/60">
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-2">
          {i > 0 && <FiChevronRight />}
          {item.href ? (
            <Link href={item.href} className="hover:text-white">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-white">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({
  image,
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  children,
}: {
  image: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  breadcrumbs: { href?: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      <Image src={image} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/30" />
      <div className="container-x py-20 lg:py-28">
        <Breadcrumbs items={breadcrumbs} />
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] font-extrabold sm:text-5xl lg:text-[56px]">{title}</h1>
        {subtitle && <p className="mt-5 text-lg font-semibold text-white/90 sm:text-xl">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

/** Splits a heading so the tail (after "for"/"&") renders in brand red. */
export function AccentTitle({ text }: { text: string }) {
  const m = text.match(/^(.*?)(\s(?:for|&)\s.*)$/);
  if (!m) return <>{text}</>;
  return (
    <>
      {m[1]}
      <span className="text-brand">{m[2]}</span>
    </>
  );
}

export function CtaBanner({
  eyebrow = 'Ready to care for your car?',
  title = 'Professional Protection, Detailing & Styling Starts Here',
  children,
}: {
  eyebrow?: string;
  title?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-night py-20 text-white">
      <Image src="/images/hero-banner.png" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/90 to-night/40" />
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">{title}</h2>
          <div className="mt-4 max-w-2xl space-y-3 text-white/70">
            {children ?? (
              <>
                <p>
                  Whether you want to protect a new car, refresh your current vehicle, improve cabin comfort or give your car a
                  different look, our {site.location} studio gives you access to solutions for every vehicle-care requirement.
                </p>
                <p>From PPF and coatings to detailing, sun films and mats, our team will help you pick the right care.</p>
              </>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
          <Link href="/contact#enquiry" className="btn-primary lg:w-64">
            Book Your Slot <FiArrowRight />
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline-light lg:w-64">
            <FaWhatsapp className="text-base" /> WhatsApp Us
          </a>
          <a href={site.directions} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-white/60 hover:text-white lg:w-64 lg:justify-center">
            <FiMapPin className="text-brand" /> Visit us at {site.location}
          </a>
        </div>
      </div>
    </section>
  );
}

export function LocationSection() {
  return (
    <section className="py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Visit our car care studio" title={<>Visit Our 3M Car Care Studio in {site.location}</>}>
          <p>
            Located opposite RMZ Ecoworld in {site.location}, our studio provides a convenient destination for professional
            vehicle protection, detailing and styling services.
          </p>
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="border border-line bg-white">
            <div className="relative h-64 sm:h-72">
              <Image
                src="/images/car-detailing-in-nagasandra-complete-interior-and-exterior-guide.webp"
                alt={`3M Car Care Studio ${site.location}`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/80 to-transparent" />
              <span className="absolute bottom-4 left-5 flex items-center gap-2 font-heading text-xs font-extrabold tracking-widest text-white uppercase">
                <FiMapPin className="text-brand" /> {site.location}
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="text-xl font-bold">3M Car Care Studio — {site.location}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Visit our {site.location} studio for professional exterior and interior car care. Choose from PPF, coatings,
                interior cleaning, anti-corrosion treatment, mats and other premium vehicle care solutions.
              </p>
              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex gap-3">
                  <FiMapPin className="mt-0.5 shrink-0 text-brand" />
                  <span>
                    {site.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </li>
                <li className="flex gap-3">
                  <FiPhone className="mt-0.5 shrink-0 text-brand" />
                  <a href={site.phoneHref} className="hover:text-brand">
                    {site.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <FiClock className="mt-0.5 shrink-0 text-brand" />
                  <span>
                    <strong>Business Hours:</strong> {site.hours}
                  </span>
                </li>
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={site.directions} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Get Directions <FiArrowRight />
                </a>
                <a href={site.phoneHref} className="btn-outline-dark">
                  <FiPhone /> Call Us
                </a>
              </div>
            </div>
          </div>
          <div className="min-h-[380px] border border-line bg-soft">
            <iframe
              title={`Map to 3M Car Care Studio ${site.location}`}
              src={site.mapEmbed}
              className="h-full min-h-[380px] w-full"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-muted">
          Whether you need paint protection, coating, detailing, interior care or automotive styling, our team can help you
          select the right solution.
        </p>
      </div>
    </section>
  );
}
