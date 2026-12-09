import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import {
  BUSINESS_INFO,
  VEHICLE_CATEGORIES,
  type VehicleTypeSlug,
} from '../data/abujacarData';

interface FooterSectionProps {
  onNavigate: (route: string, category?: VehicleTypeSlug) => void;
  onOpenInquiry: (subject: string) => void;
}

export function FooterSection({ onNavigate, onOpenInquiry }: FooterSectionProps) {
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const bodyTypes = VEHICLE_CATEGORIES.filter((c) => c.group === 'body-type');

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubmitted(true);
  };

  return (
    <footer id="contact" className="bg-zinc-950 text-zinc-200 pt-14 sm:pt-20 pb-10 sm:pb-12 border-t border-white/10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Top Contact & Showroom Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 sm:pb-16 border-b border-white/10">
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="flex items-center gap-3 cursor-pointer"
            >
              <img
                src={BUSINESS_INFO.logoPath}
                alt="Abuja Car"
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-full object-cover ring-1 ring-[#C8A253]/50"
              />
              <span className="font-display text-2xl font-semibold text-white">Abuja Car</span>
            </button>

            <p className="mt-5 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-md">
              {BUSINESS_INFO.mission}
            </p>

            {/* Newsletter Subscription */}
            <div className="mt-8">
              <h3 className="font-display text-base font-semibold text-white">
                Subscribe To Our Newsletter
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Stay up to date with the latest deals, promotions, and tips
              </p>

              {!newsletterSubmitted ? (
                <form onSubmit={handleNewsletterSubmit} className="mt-3 flex max-w-md gap-2" noValidate>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (newsletterError) setNewsletterError('');
                    }}
                    placeholder="Enter Your Email..."
                    aria-label="Email address for newsletter"
                    required
                    className="flex-1 min-h-[46px] rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-[#C8A253] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-[#C8A253] text-zinc-950 hover:bg-[#D7B56B] transition-colors cursor-pointer"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </button>
                </form>
              ) : (
                <div className="mt-3 flex flex-col gap-2 rounded-xl border border-[#C8A253]/30 bg-[#C8A253]/10 p-3.5 max-w-md">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#C8A253]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Email validated: {email}</span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    To complete your newsletter request with Abuja Car directly,{' '}
                    <a
                      href={`mailto:${BUSINESS_INFO.email}?subject=Newsletter%20Subscription&body=Please%20add%20${encodeURIComponent(
                        email
                      )}%20to%20the%20Abuja%20Car%20newsletter.`}
                      className="underline text-[#C8A253] hover:text-white"
                    >
                      send via email
                    </a>{' '}
                    or{' '}
                    <a
                      href={BUSINESS_INFO.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-[#C8A253] hover:text-white"
                    >
                      subscribe on abujacar.com
                    </a>
                    .
                  </p>
                </div>
              )}
              {newsletterError && (
                <p className="mt-2 text-xs text-amber-400" role="alert">
                  {newsletterError}
                </p>
              )}
            </div>
          </div>

          {/* Right Columns: Contact, Vehicle Types, Pages & Company */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Address, Phone, Hours */}
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A253]">
                Address &amp; Hours
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#C8A253] shrink-0 mt-0.5" />
                  <span>{BUSINESS_INFO.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 text-[#C8A253] shrink-0" />
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with Abuja Car on WhatsApp"
                    className="font-mono tabular-nums hover:text-[#C8A253] transition-colors"
                  >
                    {BUSINESS_INFO.phone} (WhatsApp)
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#C8A253] shrink-0" />
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="hover:text-[#C8A253] transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </li>
              </ul>

              <div className="mt-5 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  <Clock className="h-3.5 w-3.5 text-[#C8A253]" />
                  <span>Timings</span>
                </div>
                <dl className="mt-2.5 space-y-1.5 text-xs text-zinc-300">
                  {BUSINESS_INFO.hours.map((item) => (
                    <div key={item.days} className="flex justify-between gap-2">
                      <dt className="text-zinc-400">{item.days}:</dt>
                      <dd className="font-mono tabular-nums text-zinc-200">{item.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Vehicle Types */}
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A253]">
                Vehicle Types
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                {bodyTypes.map((type) => (
                  <li key={type.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate('/fleet', type.id)}
                      className="hover:text-[#C8A253] transition-colors text-left cursor-pointer"
                    >
                      {type.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company & Pages */}
            <div className="flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A253]">
                  Company &amp; Pages
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('/about')}
                      className="hover:text-[#C8A253] transition-colors cursor-pointer"
                    >
                      About Us
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('/team')}
                      className="hover:text-[#C8A253] transition-colors cursor-pointer"
                    >
                      Team
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('/faq')}
                      className="hover:text-[#C8A253] transition-colors cursor-pointer"
                    >
                      FAQ
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('/blog')}
                      className="hover:text-[#C8A253] transition-colors cursor-pointer"
                    >
                      Blog &amp; News
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact')}
                      className="hover:text-[#C8A253] transition-colors cursor-pointer"
                    >
                      Contact Us
                    </button>
                  </li>
                </ul>
              </div>

              {/* Follow Us & App Links */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                  Follow Us &amp; App
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-300">
                  {(['Facebook', 'X', 'YouTube', 'Instagram'] as const).map((platform) => (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => onOpenInquiry(`Social & Community (${platform})`)}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 hover:border-[#C8A253]/60 hover:text-[#C8A253] transition-colors cursor-pointer"
                    >
                      {platform}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/app')}
                    className="rounded-lg border border-white/15 bg-black px-3 py-1.5 text-[11px] font-medium text-white hover:border-[#C8A253] transition-colors cursor-pointer"
                  >
                    App Store
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/app')}
                    className="rounded-lg border border-white/15 bg-black px-3 py-1.5 text-[11px] font-medium text-white hover:border-[#C8A253] transition-colors cursor-pointer"
                  >
                    Google Play
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Section Page Links */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>Copyright © 2026 All Rights Reserved · Abuja Car</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {[
              { label: 'Home', route: '/' },
              { label: 'Browse Cars', route: '/fleet' },
              { label: 'Featured', route: '/featured' },
              { label: 'How It Works', route: '/how-it-works' },
              { label: 'Reviews', route: '/reviews' },
              { label: 'Why Choose Us', route: '/why-choose' },
              { label: 'Offers', route: '/offers' },
              { label: 'App', route: '/app' },
              { label: 'Videos & Partners', route: '/media' },
              { label: 'Contact', route: '/contact' },
            ].map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="hover:text-zinc-300 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
