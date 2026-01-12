
export interface Course {
  id: string;
  title: string;
  price: number;
  description: string;
  syllabus: string[];
  duration: string;
  category: string;
  image: string;
  isOffer?: boolean;
  originalPrice?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  role: 'student' | 'admin';
}

export interface Enrollment {
  id: string;
  userId: string;
  studentEmail: string;
  studentPhone: string;
  studentCity: string;
  courseId: string;
  paymentId: string;
  paymentStatus: 'pending' | 'completed';
  status: 'active' | 'completed';
  progress: number; // Percentage 0-100
  timestamp: string;
  completionDate?: string;
  studentName: string;
  courseTitle: string;
  mode: 'Online' | 'Offline';
  feedback?: {
    rating: number;
    comment: string;
  };
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
