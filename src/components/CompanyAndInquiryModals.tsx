import { useState, type FormEvent } from 'react';
import { ChevronDown, ExternalLink, Mail, MapPin, MessageCircle, X } from 'lucide-react';
import {
  ABOUT_INFO,
  BLOG_POSTS,
  BUSINESS_INFO,
  FAQ_ITEMS,
  TEAM_MEMBERS,
} from '../data/abujacarData';

export type CompanyModalTab = 'about' | 'team' | 'faq' | 'blog';

interface CompanyModalProps {
  activeTab: CompanyModalTab | null;
  onChangeTab: (tab: CompanyModalTab) => void;
  onClose: () => void;
  onOpenInquiry: (subject: string) => void;
}

export function CompanyInfoModal({
  activeTab,
  onChangeTab,
  onClose,
  onOpenInquiry,
}: CompanyModalProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  if (!activeTab) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Abuja Car Company Information"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden rounded-2xl bg-white border border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header & Tabs */}
        <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4 bg-zinc-50">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'about', label: 'About Us' },
                { id: 'team', label: 'Team' },
                { id: 'faq', label: 'FAQ' },
                { id: 'blog', label: 'Blog & News' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-950 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {activeTab === 'about' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
                  About Abuja Car
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-zinc-950">
                  {ABOUT_INFO.headline}
                </h3>
                <p className="mt-3 text-base text-zinc-700 leading-relaxed">{ABOUT_INFO.lead}</p>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-950 text-white p-5">
                <p className="font-mono tabular-nums text-3xl font-semibold text-[#C8A253] shrink-0">
                  {ABOUT_INFO.activeUsers}
                </p>
                <p className="text-sm text-zinc-200">{ABOUT_INFO.activeUsersLabel}</p>
              </div>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {ABOUT_INFO.story}
              </p>

              <blockquote className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
                <p className="text-base font-medium text-zinc-900 leading-relaxed">
                  {ABOUT_INFO.quote}
                </p>
                <footer className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#96722B]">
                  — {ABOUT_INFO.quoteAttribution}
                </footer>
              </blockquote>

              <p className="text-sm text-zinc-600">{ABOUT_INFO.editorialNote}</p>

              <div className="pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-zinc-500">
                  {BUSINESS_INFO.address} · {BUSINESS_INFO.phone}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenInquiry('About Abuja Car / Showroom Visit');
                  }}
                  className="rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#96722B] transition-colors cursor-pointer"
                >
                  Contact Showroom
                </button>
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
                  Meet Our Team
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-zinc-950">
                  Meet the People Behind Abuja Car
                </h3>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                  Our team is passionate about creating a trusted marketplace where buyers and
                  sellers can connect with confidence.
                </p>
              </div>

              {/* CEO Spotlight */}
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#96722B]">
                  {TEAM_MEMBERS[0].role}
                </p>
                <h4 className="mt-1 font-display text-xl font-semibold text-zinc-950">
                  {TEAM_MEMBERS[0].name}
                </h4>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                  {TEAM_MEMBERS[0].bio}
                </p>
              </div>

              {/* Team Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {TEAM_MEMBERS.slice(1).map((member) => (
                  <div
                    key={member.name}
                    className="rounded-xl border border-zinc-200 bg-white p-4"
                  >
                    <p className="font-display text-base font-semibold text-zinc-950">
                      {member.name}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{member.role}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
                  Frequently Asked Questions
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-zinc-950">
                  Everything You Need to Know Before Getting Started
                </h3>
              </div>

              <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {FAQ_ITEMS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="font-display text-base font-semibold text-zinc-950">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed pr-8">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'blog' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96722B]">
                  Abuja Car Blog &amp; News
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-zinc-950">
                  Automotive Updates &amp; Insights
                </h3>
              </div>

              <div className="space-y-4">
                {BLOG_POSTS.map((post) => (
                  <article
                    key={post.id}
                    className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6"
                  >
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <span className="font-semibold text-[#96722B]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>By {post.author}</span>
                    </div>
                    <h4 className="mt-2 font-display text-lg font-semibold text-zinc-950">
                      {post.title}
                    </h4>
                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{post.excerpt}</p>
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 hover:text-[#96722B] transition-colors"
                    >
                      <span>Read full article on AbujaCar.com</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface InquiryModalProps {
  subject: string | null;
  onClose: () => void;
}

export function InquiryModal({ subject, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!subject) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !userEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail.trim())) {
      setError('Please provide your name and a valid email address.');
      return;
    }
    setError('');
    const mailSubject = encodeURIComponent(`Abuja Car Inquiry: ${subject}`);
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${userEmail.trim()}\nTopic: ${subject}\n\nMessage:\n${
        message.trim() || 'Please share availability and details.'
      }`
    );
    window.location.href = `mailto:${BUSINESS_INFO.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[92dvh] flex flex-col overflow-hidden rounded-t-3xl sm:rounded-2xl bg-white border border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-zinc-200 bg-zinc-50 shrink-0">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#96722B]">
              Contact Abuja Car
            </p>
            <h3 id="inquiry-modal-title" className="font-display text-lg font-semibold text-zinc-950">
              {subject}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-950 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          {/* Direct Verified Contact Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={`${BUSINESS_INFO.phoneHref}?text=${encodeURIComponent(
                `Hello Abuja Car, I would like to inquire about: ${subject}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-zinc-200 p-3.5 min-h-[54px] hover:border-[#C8A253] transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#96722B] shrink-0" />
              <div>
                <p className="text-[11px] text-zinc-500">WhatsApp Direct</p>
                <p className="font-mono tabular-nums text-xs font-semibold text-zinc-950">
                  {BUSINESS_INFO.phone}
                </p>
              </div>
            </a>

            <a
              href={BUSINESS_INFO.emailHref}
              className="flex items-center gap-3 rounded-xl border border-zinc-200 p-3.5 min-h-[54px] hover:border-[#C8A253] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#96722B] shrink-0" />
              <div>
                <p className="text-[11px] text-zinc-500">Email Support</p>
                <p className="text-xs font-semibold text-zinc-950">{BUSINESS_INFO.email}</p>
              </div>
            </a>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-zinc-600 rounded-xl bg-zinc-50 p-3.5 border border-zinc-200">
            <MapPin className="h-4 w-4 text-[#96722B] shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-zinc-900">{BUSINESS_INFO.address}</p>
              <p className="mt-0.5 text-zinc-500">
                Mon–Fri: 9:00 AM–6:00 PM · Sat: 9:00 AM–4:00 PM · Sun: Closed
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="inq-name" className="block text-xs font-medium text-zinc-700 mb-1">
                Your Name
              </label>
              <input
                id="inq-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full min-h-[46px] rounded-xl border border-zinc-200 px-3.5 py-2.5 text-base sm:text-sm text-zinc-950 focus:border-[#C8A253] focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="inq-email" className="block text-xs font-medium text-zinc-700 mb-1">
                Email Address
              </label>
              <input
                id="inq-email"
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[46px] rounded-xl border border-zinc-200 px-3.5 py-2.5 text-base sm:text-sm text-zinc-950 focus:border-[#C8A253] focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="inq-msg" className="block text-xs font-medium text-zinc-700 mb-1">
                Dates or Inquiry Details
              </label>
              <textarea
                id="inq-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your preferred vehicle, dates, or pickup/delivery preference..."
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-base sm:text-sm text-zinc-950 focus:border-[#C8A253] focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-xs text-red-600" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-[#96722B] transition-colors cursor-pointer"
            >
              Send Email Inquiry to {BUSINESS_INFO.email}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
