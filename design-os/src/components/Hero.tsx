import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onConsultClick: () => void;
  onDownloadClick: () => void;
}

export default function Hero({ onConsultClick, onDownloadClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[921px] flex items-center px-6 md:px-12 overflow-hidden grid-bg pt-28 pb-16"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left column - Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-primary">
              [ SYSTEM_READY ]
            </span>
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-ping"></span>
            <span className="text-[10px] font-mono tracking-widest text-on-surface-variant uppercase">
              // DESIGN OS ENTERPRISE V2.5
            </span>
          </motion.div>
          
          <h1 className="font-sans font-black text-6xl md:text-8xl lg:text-[110px] leading-[0.85] tracking-tighter text-white mb-8 select-none uppercase">
            Design<br/>System<br/>
            <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.45)" }}>OS</span>
          </h1>
          
          <p className="font-serif italic text-2xl md:text-3xl font-light text-white/95 mb-8 border-l-2 border-primary pl-6 leading-relaxed tracking-tight">
            デザインは、つくる時代から、
            <br />
            企業を動かす時代へ。
          </p>
          
          <div className="max-w-lg mb-10 space-y-6 text-on-surface-variant font-body-md text-[15px] md:text-base leading-relaxed">
            <p>
              生成AIによって、デザインを「作る」ことは誰にでもできるようになりました。しかし、企業らしく考え、判断し、価値を生み出し続けることは、まだAIにはできません。
            </p>
            <p>
              必要なのは、AIに指示するためのプロンプトではありません。企業の思想・ブランド・戦略・顧客体験を一つにつなぐ、新しい経営基盤です。
            </p>
            <p>
              それが、PORSAS designの提案する「Design OS」です。
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onConsultClick}
              className="group relative px-8 py-4 bg-primary text-white font-bold text-sm tracking-wider overflow-hidden hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-98 cursor-pointer rounded-sm shadow-[0_0_20px_rgba(255,62,0,0.25)]"
            >
              <span>Design OSについて相談する</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
            <button
              onClick={onDownloadClick}
              className="px-8 py-4 border border-white/20 text-white hover:bg-white/5 font-bold text-sm tracking-wider transition-all duration-300 transform active:scale-98 flex items-center justify-center gap-1 cursor-pointer rounded-sm"
            >
              <span>サービス資料を請求する</span>
              <span className="ml-1">→</span>
            </button>
          </div>
        </motion.div>

        {/* Right column - Blueprint Visualization */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex justify-center items-center"
        >
          {/* Technical Graphic Simulation with Artistic Flair details */}
          <div className="relative w-full aspect-square max-w-[500px] border border-white/10 bg-[#1A1A1C] p-8 flex flex-col justify-between shadow-2xl rounded-sm overflow-hidden group">
            {/* Ambient hotlink-style vermilion gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FF3E00]/10 to-transparent pointer-events-none" />
            
            <div className="flex justify-between items-start z-10">
              <div className="text-[10px] font-mono text-on-surface-variant leading-tight uppercase tracking-wider">
                DESIGN OS
                <br />
                SYSTEM ARCHITECTURE
              </div>
              <div className="w-12 h-[1px] bg-white/10"></div>
            </div>

            {/* Central Blueprint Geometry */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              {/* Central glowing radial light to enhance overall brightness */}
              <div className="absolute w-[220px] h-[220px] bg-primary/15 rounded-full blur-[60px] pointer-events-none" />

              {/* Outer rotating dashed circle */}
              <div className="absolute w-[360px] h-[360px] border border-dashed border-white/20 rounded-full animate-[spin_50s_linear_infinite]" />
              
              {/* Rotating diamond lines */}
              <div className="absolute w-60 h-60 border border-white/20 rotate-45 animate-[spin_30s_linear_infinite]" />
              <div className="absolute w-44 h-44 border border-primary/45 rotate-12 animate-[spin_20s_linear_infinite_reverse]" />
              <div className="absolute w-28 h-28 border border-dashed border-primary/55 rotate-45 animate-[spin_15s_linear_infinite] shadow-[0_0_15px_rgba(255,62,0,0.1)]" />

              {/* Technical coordinates and tiny crosshairs */}
              <div className="absolute top-1/2 left-4 right-4 h-[1px] bg-white/15" />
              <div className="absolute left-1/2 top-4 bottom-4 w-[1px] bg-white/15" />

              <div className="absolute w-2.5 h-2.5 bg-primary rounded-full animate-ping" />
              <div className="absolute w-3 h-3 bg-primary rounded-full shadow-[0_0_15px_#FF3E00]" />
            </div>

            {/* Architectural list overlay */}
            <div className="space-y-4 z-10 select-none">
              <div className="flex items-center justify-between text-[10px] font-mono text-on-surface-variant border-b border-white/5 pb-1 hover:text-primary transition-colors">
                <span>BRAND STRATEGY</span>
                <span className="text-[9px]">v1.4.0</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-on-surface-variant border-b border-white/5 pb-1 hover:text-primary transition-colors">
                <span>AI INTEGRATION</span>
                <span className="text-[9px]">ACTIVE</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-on-surface-variant border-b border-white/5 pb-1 hover:text-primary transition-colors">
                <span>CUSTOMER EXPERIENCE</span>
                <span className="text-[9px]">98.2%</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-on-surface-variant border-b border-white/5 pb-1 hover:text-primary transition-colors">
                <span>CORPORATE CULTURE</span>
                <span className="text-[9px]">INTEGRITY</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-on-surface-variant border-b border-white/5 pb-1 hover:text-primary transition-colors">
                <span>EDUCATION SYSTEM</span>
                <span className="text-[9px]">CONNECTED</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical Scroll Indicator */}
      <div className="absolute bottom-10 right-12 transform rotate-90 origin-right select-none pointer-events-none hidden md:block">
        <span className="text-[10px] font-mono tracking-[0.5em] text-outline/80 animate-pulse">
          SCROLL
        </span>
      </div>
    </section>
  );
}
