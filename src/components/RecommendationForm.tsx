'use client';

import { useState, type FormEvent } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import { FiArrowRight } from 'react-icons/fi';
import { site, whatsappLink } from '@/lib/site';
import { submitForm } from '@/lib/submitForm';

const vehicleTypes = ['Hatchback', 'Sedan', 'SUV', 'Luxury / Sports Car', 'Commercial Vehicle', 'Other'];
const concerns = [
  'Paint protection for a new car',
  'Restore gloss & finish',
  'Interior cleaning & refresh',
  'Sun / heat control',
  'Underbody / anti-rust protection',
  'Styling & customisation',
  'Not sure — please recommend',
];

export default function RecommendationForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle');
  const router = useRouter();
  const [fallback, setFallback] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setFallback(
      whatsappLink(
        `Hi, I'd like a car care recommendation.\nName: ${data.name}\nPhone: ${data.phone}\nVehicle type: ${data.vehicleType}\nConcern: ${data.concern}`,
      ),
    );
    setState('sending');
    try {
      await submitForm('recommendation', { ...data, service: 'Recommendation request', source: 'recommendation' });
      router.push('/thank-you');
    } catch {
      setState('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="rec-name" className="field-label">
            Name
          </label>
          <input id="rec-name" name="name" required className="field" placeholder="Your name" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="rec-phone" className="field-label">
            Phone
          </label>
          <input id="rec-phone" name="phone" type="tel" required pattern="[0-9+ -]{10,15}" className="field" placeholder="10-digit mobile" autoComplete="tel" />
        </div>
      </div>
      <div>
        <label htmlFor="rec-vehicle" className="field-label">
          Vehicle Type
        </label>
        <select id="rec-vehicle" name="vehicleType" required defaultValue="" className="field">
          <option value="" disabled>
            Select your car
          </option>
          {vehicleTypes.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="rec-concern" className="field-label">
          Your Concern
        </label>
        <select id="rec-concern" name="concern" required defaultValue="" className="field">
          <option value="" disabled>
            Select your concern
          </option>
          {concerns.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="rec-location" className="field-label">
          Preferred Location
        </label>
        <select id="rec-location" name="location" className="field" defaultValue={site.location}>
          <option>{site.location}</option>
        </select>
      </div>
      {state === 'error' && (
        <div role="alert" className="border-l-4 border-brand bg-brand/5 px-4 py-3 text-sm">
          We couldn&apos;t send your request right now.{' '}
          <a href={fallback} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-whatsapp">
            <FaWhatsapp /> Send it on WhatsApp
          </a>
        </div>
      )}
      <button type="submit" disabled={state === 'sending'} className="btn-primary w-full disabled:opacity-60">
        {state === 'sending' ? 'Sending…' : 'Get a Recommendation'} <FiArrowRight />
      </button>
      <p className="text-center text-xs text-muted">We&apos;ll get back to you within 24 hours during business days.</p>
    </form>
  );
}
