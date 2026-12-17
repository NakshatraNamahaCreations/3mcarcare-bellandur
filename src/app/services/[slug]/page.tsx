import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import { TbCertificate, TbHeadset, TbMapPin, TbTools } from 'react-icons/tb';
import FaqSection from '@/components/FaqSection';
import { EnquirySection, ServiceCard } from '@/components/sections';
import { AccentTitle, CtaBanner, PageHero, SectionHeading, ServiceIcon } from '@/components/ui';
import { getService, services } from '@/data/services';
import { site, whatsappLink } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<'/services/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: { absolute: s.metaTitle ?? `${s.name} | 3M Car Care Studio in ${site.location}` },
    description: s.metaDescription ?? s.intro,
    alternates: { canonical: s.canonical ?? `/services/${s.slug}` },
    openGraph: { images: [s.image] },
  };
}

export default async function ServicePage({ params }: PageProps<'/services/[slug]'>) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);
  const related = [...others.filter((s) => s.pillar === service.pillar), ...others.filter((s) => s.pillar !== service.pillar)].slice(0, 3);
  const badges = [
    { icon: TbMapPin, label: `3M Car Care Studio in ${site.location}` },
    { icon: TbCertificate, label: 'Certified 3M Products' },
    { icon: TbTools, label: 'Professional Installation' },
    { icon: TbHeadset, label: 'Post-Service Support' },
  ];

  return (
    <>
      <PageHero
        image={service.image}
        eyebrow={service.eyebrow}
        title={<AccentTitle text={service.title} />}
        subtitle={service.tagline}
        breadcrumbs={[{ href: '/', label: 'Home' }, { href: '/services', label: 'Services' }, { label: service.name }]}
      >
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75">{service.intro}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="#enquiry" className="btn-primary">
            Send an Enquiry <FiArrowRight />
          </Link>
          <a
            href={whatsappLink(`Hi, I'd like to know more about ${service.name} at your ${site.location} studio.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-light"
          >
            <FaWhatsapp className="text-base" /> WhatsApp Us
          </a>
        </div>
      </PageHero>

      <div className="bg-night-2 text-white">
        <ul className="container-x grid grid-cols-2 lg:grid-cols-4">
          {badges.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 border-white/10 py-5 pr-4 text-sm font-semibold odd:border-r lg:border-r lg:last:border-r-0 lg:pl-6 lg:first:pl-0">
              <span className="grid h-9 w-9 shrink-0 place-items-center border border-white/15 text-lg text-brand">
                <Icon />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>

      {/* Overview */}
      <section className="py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <p className="eyebrow">Overview</p>
            <h2 className="mt-5 border-t border-line pt-6 text-3xl leading-tight font-extrabold sm:text-4xl">{service.overviewTitle}</h2>
            <span className="mt-6 inline-flex items-center gap-2 bg-brand/10 px-3 py-1.5 font-heading text-[10px] font-extrabold tracking-widest text-brand uppercase">
              <ServiceIcon name={service.icon} /> {service.pillar === 'protect' ? 'Protection' : service.pillar === 'preserve' ? 'Care' : 'Enhancement'}
            </span>
          </div>
          <p className="border-l-2 border-brand pl-6 text-[16px] leading-[1.9] text-ink-soft first-letter:float-left first-letter:mr-2 first-letter:font-heading first-letter:text-5xl first-letter:leading-none first-letter:font-extrabold first-letter:text-brand">
            {service.overview}
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-night py-20 text-white lg:py-24">
        <div className="container-x">
          <SectionHeading
            dark
            eyebrow="Service highlights"
            title={
              <>
                The details that <span className="text-brand">matter.</span>
              </>
            }
          >
            <p>Every service is built around precision, transparency and attention to detail — from the first inspection to the final handover.</p>
          </SectionHeading>
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
            {service.highlights.map((h, i) => (
              <div key={h.title} className="border border-white/10 bg-night-3 p-8 transition hover:border-brand/60">
                <span className="font-heading text-xs font-extrabold text-brand">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-xl font-bold">{h.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-soft py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Key features" title="What’s Included" />
          <ul className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-4 border-t-4 border-brand bg-white p-5 font-heading text-sm font-bold">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <FiCheck />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ready to book */}
      <section className="relative overflow-hidden border-l-4 border-brand bg-night py-16 text-white">
        <div className="absolute -right-32 -bottom-32 h-80 w-80 rounded-full bg-brand/20 blur-3xl" />
        <div className="container-x relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="eyebrow">Ready to book?</p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Talk to Our Team &amp; <span className="text-brand">Reserve Your Slot</span>
            </h2>
            <p className="mt-3 max-w-xl text-white/70">
              Visit 3M Car Care Studio in {site.location}, opposite RMZ Ecoworld, for {service.name}, or send us an enquiry and
              our team will get in touch to plan your visit.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="#enquiry" className="btn-primary lg:w-60">
              Send an Enquiry <FiArrowRight />
            </Link>
            <a
              href={whatsappLink(`Hi, I'd like to book ${service.name} at your ${site.location} studio.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light lg:w-60"
            >
              <FaWhatsapp className="text-base" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {service.faqs.length > 0 && <FaqSection faqs={service.faqs} />}
      <EnquirySection defaultService={service.name} />

      {related.length > 0 && (
        <section className="py-20 lg:py-24">
          <div className="container-x">
            <SectionHeading eyebrow="You may also need" title="Related Services" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
}
