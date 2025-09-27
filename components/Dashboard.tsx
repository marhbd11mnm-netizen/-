import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import GradeList from './LearningPathList';
import SubjectList from './SubjectList';
import VideoPlayer from './VideoPlayer';
import FloatingButtons from './FloatingButtons';
import PremiumLockModal from './PremiumLockModal';
import { GRADES } from '../constants';
import { Grade, LearningPath, Video } from '../types';

const Dashboard: React.FC = () => {
    const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);
    const [selectedPath, setSelectedPath] = useState<LearningPath | null>(null);
    const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
    const [subscribedPaths, setSubscribedPaths] = useState<string[]>([]);
    const [premiumModalPath, setPremiumModalPath] = useState<LearningPath | null>(null);

    useEffect(() => {
        try {
            const savedSubscriptions = localStorage.getItem('subscribedPaths');
            if (savedSubscriptions) {
                setSubscribedPaths(JSON.parse(savedSubscriptions));
            }
        } catch (error) {
            console.error("Failed to parse subscribed paths from localStorage", error);
        }
    }, []);

    const handleSelectGrade = (grade: Grade) => {
        if (grade.paths.length === 1 && grade.paths[0].videos.length > 0) {
            const singlePath = grade.paths[0];
            if (singlePath.isPremium && !subscribedPaths.includes(singlePath.id)) {
                setPremiumModalPath(singlePath);
            } else {
                handleSelectPath(singlePath);
            }
        } else if (grade.paths.length > 0) {
            setSelectedGrade(grade);
        }
    };

    const handleSelectPath = (path: LearningPath) => {
        if (path.videos.length === 0) return;
        setSelectedPath(path);
        setSelectedVideo(path.videos[0]);
    };
    
    const handleActivateSubscription = (pathId: string) => {
        const newSubscribedPaths = [...subscribedPaths, pathId];
        setSubscribedPaths(newSubscribedPaths);
        localStorage.setItem('subscribedPaths', JSON.stringify(newSubscribedPaths));
        setPremiumModalPath(null);
        
        const path = GRADES.flatMap(g => g.paths).find(p => p.id === pathId);
        if (path) {
            setSelectedPath(path);
            setSelectedVideo(path.videos[0]);
        }
    };

    const handleSelectVideo = (video: Video) => {
        setSelectedVideo(video);
    };
    
    const goBack = () => {
        if (selectedPath) {
            const gradeForPath = GRADES.find(g => g.paths.some(p => p.id === selectedPath.id));
            if(gradeForPath && gradeForPath.paths.length > 1) {
                setSelectedPath(null);
                setSelectedVideo(null);
            } else {
                setSelectedPath(null);
                setSelectedVideo(null);
                setSelectedGrade(null);
            }
        } else if (selectedGrade) {
            setSelectedGrade(null);
        }
    };

    const goHome = () => {
        setSelectedGrade(null);
        setSelectedPath(null);
        setSelectedVideo(null);
    };

    const renderContent = () => {
        if (selectedPath && selectedVideo) {
            return (
                <VideoPlayer 
                    path={selectedPath}
                    currentVideo={selectedVideo}
                    onSelectVideo={handleSelectVideo}
                    onGoBack={goBack}
                />
            );
        }
        if (selectedGrade) {
            return (
                <SubjectList 
                    grade={selectedGrade}
                    onSelectPath={handleSelectPath}
                    onLockClick={(path) => setPremiumModalPath(path)}
                    subscribedPaths={subscribedPaths}
                    onGoBack={goHome}
                />
            );
        }
        return (
            <GradeList 
                grades={GRADES} 
                onSelectGrade={handleSelectGrade} 
            />
        );
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Header onGoHome={goHome} />
            <main className="flex-grow container mx-auto px-4 py-8">
                {renderContent()}
            </main>
            <Footer />
            <FloatingButtons />
            {premiumModalPath && (
                <PremiumLockModal 
                    path={premiumModalPath}
                    onClose={() => setPremiumModalPath(null)}
                    onActivate={handleActivateSubscription}
                />
            )}
        </div>
    );
};

export default Dashboard;