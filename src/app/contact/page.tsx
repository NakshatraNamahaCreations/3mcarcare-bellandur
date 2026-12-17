import type { Metadata } from 'next';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import EnquiryForm from '@/components/EnquiryForm';
import FaqSection from '@/components/FaqSection';
import { CtaBanner, LocationSection, PageHero, SectionHeading, ServiceIcon } from '@/components/ui';
import { contactFaqs } from '@/data/faqs';
import { services } from '@/data/services';
import { site, whatsappLink } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Contact 3M Car Care Studio Bellandur | Book Now' },
  description:
    'Call, WhatsApp or visit 3M Car Care Studio, 6B opp. RMZ Ecoworld, Bellandur, Bengaluru 560103. Open Mon-Sun, 9 AM-8 PM. Request a callback today.',
  alternates: { canonical: 'https://www.3mcarcarebellandur.com/contact/' },
};

const channels = [
  { icon: FiPhone, label: 'Call Us', value: site.phone, href: site.phoneHref },
  { icon: FaWhatsapp, label: 'WhatsApp Us', value: site.phone, href: whatsappLink(), external: true },
  { icon: FiMail, label: 'Email Us', value: site.email, href: `mailto:${site.email}` },
  { icon: FiClock, label: 'Business Hours', value: site.hoursShort },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/images/contact-img.png"
        eyebrow="Get in touch"
        title={
          <>
            Contact <span className="text-brand">3M Car Care Studio</span> in {site.location}/Bangalore
          </>
        }
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Contact Us' }]}
      >
        <p className="mt-5 max-w-xl text-white/75">
          Professional car care is just a call away. Connect with our team at 3M Car Care Studio in {site.location} for the right care and protection for
          your car.
        </p>
        <p className="mt-4 flex items-start gap-2 text-sm text-white/70">
          <FiMapPin className="mt-0.5 shrink-0 text-brand" /> {site.address}
        </p>
      </PageHero>

      <section className="py-20 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">Let&apos;s talk about your car</p>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">Need Help Choosing the Right Car Care?</h2>
            <p className="mt-5 text-muted">
              Not sure what your car needs? As a trusted 3M Car Care Studio in Bangalore, our team can help you understand the right solution based on your vehicle, its condition
              and your requirements. Whether you&apos;re considering paint protection, coatings, detailing, interior care or styling
              — speak with our team before you decide.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {channels.map(({ icon: Icon, label, value, href, external }) => {
                const body = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center bg-brand text-lg text-white">
                      <Icon />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-heading text-[11px] font-extrabold tracking-widest text-muted uppercase">{label}</span>
                      <span className="block font-semibold break-words">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="flex items-center gap-4 border border-line p-4 transition hover:border-brand"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 border border-line p-4">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div id="enquiry" className="scroll-mt-36 border border-line bg-soft p-6 sm:p-10">
            <p className="eyebrow">Send us your enquiry</p>
            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">Tell Us What Your Car Needs</h2>
            <p className="mt-3 mb-8 text-sm text-muted">
              Share a few details about your vehicle and the service you&apos;re interested in. Our team will get in touch to assist
              you.
            </p>
            <EnquiryForm variant="contact" />
          </div>
        </div>
      </section>

      {/* Services keyword section */}
      <section className="border-t border-line py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we offer"
            title={
              <>
                <span className="text-brand">3M Car Care Studio</span> Services in {site.location}/Bangalore
              </>
            }
          >
            <p>
              From paint protection and coatings to detailing, interior care and styling, we offer the complete range of 3M Car Care
              Studio services in Bangalore — all under one roof at our studio opposite RMZ Ecoworld. Explore a service below or
              contact us to find the right one for your car.
            </p>
          </SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full items-center gap-3 border border-line bg-white p-4 font-semibold transition hover:border-brand"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center bg-brand/10 text-xl text-brand transition group-hover:bg-brand group-hover:text-white">
                    <ServiceIcon name={s.icon} />
                  </span>
                  <span className="text-sm leading-snug">{s.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm text-muted">
            Looking for trusted 3M Car Care Studio services in {site.location}? Call us on{' '}
            <a href={site.phoneHref} className="font-semibold text-brand">
              {site.phone}
            </a>{' '}
            or visit us at {site.address}.
          </p>
        </div>
      </section>

      <div className="bg-soft">
        <LocationSection />
      </div>

      <FaqSection faqs={contactFaqs} eyebrow="Common questions" />

      <CtaBanner eyebrow="Ready to give your car better care?" title="Connect With Our Team & Find the Right Solution">
        <p>
          Whether it&apos;s protection, detailing or styling, our team is ready to help you choose the right care for your vehicle.
          Visit 3M Car Care Studio in {site.location}, opposite RMZ Ecoworld — your nearest 3M Car Care Studio in Bangalore.
        </p>
      </CtaBanner>
    </>
  );
}
