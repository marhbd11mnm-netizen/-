import React from 'react';
import { Grade, LearningPath } from '../types';
import { GraduationCapIcon } from './icons/GraduationCapIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import { StarIcon } from './icons/StarIcon';

interface SubjectListProps {
    grade: Grade;
    onSelectPath: (path: LearningPath) => void;
    onLockClick: (path: LearningPath) => void;
    subscribedPaths: string[];
    onGoBack: () => void;
}

const SubjectList: React.FC<SubjectListProps> = ({ grade, onSelectPath, onLockClick, subscribedPaths, onGoBack }) => {
    return (
        <div dir="rtl" className="space-y-8">
            <div>
                 <button onClick={onGoBack} className="flex items-center gap-2 text-blue-600 font-semibold mb-4 hover:underline">
                    <ArrowRightIcon className="w-5 h-5 transform rotate-180" />
                    <span>العودة إلى كل المراحل</span>
                </button>
                <h1 className="text-4xl font-extrabold text-gray-800 mb-2 text-center">{grade.title}</h1>
                <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
                    اختر المادة التي تود البدء في دراستها.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {grade.paths.map(path => {
                    const isPremium = path.isPremium;
                    const isSubscribed = isPremium && subscribedPaths.includes(path.id);
                    const isLocked = isPremium && !isSubscribed;
                    
                    const handleClick = () => {
                        if (isLocked) {
                            onLockClick(path);
                        } else {
                            onSelectPath(path);
                        }
                    };

                    return (
                        <div
                            key={path.id}
                            onClick={handleClick}
                            className="bg-white rounded-xl shadow-lg flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-2 cursor-pointer relative"
                        >
                            {isPremium && (
                               <div className={`absolute top-0 left-0 text-xs font-bold text-white px-3 py-1 rounded-br-lg rounded-tl-lg ${isSubscribed ? 'bg-green-500' : 'bg-yellow-500'}`}>
                                   {isSubscribed ? 'مشترك' : 'مميز'}
                               </div>
                            )}

                            <div className="p-6 flex-grow">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="bg-blue-100 p-3 rounded-full">
                                        <GraduationCapIcon className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <div className='flex items-center gap-2'>
                                        <h2 className="text-2xl font-bold text-gray-800">{path.title}</h2>
                                        {isPremium && <StarIcon className="w-6 h-6 text-yellow-400"/>}
                                    </div>
                                </div>
                                <p className="text-gray-600 mb-4 h-24 overflow-hidden">{path.description}</p>
                            </div>
                            <div className={`border-t p-4 mt-auto ${isLocked ? 'bg-gray-100' : 'bg-gray-50'}`}>
                               <div className={`flex justify-between items-center font-semibold ${isLocked ? 'text-yellow-600' : 'text-blue-600'}`}>
                                   <span>
                                       {isLocked ? 'يتطلب اشتراك' : isSubscribed ? 'متابعة التعلم' : 'ابدأ التعلم الآن'}
                                    </span>
                                   <ArrowRightIcon className="w-6 h-6" />
                               </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default SubjectList;