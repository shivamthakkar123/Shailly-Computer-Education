
import { User, Enrollment } from '../types';

const STORAGE_KEYS = {
  USER: 'sce_user',
  ENROLLMENTS: 'sce_enrollments',
  STUDENTS: 'sce_students'
};

export const storage = {
  getUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },
  setUser: (user: User | null) => {
    if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEYS.USER);
  },
  getEnrollments: (): Enrollment[] => {
    const data = localStorage.getItem(STORAGE_KEYS.ENROLLMENTS);
    return data ? JSON.parse(data) : [];
  },
  addEnrollment: (enrollment: Enrollment) => {
    const enrollments = storage.getEnrollments();
    enrollments.push(enrollment);
    localStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(enrollments));
    
    // Simulate API call to Shailly Foundation Email notification
    console.log('Sending enrollment confirmation to: shaillyce2019@gmail.com');
  },
  updateProgress: (id: string, progress: number) => {
    const enrollments = storage.getEnrollments();
    const updated = enrollments.map(e => {
      if (e.id === id) {
        const newStatus = progress === 100 ? 'completed' : 'active';
        return { 
          ...e, 
          progress,
          status: newStatus as 'active' | 'completed',
          completionDate: newStatus === 'completed' ? (e.completionDate || new Date().toISOString()) : undefined
        };
      }
      return e;
    });
    localStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(updated));
  },
  updateEnrollmentStatus: (id: string, status: 'completed' | 'active') => {
    const enrollments = storage.getEnrollments();
    const updated = enrollments.map(e => {
      if (e.id === id) {
        return { 
          ...e, 
          status, 
          progress: status === 'completed' ? 100 : e.progress,
          completionDate: status === 'completed' ? new Date().toISOString() : undefined 
        };
      }
      return e;
    });
    localStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(updated));

    if (status === 'completed') {
        const enrollment = updated.find(e => e.id === id);
        console.log(`Sending Completion Email with Certificate Link to: ${enrollment?.userId}@student.sce.com`);
    }
  },
  submitFeedback: (id: string, rating: number, comment: string) => {
    const enrollments = storage.getEnrollments();
    const updated = enrollments.map(e => 
      e.id === id ? { ...e, feedback: { rating, comment } } : e
    );
    localStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(updated));
  },
  updatePaymentStatus: (id: string, paymentStatus: 'completed' | 'pending') => {
    const enrollments = storage.getEnrollments();
    const updated = enrollments.map(e => e.id === id ? { ...e, paymentStatus } : e);
    localStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(updated));
  }
};
