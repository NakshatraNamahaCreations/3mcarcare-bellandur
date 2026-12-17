'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { services } from '@/data/services';
import { site } from '@/lib/site';

export default function ServicesCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  // Track which card is at the left edge so the counter stays in sync with swipes.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.offsetWidth + 20;
      setIndex(Math.min(services.length - 1, Math.round(el.scrollLeft / step)));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const step = card.offsetWidth + 20;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir === -1 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    else el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative isolate scroll-mt-32 overflow-hidden bg-soft py-20 lg:py-24">
      {/* red diagonal accent, top-left */}
      <div className="absolute top-0 left-0 -z-10 h-20 w-44 bg-white [clip-path:polygon(0_0,100%_0,0_100%)] sm:h-28 sm:w-64" />
      <div className="absolute top-0 left-0 -z-10 h-16 w-36 bg-brand [clip-path:polygon(0_0,100%_0,0_100%)] sm:h-24 sm:w-56" />

      {/* Left column lines up with the site container; the card track bleeds to the right edge of the screen. */}
      <div className="grid items-center gap-12 px-4 sm:px-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:pr-0 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))]">
        <div>
          <p className="eyebrow">Our car care services</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-extrabold sm:text-5xl">
            Complete Car Care <span className="block text-brand">Under One Roof</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            From everyday detailing to premium paint protection — explore 10 professional 3M solutions for protection, appearance,
            comfort and maintenance at our {site.location} studio.
          </p>
          <Link
            href="/services"
            className="group mt-7 inline-flex items-center gap-2 border-b-2 border-brand pb-1 font-heading text-sm font-extrabold"
          >
            View All Services <FiArrowRight className="text-brand transition group-hover:translate-x-1" />
          </Link>

          <div className="mt-10 flex items-center gap-5">
            <button
              type="button"
              aria-label="Previous services"
              onClick={() => scroll(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 transition hover:border-brand hover:bg-brand hover:text-white"
            >
              <FiChevronLeft />
            </button>
            <span className="font-heading text-xl font-bold">
              {String(index + 1).padStart(2, '0')}
              <span className="text-sm font-normal text-muted"> / {String(services.length).padStart(2, '0')}</span>
            </span>
            <button
              type="button"
              aria-label="Next services"
              onClick={() => scroll(1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 transition hover:border-brand hover:bg-brand hover:text-white"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>

        <div
          ref={track}
          className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 py-4 [scrollbar-width:none] sm:-mx-6 sm:px-10 lg:mx-0 lg:pr-10 lg:pl-8 [&::-webkit-scrollbar]:hidden"
        >
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group relative h-[360px] w-[230px] shrink-0 snap-start -skew-x-6 overflow-hidden rounded-2xl bg-night shadow-xl transition duration-300 hover:-translate-y-2 sm:h-[400px] sm:w-[250px]"
            >
              <div className="absolute inset-0 -mx-8 skew-x-6">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  sizes="300px"
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-night/85 via-night/20 to-night/70" />
              <div className="relative flex h-full skew-x-6 flex-col justify-between px-8 py-7 text-white">
                <div>
                  <h3 className="font-heading text-sm font-extrabold tracking-[0.18em] uppercase">{s.shortName}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">{s.listing.tagline}</p>
                </div>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition group-hover:bg-brand group-hover:text-white">
                  <FiArrowRight />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
