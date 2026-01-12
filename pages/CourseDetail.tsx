
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { COURSES } from '../constants';
import { User } from '../types';
import { CheckCircle2, Award, Clock, Users, BookOpen, ArrowLeft, ShieldCheck, Globe, MapPin } from 'lucide-react';

interface CourseDetailProps {
  user: User | null;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ user }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const course = COURSES.find(c => c.id === id);

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Course not found</h2>
        <Link to="/courses" className="text-forest mt-4 inline-block">Back to Courses</Link>
      </div>
    );
  }

  const handleEnroll = () => {
    if (user) {
      navigate(`/checkout/${course.id}`);
    } else {
      navigate(`/login?redirect=checkout/${course.id}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button onClick={() => navigate(-1)} className="flex items-center text-slate-500 hover:text-forest transition-colors mb-12 font-medium">
        <ArrowLeft size={20} className="mr-2" />
        Back to Results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-12">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
               <span className="bg-forest/10 text-forest px-4 py-1.5 rounded-lg text-sm font-bold uppercase tracking-widest">{course.category}</span>
               <span className="flex items-center text-forest-light text-sm font-bold px-4 py-1.5 bg-green-50 rounded-lg">
                 <ShieldCheck size={16} className="mr-1" />
                 Govt. Valid Certificate
               </span>
               <span className="flex items-center text-blue-600 text-sm font-bold px-4 py-1.5 bg-blue-50 rounded-lg">
                 <Globe size={16} className="mr-1" /> Online Available
               </span>
               <span className="flex items-center text-amber-600 text-sm font-bold px-4 py-1.5 bg-amber-50 rounded-lg">
                 <MapPin size={16} className="mr-1" /> Offline Batches
               </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900">{course.title}</h1>
            <p className="text-lg text-slate-600 leading-relaxed">{course.description}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-2">
                <Clock className="text-forest" />
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Duration</p>
                <p className="font-bold text-slate-900">{course.duration}</p>
             </div>
             <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-2">
                <Users className="text-forest" />
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Batches</p>
                <p className="font-bold text-slate-900">Flexible</p>
             </div>
             <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-2">
                <BookOpen className="text-forest" />
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Chapters</p>
                <p className="font-bold text-slate-900">{course.syllabus.length} Units</p>
             </div>
             <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-2">
                <Award className="text-forest" />
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Valid</p>
                <p className="font-bold text-slate-900">Gujarat Govt.</p>
             </div>
          </div>

          <div className="space-y-8">
            <div className="border-b border-gray-200 pb-4">
               <h2 className="text-2xl font-bold text-slate-900">Comprehensive Syllabus</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {course.syllabus.map((topic, index) => (
                 <div key={index} className="flex items-start space-x-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm group hover:border-forest/20 transition-all">
                    <div className="w-8 h-8 rounded-full bg-forest/10 flex items-center justify-center text-forest font-bold text-sm shrink-0">
                      {index + 1}
                    </div>
                    <h4 className="font-bold text-slate-900 text-md leading-tight">{topic}</h4>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Right Column: Enrollment Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-32 glass rounded-[2rem] border border-white shadow-2xl p-8 space-y-8">
            <div className="relative rounded-2xl overflow-hidden h-48 mb-6">
               <img src={course.image} className="w-full h-full object-cover" alt={course.title} />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <div className="text-white">
                     {course.isOffer && <p className="text-xs font-bold line-through opacity-60">Was ₹{course.originalPrice}</p>}
                     <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Current Fee</p>
                     <p className="text-3xl font-extrabold">₹{course.price}</p>
                  </div>
               </div>
            </div>

            <div className="space-y-4">
               <h3 className="text-xl font-bold text-slate-900">Learning Features:</h3>
               <ul className="space-y-3">
                  {[
                    'Practical Hand-on Training',
                    'Point to Point Explanation',
                    'Study Material Included',
                    'Flexible Online/Offline Batches',
                    'Placement Assistance'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center space-x-3 text-slate-600">
                       <CheckCircle2 size={18} className="text-forest shrink-0" />
                       <span className="text-sm">{item}</span>
                    </li>
                  ))}
               </ul>
            </div>

            <div className="pt-6 border-t border-gray-100">
               <button 
                onClick={handleEnroll}
                className="w-full bg-forest text-white py-5 rounded-2xl font-bold text-xl hover:bg-forest-dark transition-all shadow-xl shadow-forest/20 flex items-center justify-center"
               >
                 <span>Enroll & Get Started</span>
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
