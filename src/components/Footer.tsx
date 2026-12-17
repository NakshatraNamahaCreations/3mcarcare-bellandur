import Image from 'next/image';
import Link from 'next/link';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { nav, site, whatsappLink } from '@/lib/site';
import { services } from '@/data/services';

export default function Footer() {
  return (
    <footer className="border-t-4 border-brand bg-night text-white">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.2fr]">
        <div>
          <Link href="/" aria-label={`${site.name} home`}>
            <Image src="/images/logo-1.png" alt={site.name} width={180} height={45} className="h-11 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{site.tagline}</p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center border border-white/15 transition hover:border-brand hover:bg-brand"
            >
              <FaInstagram />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid h-10 w-10 place-items-center border border-white/15 transition hover:border-brand hover:bg-brand"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-bold tracking-[0.15em] uppercase">Quick Links</h4>
          <ul className="space-y-3 text-sm text-white/60">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-brand">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-bold tracking-[0.15em] uppercase">Popular Services</h4>
          <ul className="space-y-3 text-sm text-white/60">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="transition hover:text-brand">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-bold tracking-[0.15em] uppercase">Our Location</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li>
              <a href={site.directions} target="_blank" rel="noopener noreferrer" className="flex gap-3 transition hover:text-white">
                <FiMapPin className="mt-1 shrink-0 text-brand" />
                <span>{site.address}</span>
              </a>
            </li>
            <li className="flex gap-3">
              <FiClock className="mt-1 shrink-0 text-brand" />
              <span>{site.hours}</span>
            </li>
          </ul>
          <h4 className="mt-8 mb-5 text-sm font-bold tracking-[0.15em] uppercase">Contact</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li>
              <a href={site.phoneHref} className="flex gap-3 transition hover:text-white">
                <FiPhone className="mt-1 shrink-0 text-brand" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 transition hover:text-white">
                <FiMail className="mt-1 shrink-0 text-brand" /> {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} 3M Car Care Studio {site.location}. All Rights Reserved.</p>
          <p>
            Developed by{' '}
            <a href="https://www.nakshatranamahacreations.com/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-brand">
              Nakshatra Namaha Creations
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
