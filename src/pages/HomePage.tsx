import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  UserCheck,
  Lightbulb,
  ClipboardCheck,
  MessageCircleQuestion,
  TrendingUp,
  Compass,
  BookOpen,
  PenTool,
  BarChart3,
  Star,
  Sparkles,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { SectionHeading } from '../components/SectionHeading';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { CourseCard } from '../components/CourseCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { coursesData, type CourseItem } from '../data/courses';
import {
  statsData,
  aboutHighlights,
  whyChooseUsFeatures,
  methodologySteps,
  testimonialsData,
  faqData,
} from '../data/content';

interface HomePageProps {
  onOpenEnquiry: (course?: CourseItem | null) => void;
}

const featureIcons = {
  GraduationCap,
  UserCheck,
  Lightbulb,
  ClipboardCheck,
  MessageCircleQuestion,
  TrendingUp,
};

const featureColors = {
  blue: 'bg-[#1E40AF]/10 text-[#1E40AF] group-hover:bg-[#1E40AF] group-hover:text-white',
  purple: 'bg-[#7C3AED]/10 text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white',
  amber: 'bg-[#F59E0B]/15 text-[#B45309] group-hover:bg-[#F59E0B] group-hover:text-white',
};

const stepIcons = {
  Compass,
  BookOpen,
  PenTool,
  BarChart3,
};

export const HomePage: React.FC<HomePageProps> = ({ onOpenEnquiry }) => {
  return (
    <>
      <SEO
        title="Adams Tuitions — Unlock Your Potential"
        description="Quality Education. Personal Attention. Better Results. Adams Tuitions empowers students from Primary to Higher Secondary with structured learning and personalized support."
        path="/"
      />

      {/* B. HERO SECTION */}
      <section className="hero-gradient relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="lg:col-span-6 text-center lg:text-left"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#1E40AF] shadow-sm ring-1 ring-[#1E40AF]/15">
                <Sparkles className="h-4 w-4 text-[#F59E0B]" />
                Personalized Tuition for Grades 1 – 12
              </span>

              <h1 className="mt-6 font-heading text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.12] text-[#172554]">
                Unlock Your Potential with{' '}
                <span className="bg-gradient-to-r from-[#1E40AF] to-[#7C3AED] bg-clip-text text-transparent">
                  Adams Tuitions
                </span>
              </h1>

              <p className="mt-4 font-heading text-lg sm:text-xl font-semibold text-[#7C3AED]">
                Quality Education. Personal Attention. Better Results.
              </p>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#475569] max-w-xl mx-auto lg:mx-0">
                Empowering students with expert guidance, structured learning, and personalized academic support to achieve their educational goals.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(null)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-7 py-3.5 text-base font-semibold text-white shadow-cta transition-all hover:bg-[#1E3A8A] hover:-translate-y-0.5 cursor-pointer"
                >
                  Enquire Now
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/courses"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#1E40AF]/25 bg-white px-7 py-3.5 text-base font-semibold text-[#1E40AF] transition-all hover:bg-[#EEF2FF] hover:border-[#1E40AF]/40"
                >
                  Explore Courses
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#1E40AF]" />
                  Concept-Based Teaching
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-[#7C3AED]" />
                  Individual Attention
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ClipboardCheck className="h-4 w-4 text-[#D97706]" />
                  Regular Assessments
                </span>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="lg:col-span-6 relative"
            >
              <div className="relative mx-auto max-w-xl">
                <div
                  className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-tr from-[#1E40AF]/15 via-[#7C3AED]/10 to-[#F59E0B]/15 blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-3xl border border-white bg-[#F5F7FF] p-2 shadow-xl shadow-blue-900/10">
                  <img
                    src="/images/hero-students.jpg"
                    alt="Students learning collaboratively at Adams Tuitions"
                    className="h-auto w-full rounded-2xl object-cover"
                    width={800}
                    height={600}
                  />
                </div>

                {/* Subtle Floating Card 1 */}
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45, duration: 0.4 }}
                  className="hidden sm:flex items-center gap-3 absolute -left-5 bottom-8 rounded-2xl bg-white px-4 py-3 shadow-card border border-slate-100"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#B45309]">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#172554]">Concept Clarity</p>
                    <p className="text-[11px] text-[#64748B]">Doubt-clearing support</p>
                  </div>
                </motion.div>

                {/* Subtle Floating Card 2 */}
                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55, duration: 0.4 }}
                  className="hidden sm:flex items-center gap-3 absolute -right-4 top-8 rounded-2xl bg-white px-4 py-3 shadow-card border border-slate-100"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#7C3AED]">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#172554]">Progress Tracking</p>
                    <p className="text-[11px] text-[#64748B]">Structured assessments</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* C. STATISTICS SECTION */}
      <section aria-label="Academy highlights" className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl bg-white p-6 sm:p-8 shadow-card border border-slate-200/70">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {statsData.map((stat) => (
              <div key={stat.id} className="text-center">
                <p className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1E40AF]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 font-heading text-sm sm:text-base font-semibold text-[#172554]">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#64748B]">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. ABOUT ADAMS TUITIONS */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 order-2 lg:order-1"
            >
              <div className="overflow-hidden rounded-3xl bg-[#F5F7FF] p-2.5 border border-slate-200/60 shadow-card">
                <img
                  src="/images/about-mentorship.jpg"
                  alt="Tutor mentoring a small group of students at Adams Tuitions"
                  loading="lazy"
                  className="w-full h-auto rounded-2xl object-cover"
                  width={800}
                  height={600}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 order-1 lg:order-2"
            >
              <SectionHeading
                eyebrow="About Adams Tuitions"
                title="Education That Builds Confidence and Success"
                align="left"
              />
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                At Adams Tuitions, we believe strong academics start with clarity, patience, and genuine encouragement. Our teaching philosophy focuses on helping students truly understand every topic, develop smart study routines, and grow confident in their own abilities.
              </p>

              <ul className="mt-6 space-y-3">
                {aboutHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#172554]">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#7C3AED] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1E40AF] px-6 py-3 text-sm font-semibold text-white shadow-cta hover:bg-[#1E3A8A] transition-all"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* E. COURSES AND CLASSES */}
      <section id="courses" className="py-20 sm:py-24 bg-[#F5F7FF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Programmes"
            title="Structured Courses for Every Stage"
            subtitle="Explore our grade-wise tuition programmes thoughtfully structured to match school curricula and build lasting subject mastery."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coursesData.map((course, idx) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <CourseCard course={course} onEnquire={(c) => onOpenEnquiry(c)} />
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-xl border border-[#1E40AF]/25 bg-white px-6 py-3 text-sm font-semibold text-[#1E40AF] shadow-sm hover:bg-[#EEF2FF] transition-colors"
            >
              View All Course Details &amp; Subjects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* F. WHY CHOOSE ADAMS TUITIONS? */}
      <section id="why-choose-us" className="py-20 sm:py-24 bg-white scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose Us?"
            title="Why Families Trust Adams Tuitions"
            subtitle="We pair thoughtful pedagogy with consistent mentorship so every student receives the attention they deserve."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUsFeatures.map((feature, idx) => {
              const Icon = featureIcons[feature.icon];
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover hover:border-[#1E40AF]/20"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${featureColors[feature.color]}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#172554]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. OUR TEACHING METHODOLOGY */}
      <section className="py-20 sm:py-24 bg-[#F5F7FF] relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Teaching Methodology"
            title="Our Four-Step Learning Journey"
            subtitle="A clear, repeatable academic framework designed to turn confusion into lasting understanding."
          />

          <div className="mt-14 relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Connector line on desktop */}
            <div
              className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#1E40AF]/25 via-[#7C3AED]/30 to-[#F59E0B]/40"
              aria-hidden="true"
            />

            {methodologySteps.map((item, idx) => {
              const Icon = stepIcons[item.icon];
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative rounded-2xl bg-white p-6 shadow-card border border-slate-200/70 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1E40AF] to-[#7C3AED] text-white shadow-md relative z-10">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="mt-4 inline-block rounded-full bg-[#EEF2FF] px-3 py-0.5 text-xs font-bold text-[#1E40AF]">
                    Step {item.step}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-bold text-[#172554]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#7C3AED]">
                    {item.description}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* H. TESTIMONIALS */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Testimonials"
            title="Voices From Parents & Students"
            subtitle="Below are clearly marked sample slots ready to be replaced with genuine parent and student testimonials."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialsData.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-dashed border-[#7C3AED]/35 bg-[#F5F7FF]/60 p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#F59E0B]" aria-label="Sample rating placeholder">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                    Sample Content
                  </span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#475569] italic">
                  {item.quote}
                </p>
                <div className="mt-5 border-t border-slate-200/80 pt-4">
                  <p className="font-heading text-sm font-bold text-[#172554]">{item.author}</p>
                  <p className="text-xs text-[#64748B]">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* I. FAQ SECTION */}
      <section id="faq" className="py-20 sm:py-24 bg-[#F5F7FF]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions"
            subtitle="Quick answers to common questions from parents and prospective students."
          />

          <div className="mt-10">
            <FAQAccordion items={faqData} />
          </div>
        </div>
      </section>

      {/* J. FINAL CALL-TO-ACTION */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1E40AF] via-[#1E3A8A] to-[#7C3AED] px-6 py-14 sm:px-12 sm:py-18 text-center text-white shadow-2xl shadow-blue-900/20">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F59E0B]/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#7C3AED]/30 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                Admissions Enquiry Open
              </span>
              <h2 className="mt-5 font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold leading-tight">
                Give Your Child the Right Guidance for a Brighter Future!
              </h2>
              <p className="mt-4 text-base sm:text-lg text-blue-100 leading-relaxed">
                Connect with Adams Tuitions to discuss class availability, subjects, batch timings, and personalized academic support.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(null)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-7 py-3.5 text-base font-bold text-[#172554] shadow-accent transition-all hover:bg-[#FBBF24] hover:-translate-y-0.5 cursor-pointer"
                >
                  Enquire Now
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
