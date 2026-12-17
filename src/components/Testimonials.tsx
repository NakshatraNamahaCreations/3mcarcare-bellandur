'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const testimonials = [
  {
    quote: 'Excellent service and attention to detail. The car looked clean, polished and professionally finished.',
    name: 'Rahul K.',
    meta: 'Ceramic Coating · Bellandur',
  },
  {
    quote: 'Very professional team and good attention to the small details. The overall finish of the car was excellent.',
    name: 'Priya S.',
    meta: 'Car Detailing · Bellandur',
  },
  {
    quote: 'Good experience from booking to delivery. The team explained the service clearly and completed the work professionally.',
    name: 'Arjun M.',
    meta: 'Paint Protection · Bellandur',
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  const t = testimonials[i];

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => clearInterval(id);
  }, [n, i]);

  return (
    <section className="relative isolate overflow-hidden bg-night py-20 text-white lg:py-24">
      <Image src="/images/blog-details-img-box-img-1.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/90 to-brand/20" />
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="eyebrow">Testimonials</p>
          <h2 className="mt-4 text-4xl leading-tight font-extrabold sm:text-5xl">
            Trusted Car Care <span className="block text-brand">Experiences</span>
          </h2>
          <div className="mt-8 flex items-center gap-5">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setI((i - 1 + n) % n)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 transition hover:border-brand hover:bg-brand"
            >
              <FiChevronLeft />
            </button>
            <span className="font-heading text-xl font-bold">
              {String(i + 1).padStart(2, '0')}
              <span className="text-sm font-normal text-white/50"> / {String(n).padStart(2, '0')}</span>
            </span>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setI((i + 1) % n)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 transition hover:border-brand hover:bg-brand"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>

        <figure key={i} className="relative border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
          <span className="absolute -top-px left-0 h-1 w-16 bg-brand" />
          <FaQuoteLeft className="text-4xl text-brand" />
          <div className="mt-3 flex gap-1 text-amber-400">
            {Array.from({ length: 5 }, (_, k) => (
              <FaStar key={k} />
            ))}
          </div>
          <blockquote className="mt-5 font-heading text-xl leading-relaxed font-semibold sm:text-2xl">“{t.quote}”</blockquote>
          <figcaption className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-brand font-heading font-bold">{t.name[0]}</span>
            <span>
              <span className="block font-heading font-bold">{t.name}</span>
              <span className="text-sm text-white/60">{t.meta}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
