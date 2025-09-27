import React, { useState } from 'react';
import { Grade } from '../types';
import { GraduationCapIcon } from './icons/GraduationCapIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

interface GradeListProps {
    grades: Grade[];
    onSelectGrade: (grade: Grade) => void;
}

const FilterButton: React.FC<{ filterName: string; activeFilter: string; setFilter: (name: string) => void; }> = ({ filterName, activeFilter, setFilter }) => (
    <button
        onClick={() => setFilter(filterName)}
        className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ${
            activeFilter === filterName
                ? 'bg-blue-600 text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-100'
        }`}
    >
        {filterName}
    </button>
);

const GradeList: React.FC<GradeListProps> = ({ grades, onSelectGrade }) => {
    const [filter, setFilter] = useState('الكل');

    const categories = ['الكل', 'المرحلة الابتدائية', 'المرحلة الإعدادية', 'المرحلة الثانوية', 'القرآن الكريم', 'تحفيز الطلاب', 'الكورسات الإضافية'];
    
    const filteredGrades = grades.filter(grade => {
        if (filter === 'الكل') return true;
        if (filter === 'المرحلة الابتدائية' && grade.id.startsWith('grade-primary')) return true;
        if (filter === 'المرحلة الإعدادية' && grade.id.startsWith('grade-prep')) return true;
        if (filter === 'المرحلة الثانوية' && grade.id.startsWith('grade-sec')) return true;
        if (filter === 'القرآن الكريم' && grade.id.startsWith('grade-quran')) return true;
        if (filter === 'تحفيز الطلاب' && grade.id.startsWith('grade-motivation')) return true;
        if (filter === 'الكورسات الإضافية' && grade.id.startsWith('grade-extra')) return true;
        return false;
    });

    return (
        <div dir="rtl" className="space-y-8">
            <div>
                <h1 className="text-4xl font-extrabold text-gray-800 mb-4 text-center">اختر مرحلتك الدراسية</h1>
                <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
                    ابدأ رحلتك نحو التميز. كل مرحلة مصممة بعناية لتوفر لك تجربة تعليمية فريدة وممتعة.
                </p>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 p-3 bg-gray-100/70 rounded-xl border">
                {categories.map(category => (
                    <FilterButton key={category} filterName={category} activeFilter={filter} setFilter={setFilter} />
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredGrades.map(grade => {
                    const isComingSoon = grade.paths.length === 0 || (grade.paths.length > 0 && grade.paths.every(p => p.videos.length === 0));

                    return (
                        <div
                            key={grade.id}
                            onClick={() => !isComingSoon && onSelectGrade(grade)}
                            className={`bg-white rounded-xl shadow-lg flex flex-col overflow-hidden transition-all duration-300 ${
                                isComingSoon 
                                    ? 'cursor-not-allowed filter grayscale opacity-60' 
                                    : 'hover:shadow-2xl transform hover:-translate-y-2 cursor-pointer'
                            }`}
                        >
                            <div className="p-6 flex-grow">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="bg-blue-100 p-3 rounded-full">
                                        <GraduationCapIcon className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <div className='flex items-center gap-2'>
                                        <h2 className="text-2xl font-bold text-gray-800">{grade.title}</h2>
                                    </div>
                                </div>
                                <p className="text-gray-600 mb-4 h-24 overflow-hidden">{grade.description}</p>
                            </div>
                            <div className="border-t p-4 mt-auto bg-gray-50">
                               <div className={`flex justify-between items-center font-semibold ${
                                    isComingSoon ? 'text-gray-500' : 'text-blue-600'
                               }`}>
                                   <span>
                                       {isComingSoon ? 'قريباً...' : 'استعراض المواد'}
                                    </span>
                                   {!isComingSoon && <ArrowRightIcon className="w-6 h-6" />}
                               </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default GradeList;