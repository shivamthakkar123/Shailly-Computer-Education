
import React from 'react';
import { Course } from './types';

export const COURSES: Course[] = [
  {
    id: 'ccc',
    title: 'CCC (Course on Computer Concept)',
    price: 5000,
    description: 'Master fundamentals: OS basics, Typing, Word, Excel, PowerPoint, and Web Browsing.',
    syllabus: ['Introduction to computer', 'Operating System Basics', 'Gujarati & English Typing', 'Word Processing (MS Word)', 'Spreadsheet (MS Excel)', 'Presentation (MS Powerpoint)', 'Internet & Web browsing'],
    duration: '3 Months',
    category: 'Computer Basics',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200'
  },
  {
    id: 'adv-excel',
    title: 'Advance Excel',
    price: 5000,
    description: 'Expert level data management, formulas, pivot tables, and PDF transformation.',
    syllabus: ['Excel Essentials', 'Advance Formulas & Functions', 'Lookups (H & V)', 'Data Management', 'Pivot Table & Pivot Charts', 'Charts', 'Transforming In Image / PDF'],
    duration: '2 Months',
    category: 'Expert',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200'
  },
  {
    id: 'manual-tally',
    title: 'Manual Account & Tally Prime',
    price: 5000,
    description: 'Learn Accounting terminology, Journal entries, Vouchers, and GST billing.',
    syllabus: ['Manual: Terminology / Journal Entry', 'Manual: GST credit / GST billing', 'Tally: Company Create', 'Tally: Inventory', 'Tally: Vouchers types', 'Tally: Vouchers Entry', 'Tally: GST billing'],
    duration: '4 Months',
    category: 'Accounting',
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?q=80&w=1200'
  },
  {
    id: 'dtp',
    title: 'DTP (Desktop Publishing)',
    price: 5000,
    description: 'Professional design with CorelDraw and Photoshop including image editing and layouts.',
    syllabus: ['Coreldraw: Drawing & Designing', 'Coreldraw: Object Management', 'Coreldraw: Effects & Transformation', 'Photoshop: Image Editing', 'Photoshop: Photo cutting', 'Photoshop: Filter Effects'],
    duration: '3 Months',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1200'
  },
  {
    id: 'web-deploy',
    title: 'Web Development (HTML/CSS/JS)',
    price: 10000,
    description: 'Full stack frontend development including layouts, styling, forms, and functions.',
    syllabus: ['Fonts/Boxex layouts', 'Background Styling', 'Formatting', 'Audio / Video', 'Buttons / Boxes', 'Website Development', 'Forms', 'Control Structures', 'Functions'],
    duration: '6 Months',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1200'
  },
  {
    id: '11th-acc-eng',
    title: 'STD 11th Account (English Medium)',
    price: 15000,
    description: 'Complete base building in accounting for 11th standard students. Part 1 & 2.',
    syllabus: ['Accounting Terminology', 'Journal Entry', 'Subsidiary Book', 'Ledger Posting', 'Trial Balance', 'Final Accounting (P&L, Balance Sheet)'],
    duration: '1 Year',
    category: 'Academic',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200'
  },
  {
    id: 'scheme-s3',
    title: 'Expert Scheme S3 (CCC + Adv Excel + Tally 1&2)',
    price: 5000,
    originalPrice: 20000,
    isOffer: true,
    description: 'Master combo package: CCC, Advance Excel, and Tally Prime 1 & 2.',
    syllabus: ['CCC Full Course', 'Advance Excel Full Course', 'Tally Prime Level 1', 'Tally Prime Level 2', 'GST & Professional Accounting'],
    duration: '6 Months',
    category: 'Scheme',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200'
  }
];

export const SCE_LOGO = (
  <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="20" fill="#006400"/>
    <text x="50" y="55" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">SCE</text>
    <path d="M20 70C30 80 70 80 80 70" stroke="white" strokeWidth="4" strokeLinecap="round"/>
  </svg>
);
