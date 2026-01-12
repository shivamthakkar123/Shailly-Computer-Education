
import React from 'react';
import { Link } from 'react-router-dom';
import { COURSES } from '../constants';
import { ArrowRight, CheckCircle, Award, Users, BookOpen } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
              <div className="inline-flex items-center bg-forest/10 text-forest px-4 py-2 rounded-full text-sm font-bold tracking-wide uppercase">
                <span className="relative flex h-2 w-2 mr-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forest opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-forest"></span>
                </span>
                Government Valid Certification
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight">
                Unlock Your Potential with <span className="text-forest">Expert</span> Computer Education.
              </h1>
              <p className="text-xl text-slate-600 max-w-xl leading-relaxed">
                Join thousands of students at Shailly Computer Education. From Tally Prime to Web Development, we provide industry-leading skills for your future.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                <Link to="/courses" className="bg-forest text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-forest-dark transition-all shadow-xl shadow-forest/20 flex items-center justify-center">
                  Explore Courses
                  <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link to="/about" className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:border-forest transition-all flex items-center justify-center">
                  Learn More
                </Link>
              </div>
              <div className="flex items-center space-x-6 text-slate-500 pt-6">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/${i*20}/40/40`} className="w-10 h-10 rounded-full border-2 border-white" alt="Student" />
                  ))}
                </div>
                <p className="text-sm font-medium">Join <span className="text-slate-900 font-bold">2,500+</span> successful graduates</p>
              </div>
            </div>
            <div className="relative animate-in fade-in slide-in-from-right duration-1000">
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-forest/5 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-forest/10 rounded-full blur-3xl"></div>
              <div className="relative glass p-4 rounded-[2rem] border border-white shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
                  className="rounded-[1.5rem] w-full h-[500px] object-cover" 
                  alt="Students learning"
                />
                <div className="absolute -bottom-8 -right-8 glass p-6 rounded-2xl border border-white shadow-xl max-w-xs animate-bounce-subtle">
                   <div className="flex items-center space-x-4 mb-3">
                      <div className="p-3 bg-forest rounded-xl text-white">
                         <Award size={24} />
                      </div>
                      <div>
                         <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Accredited</p>
                         <p className="font-bold text-slate-900">Govt. Certified</p>
                      </div>
                   </div>
                   <p className="text-sm text-slate-600">Our certificates are recognized globally by major employers and government agencies.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div className="space-y-2">
              <p className="text-4xl font-extrabold text-forest-light">15+</p>
              <p className="text-slate-400 font-medium uppercase tracking-widest text-xs">Years Experience</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-extrabold text-forest-light">25+</p>
              <p className="text-slate-400 font-medium uppercase tracking-widest text-xs">Expert Courses</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-extrabold text-forest-light">5k+</p>
              <p className="text-slate-400 font-medium uppercase tracking-widest text-xs">Enrolled Students</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-extrabold text-forest-light">98%</p>
              <p className="text-slate-400 font-medium uppercase tracking-widest text-xs">Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4">
          <div className="space-y-4">
            <h2 className="text-forest font-bold tracking-[0.2em] uppercase text-sm">Professional Curriculum</h2>
            <h3 className="text-4xl font-bold text-slate-900">Most Popular Programs</h3>
          </div>
          <Link to="/courses" className="text-forest font-bold flex items-center hover:translate-x-2 transition-transform">
            View All Courses <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COURSES.slice(0, 3).map((course) => (
            <div key={course.id} className="group glass rounded-3xl border border-white hover:border-forest/30 transition-all overflow-hidden shadow-lg hover:shadow-2xl">
              <div className="relative h-64 overflow-hidden">
                <img src={course.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={course.title} />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-forest font-bold shadow-sm">
                  ₹{course.price}
                </div>
                <div className="absolute top-4 left-4 bg-forest px-3 py-1 rounded-lg text-white text-xs font-bold uppercase tracking-widest">
                  {course.category}
                </div>
              </div>
              <div className="p-8 space-y-4">
                <h4 className="text-xl font-bold text-slate-900 group-hover:text-forest transition-colors">{course.title}</h4>
                <p className="text-slate-500 text-sm line-clamp-2">{course.description}</p>
                <div className="flex items-center justify-between pt-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{course.duration}</span>
                  <Link to={`/courses/${course.id}`} className="p-3 bg-gray-100 rounded-xl text-forest group-hover:bg-forest group-hover:text-white transition-all">
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-forest/5 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose Shailly Computer Education?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">We combine modern infrastructure with expert teaching methodologies to ensure you get the best learning experience.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {[
             { title: 'Industry Experts', desc: 'Learn from instructors with years of practical experience in their respective fields.', icon: <Users /> },
             { title: 'Flexible Learning', desc: 'Choose from weekday or weekend batches that fit your busy schedule perfectly.', icon: <BookOpen /> },
             { title: 'Govt. Valid Certificate', desc: 'Get certified by a recognized institution, valid for government and private jobs.', icon: <CheckCircle /> },
           ].map((feature, i) => (
             <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-transparent hover:border-forest/20 transition-all text-left space-y-6">
                <div className="w-16 h-16 bg-forest/10 rounded-2xl flex items-center justify-center text-forest">
                  {/* Fixed: Specify generic type for ReactElement to satisfy TypeScript check for 'size' prop on cloneElement */}
                  {React.cloneElement(feature.icon as React.ReactElement<any>, { size: 32 })}
                </div>
                <h4 className="text-2xl font-bold text-slate-900">{feature.title}</h4>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
