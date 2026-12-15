import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit, CheckCircle2, XCircle, Sparkles, Trophy, RotateCcw, ArrowRight } from 'lucide-react';
import { QuizQuestion } from '../types';

export const QuizPage: React.FC = () => {
  const navigate = useNavigate();

  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [incorrectQuestions, setIncorrectQuestions] = useState<QuizQuestion[]>([]);

  const sampleQuestions: QuizQuestion[] = [
    {
      id: 'q1',
      question: 'Which nerve provides motor innervation to the supraspinatus and infraspinatus muscles?',
      options: ['Axillary Nerve (C5, C6)', 'Suprascapular Nerve (C5, C6)', 'Musculocutaneous Nerve', 'Long Thoracic Nerve'],
      correctOptionIndex: 1,
      explanation: 'The suprascapular nerve originates from the superior trunk of the brachial plexus (C5, C6) and passes through the suprascapular notch.',
      questionType: 'multiple-choice',
    },
    {
      id: 'q2',
      question: 'The Sinoatrial (SA) Node receives its blood supply primarily from which coronary artery in ~60% of people?',
      options: ['Left Main Coronary Artery', 'Right Coronary Artery (SA nodal branch)', 'Left Circumflex Artery', 'Posterior Descending Artery'],
      correctOptionIndex: 1,
      explanation: 'The SA nodal artery arises from the Right Coronary Artery in ~60% of individuals and from the Circumflex artery in ~40%.',
      questionType: 'multiple-choice',
    },
  ];

  const currentQ = sampleQuestions[currentQIndex];

  const handleOptionSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctOptionIndex) {
      setScore(score + 1);
    } else {
      setIncorrectQuestions([...incorrectQuestions, currentQ]);
    }
  };

  const handleNext = () => {
    if (currentQIndex < sampleQuestions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizCompleted(true);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4">
      {/* Header */}
      <div className="space-y-2 text-center">
        <div className="inline-flex items-center space-x-2 bg-turquoise-500/10 border border-turquoise-500/30 text-turquoise-300 px-3 py-1 rounded-full text-xs font-semibold">
          <BrainCircuit className="w-3.5 h-3.5" />
          <span>AI Anatomy Examination Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Anatomy Quiz Generator</h1>
      </div>

      {!quizCompleted ? (
        <div className="bg-navy-800/80 border border-navy-700/80 rounded-3xl p-8 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between text-xs text-slate-400 border-b border-navy-700 pb-4">
            <span>Question {currentQIndex + 1} of {sampleQuestions.length}</span>
            <span className="font-bold text-turquoise-400">Score: {score}</span>
          </div>

          <h2 className="text-xl font-bold text-white leading-relaxed">{currentQ.question}</h2>

          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              let btnStyle = 'bg-navy-900 border-navy-700 text-slate-200 hover:border-slate-500';
              if (isAnswered) {
                if (idx === currentQ.correctOptionIndex) {
                  btnStyle = 'bg-emerald-500/20 border-emerald-400 text-emerald-300';
                } else if (idx === selectedOption) {
                  btnStyle = 'bg-rose-500/20 border-rose-400 text-rose-300';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  className={`w-full text-left p-4 rounded-2xl border font-semibold text-sm transition ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="space-y-4 pt-4 border-t border-navy-700">
              <div className="bg-navy-900 p-4 rounded-2xl border border-navy-700 text-xs text-slate-300 leading-relaxed">
                <strong className="text-turquoise-300">Explanation:</strong> {currentQ.explanation}
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold py-3.5 rounded-xl transition flex items-center justify-center space-x-2"
              >
                <span>{currentQIndex < sampleQuestions.length - 1 ? 'Next Question' : 'View Results'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Results View */
        <div className="bg-navy-800/80 border border-navy-700/80 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
          <Trophy className="w-16 h-16 text-amber-400 mx-auto" />
          <h2 className="text-2xl font-bold text-white">Quiz Completed!</h2>
          <p className="text-lg font-bold text-turquoise-300">
            You scored {score} out of {sampleQuestions.length} ({Math.round((score / sampleQuestions.length) * 100)}%)
          </p>

          {incorrectQuestions.length > 0 && (
            <button
              onClick={() => navigate('/generate?topic=Quiz Missed Questions')}
              className="bg-turquoise-500 text-navy-900 font-bold px-6 py-3 rounded-xl text-xs flex items-center justify-center space-x-2 mx-auto"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate Flashcards from Missed Questions</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
