
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { COURSES } from '../constants';
import { storage } from '../services/storage';
import { User, Enrollment } from '../types';
import { ShieldCheck, CreditCard, Lock, MapPin, Phone, User as UserIcon, Loader2, CheckCircle, Monitor, Book, Globe, Building2, Mail } from 'lucide-react';

interface CheckoutProps {
  user: User | null;
}

const Checkout: React.FC<CheckoutProps> = ({ user }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const course = COURSES.find(c => c.id === id);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [learningMode, setLearningMode] = useState<'Online' | 'Offline'>('Online');

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    city: user?.city || '',
    email: user?.email || ''
  });

  if (!course || !user) {
    navigate('/login');
    return null;
  }

  const handleEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate Payment & Enrollment Processing
    await new Promise(r => setTimeout(r, 2000));

    const enrollment: Enrollment = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      studentEmail: formData.email,
      studentPhone: formData.phone,
      studentCity: formData.city,
      courseId: course.id,
      paymentId: `PAY-${Math.random().toString(36).toUpperCase().substr(2, 8)}`,
      paymentStatus: 'completed',
      status: 'active',
      progress: 0,
      timestamp: new Date().toISOString(),
      studentName: formData.name,
      courseTitle: course.title,
      mode: learningMode
    };

    // LOG DETAILS TO SHAILLY FOUNDATION (Simulated Email Send)
    console.log(`
      >>> ENROLLMENT LOG FOR SHAILLY FOUNDATION <<<
      Recipient: shaillyce2019@gmail.com
      
      Student Name: ${enrollment.studentName}
      Email: ${enrollment.studentEmail}
      Phone: ${enrollment.studentPhone}
      City: ${enrollment.studentCity}
      Course: ${enrollment.courseTitle}
      Mode: ${enrollment.mode}
      Payment ID: ${enrollment.paymentId}
      Date: ${new Date().toLocaleString()}
      ------------------------------------------
    `);
    
    // Also log "Registration Success" to student
    console.log(`Registration Success SMS/Email sent to ${enrollment.studentPhone}`);

    storage.addEnrollment(enrollment);
    setIsProcessing(false);
    setIsSuccess(true);

    setTimeout(() => {
        navigate('/dashboard');
    }, 4500);
  };

  if (isSuccess) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 flex items-center justify-center">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-forest/10 text-center space-y-8 animate-in zoom-in duration-500 max-w-2xl w-full">
           <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={64} />
           </div>
           <div className="space-y-4">
             <h1 className="text-4xl font-bold text-slate-900 uppercase tracking-tight">Successfully Registered!</h1>
             <p className="text-xl text-slate-600 leading-relaxed">Congratulations <span className="text-forest font-bold">{formData.name.split(' ')[0]}</span>, your enrollment for <strong>{course.title}</strong> is confirmed.</p>
             <div className="bg-slate-50 p-8 rounded-2xl text-left border border-slate-200 space-y-3">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Foundation Confirmation</p>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                   <span className="text-sm font-medium text-slate-500">Admin Receipt Sent:</span>
                   <span className="text-sm font-bold text-slate-900">shaillyce2019@gmail.com</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                   <span className="text-sm font-medium text-slate-500">Student Phone:</span>
                   <span className="text-sm font-bold text-slate-900">{formData.phone}</span>
                </div>
                <div className="flex justify-between">
                   <span className="text-sm font-medium text-slate-500">Learning Mode:</span>
                   <span className="text-sm font-bold text-forest">{learningMode}</span>
                </div>
             </div>
           </div>
           <div className="flex items-center justify-center space-x-3 pt-4">
             <Loader2 className="animate-spin text-forest" size={24} />
             <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Preparing your learning dashboard...</p>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-12">
          <div className="space-y-4">
             <h1 className="text-4xl font-bold text-slate-900">Finalize Enrollment</h1>
             <p className="text-slate-500">Provide your contact details and select your preferred learning mode.</p>
          </div>

          <form onSubmit={handleEnroll} className="space-y-10">
            <div className="space-y-6">
               <h3 className="text-xl font-bold flex items-center text-slate-800">
                 <Monitor size={20} className="mr-2 text-forest" />
                 Select Learning Mode
               </h3>
               <div className="grid grid-cols-2 gap-4">
                  <button 
                    type="button"
                    onClick={() => setLearningMode('Online')}
                    className={`p-6 rounded-2xl border-2 flex flex-col items-center text-center space-y-2 transition-all ${learningMode === 'Online' ? 'border-forest bg-forest/5 shadow-lg' : 'border-gray-100 grayscale'}`}
                  >
                     <Globe className={learningMode === 'Online' ? 'text-forest' : 'text-slate-400'} />
                     <span className="font-bold">Online Classes</span>
                     <span className="text-[10px] text-slate-400 uppercase tracking-widest">Digital Learning</span>
                  </button>
                  <button 
                    type="button"
                    onClick={() => setLearningMode('Offline')}
                    className={`p-6 rounded-2xl border-2 flex flex-col items-center text-center space-y-2 transition-all ${learningMode === 'Offline' ? 'border-forest bg-forest/5 shadow-lg' : 'border-gray-100 grayscale'}`}
                  >
                     <MapPin className={learningMode === 'Offline' ? 'text-forest' : 'text-slate-400'} />
                     <span className="font-bold">Offline Center</span>
                     <span className="text-[10px] text-slate-400 uppercase tracking-widest">In-Person Batch</span>
                  </button>
               </div>
            </div>

            <div className="space-y-6">
               <h3 className="text-xl font-bold flex items-center text-slate-800">
                 <UserIcon size={20} className="mr-2 text-forest" />
                 Student Details
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full px-4 py-4 bg-white border-none rounded-2xl ring-1 ring-gray-200 focus:ring-2 focus:ring-forest outline-none transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600 ml-1">Phone Number</label>
                    <input 
                      type="tel" 
                      required 
                      className="w-full px-4 py-4 bg-white border-none rounded-2xl ring-1 ring-gray-200 focus:ring-2 focus:ring-forest outline-none transition-all"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600 ml-1">City</label>
                    <div className="relative">
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Surat, Gujarat"
                        className="w-full pl-12 pr-4 py-4 bg-white border-none rounded-2xl ring-1 ring-gray-200 focus:ring-2 focus:ring-forest outline-none transition-all"
                        value={formData.city}
                        onChange={(e) => setFormData({...formData, city: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600 ml-1">Email ID</label>
                    <div className="relative">
                       <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                       <input 
                        type="email" 
                        required 
                        readOnly
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl ring-1 ring-gray-200 outline-none transition-all cursor-not-allowed text-slate-400"
                        value={formData.email}
                      />
                    </div>
                  </div>
               </div>
            </div>

            <button 
              disabled={isProcessing}
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-forest transition-all shadow-xl flex items-center justify-center space-x-3"
            >
              {isProcessing ? <Loader2 className="animate-spin" /> : <Lock size={20} />}
              <span>Secure Enroll ₹{course.price}</span>
            </button>
          </form>
        </div>

        <div className="space-y-8">
           <div className="glass p-8 rounded-[2.5rem] border border-white shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-slate-900">Summary</h3>
              <div className="flex items-start space-x-4 pb-6 border-b border-gray-100">
                 <img src={course.image} className="w-20 h-20 rounded-2xl object-cover shrink-0" />
                 <div>
                    <h4 className="font-bold text-slate-900">{course.title}</h4>
                    <p className="text-sm text-slate-500">Govt. Valid Certification Included</p>
                    <p className="text-sm font-bold text-forest mt-1">₹{course.price}</p>
                 </div>
              </div>
              <div className="flex justify-between text-xl font-bold text-slate-900">
                <span>Total Amount</span>
                <span>₹{course.price}</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
