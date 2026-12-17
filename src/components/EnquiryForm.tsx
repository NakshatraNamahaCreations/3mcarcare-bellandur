'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import { FiArrowRight } from 'react-icons/fi';
import { services } from '@/data/services';
import { whatsappLink } from '@/lib/site';
import { submitForm } from '@/lib/submitForm';

type Status = { state: 'idle' | 'sending' } | { state: 'error'; message: string; fallback: string };

export default function EnquiryForm({ variant = 'booking', defaultService = '' }: { variant?: 'booking' | 'contact'; defaultService?: string }) {
  const [status, setStatus] = useState<Status>({ state: 'idle' });
  const serviceRef = useRef<HTMLSelectElement>(null);
  const router = useRouter();

  // Pre-select a service passed as ?service=… (e.g. from the Services page).
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('service');
    if (wanted && serviceRef.current && services.some((s) => s.name === wanted)) serviceRef.current.value = wanted;
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!/^[6-9]\d{9}$/.test(data.phone.replace(/\D/g, '').slice(-10))) {
      setStatus({ state: 'error', message: 'Please enter a valid 10-digit mobile number.', fallback: '' });
      return;
    }

    const summary = [
      `New enquiry — 3M Car Care Studio Bellandur`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.email && `Email: ${data.email}`,
      `Service: ${data.service}`,
      data.vehicle && `Vehicle: ${data.vehicle}`,
      data.date && `Preferred date: ${data.date}`,
      data.message && `Requirement: ${data.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    setStatus({ state: 'sending' });
    try {
      await submitForm('enquiry', { ...data, source: variant });
      form.reset();
      router.push('/thank-you');
    } catch {
      setStatus({
        state: 'error',
        message: 'We couldn’t send your enquiry right now. Please send it to us on WhatsApp instead.',
        fallback: whatsappLink(summary),
      });
    }
  }

  const contact = variant === 'contact';

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor={`${variant}-name`} className="field-label">
          {contact ? 'Your Name *' : 'Name'}
        </label>
        <input id={`${variant}-name`} name="name" required className="field" placeholder="Your full name" autoComplete="name" />
      </div>
      <div>
        <label htmlFor={`${variant}-phone`} className="field-label">
          Phone Number {contact && '*'}
        </label>
        <input
          id={`${variant}-phone`}
          name="phone"
          type="tel"
          required
          inputMode="tel"
          className="field"
          placeholder="10-digit mobile number"
          autoComplete="tel"
        />
      </div>

      {contact && (
        <div>
          <label htmlFor={`${variant}-email`} className="field-label">
            Email Address
          </label>
          <input id={`${variant}-email`} name="email" type="email" className="field" placeholder="you@example.com" autoComplete="email" />
        </div>
      )}

      <div>
        <label htmlFor={`${variant}-service`} className="field-label">
          Select Service {contact && '*'}
        </label>
        <select ref={serviceRef} id={`${variant}-service`} name="service" required defaultValue={defaultService} className="field appearance-auto">
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Not sure — please recommend">Not sure — please recommend</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${variant}-vehicle`} className="field-label">
          Vehicle Make &amp; Model
        </label>
        <input id={`${variant}-vehicle`} name="vehicle" className="field" placeholder="e.g. Hyundai Creta 2023" />
      </div>

      {contact ? (
        <div className="sm:col-span-2">
          <label htmlFor={`${variant}-message`} className="field-label">
            Tell Us About Your Requirement
          </label>
          <textarea id={`${variant}-message`} name="message" rows={4} className="field resize-y" placeholder="Anything we should know about your car?" />
        </div>
      ) : (
        <div className="sm:col-span-2">
          <label htmlFor={`${variant}-date`} className="field-label">
            Preferred Date
          </label>
          <input
            id={`${variant}-date`}
            name="date"
            type="date"
            className="field"
            min={new Date().toISOString().slice(0, 10)}
          />
        </div>
      )}

      {/* honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-col gap-4 sm:col-span-2">
        {status.state === 'error' && (
          <div role="alert" className="border-l-4 border-brand bg-brand/5 px-4 py-3 text-sm text-ink">
            <p>{status.message}</p>
            {status.fallback && (
              <a
                href={status.fallback}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-3 bg-whatsapp px-4 py-2.5 text-white hover:brightness-95"
              >
                <FaWhatsapp className="text-base" /> Send on WhatsApp
              </a>
            )}
          </div>
        )}
        <button type="submit" disabled={status.state === 'sending'} className="btn-primary w-full rounded-lg py-4 disabled:opacity-60 sm:w-auto sm:self-start">
          {status.state === 'sending' ? 'Sending…' : 'Submit Enquiry'} <FiArrowRight />
        </button>
      </div>
    </form>
  );
}
