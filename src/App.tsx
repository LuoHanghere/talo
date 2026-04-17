import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTarotStore } from './store/useTarotStore';
import { TopicSelection } from './components/tarot/TopicSelection';
import { CardDrawing } from './components/tarot/CardDrawing';
import { CardFlipping } from './components/tarot/CardFlipping';
import { ResultReading } from './components/tarot/ResultReading';

function App() {
  const step = useTarotStore(state => state.step);

  const renderStep = () => {
    switch (step) {
      case 'topic':
        return <TopicSelection key="topic" />;
      case 'draw':
        return <CardDrawing key="draw" />;
      case 'flip':
        return <CardFlipping key="flip" />;
      case 'result':
        return <ResultReading key="result" />;
      default:
        return <TopicSelection key="topic" />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[color:var(--void)] text-white font-[family-name:var(--sans)] overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(120%_95%_at_25%_15%,rgba(124,58,237,0.32)_0%,rgba(0,0,0,0)_58%),radial-gradient(110%_80%_at_78%_70%,rgba(246,215,139,0.14)_0%,rgba(0,0,0,0)_62%),radial-gradient(140%_120%_at_50%_100%,rgba(76,29,149,0.18)_0%,rgba(0,0,0,0)_60%),linear-gradient(180deg,rgba(4,3,10,0.9)_0%,rgba(7,6,10,0.96)_60%,rgba(0,0,0,1)_100%)]"></div>
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20px 20px, rgba(255,255,255,0.09) 0 1px, transparent 1px), radial-gradient(circle at 70px 60px, rgba(246,215,139,0.09) 0 1px, transparent 1px), radial-gradient(circle at 40px 90px, rgba(196,181,253,0.08) 0 1px, transparent 1px)',
            backgroundSize: '120px 120px'
          }}
        ></div>
        <motion.div
          animate={{ x: ['-12%', '12%', '-12%'], opacity: [0.2, 0.35, 0.2] }}
          transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut' }}
          className="absolute -top-24 left-0 right-0 h-[55vh] blur-[80px]"
          style={{
            background:
              'linear-gradient(100deg, rgba(246,215,139,0.08) 0%, rgba(124,58,237,0.16) 42%, rgba(246,215,139,0.06) 100%)'
          }}
        ></motion.div>
        <div className="absolute inset-0 film-grain"></div>
        <div className="absolute inset-0 vignette"></div>
      </div>

      {/* 主要内容区域，带切换动画 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 0.985, filter: 'blur(6px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 1.015, filter: 'blur(10px)' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full h-full flex flex-col min-h-screen"
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
