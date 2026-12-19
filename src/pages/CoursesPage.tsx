import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  BookOpen,
  Clock,
  Users,
  Laptop,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { coursesData, courseCategories, type CourseItem } from '../data/courses';

interface CoursesPageProps {
  onOpenEnquiry: (course?: CourseItem | null) => void;
}

const accentHeader: Record<CourseItem['accent'], string> = {
  blue: 'from-[#1E40AF] to-[#3B82F6]',
  purple: 'from-[#7C3AED] to-[#A855F7]',
  amber: 'from-[#F59E0B] to-[#D97706]',
  indigo: 'from-[#1E3A8A] to-[#7C3AED]',
};

export const CoursesPage: React.FC<CoursesPageProps> = ({ onOpenEnquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof courseCategories)[number]>('All');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [location.hash]);

  const filteredCourses =
    selectedCategory === 'All'
      ? coursesData
      : coursesData.filter((c) => c.category === selectedCategory);

  return (
    <>
      <SEO
        title="Courses & Classes"
        description="Explore Adams Tuitions programmes: Primary Classes (Grades 1–5), Middle School (Grades 6–8), Secondary School (Grades 9–10), and Higher Secondary (Grades 11–12)."
        path="/courses"
      />

      {/* Header */}
      <section className="hero-gradient py-16 sm:py-20 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E40AF] ring-1 ring-[#1E40AF]/15">
                Academic Programmes
              </span>
              <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-extrabold text-[#172554] leading-tight">
                Courses &amp; Classes Designed for Every Grade
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#475569] max-w-2xl">
                Grade-wise structured tuition focused on deep understanding, consistent practice, and steady academic growth. All subjects, batch timings, and streams are easily configurable.
              </p>

              {/* Category Filter Pills */}
              <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter courses by grade level">
                {courseCategories.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1E40AF] text-white shadow-sm'
                          : 'bg-white text-[#172554] border border-slate-200 hover:border-[#1E40AF]/40 hover:text-[#1E40AF]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl bg-[#F5F7FF] p-2 border border-white shadow-xl shadow-blue-900/10">
                <img
                  src="/images/courses-learning.jpg"
                  alt="Academic books, globe, microscope, and laptop representing Adams Tuitions courses"
                  className="w-full h-auto rounded-2xl object-cover"
                  width={800}
                  height={600}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Detail Sections */}
      <section className="py-16 sm:py-20 bg-[#F5F7FF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {filteredCourses.map((course, idx) => (
            <motion.article
              key={course.id}
              id={course.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card"
            >
              <div className={`h-2 w-full bg-gradient-to-r ${accentHeader[course.accent]}`} />

              <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Main info */}
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-bold text-[#1E40AF]">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {course.gradeLevel}
                    </span>
                    {course.badge && (
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                        {course.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 font-heading text-2xl sm:text-3xl font-bold text-[#172554]">
                    {course.title}
                  </h2>
                  <p className="mt-1.5 font-medium text-[#7C3AED]">{course.tagline}</p>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#475569]">
                    {course.fullOverview}
                  </p>

                  {/* Subjects */}
                  <div className="mt-6">
                    <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#172554]">
                      <BookOpen className="h-4 w-4 text-[#1E40AF]" />
                      Subjects Covered
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {course.subjects.map((subject) => (
                        <span
                          key={subject}
                          className="rounded-xl bg-[#F5F7FF] px-3.5 py-1.5 text-sm font-medium text-[#172554] ring-1 ring-[#1E40AF]/10"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mt-6">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#172554]">
                      Key Learning Highlights
                    </h3>
                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {course.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-[#475569]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7C3AED] mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sidebar CTA card */}
                <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-[#F5F7FF] p-6 border border-slate-200/70">
                  <div className="space-y-4">
                    <h3 className="font-heading text-lg font-bold text-[#172554]">
                      Programme Snapshot
                    </h3>

                    <div className="flex items-start gap-3 text-sm text-[#475569]">
                      <Laptop className="h-4 w-4 shrink-0 text-[#1E40AF] mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#172554]">Learning Mode</p>
                        <p>{course.learningMode}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm text-[#475569]">
                      <Users className="h-4 w-4 shrink-0 text-[#7C3AED] mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#172554]">Batch Structure</p>
                        <p>{course.batchSizeNote}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm text-[#475569]">
                      <Clock className="h-4 w-4 shrink-0 text-[#D97706] mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#172554]">Class Timings</p>
                        <p>{course.timingsPlaceholder}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-200/80">
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(course)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-5 py-3 text-sm font-semibold text-white shadow-cta hover:bg-[#1E3A8A] transition-all cursor-pointer"
                    >
                      Enquire for {course.title}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <p className="mt-2.5 text-center text-xs text-[#64748B]">
                      Fee structure &amp; timings shared on enquiry.
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
};
