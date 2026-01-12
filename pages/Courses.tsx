
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COURSES } from '../constants';
import { Search, ArrowRight } from 'lucide-react';

const Courses: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(COURSES.map(c => c.category)))];

  const filteredCourses = COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 space-y-8 md:space-y-12">
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Explore Our Courses</h1>
        <p className="text-slate-600 max-w-2xl text-sm md:text-base">Find the perfect program to advance your career. All our courses include practical training and certification.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between glass p-4 rounded-2xl border border-white">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search courses..."
            className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-forest transition-all outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-xs md:text-sm font-bold whitespace-nowrap transition-all ${
                activeCategory === cat 
                ? 'bg-forest text-white shadow-lg shadow-forest/20' 
                : 'bg-white text-slate-600 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filteredCourses.map(course => (
          <div key={course.id} className="group bg-white rounded-3xl border border-gray-100 hover:border-forest/20 transition-all overflow-hidden shadow-sm hover:shadow-xl flex flex-col">
            <div className="relative h-48 md:h-56 overflow-hidden">
              <img src={course.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={course.title} />
              <div className="absolute bottom-4 left-4 bg-forest/90 backdrop-blur text-white px-4 py-1.5 rounded-lg text-lg font-bold">
                ₹{course.price}
              </div>
            </div>
            <div className="p-6 md:p-8 space-y-4 flex-grow flex flex-col">
              <div className="flex items-center justify-between">
                <span className="text-[10px] md:text-xs font-extrabold text-forest uppercase tracking-widest bg-forest/10 px-3 py-1 rounded-md">{course.category}</span>
                <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">{course.duration}</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 uppercase">{course.title}</h3>
              <p className="text-slate-500 text-sm line-clamp-3 leading-relaxed flex-grow">{course.description}</p>
              <div className="pt-4">
                <Link 
                  to={`/courses/${course.id}`} 
                  className="w-full flex items-center justify-center space-x-2 bg-slate-900 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-forest transition-all shadow-lg text-sm"
                >
                  <span>Explore Syllabus</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
