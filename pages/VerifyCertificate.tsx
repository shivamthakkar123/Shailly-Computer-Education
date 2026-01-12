
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { storage } from '../services/storage';
import { Enrollment } from '../types';
import { ShieldCheck, Award, User, Book, Calendar, CheckCircle } from 'lucide-react';

const VerifyCertificate: React.FC = () => {
  const { enrollmentId } = useParams<{ enrollmentId: string }>();
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);

  useEffect(() => {
    const enrollments = storage.getEnrollments();
    const found = enrollments.find(e => e.id === enrollmentId);
    if (found) setEnrollment(found);
  }, [enrollmentId]);

  if (!enrollment) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldCheck size={40} />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Verification Failed</h1>
        <p className="text-slate-500 mt-4">This certificate ID could not be found in our database.</p>
        <Link to="/" className="mt-8 inline-block bg-forest text-white px-8 py-3 rounded-xl font-bold">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <div className="bg-white rounded-[2.5rem] shadow-2xl border border-forest/10 overflow-hidden">
        <div className="bg-forest p-10 text-white text-center space-y-4">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto backdrop-blur-md">
            <CheckCircle size={48} />
          </div>
          <h1 className="text-3xl font-bold uppercase tracking-wider">Valid Credential</h1>
          <p className="opacity-80 font-medium">Verified by Shailly Computer Education Registry</p>
        </div>
        
        <div className="p-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                <User size={14} className="mr-2" /> Student Name
              </label>
              <p className="text-xl font-bold text-slate-900">{enrollment.studentName}</p>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                <Book size={14} className="mr-2" /> Course Title
              </label>
              <p className="text-xl font-bold text-slate-900">{enrollment.courseTitle}</p>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                <Calendar size={14} className="mr-2" /> Completion Date
              </label>
              <p className="text-xl font-bold text-slate-900">
                {enrollment.completionDate ? new Date(enrollment.completionDate).toLocaleDateString() : 'N/A'}
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                <ShieldCheck size={14} className="mr-2" /> Certificate ID
              </label>
              <p className="text-xl font-bold text-forest font-mono">{enrollment.id.toUpperCase()}</p>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 text-center">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-6 py-3 rounded-full font-bold">
              <Award size={20} />
              <span>Gujarat Government Recognized Institution</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyCertificate;
