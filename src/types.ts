
export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  plan: 'Basic' | 'Pro' | 'Premium';
  grade?: string;
}

export interface Classroom {
  id: string;
  title: string;
  instructor: string;
  instructorAvatar: string;
  code: string;
  active: boolean;
  quizzesCompleted: number;
  avgScore: number;
  bannerImage: string;
  subject: string;
  semester?: string;
  studentsCount?: number;
}

export interface Quiz {
  id: string;
  title: string;
  classroomName: string;
  classroomId: string;
  dueDate: string;
  questionsCount: number;
  durationMins: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  status: 'Not Started' | 'In Progress' | 'Submitted';
  score?: number;
  type: 'Standard' | 'AI-Personalized';
  personalizedReason?: string;
}

export interface ConceptMastery {
  concept: string;
  mastery: number; // 0-100
  isWeak?: boolean;
  notes?: string;
}

export interface PerformanceData {
  week: string;
  score: number;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  type: 'review' | 'practice' | 'video';
  estimate: string;
}
