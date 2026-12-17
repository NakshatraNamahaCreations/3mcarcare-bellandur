import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

export default function NotFound() {
  return (
    <section className="bg-night py-32 text-center text-white">
      <div className="container-x">
        <p className="font-heading text-8xl font-extrabold text-brand">404</p>
        <h1 className="mt-4 text-3xl font-extrabold">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-white/70">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary">
            Back to Home <FiArrowRight />
          </Link>
          <Link href="/services" className="btn-outline-light">
            Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
