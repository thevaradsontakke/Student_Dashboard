import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { Classrooms } from './pages/Classrooms';
import { Quizzes } from './pages/Quizzes';
import { PersonalizedPractice } from './pages/PersonalizedPractice';
import { ClassroomDetail } from './pages/ClassroomDetail';
import { QuizAttempt } from './pages/QuizAttempt';
import { QuizResults } from './pages/QuizResults';
import { AnimatePresence, motion } from 'motion/react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [selectedClassroom, setSelectedClassroom] = useState<string | null>(null);

  const renderContent = () => {
    if (showResults) {
      return <QuizResults onBack={() => setShowResults(false)} />;
    }

    if (selectedClassroom) {
      return <ClassroomDetail classroomId={selectedClassroom} onBack={() => setSelectedClassroom(null)} />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onSelectClassroom={setSelectedClassroom} onStartQuiz={() => setIsQuizActive(true)} />;
      case 'classrooms':
        return <Classrooms onSelectClassroom={setSelectedClassroom} />;
      case 'quizzes':
        return <Quizzes onStartQuiz={() => setIsQuizActive(true)} onShowResults={() => setShowResults(true)} />;
      case 'practice':
        return <PersonalizedPractice onStartQuiz={() => setIsQuizActive(true)} />;
      default:
        return <Dashboard onSelectClassroom={setSelectedClassroom} onStartQuiz={() => setIsQuizActive(true)} />;
    }
  };

  if (isQuizActive) {
    return (
      <QuizAttempt 
        onComplete={() => {
          setIsQuizActive(false);
          setShowResults(true);
        }} 
      />
    );
  }

  return (
    <div className="flex h-screen bg-[#0F172A] text-slate-100 overflow-hidden font-sans selection:bg-indigo-500/30">
      <Sidebar activeTab={activeTab} setActiveTab={(tab) => {
        setActiveTab(tab);
        setSelectedClassroom(null);
        setShowResults(false);
      }} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto px-8 py-10 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab + (selectedClassroom || '') + (showResults ? 'results' : '')}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Floating Action Button for Quiz Demo */}
      {!showResults && !selectedClassroom && activeTab === 'quizzes' && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsQuizActive(true)}
          className="fixed bottom-8 right-8 size-16 bg-indigo-600 rounded-full flex items-center justify-center shadow-2xl shadow-indigo-600/40 z-50 group"
        >
          <div className="absolute -top-12 right-0 bg-slate-900 border border-white/10 px-3 py-1.5 rounded-lg text-[10px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Demo Quiz Attempt
          </div>
          <span className="material-symbols-outlined text-white text-3xl">play_arrow</span>
        </motion.button>
      )}
    </div>
  );
};

export default App;
