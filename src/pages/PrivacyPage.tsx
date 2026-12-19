import React from 'react';
import { SEO } from '../components/SEO';
import { siteConfig } from '../config/siteConfig';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description={`Privacy policy for ${siteConfig.name}.`}
        path="/privacy"
      />
      <section className="py-16 sm:py-20 bg-[#F5F7FF]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-8 sm:p-12 shadow-card border border-slate-200/80">
            <h1 className="font-heading text-3xl font-extrabold text-[#172554]">Privacy Policy</h1>
            <p className="mt-2 text-xs text-[#64748B]">Template Notice — Review and customize before public launch.</p>

            <div className="mt-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#475569]">
              <section>
                <h2 className="font-heading text-lg font-bold text-[#172554]">1. Information We Collect</h2>
                <p className="mt-2">
                  When you submit an admission enquiry on {siteConfig.name}, we collect the student name, parent or guardian name, phone number, email address, grade/class level, subject of interest, and any optional message you provide.
                </p>
              </section>
              <section>
                <h2 className="font-heading text-lg font-bold text-[#172554]">2. How We Use Information</h2>
                <p className="mt-2">
                  Submitted details are used solely to respond to your admission enquiry, share course availability and batch timings, and provide academic guidance requested by you.
                </p>
              </section>
              <section>
                <h2 className="font-heading text-lg font-bold text-[#172554]">3. Data Protection</h2>
                <p className="mt-2">
                  We take reasonable technical and administrative precautions to safeguard submitted enquiry data and never sell personal contact information to third parties.
                </p>
              </section>
              <section>
                <h2 className="font-heading text-lg font-bold text-[#172554]">4. Contact</h2>
                <p className="mt-2">
                  For privacy questions or requests to remove your enquiry information, please contact us at{' '}
                  <a href={`mailto:${siteConfig.contact.email}`} className="text-[#1E40AF] hover:underline">
                    {siteConfig.contact.email}
                  </a>.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
