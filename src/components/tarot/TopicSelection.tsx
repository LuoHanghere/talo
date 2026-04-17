import React from 'react';
import { motion } from 'framer-motion';
import { useTarotStore } from '../../store/useTarotStore';

const topics = [
  { id: 'love', label: '爱情', desc: '探索心灵深处的羁绊与情感走向' },
  { id: 'career', label: '事业', desc: '洞悉职业发展轨迹与职场机遇' },
  { id: 'wealth', label: '财运', desc: '解析财富流动与未来的财务状况' },
  { id: 'health', label: '健康', desc: '关注身体状态与能量平衡' },
  { id: 'study', label: '学业', desc: '指引学习路径与智慧的积累' },
];

export const TopicSelection: React.FC = () => {
  const setTopic = useTarotStore(state => state.setTopic);

  return (
    <div className="min-h-screen relative z-10">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="pt-6 md:pt-10"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--gold)] shadow-[0_0_18px_rgba(246,215,139,0.55)]"></span>
              <span className="text-xs tracking-[0.28em] text-white/70">TAROT SESSION</span>
            </div>

            <h1 className="mt-10 font-[family-name:var(--serif)] text-[56px] leading-[0.92] md:text-[84px] tracking-tight text-transparent bg-clip-text bg-[linear-gradient(115deg,rgba(246,215,139,1)_0%,rgba(255,255,255,0.92)_22%,rgba(196,181,253,0.9)_55%,rgba(246,215,139,0.88)_100%)] drop-shadow-[0_18px_40px_rgba(0,0,0,0.55)]">
              神秘塔罗
            </h1>

            <p className="mt-8 max-w-xl text-base md:text-lg text-white/70 leading-relaxed">
              选择你想占卜的主题。接下来你会凭直觉抽取三张牌，它们将关于主题揭示过去、现在与未来的走向。
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.9 }}
              className="mt-10 flex items-center gap-6 text-xs tracking-[0.22em] text-white/45"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-[1px] w-10 bg-white/15"></span>
                过去
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-[1px] w-10 bg-white/15"></span>
                现在
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-[1px] w-10 bg-white/15"></span>
                未来
              </span>
            </motion.div>

            {/* 左下角新增的卡牌展示轮播区域 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-16 md:mt-24 h-64 relative overflow-hidden flex items-center"
              style={{ maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' }}
            >
              <motion.div
                className="flex gap-6 absolute"
                animate={{ x: ['0%', '-50%'] }}
                transition={{
                  repeat: Infinity,
                  ease: "linear",
                  duration: 30 // 循环播放时间，可调
                }}
              >
                {/* 渲染两遍以实现无缝滚动 */}
                {[...Array(2)].map((_, groupIndex) => (
                  <React.Fragment key={groupIndex}>
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div 
                        key={i} 
                        className="w-32 h-48 flex-shrink-0 rounded-xl border border-white/10 bg-black/40 overflow-hidden shadow-xl"
                      >
                        {/* 这里展示随机的大阿尔卡那图片或牌背 */}
                        <img 
                          src={`/tarot/0${i % 6}.png`} 
                          alt="Tarot Showcase" 
                          className="w-full h-full object-cover opacity-80 mix-blend-luminosity"
                          onError={(e) => {
                            // 如果对应数字的图片不存在，降级显示牌背
                            (e.target as HTMLImageElement).src = '/tarot/back.png';
                          }}
                        />
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </motion.div>
            </motion.div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[28px] shimmer-border opacity-50 blur-xl"></div>
            <div className="relative rounded-[28px] border border-white/10 bg-[rgba(255,255,255,0.04)] backdrop-blur-xl overflow-hidden">
              <div className="px-7 py-6 border-b border-white/10">
                <p className="text-sm text-white/75">请选择一个领域</p>
                <p className="mt-1 text-xs tracking-[0.22em] text-white/45">ONE TOPIC • THREE CARDS</p>
              </div>

              <div className="divide-y divide-white/10">
                {topics.map((topic, index) => (
                  <motion.button
                    key={topic.id}
                    type="button"
                    onClick={() => setTopic(topic.label)}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + index * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.99 }}
                    className="relative w-full text-left px-7 py-6 group outline-none transition-colors duration-500 hover:bg-white/[0.03]"
                  >
                    {/* 悬浮时光晕效果 */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(ellipse_at_center,rgba(246,215,139,0.05)_0%,transparent_70%)] transition-opacity duration-700 pointer-events-none"></div>
                    
                    <div className="relative flex items-start gap-5">
                      <div className="pt-0.5 text-[color:var(--gold)]/40 group-hover:text-[color:var(--gold)]/90 font-[family-name:var(--serif)] text-2xl italic leading-none transition-colors duration-500">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-[family-name:var(--serif)] text-2xl md:text-[28px] text-white/80 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] tracking-wide transition-all duration-500">
                            {topic.label}
                          </h3>
                          <span className="flex items-center gap-2 text-[10px] tracking-[0.22em] text-white/30 group-hover:text-[color:var(--gold)] transition-colors duration-500">
                            ENTER
                            <svg className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors duration-500">
                          {topic.desc}
                        </p>
                        <div className="mt-4 h-[1px] w-0 bg-[color:var(--gold)]/30 group-hover:w-full group-hover:bg-[color:var(--gold)]/60 transition-all duration-700 ease-out"></div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
