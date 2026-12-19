import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Send, Loader2, MessageCircle } from 'lucide-react';
import { coursesData } from '../data/courses';
import {
  validateEnquiryForm,
  type EnquiryFieldErrors,
  type EnquiryFormValues,
} from '../utils/validation';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface EnquiryFormProps {
  defaultGrade?: string;
  defaultSubject?: string;
  source?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  defaultGrade = '',
  defaultSubject = '',
  source = 'contact-page',
  compact = false,
  onSuccess,
}) => {
  const [values, setValues] = useState<EnquiryFormValues>({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    grade: defaultGrade,
    subject: defaultSubject,
    message: '',
    source,
  });

  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof EnquiryFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clientErrors = validateEnquiryForm(values);

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus('error');
      setServerMessage('Please check the highlighted fields and try again.');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch(`${API_BASE}/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, source }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data.errors && typeof data.errors === 'object') {
          setErrors(data.errors as EnquiryFieldErrors);
        }
        setStatus('error');
        setServerMessage(
          data.message || 'Unable to submit your enquiry right now. Please try again.'
        );
        return;
      }

      setStatus('success');
      setReferenceId(data.referenceId || '');
      setServerMessage(
        data.message ||
          'Thank you! Your admission enquiry has been received. Our team will contact you shortly.'
      );
      setValues({
        studentName: '',
        parentName: '',
        phone: '',
        email: '',
        grade: defaultGrade,
        subject: defaultSubject,
        message: '',
        source,
      });
      onSuccess?.();
    } catch {
      setStatus('error');
      setServerMessage(
        'Could not connect to the enquiry server. Please ensure the backend service is running or reach out directly.'
      );
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Adams Tuitions, I just submitted an admission enquiry${referenceId ? ` (Ref: ${referenceId})` : ''}.`
  );

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-heading text-xl font-bold text-[#172554]">
          Enquiry Received Successfully!
        </h3>
        <p className="mt-2 text-sm sm:text-base text-[#475569]">{serverMessage}</p>
        {referenceId && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#1E40AF] ring-1 ring-emerald-200">
            Reference ID: <span className="font-mono">{referenceId}</span>
          </div>
        )}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setReferenceId('');
            }}
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#172554] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#172554] placeholder:text-slate-400 transition-colors focus:border-[#1E40AF] focus:outline-none focus:ring-3 focus:ring-[#1E40AF]/10';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      {status === 'error' && serverMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${source}-studentName`} className="block text-sm font-medium text-[#172554] mb-1.5">
            Student Name <span className="text-red-500">*</span>
          </label>
          <input
            id={`${source}-studentName`}
            name="studentName"
            type="text"
            value={values.studentName}
            onChange={handleChange}
            placeholder="e.g. Aarav Sharma"
            className={`${inputBase} ${errors.studentName ? 'border-red-400' : 'border-slate-200'}`}
            aria-invalid={Boolean(errors.studentName)}
          />
          {errors.studentName && <p className="mt-1 text-xs text-red-600">{errors.studentName}</p>}
        </div>

        <div>
          <label htmlFor={`${source}-parentName`} className="block text-sm font-medium text-[#172554] mb-1.5">
            Parent / Guardian Name <span className="text-red-500">*</span>
          </label>
          <input
            id={`${source}-parentName`}
            name="parentName"
            type="text"
            value={values.parentName}
            onChange={handleChange}
            placeholder="e.g. Priya Sharma"
            className={`${inputBase} ${errors.parentName ? 'border-red-400' : 'border-slate-200'}`}
            aria-invalid={Boolean(errors.parentName)}
          />
          {errors.parentName && <p className="mt-1 text-xs text-red-600">{errors.parentName}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${source}-phone`} className="block text-sm font-medium text-[#172554] mb-1.5">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id={`${source}-phone`}
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={`${inputBase} ${errors.phone ? 'border-red-400' : 'border-slate-200'}`}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor={`${source}-email`} className="block text-sm font-medium text-[#172554] mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id={`${source}-email`}
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            placeholder="parent@example.com"
            className={`${inputBase} ${errors.email ? 'border-red-400' : 'border-slate-200'}`}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${source}-grade`} className="block text-sm font-medium text-[#172554] mb-1.5">
            Class / Grade <span className="text-red-500">*</span>
          </label>
          <select
            id={`${source}-grade`}
            name="grade"
            value={values.grade}
            onChange={handleChange}
            className={`${inputBase} ${errors.grade ? 'border-red-400' : 'border-slate-200'}`}
            aria-invalid={Boolean(errors.grade)}
          >
            <option value="">Select class or grade</option>
            {coursesData.map((course) => (
              <option key={course.id} value={`${course.title} (${course.gradeLevel})`}>
                {course.title} ({course.gradeLevel})
              </option>
            ))}
            <option value="Other / Multiple Grades">Other / Multiple Grades</option>
          </select>
          {errors.grade && <p className="mt-1 text-xs text-red-600">{errors.grade}</p>}
        </div>

        <div>
          <label htmlFor={`${source}-subject`} className="block text-sm font-medium text-[#172554] mb-1.5">
            Subject of Interest <span className="text-red-500">*</span>
          </label>
          <input
            id={`${source}-subject`}
            name="subject"
            type="text"
            value={values.subject}
            onChange={handleChange}
            placeholder="e.g. Mathematics, Science, All Subjects"
            className={`${inputBase} ${errors.subject ? 'border-red-400' : 'border-slate-200'}`}
            aria-invalid={Boolean(errors.subject)}
          />
          {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
        </div>
      </div>

      <div>
        <label htmlFor={`${source}-message`} className="block text-sm font-medium text-[#172554] mb-1.5">
          Message <span className="text-slate-400 font-normal">(Optional)</span>
        </label>
        <textarea
          id={`${source}-message`}
          name="message"
          rows={compact ? 3 : 4}
          value={values.message}
          onChange={handleChange}
          placeholder="Tell us about your learning goals, preferred batch timing, or online/in-person preference..."
          className={`${inputBase} resize-none ${errors.message ? 'border-red-400' : 'border-slate-200'}`}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-cta transition-all hover:bg-[#1E3A8A] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Admission Enquiry
          </>
        )}
      </button>

      <p className="text-center text-xs text-[#64748B]">
        Your information is kept confidential and used only to respond to your admission enquiry.
      </p>
    </form>
  );
};
