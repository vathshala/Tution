import { z } from 'zod';

export const enquirySchema = z.object({
  studentName: z
    .string()
    .trim()
    .min(2, 'Please enter the student name (at least 2 characters).')
    .max(100, 'Student name is too long.'),
  parentName: z
    .string()
    .trim()
    .min(2, 'Please enter the parent or guardian name.')
    .max(100, 'Parent name is too long.'),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, 'Please enter a valid phone number.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(150, 'Email address is too long.'),
  grade: z
    .string()
    .trim()
    .min(1, 'Please select a class or grade level.')
    .max(80, 'Grade value is too long.'),
  subject: z
    .string()
    .trim()
    .min(1, 'Please specify a subject or programme of interest.')
    .max(120, 'Subject value is too long.'),
  message: z
    .string()
    .trim()
    .max(1000, 'Message must be under 1000 characters.')
    .optional()
    .default(''),
  source: z
    .string()
    .trim()
    .max(60)
    .optional()
    .default('website'),
});
