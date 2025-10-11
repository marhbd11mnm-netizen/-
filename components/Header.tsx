
import React from 'react';
import { LogoIcon } from './icons/LogoIcon';
import { HomeIcon } from './icons/HomeIcon';

interface HeaderProps {
    onGoHome: () => void;
}

const Header: React.FC<HeaderProps> = ({ onGoHome }) => {
    return (
        <header className="bg-white shadow-md sticky top-0 z-20">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <div 
                    onClick={onGoHome}
                    className="flex items-center gap-3 cursor-pointer group"
                >
                    <LogoIcon className="h-10 w-10 text-blue-600 group-hover:animate-pulse"/>
                    <h1 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">منصة عبد المنعم التعليمية</h1>
                </div>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={onGoHome}
                        className="flex items-center gap-2 p-2 sm:px-4 sm:py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-blue-100 hover:text-blue-600 transition-colors duration-200"
                    >
                        <HomeIcon className="w-5 h-5" />
                        <span className="hidden sm:inline">الرئيسية</span>
                    </button>
                    <img src="https://picsum.photos/40/40" alt="User Avatar" className="w-10 h-10 rounded-full border-2 border-blue-500"/>
                </div>
            </div>
        </header>
    );
};

export default Header;