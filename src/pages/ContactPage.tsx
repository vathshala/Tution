import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Info } from 'lucide-react';
import { SEO } from '../components/SEO';
import { EnquiryForm } from '../components/EnquiryForm';
import { siteConfig, hasConfiguredPhone } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const ContactPage: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      <SEO
        title="Contact Us & Admission Enquiry"
        description="Get in touch with Adams Tuitions for admission enquiries, batch timings, subject availability, and personalized academic guidance."
        path="/contact"
      />

      {/* Header */}
      <section className="hero-gradient py-14 sm:py-18 border-b border-slate-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E40AF] ring-1 ring-[#1E40AF]/15">
            Admissions &amp; Enquiries
          </span>
          <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-extrabold text-[#172554]">
            Contact Adams Tuitions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Have questions about classes, subjects, or admission? Fill out the enquiry form below and our team will respond promptly.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 sm:py-20 bg-[#F5F7FF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Enquiry Form */}
            <div className="lg:col-span-7 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-card">
              <h2 className="font-heading text-2xl font-bold text-[#172554]">
                Admission Enquiry Form
              </h2>
              <p className="mt-1.5 text-sm text-[#475569]">
                Submissions are securely validated and stored by our backend enquiry service.
              </p>

              <div className="mt-6">
                <EnquiryForm source="contact-page" />
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-card">
                <h2 className="font-heading text-xl font-bold text-[#172554]">
                  Reach Us Directly
                </h2>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#1E40AF]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#172554]">Phone</p>
                      {hasConfiguredPhone ? (
                        <a
                          href={siteConfig.contact.phoneHref}
                          className="text-[#1E40AF] hover:underline font-medium"
                        >
                          {siteConfig.contact.phoneDisplay}
                        </a>
                      ) : (
                        <p className="text-[#475569]">{siteConfig.contact.phoneDisplay}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#7C3AED]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#172554]">Email</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-[#1E40AF] hover:underline break-all"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#B45309]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#172554]">Academy Address</p>
                      <p className="text-[#475569]">
                        {siteConfig.contact.addressLine1}
                        <br />
                        {siteConfig.contact.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#1E40AF]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#172554]">Office Hours</p>
                      <p className="text-[#475569]">{siteConfig.contact.officeHours}</p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <div className="mt-7 pt-6 border-t border-slate-100">
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Enquire on WhatsApp
                    </a>
                  ) : (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
                      <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                      <span>
                        WhatsApp enquiry button is ready! Configure{' '}
                        <code className="font-mono font-semibold">VITE_WHATSAPP_NUMBER</code> in{' '}
                        <code className="font-mono">.env</code> to activate direct WhatsApp chat.
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Google Maps Placeholder */}
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card">
                {siteConfig.contact.mapEmbedUrl ? (
                  <iframe
                    title="Adams Tuitions Location Map"
                    src={siteConfig.contact.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-64 w-full border-0"
                  />
                ) : (
                  <div className="flex h-56 flex-col items-center justify-center bg-[#F5F7FF] p-6 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1E40AF] shadow-sm">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <p className="mt-3 font-heading text-sm font-bold text-[#172554]">
                      Google Maps Embed Placeholder
                    </p>
                    <p className="mt-1 text-xs text-[#64748B] max-w-xs">
                      Set <code className="font-mono">VITE_MAP_EMBED_URL</code> in your environment file to display your academy’s interactive location map.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
