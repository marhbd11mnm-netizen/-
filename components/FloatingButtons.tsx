import React, { useState } from 'react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { ChatBubbleIcon } from './icons/ChatBubbleIcon';
import AiChat from './AiChat';

const FloatingButtons: React.FC = () => {
    const [isChatOpen, setIsChatOpen] = useState(false);

    return (
        <>
            <div className="fixed bottom-6 left-6 z-30 flex flex-col gap-4">
                <a
                    href="https://wa.me/201125944784"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-transform transform hover:scale-110"
                    aria-label="Contact on WhatsApp"
                >
                    <WhatsAppIcon className="w-8 h-8" />
                </a>
                <button
                    onClick={() => setIsChatOpen(true)}
                    className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-transform transform hover:scale-110"
                    aria-label="Open AI Assistant"
                >
                    <ChatBubbleIcon className="w-8 h-8" />
                </button>
            </div>
            {isChatOpen && <AiChat onClose={() => setIsChatOpen(false)} />}
        </>
    );
};

export default FloatingButtons;
