// P0 scaffold — minimal seed structure only.
// Full realistic seed (15-18 rows, future deadlines Nov 2026–Jan 2027) lands in P1.
export interface Internship {
  id: string;
  title: string;
  company: string;
  location: string;
  mode: 'remote' | 'hybrid' | 'onsite';
  stipendMonthly: number;
  skills: string[];
  category: string;
}

export const previewInternships: Internship[] = [
  {
    id: 'preview-1',
    title: 'Frontend Intern',
    company: 'Paperplane Health',
    location: 'Bengaluru',
    mode: 'hybrid',
    stipendMonthly: 35000,
    skills: ['React', 'TypeScript', 'CSS'],
    category: 'frontend',
  },
  {
    id: 'preview-2',
    title: 'Backend Intern (Java)',
    company: 'ChargeGrid',
    location: 'Pune',
    mode: 'onsite',
    stipendMonthly: 30000,
    skills: ['Java', 'SQL', 'Git'],
    category: 'backend',
  },
  {
    id: 'preview-3',
    title: 'Data Analyst Intern',
    company: 'DeHaat',
    location: 'Remote',
    mode: 'remote',
    stipendMonthly: 28000,
    skills: ['Python', 'SQL', 'Excel'],
    category: 'data',
  },
];
