
import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { storage } from '../services/storage';
import { Enrollment } from '../types';
import { Award, CheckCircle, Share2, Printer, ArrowLeft, Mail, Download, Loader2, ShieldAlert, X, FileText } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const CertificateView: React.FC = () => {
  const { enrollmentId } = useParams<{ enrollmentId: string }>();
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showEmailSentModal, setShowEmailSentModal] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const enrollments = storage.getEnrollments();
    const found = enrollments.find(e => e.id === enrollmentId);
    if (found) setEnrollment(found);
  }, [enrollmentId]);

  const handleSendEmail = async () => {
    setIsSending(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsSending(false);
    setShowEmailSentModal(true);
  };

  const handleDownload = async () => {
    if (!certificateRef.current || !enrollment) return;
    
    setIsDownloading(true);
    try {
      const element = certificateRef.current;
      const canvas = await html2canvas(element, {
        scale: 3,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      const fileName = `SCE-Certificate-${enrollment.studentName.replace(/\s+/g, '-')}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error('PDF Generation Error:', error);
      window.print();
    } finally {
      setIsDownloading(false);
    }
  };

  if (!enrollment) return <div className="p-20 text-center font-bold text-slate-400 italic">Finding your credential in the Shailly Registry...</div>;

  if (enrollment.status !== 'completed') {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 flex flex-col items-center justify-center text-center space-y-6">
        <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
           <ShieldAlert size={40} />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 uppercase tracking-tight">Access Restricted</h1>
        <p className="text-slate-500 max-w-md">You must reach 100% completion to unlock your official Shailly Computer Education certificate.</p>
        <button onClick={() => navigate('/dashboard')} className="bg-forest text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-forest/20 transition-all">Return to Dashboard</button>
      </div>
    );
  }

  // Update domain as requested by the user
  const verificationUrl = `https://Shailly-Computer-Classes.com/verify/${enrollment.id}`;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {showEmailSentModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-xl p-0 overflow-hidden relative animate-in zoom-in duration-300 border border-white/20">
            <div className="bg-forest p-8 text-white relative">
              <button onClick={() => setShowEmailSentModal(false)} className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors">
                <X size={24} />
              </button>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Mail size={24} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white/70 uppercase tracking-widest">Notification</p>
                  <h3 className="text-xl font-bold">Email Successfully Sent</h3>
                </div>
              </div>
            </div>
            
            <div className="p-6 md:p-10 space-y-8 bg-slate-50/50">
              <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 text-left space-y-6 font-sans">
                <div className="flex justify-between items-center border-b border-slate-50 pb-4">
                  <span className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">From: Shailly Foundation</span>
                  <span className="text-[10px] md:text-xs font-mono text-slate-300">Just now</span>
                </div>
                
                <div className="text-slate-700 space-y-4 leading-relaxed">
                  <p className="text-xl font-bold text-slate-900 uppercase">Congratulations {enrollment.studentName.split(' ')[0]}!</p>
                  <p className="text-sm">You have successfully completed your course <strong>{enrollment.courseTitle}</strong>.</p>
                  <div className="bg-slate-100 p-4 rounded-xl break-all text-[11px] text-forest font-mono border border-slate-200">
                    {verificationUrl}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setShowEmailSentModal(false)}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold shadow-xl shadow-slate-200 hover:bg-forest transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <button onClick={() => navigate(-1)} className="mb-8 flex items-center text-slate-500 hover:text-forest transition-colors font-semibold print:hidden group">
        <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} /> Back to Dashboard
      </button>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        <div className="flex-grow w-full overflow-hidden">
           <div 
             ref={certificateRef}
             className="bg-white border-[16px] border-slate-900 p-1 md:p-2 shadow-2xl relative certificate-print max-w-[1200px] mx-auto overflow-x-auto"
           >
              <div className="border-[2px] border-slate-900 p-6 md:p-16 text-center space-y-12 bg-[#fcfcfc] relative overflow-hidden min-w-[800px] md:min-w-0">
                
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none select-none">
                  <svg width="100%" height="100%">
                    <pattern id="cert-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                      <rect width="100" height="100" fill="none" />
                      <circle cx="50" cy="50" r="1" fill="#000" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#cert-pattern)" />
                  </svg>
                </div>

                <div className="flex flex-col items-center space-y-4 relative z-10">
                  <div className="flex items-center space-x-6">
                    <div className="p-1 bg-forest rounded-xl shadow-md">
                       <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="100" height="100" rx="20" fill="#006400"/>
                        <text x="50" y="55" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="26" fontWeight="bold">SCE</text>
                        <path d="M20 70C30 80 70 80 80 70" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <div className="text-left border-l-[3px] border-forest/20 pl-6">
                      <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">Shailly</h2>
                      <h3 className="text-xl font-bold text-slate-700 tracking-[0.2em] uppercase leading-none mt-1 text-nowrap">COMPUTER EDUCATION</h3>
                      <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-2">Under Shailly Foundation | Regd. By Gujarat Govt.</p>
                    </div>
                  </div>
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-forest/20 to-transparent"></div>
                </div>

                <div className="space-y-8 relative z-10 py-4">
                  <p className="text-forest font-serif italic text-3xl tracking-wide">Certificate of Completion</p>
                  <div className="space-y-4">
                    <p className="text-slate-500 text-sm font-bold uppercase tracking-[0.3em]">This is to certify that</p>
                    <h1 className="text-5xl md:text-7xl font-bold text-slate-900 border-b-2 border-slate-100 pb-2 inline-block uppercase tracking-tight font-serif italic">
                      {enrollment.studentName}
                    </h1>
                  </div>
                  <div className="space-y-3">
                    <p className="text-slate-500 text-lg leading-relaxed">
                      has successfully completed the professional training program in
                    </p>
                    <p className="text-slate-900 font-black text-2xl md:text-3xl uppercase tracking-[0.1em] bg-slate-50 px-6 py-2 rounded-lg inline-block">
                      {enrollment.courseTitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center md:items-end pt-12 space-y-10 md:space-y-0 relative z-10 text-center md:text-left">
                  <div className="space-y-2">
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold">Issue Date</p>
                      <p className="font-bold text-slate-900 text-lg uppercase">
                        {enrollment.completionDate ? new Date(enrollment.completionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}
                      </p>
                    </div>
                    <div className="pt-2">
                       <p className="text-[9px] text-slate-300 font-mono uppercase tracking-widest">Registry ID: {enrollment.id.toUpperCase()}</p>
                    </div>
                  </div>
                  
                  {/* QR Code Container - Items Center handles mobile centering */}
                  <div className="group flex flex-col items-center">
                    <div className="bg-white p-2 shadow-sm border border-slate-100 mb-2 transform group-hover:scale-105 transition-transform">
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(verificationUrl)}`} 
                        className="grayscale" 
                        alt="Verification QR"
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em]">Scan to Verify</p>
                  </div>

                  <div className="space-y-1 text-center md:text-right">
                    <div className="mb-4 text-forest font-serif text-2xl italic border-b-2 border-slate-100 px-8 py-1">Shailly Foundation</div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold">Authorized Director</p>
                    <p className="text-xs text-slate-500 font-medium">Gujarat State Educational Registry</p>
                  </div>
                </div>
                
                <Award className="absolute -bottom-10 -left-10 text-forest/5" size={240} />
              </div>
           </div>
        </div>

        <div className="w-full lg:w-96 space-y-6 print:hidden">
           <div className="bg-white p-6 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-2xl space-y-8">
              <div className="flex items-center space-x-3 text-forest">
                <div className="p-2 bg-forest/10 rounded-lg">
                  <CheckCircle size={20} />
                </div>
                <span className="font-bold text-lg">Official Credential</span>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-2xl font-bold text-slate-900">Certificate Actions</h4>
                <p className="text-sm text-slate-500 leading-relaxed italic">
                  "Congratulations on your achievement. Download or email your certificate below."
                </p>
              </div>
              
              <div className="space-y-4">
                <button 
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="w-full flex items-center justify-center space-x-3 bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-forest transition-all shadow-2xl shadow-slate-200 disabled:opacity-50 group"
                >
                  {isDownloading ? <Loader2 size={24} className="animate-spin" /> : <Download size={24} className="group-hover:translate-y-0.5 transition-transform" />}
                  <span>{isDownloading ? 'Generating...' : 'Download (PDF)'}</span>
                </button>
                
                <button 
                  onClick={handleSendEmail}
                  disabled={isSending}
                  className="w-full flex items-center justify-center space-x-3 bg-white border-2 border-slate-100 text-slate-600 py-5 rounded-2xl font-bold hover:bg-slate-50 transition-all"
                >
                  {isSending ? <Loader2 size={24} className="animate-spin text-forest" /> : <Mail size={24} className="text-forest" />}
                  <span>Send to Email</span>
                </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateView;
