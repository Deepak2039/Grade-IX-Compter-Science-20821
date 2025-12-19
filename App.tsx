
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import UnitView from './components/UnitView';
import QuizView from './components/QuizView';
import ChatView from './components/ChatView';
import { CURRICULUM_UNITS } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-12">
            <section className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10 max-w-2xl">
                <h1 className="text-4xl font-black mb-4">Master Your CS Curriculum</h1>
                <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                  Interactive learning path for Grade 9 students in Nepal. 
                  Access textbook materials, test your knowledge, and chat with our expert AI tutor.
                </p>
                <div className="flex gap-4">
                  <button onClick={() => setActiveTab('quiz')} className="bg-white text-blue-800 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg">Start Practicing</button>
                  <button onClick={() => setActiveTab('tutor')} className="bg-blue-500/30 backdrop-blur-md text-white border border-white/30 px-6 py-3 rounded-xl font-bold hover:bg-blue-500/50 transition-colors">Ask AI Tutor</button>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-white/10 -skew-x-12 translate-x-10"></div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Your Syllabus Overview</h2>
                <button onClick={() => setActiveTab('curriculum')} className="text-blue-600 font-semibold text-sm hover:underline">View Detailed Syllabus</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CURRICULUM_UNITS.slice(0, 4).map(unit => (
                  <div key={unit.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 transition-all cursor-pointer group" onClick={() => setActiveTab('curriculum')}>
                    <div className="w-10 h-10 bg-slate-100 rounded-lg mb-4 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                      <span className="text-slate-500 font-bold group-hover:text-blue-600">0{unit.id}</span>
                    </div>
                    <h3 className="font-bold text-slate-800 mb-1">{unit.title}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2">{unit.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-8">
                <h2 className="text-xl font-bold mb-6">Course Competencies</h2>
                <ul className="space-y-4">
                  {[
                    "Explore knowledge about computer hardware and software components used in day-to-day life.",
                    "Develop skills for interactive and visually engaging block programming on block-based coding platforms.",
                    "Develop skills for designing and creating web pages using HTML and CSS.",
                    "Apply safe and secure online behaviors to surfing web systems.",
                    "Explore skills in simple problem-solving programs to understand variables, data types, and control structures."
                  ].map((text, i) => (
                    <li key={i} className="flex gap-4 items-start">
                      <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                      </div>
                      <span className="text-slate-600 text-sm leading-relaxed">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-600 rounded-2xl p-8 text-white flex flex-col justify-between shadow-xl">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Model Questions</h2>
                  <p className="text-red-100 text-sm mb-6 opacity-80">Official Grade 9 final term specification questions are available.</p>
                  <div className="space-y-4">
                    <div className="bg-white/10 p-4 rounded-xl border border-white/20">
                      <p className="text-xs font-bold uppercase tracking-widest text-red-200 mb-1">Sample SQ</p>
                      <p className="text-sm italic">"What are the types of computers based on working principles?"</p>
                    </div>
                    <div className="bg-white/10 p-4 rounded-xl border border-white/20">
                      <p className="text-xs font-bold uppercase tracking-widest text-red-200 mb-1">Sample LQ</p>
                      <p className="text-sm italic">"Explain the architecture of a computer system detailing the CPU functions."</p>
                    </div>
                  </div>
                </div>
                <button onClick={() => setActiveTab('quiz')} className="w-full bg-white text-red-600 font-bold py-3 rounded-xl mt-6 hover:bg-red-50 transition-colors">Take a Practice Test</button>
              </div>
            </section>
          </div>
        );
      case 'curriculum':
        return <UnitView />;
      case 'quiz':
        return <QuizView />;
      case 'tutor':
        return <ChatView />;
      case 'about':
        return (
          <div className="max-w-3xl bg-white p-10 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-3xl font-bold text-slate-800">About this Companion</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                This application serves as a digital interface for the <strong>Grade 9 Computer Science Textbook</strong> 
                and <strong>Curriculum (2080/2081 B.S.)</strong> published by the Government of Nepal, Ministry of Education, Science and Technology, Curriculum Development Centre (CDC).
              </p>
              <p>
                It features a curated summary of all 7 units, interactive quiz questions derived from the model question papers, 
                and an AI-powered tutor trained on the official syllabus to help students clarify complex concepts.
              </p>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h3 className="font-bold text-slate-800 mb-2">Technical Information</h3>
                <ul className="text-sm list-disc pl-5 space-y-2">
                  <li><strong>Source:</strong> Government of Nepal Textbook & Specification Grid (PDF upload processed).</li>
                  <li><strong>AI Engine:</strong> Google Gemini 3 Flash Preview.</li>
                  <li><strong>Framework:</strong> React with Tailwind CSS for optimized cross-device UI.</li>
                </ul>
              </div>
            </div>
          </div>
        );
      default:
        return <div>Tab not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="ml-64 flex-1 p-10 transition-all">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
