import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import {
  TbChecklist,
  TbEye,
  TbHandFinger,
  TbHeart,
  TbLeaf,
  TbMessages,
  TbSearch,
  TbShieldCheck,
  TbSparkles,
  TbTarget,
  TbTools,
  TbWand,
} from 'react-icons/tb';
import FaqSection from '@/components/FaqSection';
import { PageHero, SectionHeading } from '@/components/ui';
import { aboutFaqs } from '@/data/faqs';
import { services } from '@/data/services';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'About Us | Best 3M Car Care Studio in Bellandur' },
  description:
    'Meet 3M Car Care Studio Bellandur: skilled technicians, dedicated work bays and careful prep for car protection, detailing and styling in Bangalore.',
  alternates: { canonical: 'https://www.3mcarcarebellandur.com/about/' },
};

const pillars = [
  { key: 'protect', icon: TbShieldCheck, title: 'Protect', body: 'Protect your vehicle from everyday exposure and surface damage.' },
  { key: 'preserve', icon: TbLeaf, title: 'Preserve', body: 'Maintain the condition, cleanliness and comfort of your vehicle.' },
  { key: 'enhance', icon: TbWand, title: 'Enhance', body: "Improve your vehicle's finish and personalise its appearance." },
] as const;

const standards = [
  { icon: TbChecklist, title: 'Careful Preparation', body: 'We inspect the vehicle and prepare the required surfaces before beginning the service.' },
  { icon: TbTools, title: 'Professional Application', body: 'Our team follows proper application methods to achieve a clean and consistent finish.' },
  { icon: TbSearch, title: 'Detail-Focused Work', body: 'We pay attention to small details that can make a noticeable difference to the final result.' },
  { icon: TbMessages, title: 'Clear Communication', body: 'We explain the recommended service, process and care requirements before starting the work.' },
  { icon: TbSparkles, title: 'Final Quality Check', body: 'Every vehicle is checked after completion before it is handed back to the customer.' },
];

const teamApproach = [
  'Detail-focused workmanship',
  'Careful vehicle handling',
  'Proper surface preparation',
  'Professional application',
  'Clear customer communication',
  'Final quality inspection',
];

const studio = [
  { title: 'Dedicated Work Areas', body: "Each service is handled with appropriate preparation and attention to the vehicle's condition." },
  { title: 'Protection & Coatings', body: 'Protect and enhance your vehicle with 3M Paint Protection Film, 3M Graphene Coating, 3M Ceramic Coating and 3M Sun Control Film.' },
  { title: 'Interior & Vehicle Care', body: 'Maintain your cabin and vehicle with 3M Car Detailing, 3M Car Interior Cleaning, 3M Rodent Repellent Treatment and 3M Car Mats.' },
  { title: 'Long-Term Protection', body: 'Support long-term vehicle protection with 3M Anti-Corrosion Treatment for the underbody and vulnerable panels.' },
];

const promise = [
  { icon: TbTarget, title: 'Quality', body: 'Professional products and quality-focused workmanship.' },
  { icon: TbHeart, title: 'Care', body: 'Careful handling of your vehicle throughout the service.' },
  { icon: TbHandFinger, title: 'Precision', body: 'Attention to detail from preparation to final inspection.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/about-img.png"
        eyebrow="Who we are"
        title={
          <>
            Best <span className="text-brand">3M Car Care Studio</span> in {site.location}
          </>
        }
        subtitle="Driven by Care. Defined by Detail."
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'About Us' }]}
      >
        <div className="mt-4 max-w-xl space-y-2 text-sm leading-relaxed text-white/75">
          <p>
            Great car care is about more than making a vehicle look good. It is about protecting the finish, maintaining the
            interior and keeping your car ready for everyday driving.
          </p>
          <p>
            At 3M Car Care Studio in {site.location}, opposite RMZ Ecoworld, we provide professional protection, detailing and styling
            solutions for car owners looking for quality vehicle care in Bangalore.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact#enquiry" className="btn-primary">
            Book Your Slot <FiArrowRight />
          </Link>
          <Link href="/services" className="btn-outline-light">
            Explore Services <FiArrowRight />
          </Link>
        </div>
      </PageHero>

      {/* Who we are */}
      <section className="py-20 lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/5] max-h-[560px] w-full overflow-hidden">
            <Image src="/images/blog-details-img-1.jpg" alt="Technician working on a car" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute bottom-6 left-6 bg-brand px-5 py-4 text-white">
              <span className="block font-heading text-3xl font-extrabold">10</span>
              <span className="font-heading text-[10px] font-extrabold tracking-widest uppercase">3M car care services</span>
            </div>
          </div>
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">
              More Than Car Care. <span className="text-brand">It&apos;s Care for What You Drive.</span>
            </h2>
            <p className="mt-5 text-muted">Every car has different requirements based on its condition, usage and owner&apos;s expectations.</p>
            <p className="mt-3 text-muted">
              At our {site.location} studio, we understand these requirements before recommending a suitable service.
            </p>
            <p className="eyebrow mt-8">Our car care services</p>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="flex items-center gap-2 hover:text-brand">
                    <FiCheck className="shrink-0 text-brand" /> {s.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              From paint protection and coatings to interior care and styling, we offer complete 3M car care services in Bangalore.
            </p>
            <Link href="/services" className="btn-outline-dark mt-7">
              Explore Our Services <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-soft py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Our mission & vision" title="What Drives Us Forward" />
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <div className="border-t-4 border-brand bg-white p-8 sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-brand/10 text-2xl text-brand">
                <TbTarget />
              </span>
              <h3 className="mt-6 text-2xl font-extrabold">Our Mission</h3>
              <p className="mt-3 text-muted">Our mission is to make professional car care reliable, convenient and customer-focused.</p>
              <p className="mt-3 text-muted">
                We combine quality products, proper preparation and professional application to help protect and maintain every
                vehicle.
              </p>
            </div>
            <div className="border-t-4 border-brand bg-night p-8 text-white sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-brand/20 text-2xl text-brand">
                <TbEye />
              </span>
              <h3 className="mt-6 text-2xl font-extrabold">Our Vision</h3>
              <p className="mt-3 text-white/70">We aim to become a trusted destination for professional vehicle care in Bangalore.</p>
              <p className="mt-3 text-white/70">Our focus is on consistent workmanship, clear communication and customer satisfaction.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Our car care philosophy" title="Every Detail Has a Purpose">
            <p>Our approach to car care is based on three simple goals: Protect, Preserve and Enhance.</p>
          </SectionHeading>
          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map(({ key, icon: Icon, title, body }, i) => (
              <div key={key} className="relative border border-line p-8">
                <span className="absolute top-5 right-6 font-heading text-5xl font-extrabold text-ink/5">{String(i + 1).padStart(2, '0')}</span>
                <span className="grid h-12 w-12 place-items-center bg-brand/10 text-2xl text-brand">
                  <Icon />
                </span>
                <h3 className="mt-6 text-2xl font-extrabold">{title}</h3>
                <p className="mt-3 text-sm text-muted">{body}</p>
                <p className="mt-6 border-t border-line pt-5 font-heading text-[10px] font-extrabold tracking-widest text-brand uppercase">
                  Services include:
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {services
                    .filter((s) => s.pillar === key)
                    .map((s) => (
                      <li key={s.slug} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        <Link href={`/services/${s.slug}`} className="hover:text-brand">
                          {s.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-muted">
            Every recommendation at our {site.location} studio is based on what your vehicle actually needs.
          </p>
          <p className="mt-6 border-t border-line pt-6 text-center font-heading font-bold">
            Protect what matters. Preserve what you value. <span className="text-brand">Enhance what makes your car yours.</span>
          </p>
        </div>
      </section>

      {/* Standards */}
      <section className="bg-night py-20 text-white lg:py-24">
        <div className="container-x">
          <SectionHeading dark eyebrow="Our standards" title="The Standard Behind Every Detail">
            <p>At our {site.location} studio, quality starts before the actual treatment.</p>
          </SectionHeading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {standards.map(({ icon: Icon, title, body }, i) => (
              <div key={title} className="relative flex gap-4 border border-white/10 bg-night-2 p-6">
                <span className="absolute top-4 right-5 font-heading text-xs font-bold text-white/30">{String(i + 1).padStart(2, '0')}</span>
                <span className="grid h-10 w-10 shrink-0 place-items-center bg-brand/20 text-xl text-brand">
                  <Icon />
                </span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">People behind the care</p>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">
              Skilled Hands. <span className="text-brand">Thoughtful Care.</span>
            </h2>
            <p className="mt-5 text-muted">Good results depend on proper preparation, skilled application and careful finishing.</p>
            <p className="mt-3 text-muted">
              Our team handles paint protection, coatings, detailing, interiors, sun control films, vehicle styling and protective
              treatments with attention to detail.
            </p>
            <p className="eyebrow mt-8">Our team approach</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {teamApproach.map((t) => (
                <li key={t} className="flex items-center gap-3 border border-line px-4 py-3 text-sm">
                  <FiCheck className="text-brand" /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              We focus on completing every service with care rather than rushing through the process.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative mt-10 aspect-[3/4] overflow-hidden">
              <Image src="/images/graphene-coating-in-kanakapura-road-a-complete-car-care-guide.webp" alt="Graphene coating application" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src="/images/car-detailing-services-in-bengalur-complete-interior-and-exterior-guide.png" alt="Car detailing in progress" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Studio */}
      <section className="bg-soft py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="The studio experience" title="Where Professional Car Care Happens">
            <p>Our {site.location} studio provides an organised environment for professional vehicle care.</p>
          </SectionHeading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {studio.map((s, i) => (
              <div key={s.title} className="border-b-4 border-brand bg-white p-7">
                <span className="font-heading text-sm font-extrabold text-brand">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Our promise" title="Your Car Matters to Us">
            <p>We believe professional car care should be built around quality, care and precision.</p>
            <p>We focus on suitable service recommendations, careful workmanship and transparent communication.</p>
          </SectionHeading>
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
            {promise.map(({ icon: Icon, title, body }) => (
              <div key={title} className="text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-3xl text-white">
                  <Icon />
                </span>
                <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-night py-20 text-white">
        <Image src="/images/hero-banner.png" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/30" />
        <div className="container-x max-w-3xl text-center">
          <p className="eyebrow eyebrow-center">Experience car care done right</p>
          <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">
            Your car is part of your everyday life. <span className="text-brand">Give it the care it deserves.</span>
          </h2>
          <p className="mt-5 text-white/70">
            Your vehicle deserves more than a quick clean. It needs the right protection, maintenance and attention based on how you
            use it. Visit 3M Car Care Studio in {site.location} for professional 3M car care services in Bangalore.
          </p>
          <Link href="/contact#enquiry" className="btn-primary mt-8">
            Book Your Slot <FiArrowRight />
          </Link>
        </div>
      </section>

      <FaqSection faqs={aboutFaqs} eyebrow="Common questions" />
    </>
  );
}
