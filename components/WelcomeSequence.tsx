import React, { useState, useEffect } from 'react';

type Stage = 'greeting' | 'intro' | 'motivation';

interface WelcomeSequenceProps {
  onFinish: () => void;
}

const WelcomeSequence: React.FC<WelcomeSequenceProps> = ({ onFinish }) => {
  const [stage, setStage] = useState<Stage>('greeting');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer1 = setTimeout(() => {
      setVisible(false);
      setTimeout(() => {
        setStage('intro');
        setVisible(true);
      }, 500);
    }, 4000);

    return () => clearTimeout(timer1);
  }, []);

  const handleStart = () => {
    setVisible(false);
    setTimeout(() => {
        setStage('motivation');
        setVisible(true);
        setTimeout(() => {
            setVisible(false);
            setTimeout(() => {
                onFinish();
            }, 500)
        }, 4000);
    }, 500);
  }

  const renderStage = () => {
    switch (stage) {
      case 'greeting':
        return (
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg">
              صلي على النبي ﷺ
            </h1>
          </div>
        );
      case 'intro':
        return (
          <div className="max-w-2xl text-center bg-black/40 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-white/30">
            <img src="https://picsum.photos/150/150" alt="المؤسس" className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-white shadow-lg"/>
            <h2 className="text-3xl font-bold text-white mb-2">مؤسسة عبد المنعم محمد عماره</h2>
            <p className="text-lg text-gray-100 mb-6">
              ابن قرية شبراتنا، يقدم لكم "منصة عبد المنعم التعليمية" كرؤية تعليمية تهدف لإلهام كل طالب نحو تحقيق أقصى إمكانياته.
            </p>
            <button
                onClick={handleStart}
                className="px-10 py-4 text-xl font-bold text-white bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 transform hover:scale-110"
            >
                ابدأ رحلتك التعليمية
            </button>
          </div>
        );
      case 'motivation':
        return (
            <div className="text-center max-w-3xl">
                <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
                    "كل رحلة عظيمة تبدأ بخطوة"
                </h1>
                <p className="text-xl md:text-2xl text-gray-200 mt-4">
                    خطوتك الأولى نحو النجاح تبدأ الآن!
                </p>
            </div>
        )
      default:
        return null;
    }
  };

  return (
    <div 
        className="min-h-screen w-full flex items-center justify-center p-4 transition-all duration-500 ease-in-out relative" 
        style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2070&auto=format&fit=crop')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: visible ? 1 : 0, 
            transform: visible ? 'scale(1)' : 'scale(1.05)' 
        }}
    >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10">
            {renderStage()}
        </div>
    </div>
  );
};

export default WelcomeSequence;