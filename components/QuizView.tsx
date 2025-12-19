
import React, { useState } from 'react';
import { SAMPLE_QUIZ } from '../constants';

const QuizView: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleNext = () => {
    if (selectedOption === SAMPLE_QUIZ[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < SAMPLE_QUIZ.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedOption(null);
    } else {
      setShowResult(true);
    }
  };

  const restart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
  };

  if (showResult) {
    return (
      <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-lg text-center mt-12">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Quiz Complete!</h2>
        <div className="text-5xl font-black text-blue-600 mb-6">{Math.round((score / SAMPLE_QUIZ.length) * 100)}%</div>
        <p className="text-slate-600 mb-8">You got {score} out of {SAMPLE_QUIZ.length} questions correct.</p>
        <button
          onClick={restart}
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  const q = SAMPLE_QUIZ[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Practice Quiz</h2>
        <span className="text-slate-500 font-medium">Question {currentQuestion + 1} / {SAMPLE_QUIZ.length}</span>
      </header>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <p className="text-xl text-slate-800 font-semibold">{q.text}</p>
        <div className="space-y-3">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedOption(idx)}
              className={`w-full text-left px-6 py-4 rounded-xl border-2 transition-all ${
                selectedOption === idx
                  ? 'border-blue-600 bg-blue-50 text-blue-800'
                  : 'border-slate-100 hover:border-slate-200 text-slate-600'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                  selectedOption === idx ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                {opt}
              </div>
            </button>
          ))}
        </div>

        <button
          disabled={selectedOption === null}
          onClick={handleNext}
          className={`w-full font-bold py-4 rounded-xl transition-all ${
            selectedOption === null
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-100'
          }`}
        >
          {currentQuestion === SAMPLE_QUIZ.length - 1 ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  );
};

export default QuizView;
