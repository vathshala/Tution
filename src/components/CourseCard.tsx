import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, GraduationCap } from 'lucide-react';
import type { CourseItem } from '../data/courses';

interface CourseCardProps {
  course: CourseItem;
  onEnquire: (course: CourseItem) => void;
}

const accentStyles: Record<
  CourseItem['accent'],
  { bar: string; chipBg: string; chipText: string; iconBg: string; iconText: string }
> = {
  blue: {
    bar: 'from-[#1E40AF] to-[#3B82F6]',
    chipBg: 'bg-blue-50',
    chipText: 'text-[#1E40AF]',
    iconBg: 'bg-[#1E40AF]/10',
    iconText: 'text-[#1E40AF]',
  },
  purple: {
    bar: 'from-[#7C3AED] to-[#A855F7]',
    chipBg: 'bg-purple-50',
    chipText: 'text-[#7C3AED]',
    iconBg: 'bg-[#7C3AED]/10',
    iconText: 'text-[#7C3AED]',
  },
  amber: {
    bar: 'from-[#F59E0B] to-[#FBBF24]',
    chipBg: 'bg-amber-50',
    chipText: 'text-[#B45309]',
    iconBg: 'bg-[#F59E0B]/15',
    iconText: 'text-[#B45309]',
  },
  indigo: {
    bar: 'from-[#1E3A8A] to-[#7C3AED]',
    chipBg: 'bg-indigo-50',
    chipText: 'text-[#1E40AF]',
    iconBg: 'bg-indigo-100',
    iconText: 'text-[#1E3A8A]',
  },
};

export const CourseCard: React.FC<CourseCardProps> = ({ course, onEnquire }) => {
  const styles = accentStyles[course.accent];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover hover:border-[#1E40AF]/25">
      <div className={`h-1.5 w-full bg-gradient-to-r ${styles.bar}`} aria-hidden="true" />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles.iconBg} ${styles.iconText}`}>
            {course.accent === 'blue' || course.accent === 'indigo' ? (
              <GraduationCap className="h-5 w-5" />
            ) : (
              <BookOpen className="h-5 w-5" />
            )}
          </div>
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles.chipBg} ${styles.chipText}`}>
            {course.gradeLevel}
          </span>
        </div>

        <h3 className="mt-4 font-heading text-xl font-bold text-[#172554] group-hover:text-[#1E40AF] transition-colors">
          {course.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#475569] flex-1">
          {course.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.subjects.slice(0, 4).map((subject) => (
            <span
              key={subject}
              className="rounded-lg bg-[#F5F7FF] px-2.5 py-1 text-xs font-medium text-[#172554] ring-1 ring-slate-200/70"
            >
              {subject}
            </span>
          ))}
          {course.subjects.length > 4 && (
            <span className="rounded-lg bg-[#F5F7FF] px-2.5 py-1 text-xs font-medium text-[#64748B]">
              +{course.subjects.length - 4} more
            </span>
          )}
        </div>

        <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
          <Link
            to={`/courses#${course.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:text-[#7C3AED] transition-colors"
          >
            Learn More
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => onEnquire(course)}
            className="ml-auto inline-flex items-center justify-center rounded-xl bg-[#1E40AF] px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-[#1E3A8A] shadow-sm cursor-pointer"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
};
