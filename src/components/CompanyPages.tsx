import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import {
  ABOUT_INFO,
  BLOG_POSTS,
  BUSINESS_INFO,
  FAQ_ITEMS,
  TEAM_MEMBERS,
} from '../data/abujacarData';

export function AboutPage({
  onNavigate,
}: {
  onNavigate: (route: string) => void;
}) {
  return (
    <section className="bg-zinc-50 py-16 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
            About Abuja Car
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
            {ABOUT_INFO.headline}
          </h1>
          <p className="mt-4 text-lg text-zinc-700 leading-relaxed">{ABOUT_INFO.lead}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-zinc-950 text-white p-7 border border-zinc-800">
            <p className="font-mono tabular-nums text-4xl font-semibold text-[#C8A253]">
              {ABOUT_INFO.activeUsers}
            </p>
            <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
              {ABOUT_INFO.activeUsersLabel}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-7 border border-zinc-200">
            <p className="font-mono tabular-nums text-4xl font-semibold text-zinc-950">10+</p>
            <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
              Years of expertise in the automotive business across Nigeria.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-7 border border-zinc-200">
            <p className="font-mono tabular-nums text-4xl font-semibold text-zinc-950">300+</p>
            <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
              Vehicle models spanning compact sedans, spacious SUVs, and luxury flagships.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5 text-base text-zinc-600 leading-relaxed">
            <h2 className="font-display text-2xl font-semibold text-zinc-950">
              Your Trusted Marketplace for Cars &amp; More
            </h2>
            <p>{ABOUT_INFO.story}</p>
            <p>{ABOUT_INFO.editorialNote}</p>
          </div>

          <blockquote className="lg:col-span-5 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
            <p className="text-base font-medium text-zinc-900 leading-relaxed">
              {ABOUT_INFO.quote}
            </p>
            <footer className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#96722B]">
              — {ABOUT_INFO.quoteAttribution}
            </footer>
          </blockquote>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-zinc-200">
          <button
            type="button"
            onClick={() => onNavigate('/team')}
            className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white hover:bg-[#96722B] transition-colors cursor-pointer"
          >
            <span>Meet Our Team</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/fleet')}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 hover:border-zinc-900 transition-colors cursor-pointer"
          >
            <span>Browse Our Fleet</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 hover:border-zinc-900 transition-colors cursor-pointer"
          >
            <span>Contact Showroom</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function TeamPage() {
  return (
    <section className="bg-zinc-50 py-16 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
            Meet Our Team
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
            Meet the People Behind Abuja Car
          </h1>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">
            Our team is passionate about creating a trusted marketplace where buyers and sellers
            can connect with confidence. From customer support to marketplace operations, every
            member plays a role in making Abuja Car simple, reliable, and community-driven.
          </p>
        </div>

        {/* CEO Feature Card */}
        <div className="rounded-2xl bg-zinc-950 text-white p-8 sm:p-10 border border-zinc-800">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A253]">
            {TEAM_MEMBERS[0].role}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
            {TEAM_MEMBERS[0].name}
          </h2>
          <p className="mt-4 text-base text-zinc-300 leading-relaxed max-w-3xl">
            {TEAM_MEMBERS[0].bio}
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.slice(1).map((member) => (
            <div
              key={member.name}
              className="rounded-2xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-950 font-display text-sm font-semibold text-[#C8A253]">
                {member.name.charAt(0)}
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-zinc-950">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-zinc-500">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section className="bg-zinc-50 py-16 lg:py-24">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
            Frequently Asked Questions
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
            Everything You Need to Know Before Getting Started
          </h1>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">
            Whether you’re buying a car, selling a product, or exploring listings, browse through
            the most common questions to understand how Abuja Car works.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white divide-y divide-zinc-200 px-6 sm:px-8">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-lg font-semibold text-zinc-950">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed pr-8">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-6">
          <p className="text-sm text-zinc-600">Still have a question for our team?</p>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="rounded-full bg-zinc-950 px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#96722B] transition-colors cursor-pointer"
          >
            Contact Abuja Car
          </button>
        </div>
      </div>
    </section>
  );
}

export function BlogPage() {
  return (
    <section className="bg-zinc-50 py-16 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
            Abuja Car Blog &amp; News
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
            Automotive Updates &amp; Insights
          </h1>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">
            Stories, vehicle arrivals, and automotive market insights from Abuja Car.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <span className="font-semibold text-[#96722B]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>By {post.author}</span>
                </div>
                <h2 className="mt-3 font-display text-xl font-semibold text-zinc-950 leading-snug">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm text-zinc-600 leading-relaxed">{post.excerpt}</p>
              </div>

              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 pt-4 border-t border-zinc-100 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 hover:text-[#96722B] transition-colors"
              >
                <span>Read full article on AbujaCar.com</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [topic, setTopic] = useState('General Showroom & Fleet Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !userEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail.trim())) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    const mailSubject = encodeURIComponent(`Abuja Car Inquiry: ${topic}`);
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${userEmail.trim()}\nTopic: ${topic}\n\nMessage:\n${
        message.trim() || 'Please share availability and details.'
      }`
    );
    window.location.href = `mailto:${BUSINESS_INFO.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section className="bg-zinc-50 py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
            Contact Us
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
            Let’s Help You Find the Right Car in Abuja
          </h1>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">
            Whether you’re buying, selling, or renting a vehicle, reach out to our team for
            inquiries about listings, pricing, partnerships, or support.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Showroom Info */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href={BUSINESS_INFO.phoneHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-6 hover:border-[#C8A253] transition-colors"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-[#C8A253]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-500">WhatsApp Direct</p>
                <p className="mt-0.5 font-mono tabular-nums text-base font-semibold text-zinc-950">
                  {BUSINESS_INFO.phone}
                </p>
                <p className="mt-0.5 text-xs text-[#96722B]">Tap to chat on WhatsApp</p>
              </div>
            </a>

            <a
              href={BUSINESS_INFO.emailHref}
              className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-6 hover:border-[#C8A253] transition-colors"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-[#C8A253]">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-500">Email Support</p>
                <p className="mt-0.5 text-base font-semibold text-zinc-950">
                  {BUSINESS_INFO.email}
                </p>
              </div>
            </a>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#96722B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-950">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#96722B] shrink-0 mt-0.5" />
                <div className="w-full">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Opening Hours
                  </p>
                  <dl className="mt-2 space-y-1.5 text-sm">
                    {BUSINESS_INFO.hours.map((item) => (
                      <div key={item.days} className="flex justify-between gap-4">
                        <dt className="text-zinc-600">{item.days}:</dt>
                        <dd className="font-mono tabular-nums font-medium text-zinc-950">
                          {item.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
          >
            <h2 className="font-display text-2xl font-semibold text-zinc-950">
              Send an Inquiry
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full min-h-[46px] rounded-xl border border-zinc-200 px-4 py-3 text-base sm:text-sm text-zinc-950 focus:border-[#C8A253] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full min-h-[46px] rounded-xl border border-zinc-200 px-4 py-3 text-base sm:text-sm text-zinc-950 focus:border-[#C8A253] focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-xs font-medium text-zinc-700 mb-1.5">
                Inquiry Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full min-h-[46px] rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base sm:text-sm text-zinc-950 focus:border-[#C8A253] focus:outline-none"
              >
                <option>General Showroom &amp; Fleet Inquiry</option>
                <option>McLaren 765LT Spider Rental</option>
                <option>2023 Mercedes-Benz Maybach S680 (V12)</option>
                <option>2026 Lamborghini Urus SE</option>
                <option>2023 Ford Escape</option>
                <option>20% Off SUV Rentals Offer</option>
                <option>Weekend Warrior Deal (Save 30% on Transfers)</option>
                <option>Business Car Rental Program</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-msg" className="block text-xs font-medium text-zinc-700 mb-1.5">
                Message
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us which vehicle, dates, or service you are looking for..."
                className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-base sm:text-sm text-zinc-950 focus:border-[#C8A253] focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-xs text-red-600" role="alert">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <button
                type="submit"
                className="min-h-[48px] rounded-full bg-zinc-950 px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#96722B] transition-colors cursor-pointer"
              >
                Send via Email
              </button>
              <a
                href={`${BUSINESS_INFO.phoneHref}?text=${encodeURIComponent(
                  `Hello Abuja Car, I would like to inquire about: ${topic}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 hover:border-[#C8A253] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#96722B]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
