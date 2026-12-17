import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import FaqSection from '@/components/FaqSection';
import RecommendationForm from '@/components/RecommendationForm';
import { CtaBanner, PageHero, SectionHeading, ServiceIcon } from '@/components/ui';
import { servicesFaqs } from '@/data/faqs';
import { services } from '@/data/services';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: '3M Car Care Services in Bellandur, Bangalore' },
  description:
    'Explore 3M car care services in Bellandur: PPF, ceramic & graphene coating, sun control film, detailing, anti-rust, wraps, mats and rodent repellent.',
  alternates: { canonical: 'https://www.3mcarcarebellandur.com/services/' },
};

const needs = [
  { need: "Protect My Car's Paint", service: '3M Paint Protection Film', slug: 'paint-protection-film', body: 'Choose PPF when protection against stone chips, minor scratches and everyday road exposure is your priority.' },
  { need: 'Make My Car Look Glossy', service: '3M Graphene & 3M Ceramic Coating', slug: 'ceramic-coating', body: 'Explore graphene and ceramic coatings when you want enhanced gloss and a premium exterior finish.' },
  { need: 'Refresh My Car', service: '3M Car Detailing', slug: 'car-detailing', body: 'Choose professional car detailing when your vehicle needs focused interior and exterior cleaning and care.' },
  { need: 'Improve Cabin Comfort', service: '3M Sun Control Film', slug: 'sun-control-film', body: 'Choose professionally installed sun control film for car windows when heat and UV exposure are concerns.' },
  { need: "Protect My Car's Underbody", service: '3M Anti-Corrosion Treatment', slug: 'anti-corrosion', body: 'Choose anti-corrosion treatment to help protect the underbody and vulnerable panels from moisture, rust and road exposure.' },
  { need: 'Protect My Car Interior', service: '3M Car Mats', slug: 'car-mats', body: 'Choose 3M Nomad Mats for practical floor protection and easier everyday cabin maintenance.' },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image="/images/service-img.png"
        eyebrow="Our services"
        title={
          <>
            Professional <span className="text-brand">3M Car Care Services</span> in {site.location}
          </>
        }
        subtitle="Protect. Enhance. Maintain Your Car."
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Services' }]}
      >
        <div className="mt-4 max-w-xl space-y-2 text-sm leading-relaxed text-white/75">
          <p>Every drive exposes your vehicle to sunlight, dust, road debris, stains and everyday wear.</p>
          <p>
            At our {site.location} studio, we provide professional vehicle protection, detailing, comfort and styling solutions
            designed around your car&apos;s needs.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact#enquiry" className="btn-primary">
            Book Your Slot <FiArrowRight />
          </Link>
          <Link href="#all-services" className="btn-outline-light">
            View Services <FiArrowRight />
          </Link>
        </div>
      </PageHero>

      <section className="py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Explore our services" title="Professional Car Care Solutions for Every Need">
            <p>
              Your car deserves more than routine cleaning. Our {site.location} studio brings together protection, maintenance,
              detailing and styling solutions under one roof.
            </p>
            <p>
              Whether you have a new car that needs protection or an everyday vehicle that needs professional attention, our
              services are designed to help maintain its appearance, comfort and condition.
            </p>
          </SectionHeading>
          <ul className="flex flex-wrap justify-center gap-3">
            {services.map((s) => (
              <li key={s.slug}>
                <a
                  href={`#${s.slug}`}
                  className="flex items-center gap-2 border border-line px-4 py-2 text-sm transition hover:border-brand hover:text-brand"
                >
                  <ServiceIcon name={s.icon} className="text-brand" /> {s.shortName}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="all-services" className="bg-soft py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Our 10 car care services" title={`Complete 3M Car Care in ${site.location}`} />
          <div className="space-y-8">
            {services.map((s, i) => (
              <article
                id={s.slug}
                key={s.slug}
                className="grid scroll-mt-36 overflow-hidden bg-white shadow-sm lg:grid-cols-2"
              >
                <div className={`relative min-h-[280px] ${i % 2 ? 'lg:order-2' : ''}`}>
                  <Image src={s.image} alt={s.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute top-5 left-5 bg-night/85 px-3 py-1.5 font-heading text-xs font-extrabold text-white">
                    {String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <p className="eyebrow">{s.listing.tagline}</p>
                  <h3 className="mt-4 flex items-center gap-3 text-2xl font-extrabold sm:text-3xl">
                    <ServiceIcon name={s.icon} className="shrink-0 text-brand" /> {s.name}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">{s.listing.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.listing.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 bg-soft px-3 py-1.5 text-xs font-semibold">
                        <FiCheck className="text-brand" /> {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={`/services/${s.slug}`} className="btn-primary">
                      Know More <FiArrowRight />
                    </Link>
                    <Link href={`/contact?service=${encodeURIComponent(s.name)}#enquiry`} className="btn-outline-dark">
                      Enquire
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Choose by your need" title="Not Sure What Your Car Needs?">
            <p>
              You don&apos;t need to know the name of every treatment before visiting us. Start with your requirement and explore
              suitable options with our team.
            </p>
          </SectionHeading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {needs.map((n) => (
              <Link
                key={n.need}
                href={`/services/${n.slug}`}
                className="group border border-line p-7 transition hover:border-brand hover:shadow-lg"
              >
                <h3 className="text-xl font-extrabold">{n.need}</h3>
                <p className="mt-2 font-heading text-sm font-bold text-brand">{n.service}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{n.body}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-heading text-[13px] font-extrabold">
                  Learn more <FiArrowRight className="text-brand transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-night py-20 text-white lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow">Find the right care for your car</p>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">
              Your Car Is Different. <span className="text-brand">So Are Its Needs.</span>
            </h2>
            <div className="mt-5 space-y-3 text-white/70">
              <p>A new car, an everyday commuter and an older vehicle can have very different care requirements.</p>
              <p>We consider your vehicle&apos;s condition, usage and priorities before suggesting suitable options.</p>
              <p>
                You may need paint protection film for a new car, graphene coating for a premium finish, ceramic coating for exterior
                care or interior cleaning to refresh your cabin.
              </p>
              <p>Tell us what concerns you most, and our team can guide you towards an appropriate solution.</p>
            </div>
          </div>
          <div className="bg-white p-7 text-ink sm:p-10">
            <h3 className="mb-6 text-2xl font-extrabold">Get a Personalised Recommendation</h3>
            <RecommendationForm />
          </div>
        </div>
      </section>

      <FaqSection faqs={servicesFaqs} />
      <CtaBanner />
    </>
  );
}
