import { FaWhatsapp } from 'react-icons/fa';
import { FiPhone } from 'react-icons/fi';
import { site, whatsappLink } from '@/lib/site';
import BackToTop from './BackToTop';

export default function FloatingButtons() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3 sm:right-6 sm:bottom-6">
      <BackToTop />
      <a
        href={site.phoneHref}
        aria-label="Call us"
        className="grid h-12 w-12 place-items-center rounded-full bg-brand text-xl text-white shadow-lg transition hover:scale-110"
      >
        <FiPhone />
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid h-12 w-12 place-items-center rounded-full bg-whatsapp text-2xl text-white shadow-lg transition hover:scale-110"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
