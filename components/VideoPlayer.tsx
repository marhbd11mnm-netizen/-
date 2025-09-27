
import React, { useState, useRef } from 'react';
import YouTube, { YouTubePlayer } from 'react-youtube';
import { LearningPath, Video, Note } from '../types';
import Quiz from './Quiz';
import { SAMPLE_QUIZ } from '../constants';
import { ClockIcon } from './icons/ClockIcon';
import { PlayIcon } from './icons/PlayIcon';
import { NoteIcon } from './icons/NoteIcon';
import { TrophyIcon } from './icons/TrophyIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

interface VideoPlayerProps {
    path: LearningPath;
    currentVideo: Video | null;
    onSelectVideo: (video: Video) => void;
    onGoBack: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ path, currentVideo, onSelectVideo, onGoBack }) => {
    const [activeTab, setActiveTab] = useState<'playlist' | 'quiz' | 'notes'>('playlist');
    const [notes, setNotes] = useState<Note[]>([]);
    const [currentNote, setCurrentNote] = useState('');
    const playerRef = useRef<YouTubePlayer | null>(null);

    const onReady = (event: { target: YouTubePlayer }) => {
        playerRef.current = event.target;
    };
    
    const formatTime = (seconds: number): string => {
        return new Date(seconds * 1000).toISOString().substring(14, 19);
    }
    
    const handleAddNote = () => {
        if (currentNote.trim() && playerRef.current) {
            const currentTime = Math.floor(playerRef.current.getCurrentTime());
            setNotes([...notes, { time: currentTime, text: currentNote }]);
            setCurrentNote('');
        }
    };
    
    const seekTo = (time: number) => {
        playerRef.current?.seekTo(time, true);
    }

    if (!currentVideo) {
        return (
            <div className="text-center" dir="rtl">
                <p>الرجاء اختيار فيديو للبدء.</p>
                <button onClick={onGoBack} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
                    العودة للمسارات
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col lg:flex-row gap-8" dir="rtl">
            {/* Main Content */}
            <div className="lg:w-2/3">
                 <button onClick={onGoBack} className="flex items-center gap-2 text-blue-600 font-semibold mb-4 hover:underline">
                    <ArrowRightIcon className="w-5 h-5 transform rotate-180" />
                    <span>العودة إلى كل المسارات</span>
                </button>
                <h1 className="text-3xl font-bold mb-2">{path.title}</h1>
                <h2 className="text-2xl text-gray-700 font-semibold mb-4">{currentVideo.title}</h2>
                <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-2xl mb-6">
                    <YouTube
                        videoId={currentVideo.id}
                        opts={{ width: '100%', height: '100%', playerVars: { autoplay: 1, modestbranding: 1, rel: 0, hl: 'ar' } }}
                        className="w-full h-full"
                        onReady={onReady}
                    />
                </div>

                {/* Tabs */}
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-4 space-x-reverse" aria-label="Tabs">
                        <TabButton id="playlist" activeTab={activeTab} setActiveTab={setActiveTab} icon={<PlayIcon className="w-5 h-5"/>}>قائمة التشغيل</TabButton>
                        <TabButton id="quiz" activeTab={activeTab} setActiveTab={setActiveTab} icon={<TrophyIcon className="w-5 h-5"/>}>اختبار قصير</TabButton>
                        <TabButton id="notes" activeTab={activeTab} setActiveTab={setActiveTab} icon={<NoteIcon className="w-5 h-5"/>}>ملاحظاتي</TabButton>
                    </nav>
                </div>
                <div className="py-6">
                    {activeTab === 'quiz' && <Quiz questions={SAMPLE_QUIZ} onQuizSubmit={(score) => alert(`نتيجتك هي: ${score}%`)} playerRef={playerRef} />}
                    {activeTab === 'notes' && (
                        <div>
                            <h3 className="text-xl font-bold mb-4">تدوين الملاحظات</h3>
                            <div className="relative mb-4">
                                <textarea
                                    value={currentNote}
                                    onChange={(e) => setCurrentNote(e.target.value)}
                                    placeholder="اكتب ملاحظاتك هنا..."
                                    className="w-full p-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    rows={3}
                                />
                                <button
                                    onClick={handleAddNote}
                                    className="absolute bottom-3 left-3 px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                                    disabled={!currentNote.trim()}
                                >
                                    إضافة
                                </button>
                            </div>
                            <div className="space-y-3 max-h-60 overflow-y-auto">
                                {notes.length > 0 ? notes.sort((a,b)=> a.time - b.time).map((note, index) => (
                                    <div key={index} className="p-3 bg-gray-100 rounded-lg flex justify-between items-start">
                                        <p className="text-gray-800">{note.text}</p>
                                        <button onClick={() => seekTo(note.time)} className="text-sm text-blue-600 hover:underline font-mono">
                                            {formatTime(note.time)}
                                        </button>
                                    </div>
                                )) : <p className="text-gray-500 text-center">لم تقم بإضافة أي ملاحظات بعد.</p>}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Playlist Sidebar */}
             <div className={`lg:w-1/3 transition-all duration-300 ${activeTab === 'playlist' || window.innerWidth >= 1024 ? 'block' : 'hidden'}`}>
                <div className="bg-white rounded-lg shadow-md p-4 max-h-[80vh] overflow-y-auto">
                    <h3 className="text-xl font-bold mb-4 border-b pb-2">فيديوهات المسار ({path.videos.length})</h3>
                    <ul className="space-y-2">
                        {path.videos.map((video, idx) => (
                            <li
                                key={video.id}
                                onClick={() => onSelectVideo(video)}
                                className={`flex items-start gap-4 p-3 rounded-lg cursor-pointer transition-colors duration-200 ${
                                    currentVideo.id === video.id ? 'bg-blue-100' : 'hover:bg-gray-100'
                                }`}
                            >
                                {currentVideo.id === video.id ? (
                                    <div className="w-8 h-8 flex-shrink-0 bg-blue-600 rounded-full flex items-center justify-center text-white mt-1">
                                        <PlayIcon className="w-5 h-5"/>
                                    </div>
                                ) : (
                                     <div className="w-8 h-8 flex-shrink-0 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 mt-1">
                                        {idx + 1}
                                    </div>
                                )}
                                <div className="flex-grow">
                                    <p className={`font-semibold ${currentVideo.id === video.id ? 'text-blue-700' : 'text-gray-800'}`}>{video.title}</p>
                                    <div className="flex items-center text-sm text-gray-500 mt-1 gap-2">
                                        <ClockIcon className="w-4 h-4" />
                                        <span>{video.duration}</span>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};


interface TabButtonProps {
    id: 'playlist' | 'quiz' | 'notes';
    activeTab: 'playlist' | 'quiz' | 'notes';
    setActiveTab: (id: 'playlist' | 'quiz' | 'notes') => void;
    children: React.ReactNode;
    icon: React.ReactNode;
}

const TabButton: React.FC<TabButtonProps> = ({ id, activeTab, setActiveTab, children, icon }) => (
    <button
        onClick={() => setActiveTab(id)}
        className={`${
            activeTab === id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
        } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}
        aria-current={activeTab === id ? 'page' : undefined}
    >
        {icon}
        {children}
    </button>
);


export default VideoPlayer;
