
import React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-gray-800 text-white py-6">
            <div className="container mx-auto px-4 text-center">
                <p>&copy; {currentYear} منصة النجاح. جميع الحقوق محفوظة لمؤسسة عبد المنعم محمد عماره.</p>
                <div className="mt-2">
                    <span>للدعم الفني: </span>
                    <a href="tel:01125944784" className="font-bold tracking-wider hover:text-blue-400 transition-colors">01125944784</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
