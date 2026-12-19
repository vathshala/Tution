import React from 'react';
import { SEO } from '../components/SEO';
import { siteConfig } from '../config/siteConfig';

export const TermsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms & Conditions"
        description={`Terms and conditions for ${siteConfig.name}.`}
        path="/terms"
      />
      <section className="py-16 sm:py-20 bg-[#F5F7FF]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-8 sm:p-12 shadow-card border border-slate-200/80">
            <h1 className="font-heading text-3xl font-extrabold text-[#172554]">Terms &amp; Conditions</h1>
            <p className="mt-2 text-xs text-[#64748B]">Template Notice — Review and customize before public launch.</p>

            <div className="mt-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#475569]">
              <section>
                <h2 className="font-heading text-lg font-bold text-[#172554]">1. General Information</h2>
                <p className="mt-2">
                  Information presented on the {siteConfig.name} website—including course categories, subjects, and sample schedules—is provided for general academic guidance and may be updated as batches evolve.
                </p>
              </section>
              <section>
                <h2 className="font-heading text-lg font-bold text-[#172554]">2. Admission Enquiries</h2>
                <p className="mt-2">
                  Submitting an enquiry form expresses interest in our tuition programmes and does not guarantee seat confirmation. Final admission, fee schedules, and timings are confirmed directly by the academy.
                </p>
              </section>
              <section>
                <h2 className="font-heading text-lg font-bold text-[#172554]">3. Academic Content</h2>
                <p className="mt-2">
                  All academy branding, original website text, and educational materials provided during classes remain the property of {siteConfig.name}.
                </p>
              </section>
              <section>
                <h2 className="font-heading text-lg font-bold text-[#172554]">4. Updates to Terms</h2>
                <p className="mt-2">
                  {siteConfig.name} may update these terms periodically to reflect operational or academic updates.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
