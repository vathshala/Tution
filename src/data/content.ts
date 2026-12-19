export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
}

/**
 * Editable placeholder metrics.
 * Replace these values with verified figures from Adams Tuitions before launch.
 */
export const statsData: StatItem[] = [
  {
    id: 'students',
    value: 0,
    suffix: '+',
    label: 'Students Taught',
    note: 'Replace with actual count',
  },
  {
    id: 'subjects',
    value: 10,
    suffix: '+',
    label: 'Subjects Offered',
    note: 'Editable placeholder',
  },
  {
    id: 'years',
    value: 0,
    suffix: '+',
    label: 'Years of Experience',
    note: 'Replace with actual years',
  },
  {
    id: 'success',
    value: 0,
    suffix: '%',
    label: 'Student Success Rate',
    note: 'Replace with verified figure',
  },
];

export const aboutHighlights = [
  'Personalized teaching tailored to each learner’s pace',
  'Concept-based learning beyond rote memorization',
  'Regular assessments and constructive feedback',
  'Individual student attention in focused batches',
  'Supportive, encouraging, and distraction-free environment',
];

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: 'GraduationCap' | 'UserCheck' | 'Lightbulb' | 'ClipboardCheck' | 'MessageCircleQuestion' | 'TrendingUp';
  color: 'blue' | 'purple' | 'amber';
}

export const whyChooseUsFeatures: FeatureItem[] = [
  {
    id: 'experienced-teaching',
    title: 'Experienced Teaching',
    description:
      'Dedicated educators who combine subject mastery with patient, structured classroom delivery.',
    icon: 'GraduationCap',
    color: 'blue',
  },
  {
    id: 'individual-attention',
    title: 'Individual Attention',
    description:
      'Focused batch sizes ensure every student is heard, guided, and never left behind.',
    icon: 'UserCheck',
    color: 'purple',
  },
  {
    id: 'easy-explanations',
    title: 'Easy-to-Understand Explanations',
    description:
      'Complex concepts are broken down into clear examples, step-by-step logic, and visual clarity.',
    icon: 'Lightbulb',
    color: 'amber',
  },
  {
    id: 'regular-tests',
    title: 'Regular Tests and Assessments',
    description:
      'Periodic chapter quizzes and structured tests help students retain concepts and build exam stamina.',
    icon: 'ClipboardCheck',
    color: 'blue',
  },
  {
    id: 'doubt-clearing',
    title: 'Doubt-Clearing Sessions',
    description:
      'Dedicated Q&A time encourages students to ask questions freely until every concept clicks.',
    icon: 'MessageCircleQuestion',
    color: 'purple',
  },
  {
    id: 'progress-monitoring',
    title: 'Student Progress Monitoring',
    description:
      'Continuous tracking of attendance, practice, and assessment growth keeps parents informed.',
    icon: 'TrendingUp',
    color: 'amber',
  },
];

export interface MethodologyStep {
  step: string;
  title: string;
  description: string;
  detail: string;
  icon: 'Compass' | 'BookOpen' | 'PenTool' | 'BarChart3';
}

export const methodologySteps: MethodologyStep[] = [
  {
    step: '01',
    title: 'Understand',
    description: "Identify the student's learning requirements.",
    detail: 'We begin by assessing current strengths, foundational gaps, and academic goals.',
    icon: 'Compass',
  },
  {
    step: '02',
    title: 'Learn',
    description: 'Teach concepts through structured lessons.',
    detail: 'Clear, step-by-step instruction focused on understanding fundamentals rather than memorizing.',
    icon: 'BookOpen',
  },
  {
    step: '03',
    title: 'Practice',
    description: 'Strengthen understanding with exercises.',
    detail: 'Curated worksheets, guided examples, and doubt-clearing drills build lasting fluency.',
    icon: 'PenTool',
  },
  {
    step: '04',
    title: 'Evaluate',
    description: 'Track progress through regular assessments.',
    detail: 'Routine tests and feedback loops help refine study focus and celebrate steady improvement.',
    icon: 'BarChart3',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  isSample: true;
}

/**
 * Clearly marked SAMPLE testimonials. Replace with genuine parent/student
 * feedback (with permission) before publishing publicly.
 */
export const testimonialsData: TestimonialItem[] = [
  {
    id: 'sample-1',
    quote:
      '[Sample Placeholder] "Replace this slot with genuine parent feedback describing how personalized attention and regular revision helped their child build confidence."',
    author: 'Parent Name (Sample)',
    role: 'Parent of Grade 10 Student',
    rating: 5,
    isSample: true,
  },
  {
    id: 'sample-2',
    quote:
      '[Sample Placeholder] "Replace this slot with a verified student testimonial highlighting clear explanations, doubt-clearing sessions, and supportive mentoring."',
    author: 'Student Name (Sample)',
    role: 'Grade 12 Science Student',
    rating: 5,
    isSample: true,
  },
  {
    id: 'sample-3',
    quote:
      '[Sample Placeholder] "Replace this slot with genuine feedback about steady academic progress, structured tests, and open communication with teachers."',
    author: 'Parent Name (Sample)',
    role: 'Parent of Grade 7 Student',
    rating: 5,
    isSample: true,
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    id: 'classes',
    question: 'Which classes do you teach?',
    answer:
      'Adams Tuitions offers structured programmes across Primary Classes (Grades 1–5), Middle School (Grades 6–8), Secondary School (Grades 9–10), and Higher Secondary (Grades 11–12). You can update specific boards and grade availability anytime in our course settings.',
  },
  {
    id: 'subjects',
    question: 'What subjects are available?',
    answer:
      'We cover core school subjects including Mathematics, Science (Physics, Chemistry, Biology), English, Social Studies, and senior-level Commerce subjects such as Accountancy, Economics, and Business Studies. Please enquire for specific subject combinations.',
  },
  {
    id: 'individual-attention',
    question: 'Do you provide individual attention?',
    answer:
      'Yes. We intentionally keep our learning groups focused so teachers can understand each student’s learning pace, address individual doubts, and monitor progress closely.',
  },
  {
    id: 'online-classes',
    question: 'Are online classes available?',
    answer:
      'Online and hybrid class availability can be arranged depending on the grade level and subject. Please submit an enquiry with your preferred learning mode and our team will share current options.',
  },
  {
    id: 'admission-enquiry',
    question: 'How can I enquire about admission?',
    answer:
      'Click any "Enquire Now" button on the website, fill out our quick admission enquiry form on the Contact page, or reach out via WhatsApp/phone once contact details are configured. Our team will respond with batch availability and next steps.',
  },
  {
    id: 'class-timings',
    question: 'What are the class timings?',
    answer:
      'Batch timings vary by grade and subject, typically scheduled across afternoon, evening, and weekend slots to fit school routines. Contact us to receive the latest timetable.',
  },
];

export const aboutPageContent = {
  intro:
    'Adams Tuitions is dedicated to helping students understand concepts deeply, develop disciplined study habits, and grow into confident independent learners. We believe great education blends structured academic guidance with genuine personal care.',
  mission:
    'To deliver clear, structured, and personalized education that strengthens academic foundations, nurtures curiosity, and empowers every student to achieve meaningful progress.',
  vision:
    'To be a trusted educational academy recognized for thoughtful mentoring, concept-first teaching, and a supportive learning environment where every learner feels capable of reaching their potential.',
  philosophyPoints: [
    {
      title: 'Clarity Over Memorization',
      description:
        'When students understand the core principle behind a concept, they retain it longer and apply it confidently to unfamiliar exam questions.',
    },
    {
      title: 'Every Student Learns Differently',
      description:
        'We adapt our pace, examples, and practice exercises so both hesitant learners and fast-moving achievers remain engaged and supported.',
    },
    {
      title: 'Consistency Builds Confidence',
      description:
        'Small, regular routines—structured lessons, guided practice, and timely feedback—eliminate last-minute exam stress.',
    },
    {
      title: 'Partnership With Parents',
      description:
        'Transparent updates on attendance, strengths, and areas needing focus help families work together toward the student’s success.',
    },
  ],
  approachSteps: [
    {
      title: 'Diagnostic Understanding',
      description:
        'We begin by listening to the student and parent to map current comfort levels, goals, and subject priorities.',
    },
    {
      title: 'Structured Lesson Delivery',
      description:
        'Lessons follow a clear progression from fundamentals to advanced applications, aligned with school curriculum milestones.',
    },
    {
      title: 'Guided Practice & Doubt Clearing',
      description:
        'Students actively solve exercises with immediate mentor support so misconceptions are corrected early.',
    },
    {
      title: 'Regular Assessments & Feedback',
      description:
        'Chapter tests and periodic reviews measure real growth and guide targeted revision before school exams.',
    },
  ],
};
