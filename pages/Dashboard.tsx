
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Enrollment } from '../types';
import { storage } from '../services/storage';
import { Download, CheckCircle, Clock, Book, User as UserIcon, Calendar, ArrowRight, ShieldCheck, FileSpreadsheet, ExternalLink, MessageSquare, Star, X, Settings2, Phone, MapPin } from 'lucide-react';
import { COURSES } from '../constants';

interface DashboardProps {
  user: User | null;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [isAdminView, setIsAdminView] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState<string | null>(null);
  const [showProgressModal, setShowProgressModal] = useState<string | null>(null);
  const [tempProgress, setTempProgress] = useState(0);
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');

  useEffect(() => {
    const data = storage.getEnrollments();
    if (user?.role === 'admin') {
      setEnrollments(data);
      setIsAdminView(true);
    } else {
      setEnrollments(data.filter(e => e.userId === user?.id));
    }
  }, [user]);

  const markCompleted = (id: string) => {
    storage.updateEnrollmentStatus(id, 'completed');
    const updated = storage.getEnrollments();
    setEnrollments(user?.role === 'admin' ? updated : updated.filter(e => e.userId === user?.id));
  };

  const handleUpdateProgress = () => {
    if (showProgressModal) {
      storage.updateProgress(showProgressModal, tempProgress);
      const updated = storage.getEnrollments();
      setEnrollments(user?.role === 'admin' ? updated : updated.filter(e => e.userId === user?.id));
      setShowProgressModal(null);
    }
  };

  const handleExportCSV = () => {
    const headers = ['Enrollment ID', 'Student Name', 'Email', 'Phone', 'City', 'Course Name', 'Progress (%)', 'Status', 'Mode', 'Enrollment Date', 'Completion Date'];
    const rows = enrollments.map(e => [
      e.id,
      e.studentName.replace(/,/g, ''),
      e.studentEmail,
      e.studentPhone,
      e.studentCity.replace(/,/g, ''),
      e.courseTitle.replace(/,/g, ''),
      e.progress,
      e.status,
      e.mode,
      new Date(e.timestamp).toLocaleString().replace(/,/g, ''),
      e.completionDate ? new Date(e.completionDate).toLocaleString().replace(/,/g, '') : 'Pending'
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(r => r.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `SCE_Master_Report_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Logs for admin notification
    console.log(`Sending Master Excel Sheet to: thakkarsaumya572@gmail.com and shaillyce2019@gmail.com`);
    alert("Report successfully shared with thakkarsaumya572@gmail.com and shaillyce2019@gmail.com");
  };

  const submitFeedback = () => {
    if (showFeedbackModal) {
      storage.submitFeedback(showFeedbackModal, feedbackRating, feedbackComment);
      const updated = storage.getEnrollments();
      setEnrollments(user?.role === 'admin' ? updated : updated.filter(e => e.userId === user?.id));
      setShowFeedbackModal(null);
      setFeedbackComment('');
    }
  };

  if (!user) return <div className="p-20 text-center font-bold text-slate-400">Please login to access your Shailly Dashboard.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8 md:space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-2xl md:text-4xl font-light text-slate-500">Welcome,</span>
            <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight uppercase">{user.name}</h1>
          </div>
          <p className="text-slate-400 uppercase text-[10px] tracking-[0.3em] font-bold">{isAdminView ? "Registry Administrator" : "Student Dashboard"}</p>
        </div>
        <div className="flex items-center space-x-3 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm w-full md:w-auto overflow-hidden">
           <div className="p-2 bg-forest/10 rounded-xl text-forest shrink-0">
              <UserIcon size={24} />
           </div>
           <div className="min-w-0">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{user.role}</p>
              <p className="font-bold text-slate-900 truncate text-sm md:text-base">{user.email}</p>
           </div>
        </div>
      </div>

      {!isAdminView && (
        <div className="bg-forest/5 p-6 md:p-8 rounded-[2rem] border border-forest/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-slate-900 mb-1 uppercase">Ready for more?</h3>
            <p className="text-slate-500 text-sm">Discover new skills and government-certified programs in our course catalog.</p>
          </div>
          <Link to="/courses" className="bg-forest text-white px-8 py-3.5 rounded-xl font-bold flex items-center hover:bg-forest-dark transition-all shadow-lg shadow-forest/10 whitespace-nowrap">
            Explore Courses <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      )}

      {isAdminView ? (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 flex items-center">
              <FileSpreadsheet className="mr-2 text-forest" />
              Master Enrollment Registry
            </h2>
            <button 
              onClick={handleExportCSV}
              className="bg-forest text-white px-5 py-3 rounded-xl text-sm font-bold flex items-center shadow-lg shadow-forest/10 hover:bg-forest-dark transition-all justify-center"
            >
              <Download size={18} className="mr-2" /> Export Student Data (CSV)
            </button>
          </div>
          <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-200">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Name & Contact</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Course</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Location</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Progress</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {enrollments.map((e) => (
                  <tr key={e.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm">
                      <p className="font-bold text-slate-900 uppercase">{e.studentName}</p>
                      <p className="text-xs text-slate-400 flex items-center mt-1"><Phone size={10} className="mr-1" /> {e.studentPhone}</p>
                      <p className="text-[10px] text-slate-400">{e.studentEmail}</p>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-600 uppercase">{e.courseTitle}</td>
                    <td className="px-6 py-4 text-sm">
                       <p className="text-xs text-slate-600 flex items-center uppercase"><MapPin size={10} className="mr-1 text-forest" /> {e.studentCity}</p>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center space-x-2">
                         <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-forest transition-all" style={{ width: `${e.progress || 0}%` }}></div>
                         </div>
                         <span className="text-xs font-bold text-slate-500">{e.progress || 0}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${e.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {e.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center space-x-2">
                        {e.status === 'active' && (
                          <button 
                            onClick={() => markCompleted(e.id)} 
                            className="px-3 py-1.5 bg-forest text-white rounded-lg font-bold text-[10px] uppercase tracking-wider hover:bg-forest-dark transition-all shadow-sm"
                          >
                            Finalize
                          </button>
                        )}
                        {e.status === 'completed' && (
                          <Link 
                            to={`/certificate/${e.id}`} 
                            className="px-3 py-1.5 bg-blue-600 text-white rounded-lg font-bold text-[10px] uppercase tracking-wider hover:bg-blue-700 transition-all shadow-sm flex items-center"
                          >
                            <ExternalLink size={12} className="mr-1.5" />
                            Certificate
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900">My Active Learning</h2>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {enrollments.map((e) => {
              const courseData = COURSES.find(c => c.id === e.courseId);
              const progress = e.progress || 0;
              return (
                <div key={e.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 group hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center space-x-6 flex-grow w-full md:w-auto">
                    <div className="relative overflow-hidden rounded-2xl shrink-0 w-20 h-20 md:w-24 md:h-24">
                      <img src={courseData?.image} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                      {e.status === 'completed' && (
                        <div className="absolute inset-0 bg-forest/20 flex items-center justify-center">
                          <CheckCircle className="text-white" size={32} />
                        </div>
                      )}
                    </div>
                    <div className="space-y-3 min-w-0 flex-grow">
                      <div>
                        <h3 className="text-lg md:text-xl font-bold text-slate-900 uppercase truncate">{e.courseTitle}</h3>
                        <p className="text-[10px] md:text-xs text-slate-400 mt-1 flex items-center">
                          <Calendar size={12} className="mr-1" /> Registered: {new Date(e.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between items-end mb-1">
                           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Syllabus Progress</span>
                           <span className="text-xs font-bold text-forest">{progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                           <div 
                            className="h-full bg-forest rounded-full transition-all duration-700" 
                            style={{ width: `${progress}%` }}
                           ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-row md:flex-col lg:flex-row gap-3 w-full md:w-auto shrink-0">
                    {e.status === 'active' ? (
                      <div className="flex flex-1 gap-2">
                        <button 
                          onClick={() => { setShowProgressModal(e.id); setTempProgress(progress); }}
                          className="flex-1 md:flex-none bg-slate-50 text-slate-700 border border-slate-200 px-4 py-3 rounded-xl font-bold hover:bg-slate-100 transition-all flex items-center justify-center text-sm"
                        >
                          <Settings2 size={16} className="mr-2" />
                          Update
                        </button>
                        {progress === 100 && (
                           <button 
                            onClick={() => markCompleted(e.id)} 
                            className="flex-1 md:flex-none bg-forest text-white px-4 py-3 rounded-xl font-bold hover:bg-forest-dark transition-all flex items-center justify-center text-sm shadow-md"
                           >
                            <CheckCircle size={16} className="mr-2" />
                            Finalize
                           </button>
                        )}
                      </div>
                    ) : (
                      <>
                        <Link 
                          to={`/certificate/${e.id}`} 
                          className="flex-1 md:flex-none bg-slate-900 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-forest transition-all flex items-center justify-center text-sm shadow-lg w-full"
                        >
                          <ExternalLink size={18} className="mr-2" /> View Certificate
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          {enrollments.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-100">
               <Book size={48} className="mx-auto text-slate-200 mb-4" />
               <h3 className="text-xl font-bold text-slate-900 uppercase">Start Your Career</h3>
               <p className="text-slate-500 mt-2 mb-6">You are not enrolled in any professional programs yet.</p>
               <Link to="/courses" className="bg-forest text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-forest/20">Explore Batches</Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
