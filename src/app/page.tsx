import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import {
  TbAward,
  TbCar,
  TbCertificate,
  TbUserStar,
} from 'react-icons/tb';
import AboutIntro from '@/components/AboutIntro';
import DetailingResults from '@/components/DetailingResults';
import FaqSection from '@/components/FaqSection';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import WhyChooseUs from '@/components/WhyChooseUs';
import ServicesCarousel from '@/components/ServicesCarousel';
import { EnquirySection } from '@/components/sections';
import { LocationSection, SectionHeading } from '@/components/ui';
import { homeFaqs } from '@/data/faqs';
import { site, whatsappLink } from '@/lib/site';

const highlights = [
  { icon: TbAward, label: 'Premium 3M Solutions' },
  { icon: TbUserStar, label: 'Trained Professionals' },
  { icon: TbCertificate, label: 'Quality Workmanship' },
  { icon: TbCar, label: 'Complete Car Care' },
];

const packages = [
  {
    name: 'Essential Care',
    blurb: 'A practical option for regular vehicle maintenance.',
    items: ['Exterior Care', 'Interior Cleaning', 'Basic Detailing', 'Vehicle Inspection'],
  },
  {
    name: 'Premium Care',
    blurb: 'A complete option for owners looking for enhanced appearance and protection.',
    items: ['Exterior Cleaning', 'Interior Cleaning', 'Paint Care', 'Premium Protection Options'],
    featured: true,
  },
  {
    name: 'Complete Car Care',
    blurb: 'A comprehensive solution combining protection, maintenance and styling.',
    items: ['Complete Detailing', 'Paint Protection Options', 'Interior Care', 'Exterior Protection', 'Styling Consultation'],
  },
];

const work = [
  { img: '/images/anti-corrosion.webp', label: '3M Anti-Corrosion Treatment', href: '/services/anti-corrosion' },
  { img: '/images/car-detailing-in-kanakapura-road-complete-interior-and-exterior-guide.webp', label: '3M Paint Protection Film', href: '/services/paint-protection-film' },
  { img: '/images/sun-control-film-for-cars-in-bengaluru-complete-protection-guide.png', label: '3M Sun Control Film', href: '/services/sun-control-film' },
  { img: '/images/3m-interior-germkleen-treatment-bangalore.png', label: '3M Car Interior Cleaning', href: '/services/car-interior-cleaning' },
  { img: '/images/car-detailing-in-nagasandra-complete-interior-and-exterior-guide.webp', label: '3M Car Detailing', href: '/services/car-detailing' },
  { img: '/images/sun-control-film-for-cars-in-kanakapura-road-complete-protection-guide.webp', label: '3M Ceramic & Graphene Coating', href: '/services/ceramic-coating' },
];


export const metadata: Metadata = {
  title: { absolute: '3M Car Care Studio in Bellandur | PPF & Ceramic Coating' },
  description:
    '3M car care studio in Bellandur, Bengaluru, opp. RMZ Ecoworld. PPF, ceramic & graphene coating, sun film, detailing and interior cleaning. Book today.',
  alternates: { canonical: 'https://www.3mcarcarebellandur.com/' },
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-night text-white">
        <Image src="/images/hero-banner.png" alt="" fill preload sizes="100vw" className="-z-20 object-cover object-right" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/80 to-transparent" />
        <div className="container-x pt-20 pb-36 lg:pt-28 lg:pb-44">
          <p className="eyebrow">Premium care. Perfect finish.</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] font-extrabold sm:text-5xl lg:text-[64px]">
            Premium <span className="text-brand">3M Car Care Studio</span> in {site.location}
          </h1>
          <p className="mt-6 max-w-xl leading-relaxed text-white/80">
            Give your car the professional care it deserves with trusted 3M car protection, detailing and styling solutions. From
            Paint Protection Film and ceramic coatings to interior cleaning, sun control films and car mats, we provide complete
            automotive care under one roof at 3M Car Care Studio in {site.location}, opposite RMZ Ecoworld.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="#enquiry" className="btn-primary">
              Book Your Slot <FiArrowRight />
            </Link>
            <Link href="#services" className="btn-outline-light">
              Explore Services <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <div className="relative z-10 -mt-20 bg-[linear-gradient(to_bottom,transparent_5rem,var(--color-night)_5rem)] pb-10">
        <div className="container-x">
          <ul className="grid border-t-2 border-brand bg-night-2/95 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-4 border-b border-white/10 px-6 py-6 text-white sm:border-r">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand/15 text-xl text-brand">
                  <Icon />
                </span>
                <span className="font-heading text-[13px] font-extrabold tracking-wide uppercase">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <AboutIntro />

      {/* Services */}
      <ServicesCarousel />

      <DetailingResults />

      <WhyChooseUs />

      {/* Packages */}
      <section className="bg-soft py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Car care packages" title="Choose the Right Car Care Package">
            <p>
              Not sure which services your vehicle needs? Choose a package based on your car&apos;s current condition and your
              protection requirements.
            </p>
          </SectionHeading>
          <div className="mx-auto grid max-w-5xl items-center gap-6 lg:grid-cols-3">
            {packages.map((p) => (
              <div
                key={p.name}
                className={`relative flex flex-col p-8 ${
                  p.featured ? 'border border-brand bg-night text-white shadow-2xl lg:py-12' : 'border border-line bg-white'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-8 bg-brand px-3 py-1 font-heading text-[10px] font-extrabold tracking-widest text-white uppercase">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-extrabold">{p.name}</h3>
                <p className={`mt-2 text-sm ${p.featured ? 'text-white/70' : 'text-muted'}`}>{p.blurb}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-center gap-3">
                      <FiCheck className="text-brand" /> {it}
                    </li>
                  ))}
                </ul>
                <Link href="#enquiry" className={`${p.featured ? 'btn-white' : 'btn-primary'} mt-8`}>
                  Enquire Now <FiArrowRight />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our work */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Our work" title="Real Cars. Real Transformations.">
            <p>
              See the difference professional car care can make. Our work covers vehicle protection, detailing, interior care,
              comfort and automotive styling.
            </p>
          </SectionHeading>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {work.map((w) => (
              <Link key={w.label} href={w.href} className="group relative block aspect-[4/3] overflow-hidden bg-night">
                <Image
                  src={w.img}
                  alt={w.label}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent" />
                <span className="absolute bottom-4 left-5 flex items-center gap-2 font-heading text-xs font-extrabold tracking-widest text-white uppercase">
                  {w.label} <FiArrowRight className="text-brand opacity-0 transition group-hover:opacity-100" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />

      <LocationSection />
      <Testimonials />
      <EnquirySection />

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-brand py-16 text-white">
        <div className="absolute -top-24 -right-24 -z-10 h-72 w-72 rounded-full bg-white/10" />
        <div className="container-x flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Your Car Deserves Professional Care</h2>
            <p className="mt-3 text-white/85">
              Protect the paint. Refresh the interior. Improve driving comfort. Enhance the finish. Personalise your vehicle with
              professional 3M car care solutions at 3M Car Care Studio in {site.location}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="#enquiry" className="btn bg-night text-white hover:bg-white hover:text-ink">
              Book an Appointment <FiArrowRight />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn border border-white text-white hover:bg-white hover:text-ink">
              <FaWhatsapp className="text-base" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <FaqSection faqs={homeFaqs} eyebrow="Answer to common queries" />
    </>
  );
}
