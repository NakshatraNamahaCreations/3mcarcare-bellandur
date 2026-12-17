import type { Metadata } from 'next';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight, FiCheckCircle, FiPhone } from 'react-icons/fi';
import { site, whatsappLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Thank You',
  description: `Thanks for contacting 3M Car Care Studio ${site.location}. Our team will get in touch with you shortly.`,
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="bg-night py-28 text-center text-white sm:py-32">
      <div className="container-x">
        <FiCheckCircle className="mx-auto text-7xl text-brand" />
        <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">Thank You! Your Enquiry Has Been Received.</h1>
        <p className="mx-auto mt-4 max-w-xl text-white/70">
          Our team at 3M Car Care Studio {site.location} will call you shortly to understand your requirement and confirm a convenient
          slot. We&apos;re open {site.hoursShort}.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/60">Need a quicker response? Reach us directly:</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a href={site.phoneHref} className="btn-primary">
            <FiPhone /> {site.phone}
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn bg-whatsapp text-white hover:brightness-95">
            <FaWhatsapp /> WhatsApp Us
          </a>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-outline-light">
            Back to Home <FiArrowRight />
          </Link>
          <Link href="/services" className="btn-outline-light">
            Explore Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
