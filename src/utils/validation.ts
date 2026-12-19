export interface EnquiryFormValues {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  grade: string;
  subject: string;
  message: string;
  source?: string;
}

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryFormValues, string>>;

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryFieldErrors {
  const errors: EnquiryFieldErrors = {};

  if (!values.studentName.trim() || values.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student name (at least 2 characters).';
  }
  if (!values.parentName.trim() || values.parentName.trim().length < 2) {
    errors.parentName = 'Please enter the parent or guardian name.';
  }
  if (!/^[+\d\s()-]{7,20}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.grade.trim()) {
    errors.grade = 'Please select a class or grade level.';
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please specify a subject of interest.';
  }
  if (values.message.trim().length > 1000) {
    errors.message = 'Message must be under 1000 characters.';
  }

  return errors;
}
