export interface CourseItem {
  id: string;
  slug: string;
  category: 'Primary' | 'Middle School' | 'Secondary' | 'Higher Secondary';
  title: string;
  gradeLevel: string;
  tagline: string;
  description: string;
  fullOverview: string;
  subjects: string[];
  highlights: string[];
  learningMode: string;
  batchSizeNote: string;
  timingsPlaceholder: string;
  accent: 'blue' | 'purple' | 'amber' | 'indigo';
  badge?: string;
}

/**
 * Editable course catalogue.
 * Add, remove, or edit classes and subjects here without changing UI components.
 */
export const coursesData: CourseItem[] = [
  {
    id: 'primary',
    slug: 'primary-classes',
    category: 'Primary',
    title: 'Primary Classes',
    gradeLevel: 'Grades 1 – 5',
    tagline: 'Building joyful curiosity and rock-solid academic foundations.',
    description:
      'Interactive, patient, and structured foundational coaching designed to strengthen reading, writing, numeracy, and everyday learning confidence.',
    fullOverview:
      'Our Primary Classes focus on helping young learners develop a genuine love for learning. Through engaging explanations, visual aids, and guided practice, students build strong fundamentals across core school subjects while gaining confidence in classroom participation.',
    subjects: ['English', 'Mathematics', 'Environmental Studies (EVS)', 'Science Basics', 'Second Language (Optional)'],
    highlights: [
      'Activity-based concept explanations for young learners',
      'Strong focus on reading comprehension and mental math',
      'Homework guidance and gentle revision routines',
      'Regular parent feedback notes (schedule editable)',
    ],
    learningMode: 'In-Person & Live Online (Configurable)',
    batchSizeNote: 'Small batch sizes for individual attention',
    timingsPlaceholder: 'Weekday Afternoon / Evening Batches (Editable)',
    accent: 'amber',
    badge: 'Foundation Builder',
  },
  {
    id: 'middle-school',
    slug: 'middle-school',
    category: 'Middle School',
    title: 'Middle School',
    gradeLevel: 'Grades 6 – 8',
    tagline: 'Transitioning from basics to analytical thinking and structured study.',
    description:
      'Concept-first teaching that deepens core understanding in Mathematics, Science, and Languages while nurturing disciplined study habits.',
    fullOverview:
      'Middle School is the crucial bridge between foundational learning and high school rigour. We help students move beyond rote memorization by teaching the "why" behind every concept, building structured problem-solving methods, and preparing them smoothly for school assessments.',
    subjects: ['Mathematics', 'Science', 'English Grammar & Literature', 'Social Studies', 'Computer Basics (Optional)'],
    highlights: [
      'Step-by-step problem solving in Maths & Science',
      'Dedicated doubt-clearing time after every topic',
      'Chapter-wise worksheets and periodic concept checks',
      'Study-planning habits and exam-writing guidance',
    ],
    learningMode: 'In-Person & Live Online (Configurable)',
    batchSizeNote: 'Small focused batches for closer mentoring',
    timingsPlaceholder: 'After-School & Weekend Batches (Editable)',
    accent: 'purple',
    badge: 'Core Strengthening',
  },
  {
    id: 'secondary-school',
    slug: 'secondary-school',
    category: 'Secondary',
    title: 'Secondary School',
    gradeLevel: 'Grades 9 – 10',
    tagline: 'Focused concept mastery and board-exam readiness with confidence.',
    description:
      'Comprehensive curriculum coverage, regular mock tests, structured revision plans, and personalized doubt resolution for crucial high-school milestones.',
    fullOverview:
      'Grades 9 and 10 demand clarity, consistency, and smart exam strategy. Adams Tuitions provides structured syllabus completion, targeted revision cycles, answer-writing practice, and progress tracking so every student approaches exams calm, prepared, and confident.',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Social Science'],
    highlights: [
      'Complete syllabus coverage aligned with school board patterns',
      'Regular chapter tests and cumulative mock examinations',
      'Individual performance review and weak-area remediation',
      'Dedicated doubt-clearing sessions before assessments',
    ],
    learningMode: 'In-Person & Live Online (Configurable)',
    batchSizeNote: 'Limited seats per batch for exam mentorship',
    timingsPlaceholder: 'Morning / Evening Structured Batches (Editable)',
    accent: 'blue',
    badge: 'Most Enquired',
  },
  {
    id: 'higher-secondary',
    slug: 'higher-secondary',
    category: 'Higher Secondary',
    title: 'Higher Secondary',
    gradeLevel: 'Grades 11 – 12',
    tagline: 'Deep subject mastery for senior secondary excellence and future goals.',
    description:
      'Intensive, analytical subject tutoring in Science and Commerce streams with structured assessments, concept drills, and mentor guidance.',
    fullOverview:
      'Our Higher Secondary programme is crafted for students seeking deep subject clarity and disciplined academic preparation. Teachers break down complex theories into logical, digestible modules supported by problem sets, past-paper practice, and ongoing evaluation.',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Accountancy', 'Economics', 'Business Studies', 'English'],
    highlights: [
      'Stream-specific structured modules (Science & Commerce)',
      'In-depth numerical and analytical problem-solving drills',
      'Timed mock tests with detailed solution discussions',
      'Flexible doubt-resolution support for demanding syllabi',
    ],
    learningMode: 'In-Person & Live Online (Configurable)',
    batchSizeNote: 'Small senior-level mentoring groups',
    timingsPlaceholder: 'Flexible Morning & Evening Slots (Editable)',
    accent: 'indigo',
    badge: 'Senior Mastery',
  },
];

export const courseCategories = ['All', 'Primary', 'Middle School', 'Secondary', 'Higher Secondary'] as const;
