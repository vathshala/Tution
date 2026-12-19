import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  HeartHandshake,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  UserCheck,
  Lightbulb,
  ClipboardCheck,
  MessageCircleQuestion,
  TrendingUp,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { SectionHeading } from '../components/SectionHeading';
import { aboutPageContent, whyChooseUsFeatures } from '../data/content';
import type { CourseItem } from '../data/courses';

interface AboutPageProps {
  onOpenEnquiry: (course?: CourseItem | null) => void;
}

const icons = {
  GraduationCap,
  UserCheck,
  Lightbulb,
  ClipboardCheck,
  MessageCircleQuestion,
  TrendingUp,
};

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenEnquiry }) => {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Adams Tuitions — our mission, vision, teaching philosophy, and personalized educational approach for students from Grades 1 to 12."
        path="/about"
      />

      {/* Page Header */}
      <section className="hero-gradient py-16 sm:py-20 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E40AF] ring-1 ring-[#1E40AF]/15">
                About Adams Tuitions
              </span>
              <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-extrabold text-[#172554] leading-tight">
                Dedicated to Clarity, Confidence &amp; Real Progress
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569]">
                {aboutPageContent.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(null)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1E40AF] px-6 py-3 text-sm font-semibold text-white shadow-cta hover:bg-[#1E3A8A] transition-all cursor-pointer"
                >
                  Enquire About Admissions
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center rounded-xl border border-[#1E40AF]/25 bg-white px-6 py-3 text-sm font-semibold text-[#1E40AF] hover:bg-[#EEF2FF] transition-colors"
                >
                  Explore Courses
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-3xl bg-[#F5F7FF] p-2.5 border border-white shadow-xl shadow-blue-900/10">
                <img
                  src="/images/about-mentorship.jpg"
                  alt="Adams Tuitions teacher explaining concepts to students"
                  className="w-full h-auto rounded-2xl object-cover"
                  width={800}
                  height={600}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-18 sm:py-22 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-[#1E40AF]/15 bg-[#F5F7FF] p-8 shadow-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E40AF] text-white">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-heading text-2xl font-bold text-[#172554]">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {aboutPageContent.mission}
              </p>
            </div>

            <div className="rounded-3xl border border-[#7C3AED]/15 bg-[#F5F7FF] p-8 shadow-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7C3AED] text-white">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-heading text-2xl font-bold text-[#172554]">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {aboutPageContent.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="py-18 sm:py-22 bg-[#F5F7FF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Teaching Philosophy"
            title="How We Think About Learning"
            subtitle="Thoughtful, student-first principles guide every lesson, worksheet, and assessment at Adams Tuitions."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {aboutPageContent.philosophyPoints.map((point) => (
              <div
                key={point.title}
                className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-card"
              >
                <div className="flex items-start gap-3.5">
                  <HeartHandshake className="h-6 w-6 shrink-0 text-[#F59E0B] mt-0.5" />
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#172554]">{point.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      {point.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Educational Approach */}
      <section className="py-18 sm:py-22 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Educational Approach"
            title="Structured Support From Day One"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutPageContent.approachSteps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-200/80 bg-[#F5F7FF]/60 p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E40AF] font-heading text-sm font-bold text-white">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#172554]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Students Choose Adams Tuitions */}
      <section className="py-18 sm:py-22 bg-[#F5F7FF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Students Should Choose Adams Tuitions"
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyChooseUsFeatures.map((item) => {
              const Icon = icons[item.icon];
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-slate-200/80 shadow-card"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#1E40AF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#172554]">{item.title}</h3>
                    <p className="mt-1 text-sm text-[#475569] leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#1E40AF] to-[#7C3AED] p-8 sm:p-10 text-white flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl font-bold">Ready to Learn With Us?</h3>
              <p className="mt-1.5 text-sm sm:text-base text-blue-100 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#F59E0B]" />
                Reach out to discuss your grade, subjects, and ideal batch schedule.
              </p>
            </div>
            <Link
              to="/contact"
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-bold text-[#172554] hover:bg-[#FBBF24] transition-colors"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
