import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { EnquiryForm } from './EnquiryForm';
import type { CourseItem } from '../data/courses';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCourse?: CourseItem | null;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  selectedCourse,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const defaultGrade = selectedCourse
    ? `${selectedCourse.title} (${selectedCourse.gradeLevel})`
    : '';
  const defaultSubject = selectedCourse
    ? selectedCourse.subjects.slice(0, 2).join(', ')
    : '';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#172554]/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-100"
          >
            <div className="bg-gradient-to-r from-[#1E40AF] to-[#7C3AED] px-6 py-5 text-white">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry modal"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
                Admission Enquiry
              </span>
              <h2 id="enquiry-modal-title" className="mt-2 font-heading text-2xl font-bold">
                {selectedCourse ? `Enquire for ${selectedCourse.title}` : 'Start Your Learning Journey'}
              </h2>
              <p className="mt-1 text-sm text-blue-100">
                Share your details below and our academic team will get back to you with batch options and guidance.
              </p>
            </div>

            <div className="p-6">
              <EnquiryForm
                key={selectedCourse?.id || 'general'}
                defaultGrade={defaultGrade}
                defaultSubject={defaultSubject}
                source="enquiry-modal"
                compact
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
