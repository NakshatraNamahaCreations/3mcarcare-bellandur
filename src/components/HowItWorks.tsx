import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiPhoneCall } from 'react-icons/fi';
import { TbCalendarCheck, TbCarGarage, TbClipboardText, TbHandClick } from 'react-icons/tb';
import { site } from '@/lib/site';

const steps = [
  { icon: TbHandClick, title: 'Select Your Service', body: "Choose the service that matches your vehicle's requirements." },
  { icon: TbClipboardText, title: 'Share Your Vehicle Details', body: 'Tell us your vehicle make, model and the service you are interested in.' },
  { icon: TbCalendarCheck, title: 'Book Your Slot', body: 'Choose a convenient date and contact our team to confirm your appointment.' },
  { icon: TbCarGarage, title: 'Get Professional Car Care', body: 'Bring your vehicle to our studio and let our trained professionals take care of the rest.' },
];

export default function HowItWorks() {
  return (
    <section className="relative isolate overflow-hidden bg-night py-20 text-white lg:py-28">
      {/* background */}
      <Image src="/images/hero-banner.png" alt="" fill sizes="100vw" className="-z-20 object-cover object-right opacity-15" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night via-night/85 to-night" />
      <div aria-hidden className="absolute -top-40 left-1/2 -z-10 h-80 w-[700px] -translate-x-1/2 rounded-full bg-brand/25 blur-[120px]" />

      <div className="container-x">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="eyebrow eyebrow-center">How it works</p>
          <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-[44px]">
            Booking Your Car Care <span className="text-brand">Is Simple</span>
          </h2>
          <p className="mt-4 text-white/65">
            Getting professional car care does not have to be complicated. Follow four simple steps to get started.
          </p>
        </div>

        <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
          {/* horizontal connector (desktop) */}
          <span aria-hidden className="absolute top-10 right-[12.5%] left-[12.5%] hidden h-[3px] rounded-full bg-white/10 lg:block">
            <span className="absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r from-brand/30 via-brand to-brand" />
          </span>
          {/* vertical connector (mobile) */}
          <span aria-hidden className="absolute top-10 bottom-48 left-10 w-[3px] rounded-full bg-gradient-to-b from-brand via-brand/60 to-brand/20 lg:hidden" />

          {steps.map(({ icon: Icon, title, body }, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={title} className="group relative flex gap-6 lg:flex-col lg:items-center lg:gap-8 lg:text-center">
                {/* node */}
                <div className="relative z-10 shrink-0">
                  <span
                    className={`grid h-20 w-20 place-items-center rounded-full text-3xl shadow-[0_0_40px_-5px_rgba(227,6,19,0.7)] ring-8 ring-night transition duration-300 group-hover:scale-110 ${
                      last ? 'bg-white text-brand' : 'bg-gradient-to-br from-brand to-brand-dark text-white'
                    }`}
                  >
                    <Icon />
                  </span>
                  <span className="absolute -top-1 -right-1 grid h-7 w-7 place-items-center rounded-full border-2 border-night bg-white font-heading text-[11px] font-extrabold text-ink">
                    {i + 1}
                  </span>
                </div>

                {/* card */}
                <div
                  className={`relative flex-1 overflow-hidden rounded-2xl border p-6 backdrop-blur-sm transition duration-300 group-hover:-translate-y-1 lg:w-full lg:p-7 ${
                    last
                      ? 'border-brand bg-gradient-to-br from-brand to-brand-dark shadow-[0_25px_60px_-20px_rgba(227,6,19,0.8)]'
                      : 'border-white/10 bg-white/[0.04] group-hover:border-brand/60'
                  }`}
                >
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute -right-2 -bottom-6 font-heading text-[110px] leading-none font-extrabold text-transparent select-none ${
                      last ? '[-webkit-text-stroke:1.5px_rgba(255,255,255,0.3)]' : '[-webkit-text-stroke:1.5px_rgba(255,255,255,0.08)]'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className={`font-heading text-[11px] font-extrabold tracking-[0.25em] uppercase ${last ? 'text-white/80' : 'text-brand'}`}>
                    Step {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="relative mt-2 text-lg font-bold">{title}</h3>
                  <p className={`relative mt-2 text-sm leading-relaxed ${last ? 'text-white/85' : 'text-white/60'}`}>{body}</p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* CTA strip */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-6 backdrop-blur-sm sm:flex-row sm:px-10">
          <p className="text-center font-heading text-lg font-bold sm:text-left">
            Ready to get started? <span className="text-white/60">It only takes a minute.</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="#enquiry" className="btn-primary">
              Book Your Slot <FiArrowRight />
            </Link>
            <a href={site.phoneHref} className="group flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-brand text-brand transition group-hover:bg-brand group-hover:text-white">
                <FiPhoneCall />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-white/50">Call us</span>
                <span className="font-heading font-bold">{site.phone}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
