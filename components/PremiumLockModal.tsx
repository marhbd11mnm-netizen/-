import React, { useState } from 'react';
import { LearningPath } from '../types';
import { StarIcon } from './icons/StarIcon';
import { CloseIcon } from './icons/CloseIcon';

interface PremiumLockModalProps {
    path: LearningPath;
    onClose: () => void;
    onActivate: (pathId: string) => void;
}

const PremiumLockModal: React.FC<PremiumLockModalProps> = ({ path, onClose, onActivate }) => {
    const [showTestActivation, setShowTestActivation] = useState(false);
    const [password, setPassword] = useState('');
    const whatsAppUrl = `https://wa.me/201125944784?text=${encodeURIComponent(`أرغب في تفعيل اشتراكي في كورس "${path.title}" بمنصة النجاح.`)}`;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
            onClick={onClose}
            dir="rtl"
        >
            <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 relative transform transition-all duration-300 scale-95 hover:scale-100"
                onClick={(e) => e.stopPropagation()}
            >
                <button onClick={onClose} className="absolute top-4 left-4 text-gray-400 hover:text-gray-600">
                    <CloseIcon className="w-6 h-6" />
                </button>
                
                <div className="text-center">
                    <div className="w-16 h-16 bg-yellow-100 rounded-full mx-auto flex items-center justify-center mb-4 border-4 border-yellow-200">
                        <StarIcon className="w-10 h-10 text-yellow-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">محتوى مميز يتطلب اشتراك</h2>
                    <p className="text-lg text-gray-600 mb-6">
                        للوصول إلى كورس "<span className="font-bold">{path.title}</span>"، يرجى إتمام عملية الاشتراك.
                    </p>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 space-y-4">
                    <div className="text-center">
                        <p className="text-sm text-gray-500">قيمة الاشتراك لمرة واحدة</p>
                        <p className="text-4xl font-extrabold text-blue-600">30 ج.م</p>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-700 mb-2">خطوات الاشتراك:</h3>
                        <ol className="list-decimal list-inside space-y-2 text-gray-600">
                            <li>قم بتحويل مبلغ الاشتراك على الرقم التالي عبر (فودافون كاش أو أي محفظة إلكترونية):</li>
                            <li className="text-center font-bold text-xl text-gray-800 bg-gray-200 py-2 rounded-md tracking-widest">01108818346</li>
                            <li>أرسل صورة من إيصال التحويل إلى فريق الدعم عبر واتساب لتفعيل اشتراكك فورًا.</li>
                        </ol>
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                     <a 
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full text-center py-3 px-6 bg-green-500 text-white font-bold rounded-lg shadow-md hover:bg-green-600 transition-transform transform hover:scale-105"
                    >
                        التواصل مع الدعم لتفعيل الاشتراك
                    </a>
                    
                    {!showTestActivation ? (
                        <button
                            onClick={() => setShowTestActivation(true)}
                            className="w-full py-2 px-6 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
                        >
                            (للتجربة) تفعيل الاشتراك
                        </button>
                    ) : (
                        <div className="p-4 bg-gray-200 rounded-lg space-y-3 border border-gray-300">
                            <h4 className="font-bold text-center text-gray-700">تفعيل تجريبي</h4>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="ادخل كلمة السر"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center"
                                autoFocus
                            />
                            <button
                                onClick={() => onActivate(path.id)}
                                disabled={password !== 'apdo123123'}
                                className="w-full py-2 px-6 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                            >
                                تأكيد التفعيل
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default PremiumLockModal;