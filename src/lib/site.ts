// Business details for the Bellandur studio. Update contact details here and they
// change everywhere on the site.

const address = '6B, opposite RMZ Ecoworld, Bellandur, Bengaluru, Karnataka 560103';

export const site = {
  name: '3M Car Care Studio',
  location: 'Bellandur',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.3mcarcarebellandur.com',
  tagline: 'Professional car protection, detailing, interior care and automotive styling solutions for your vehicle.',

  phone: '+91 86608 35267',
  phoneHref: 'tel:+918660835267',
  whatsapp: '918660835267',
  email: '3mcarcare.ecoworld@gmail.com',
  // Web3Forms access key for the website forms (free key from web3forms.com, sends to `email` above).
  web3formsKey: '44b03d03-9aa6-45b1-90ec-2ef5ff9e6cbb',
  instagram: 'https://www.instagram.com/3mcarcarehsrlayout',

  hours: 'Monday – Sunday | 9:00 AM – 8:00 PM',
  hoursShort: 'Mon – Sun · 9:00 AM – 8:00 PM',

  address,
  addressLines: ['3M Car Care Studio, Bellandur', '6B, opposite RMZ Ecoworld', 'Bellandur, Bengaluru', 'Karnataka - 560103'],
  // Studio pin: 12°55'16.3"N 77°41'02.3"E
  geo: { lat: 12.9212, lng: 77.683983 },
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3888.7902297679993!2d77.68140787507554!3d12.921199787389584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTLCsDU1JzE2LjMiTiA3N8KwNDEnMDIuMyJF!5e0!3m2!1sen!2sin!4v1793012965651!5m2!1sen!2sin',
  directions: "https://www.google.com/maps/place/12%C2%B055'16.3%22N+77%C2%B041'02.3%22E/@12.9212,77.683983,17z",
};

export function whatsappLink(text = `Hi, I'd like to know more about 3M Car Care Studio, ${site.location}.`) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact Us' },
];
