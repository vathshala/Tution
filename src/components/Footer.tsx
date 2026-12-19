import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { Logo } from './Logo';
import { siteConfig, hasConfiguredPhone } from '../config/siteConfig';
import { coursesData } from '../data/courses';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <footer className="bg-[#172554] text-blue-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <Link to="/" aria-label={`${siteConfig.name} Home`}>
              <Logo variant="light" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-blue-100/80">
              {siteConfig.shortDescription}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {Object.entries(siteConfig.socialLinks).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.name} on ${platform}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-xs font-semibold uppercase text-white hover:bg-[#F59E0B] hover:text-[#172554] transition-colors"
                >
                  {platform.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-base font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#F59E0B] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F59E0B] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-[#F59E0B] transition-colors">
                  Courses &amp; Classes
                </Link>
              </li>
              <li>
                <Link to="/#why-choose-us" className="hover:text-[#F59E0B] transition-colors">
                  Why Choose Us?
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F59E0B] transition-colors">
                  Contact &amp; Admissions
                </Link>
              </li>
            </ul>
          </div>

          {/* Course Links */}
          <div>
            <h3 className="font-heading text-base font-semibold text-white">Our Courses</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {coursesData.map((course) => (
                <li key={course.id}>
                  <Link
                    to={`/courses#${course.slug}`}
                    className="hover:text-[#F59E0B] transition-colors"
                  >
                    {course.title}{' '}
                    <span className="text-blue-200/60 text-xs">({course.gradeLevel})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-base font-semibold text-white">Contact Details</h3>
            <ul className="mt-4 space-y-3 text-sm text-blue-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#F59E0B] mt-0.5" />
                <span>
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                {hasConfiguredPhone ? (
                  <a href={siteConfig.contact.phoneHref} className="hover:text-white transition-colors">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                ) : (
                  <span>{siteConfig.contact.phoneDisplay}</span>
                )}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#F59E0B] mt-0.5" />
                <span>{siteConfig.contact.officeHours}</span>
              </li>
              {whatsappUrl && (
                <li className="pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Enquire on WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-blue-200/70">
          <p>&copy; {year} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
