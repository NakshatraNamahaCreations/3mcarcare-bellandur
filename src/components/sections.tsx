import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight, FiCheck, FiClock, FiMapPin, FiPhoneCall } from 'react-icons/fi';
import { TbBolt } from 'react-icons/tb';
import type { Service } from '@/data/services';
import { site, whatsappLink } from '@/lib/site';
import EnquiryForm from './EnquiryForm';
import { ServiceIcon } from './ui';

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-xl"
    >
      <span className="grid h-11 w-11 place-items-center bg-brand/10 text-2xl text-brand transition group-hover:bg-brand group-hover:text-white">
        <ServiceIcon name={service.icon} />
      </span>
      <h3 className="mt-5 text-[17px] font-bold">{service.name}</h3>
      <p className="mt-3 flex-1 text-[13px] leading-relaxed text-muted">{service.shortDescription}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 font-heading text-[13px] font-extrabold text-brand">
        Know More <FiArrowRight className="transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

const perks = ['Expert advice before you book', 'Genuine 3M products only', 'Trained, detail-focused technicians', 'Convenient slots, 7 days a week'];

export function EnquirySection({ defaultService, id = 'enquiry' }: { defaultService?: string; id?: string }) {
  const contacts = [
    { icon: FiPhoneCall, label: 'Call us', value: site.phone, href: site.phoneHref },
    { icon: FaWhatsapp, label: 'WhatsApp', value: 'Chat with us', href: whatsappLink(), external: true },
    { icon: FiMapPin, label: 'Visit', value: `Opp. RMZ Ecoworld, ${site.location}`, href: site.directions, external: true },
    { icon: FiClock, label: 'Open', value: 'Mon – Sun · 9 AM – 8 PM' },
  ];

  return (
    <section id={id} className="relative isolate scroll-mt-32 overflow-hidden bg-soft py-20 lg:py-28">
      <div aria-hidden className="absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-40 -z-10 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />

      <div className="container-x">
        <div className="grid overflow-hidden rounded-3xl bg-white shadow-[0_40px_100px_-40px_rgba(0,0,0,0.35)] lg:grid-cols-[0.9fr_1.1fr]">
          {/* left: info panel */}
          <div className="relative isolate overflow-hidden bg-night p-8 text-white sm:p-12">
            <Image src="/images/hero-banner.png" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="-z-20 object-cover object-right opacity-35" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-night via-night/90 to-brand/40" />

            <p className="eyebrow">Book your car care service</p>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">
              Tell Us What <span className="text-brand">Your Car Needs</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Looking for the right protection, detailing or styling solution? Share your vehicle details and our team will help you
              identify the most suitable service.
            </p>

            <ul className="mt-8 space-y-3">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-xs">
                    <FiCheck />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {contacts.map(({ icon: Icon, label, value, href, external }) => {
                const inner = (
                  <>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/10 text-lg text-brand transition group-hover:bg-brand group-hover:text-white">
                      <Icon />
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block text-[10px] font-bold tracking-widest text-white/50 uppercase">{label}</span>
                      <span className="block text-sm leading-snug font-semibold">{value}</span>
                    </span>
                  </>
                );
                const cls = 'group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm transition';
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`${cls} hover:border-brand/60`}>
                        {inner}
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* right: form */}
          <div className="p-8 sm:p-12">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-2xl font-extrabold">Request a Callback</h3>
                <p className="mt-1 text-sm text-muted">Fill in the details below — it takes less than a minute.</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1.5 text-xs font-bold text-brand">
                <TbBolt /> Quick response
              </span>
            </div>
            <EnquiryForm defaultService={defaultService} />
          </div>
        </div>
      </div>
    </section>
  );
}
