
import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { LightbulbIcon } from './icons/LightbulbIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { ClockIcon } from './icons/ClockIcon';
import { YouTubePlayer } from 'react-youtube';

interface QuizProps {
    questions: QuizQuestion[];
    onQuizSubmit: (score: number) => void;
    playerRef: React.RefObject<YouTubePlayer | null>;
}

type AnswerStatus = 'correct' | 'incorrect' | 'unanswered';

const Quiz: React.FC<QuizProps> = ({ questions, onQuizSubmit, playerRef }) => {
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [submitted, setSubmitted] = useState(false);
    const [score, setScore] = useState(0);

    const handleAnswerChange = (questionIndex: number, option: string) => {
        if (submitted) return;
        setAnswers({
            ...answers,
            [questionIndex]: option
        });
    };
    
    const handleSubmit = () => {
        let correctAnswers = 0;
        questions.forEach((q, index) => {
            if (answers[index] === q.correctAnswer) {
                correctAnswers++;
            }
        });
        const finalScore = Math.round((correctAnswers / questions.length) * 100);
        setScore(finalScore);
        setSubmitted(true);
        onQuizSubmit(finalScore);
    };

    const getAnswerStatus = (questionIndex: number, option: string): AnswerStatus => {
        if (!submitted) return 'unanswered';
        const question = questions[questionIndex];
        const userAnswer = answers[questionIndex];

        if (option === question.correctAnswer) return 'correct';
        if (option === userAnswer && option !== question.correctAnswer) return 'incorrect';

        return 'unanswered';
    };

    const seekTo = (time: number) => {
        playerRef.current?.seekTo(time, true);
    }

    return (
        <div className="space-y-8">
            {questions.map((q, index) => (
                <div key={index} className={`p-6 rounded-lg border ${submitted ? 'bg-gray-50' : 'bg-white'}`}>
                    <p className="text-lg font-semibold text-gray-800 mb-4">{index + 1}. {q.question}</p>
                    <div className="space-y-3">
                        {q.options.map(option => {
                             const status = getAnswerStatus(index, option);
                             const isSelected = answers[index] === option;
                             
                             return (
                                <button
                                    key={option}
                                    onClick={() => handleAnswerChange(index, option)}
                                    disabled={submitted}
                                    className={`w-full text-right p-4 rounded-lg border-2 text-md transition-all duration-200 flex items-center justify-between
                                        ${
                                            submitted
                                                ? status === 'correct' ? 'border-green-500 bg-green-50' 
                                                : status === 'incorrect' ? 'border-red-500 bg-red-50' 
                                                : 'border-gray-200'
                                            : isSelected
                                                ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-300'
                                                : 'border-gray-300 hover:bg-gray-100 hover:border-blue-400'
                                        }
                                    `}
                                >
                                   <span>{option}</span>
                                   {status === 'correct' && <CheckCircleIcon className="w-6 h-6 text-green-600" />}
                                   {status === 'incorrect' && <XCircleIcon className="w-6 h-6 text-red-600" />}
                                </button>
                             )
                        })}
                    </div>
                    {submitted && (
                        <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
                           <div className="flex items-start gap-3">
                                <LightbulbIcon className="w-8 h-8 text-yellow-500 flex-shrink-0"/>
                                <div>
                                    <p className="font-bold text-yellow-800">التوضيح:</p>
                                    <p className="text-yellow-700">{q.explanation}</p>
                                </div>
                           </div>
                           <button onClick={() => seekTo(q.timestamp)} className="mt-2 flex items-center gap-2 text-sm text-blue-600 hover:underline">
                                <ClockIcon className="w-4 h-4" />
                                <span>اذهب إلى {new Date(q.timestamp * 1000).toISOString().substring(14, 19)} في الفيديو</span>
                           </button>
                        </div>
                    )}
                </div>
            ))}

            {!submitted ? (
                <button
                    onClick={handleSubmit}
                    disabled={Object.keys(answers).length !== questions.length}
                    className="w-full py-3 px-6 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                    إرسال الإجابات
                </button>
            ) : (
                <div className="text-center p-6 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="text-2xl font-bold text-blue-800">أحسنت! لقد أكملت الاختبار.</h3>
                    <p className="text-4xl font-extrabold text-blue-600 my-2">{score}%</p>
                    <p className="text-lg text-blue-700">يمكنك مراجعة إجاباتك والتوضيحات أعلاه.</p>
                </div>
            )}
        </div>
    );
};

export default Quiz;
