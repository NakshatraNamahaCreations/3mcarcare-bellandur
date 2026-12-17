import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { TbArmchair, TbDropletHalf2, TbSparkles } from 'react-icons/tb';
import { whatsappLink } from '@/lib/site';
import BeforeAfter from './BeforeAfter';

const steps = [
  { icon: TbDropletHalf2, title: 'Exterior Deep Clean', body: 'Thorough wash and decontamination of paint, wheels and trims.' },
  { icon: TbSparkles, title: 'Paint Finish Restored', body: 'Polishing where required for a cleaner, glossier presentation.' },
  { icon: TbArmchair, title: 'Interior Refreshed', body: 'Seats, dashboard, panels and carpets cleaned with surface-specific care.' },
];

export default function DetailingResults() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-20 lg:py-28">
      {/* dark panel behind the slider (desktop) */}
      <div aria-hidden className="absolute inset-y-0 right-0 -z-10 hidden w-[42%] overflow-hidden bg-night lg:block">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
        <div className="absolute right-10 bottom-10 grid grid-cols-6 gap-2.5">
          {Array.from({ length: 24 }, (_, k) => (
            <span key={k} className="h-1.5 w-1.5 rounded-full bg-white/15" />
          ))}
        </div>
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="eyebrow">See the difference</p>
          <h2 className="mt-4 text-3xl leading-[1.12] font-extrabold sm:text-[44px]">
            Professional Car <span className="text-brand">Detailing Results</span>
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            Your car deserves more than a basic wash. We pay attention to the details that make a visible difference — from exterior
            surfaces and paintwork to interior areas that collect dust and everyday dirt.
          </p>

          <ol className="relative mt-8 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[22px] before:w-px before:bg-brand/30">
            {steps.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="relative flex gap-5">
                <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-xl text-white shadow-lg ring-4 ring-white">
                  <Icon />
                </span>
                <span>
                  <span className="flex items-center gap-2 font-heading font-bold">
                    <span className="text-xs text-brand">{String(i + 1).padStart(2, '0')}</span> {title}
                  </span>
                  <span className="mt-1 block text-sm text-muted">{body}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="#enquiry" className="btn-primary">
              Book Your Transformation <FiArrowRight />
            </Link>
            <a
              href={whatsappLink("Hi, I'd like to book a car detailing session at your Bellandur studio.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-dark"
            >
              <FaWhatsapp className="text-base" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="relative">
          {/* corner brackets */}
          <span aria-hidden className="absolute -top-4 -left-4 h-16 w-16 border-t-4 border-l-4 border-brand" />
          <span aria-hidden className="absolute -right-4 -bottom-4 h-16 w-16 border-r-4 border-b-4 border-brand" />
          <div className="relative overflow-hidden rounded-xl shadow-[0_30px_80px_-20px_rgba(227,6,19,0.45)]">
            <BeforeAfter />
          </div>
          <p className="mt-6 flex items-center justify-center gap-3 font-heading text-[11px] font-bold tracking-[0.25em] text-muted uppercase lg:text-white/60">
            <span className="h-px w-8 bg-current" /> Drag to compare <span className="h-px w-8 bg-current" />
          </p>
        </div>
      </div>
    </section>
  );
}
