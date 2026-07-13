import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, 
  TrendingUp, 
  Cpu, 
  GraduationCap, 
  Users, 
  Brain,
  ArrowRight,
  Info
} from "lucide-react";

interface Pillar {
  id: string;
  name: string;
  englishLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  extendedDetail: string;
}

export default function Blueprint() {
  const [activePillar, setActivePillar] = useState<string>("brand");

  const pillars: Pillar[] = [
    {
      id: "brand",
      name: "ブランド & 思想",
      englishLabel: "Brand",
      icon: Compass,
      description: "AI時代に選ばれるための独自の『らしさ』を確立します。",
      extendedDetail: "企業のコアバリュー、トーン＆マナー、視覚・言語アイデンティティを構造化し、AIと社員が一貫してブレのないアウトプットを発信できる強固なブランド基盤を確立します。"
    },
    {
      id: "strategy",
      name: "経営 & 事業戦略",
      englishLabel: "Strategy",
      icon: TrendingUp,
      description: "何を守り、何を変えるべきかの明確な判断基準を定めます。",
      extendedDetail: "市場のノイズや流行に惑わされない一貫した意思決定プロセスを構築。企業の暗黙知や勝ちパターンを構造化し、持続可能な成長と競合優位性を導きます。"
    },
    {
      id: "ai",
      name: "AI & 技術統合",
      englishLabel: "AI Integration",
      icon: Cpu,
      description: "単なる道具ではなく、企業の思想を持ったAIを接続します。",
      extendedDetail: "独自のDesign OSをAIのコンテキスト（LLM）に深く読み込ませることで、企業独自の判断基準を持ったAIパートナーを創出。業務の圧倒的な生産性向上と差別化を実現します。"
    },
    {
      id: "education",
      name: "人材育成 & 教育",
      englishLabel: "Education",
      icon: GraduationCap,
      description: "思想と道具（AI）の両輪を使いこなす自律的チームを育成します。",
      extendedDetail: "Design OSを社内に浸透させる実践的研修プログラムや、AIを最高のアシスタントとして使いこなすリテラシー教育を提供。次世代を担う創造的な自社人材を育てます。"
    },
    {
      id: "culture",
      name: "組織 & 企業文化",
      englishLabel: "Corporate Culture",
      icon: Users,
      description: "変革を推進し、共創を生み出すオープンな風土を設計します。",
      extendedDetail: "AI時代の高速なサイクルに適応し、誰もがDesign OSという共通言語をもって自律的に判断・行動できるアジャイルな組織風土と評価設計を構築します。"
    },
    {
      id: "experience",
      name: "顧客体験 (CX)",
      englishLabel: "Customer Experience",
      icon: Brain,
      description: "あらゆる顧客接点で一貫した高品質な価値を提供します。",
      extendedDetail: "Webサイト、営業資料、店舗、SNSなど多岐にわたるタッチポイントで、Design OSの設計思想に基づいた高品質でズレのないブランド体験を一貫して具現化します。"
    }
  ];

  const currentPillarData = pillars.find((p) => p.id === activePillar) || pillars[0];

  return (
    <section id="about" className="py-24 border-b border-white/10 bg-background relative grid-bg">
      {/* Intro Sub-section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-primary block mb-3">
              // THE VISION & PROBLEM
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-4xl lg:text-5xl mb-8 leading-tight text-white">
              AIで作れる時代に、
              <br />
              企業は何を持つべきか。
            </h2>
            <div className="space-y-6 text-on-surface-variant font-body-md text-base md:text-lg leading-relaxed">
              <p>AIは、Webサイトを作れます。コピーを書けます。ロゴ案を出せます。プレゼン資料も作れます。</p>
              <p className="font-bold text-white border-l-2 border-primary pl-4">しかし、AIは企業の未来に責任を持ちません。</p>
              <p>何を守るべきか。何を変えるべきか。誰に価値を届けるのか。どのような体験を積み重ねるのか。</p>
              <p>その判断基準がなければ、AIが生み出すものは増えても、企業の価値は蓄積されません。</p>
              <p>これから必要なのは、制作物ではなく、制作物を生み出すための「思想と構造」です。</p>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-8 bg-[#1A1A1C] border border-white/10 p-8 md:p-12 shadow-2xl rounded-sm">
            <div>
              <h3 className="font-sans font-bold text-xl md:text-2xl mb-4 text-white">Design OSとは何か。</h3>
              <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">
                Design OSとは、企業の考え方を設計するためのプロトコルです。ブランド、経営判断、顧客体験、AI活用、組織文化、教育、発信。これらをバラバラに扱うのではなく、ひとつの設計思想として統合します。
              </p>
            </div>
            
            <div className="pt-6 border-t border-white/10">
              <h3 className="font-sans font-bold text-lg md:text-xl mb-2 text-primary leading-relaxed">
                Design OSとは、<br />
                企業の思想を、AIと人が共有できるように設計した仕組みです。
              </h3>
              <p className="text-xs text-on-surface-variant/60 font-mono mt-2">SYS.VERSION 2.1.0 // ENTERPRISE READINESS</p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Hub Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16">
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-primary">// INTERACTIVE ARCHITECTURE MAP</span>
          <h3 className="font-sans font-bold text-2xl md:text-3xl mt-2 text-white">6つの基盤から成る Design OS 構造体</h3>
          <p className="text-on-surface-variant text-sm mt-2 max-w-lg mx-auto">
            各ノードをクリックまたはタップすると、AI時代の企業活動を支える重要要素の詳細をご覧いただけます。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Radial Diagram Container (col-span-7) */}
          <div className="lg:col-span-7 flex justify-center items-center py-8">
            <div className="relative w-full aspect-square max-w-[480px] flex items-center justify-center">
              
              {/* Central Core */}
              <div className="z-20 w-32 h-32 md:w-36 md:h-36 bg-primary rounded-full flex flex-col items-center justify-center text-white shadow-2xl relative shadow-[0_0_30px_rgba(255,62,0,0.35)]">
                <div className="absolute inset-0 rounded-full border border-white/20 animate-ping duration-1000" />
                <span className="font-sans font-bold text-sm tracking-wider opacity-60">PORSAS</span>
                <span className="font-sans font-bold text-lg md:text-xl">Design OS</span>
                <span className="text-[9px] font-mono opacity-50 mt-1">CORE VER. 2</span>
              </div>

              {/* Radial Pillars Grid */}
              {/* Brand: Top Center */}
              <button 
                onClick={() => setActivePillar("brand")}
                className={`absolute top-0 flex flex-col items-center blueprint-node group cursor-pointer z-30`}
              >
                <div className={`w-14 h-14 rounded-md border flex items-center justify-center transition-all duration-300 ${
                  activePillar === "brand" 
                    ? "bg-primary text-white border-primary shadow-lg scale-110 shadow-[0_0_15px_#FF3E00]" 
                    : "bg-[#1A1A1C] text-white border-white/10 hover:border-primary hover:text-primary"
                }`}>
                  <Compass className="w-6 h-6" />
                </div>
                <span className="font-label-sm text-[10px] font-bold mt-2 bg-[#1A1A1C] text-white/80 px-2 py-0.5 shadow-sm border border-white/10 rounded">Brand</span>
              </button>

              {/* Strategy: Top Right */}
              <button 
                onClick={() => setActivePillar("strategy")}
                className="absolute right-0 top-1/4 translate-x-4 flex flex-col items-center blueprint-node group cursor-pointer z-30"
              >
                <div className={`w-14 h-14 rounded-md border flex items-center justify-center transition-all duration-300 ${
                  activePillar === "strategy" 
                    ? "bg-primary text-white border-primary shadow-lg scale-110 shadow-[0_0_15px_#FF3E00]" 
                    : "bg-[#1A1A1C] text-white border-white/10 hover:border-primary hover:text-primary"
                }`}>
                  <TrendingUp className="w-6 h-6" />
                </div>
                <span className="font-label-sm text-[10px] font-bold mt-2 bg-[#1A1A1C] text-white/80 px-2 py-0.5 shadow-sm border border-white/10 rounded">Strategy</span>
              </button>

              {/* AI: Bottom Right */}
              <button 
                onClick={() => setActivePillar("ai")}
                className="absolute right-0 bottom-1/4 translate-x-4 flex flex-col items-center blueprint-node group cursor-pointer z-30"
              >
                <div className={`w-14 h-14 rounded-md border flex items-center justify-center transition-all duration-300 ${
                  activePillar === "ai" 
                    ? "bg-primary text-white border-primary shadow-lg scale-110 shadow-[0_0_15px_#FF3E00]" 
                    : "bg-[#1A1A1C] text-white border-white/10 hover:border-primary hover:text-primary"
                }`}>
                  <Cpu className="w-6 h-6" />
                </div>
                <span className="font-label-sm text-[10px] font-bold mt-2 bg-[#1A1A1C] text-white/80 px-2 py-0.5 shadow-sm border border-white/10 rounded">AI Integration</span>
              </button>

              {/* Education: Bottom Center */}
              <button 
                onClick={() => setActivePillar("education")}
                className="absolute bottom-0 flex flex-col items-center blueprint-node group cursor-pointer z-30"
              >
                <div className={`w-14 h-14 rounded-md border flex items-center justify-center transition-all duration-300 ${
                  activePillar === "education" 
                    ? "bg-primary text-white border-primary shadow-lg scale-110 shadow-[0_0_15px_#FF3E00]" 
                    : "bg-[#1A1A1C] text-white border-white/10 hover:border-primary hover:text-primary"
                }`}>
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="font-label-sm text-[10px] font-bold mt-2 bg-[#1A1A1C] text-white/80 px-2 py-0.5 shadow-sm border border-white/10 rounded">Education</span>
              </button>

              {/* Culture: Bottom Left */}
              <button 
                onClick={() => setActivePillar("culture")}
                className="absolute left-0 bottom-1/4 -translate-x-4 flex flex-col items-center blueprint-node group cursor-pointer z-30"
              >
                <div className={`w-14 h-14 rounded-md border flex items-center justify-center transition-all duration-300 ${
                  activePillar === "culture" 
                    ? "bg-primary text-white border-primary shadow-lg scale-110 shadow-[0_0_15px_#FF3E00]" 
                    : "bg-[#1A1A1C] text-white border-white/10 hover:border-primary hover:text-primary"
                }`}>
                  <Users className="w-6 h-6" />
                </div>
                <span className="font-label-sm text-[10px] font-bold mt-2 bg-[#1A1A1C] text-white/80 px-2 py-0.5 shadow-sm border border-white/10 rounded">Culture</span>
              </button>

              {/* Customer Experience: Top Left */}
              <button 
                onClick={() => setActivePillar("experience")}
                className="absolute left-0 top-1/4 -translate-x-4 flex flex-col items-center blueprint-node group cursor-pointer z-30"
              >
                <div className={`w-14 h-14 rounded-md border flex items-center justify-center transition-all duration-300 ${
                  activePillar === "experience" 
                    ? "bg-primary text-white border-primary shadow-lg scale-110 shadow-[0_0_15px_#FF3E00]" 
                    : "bg-[#1A1A1C] text-white border-white/10 hover:border-primary hover:text-primary"
                }`}>
                  <Brain className="w-6 h-6" />
                </div>
                <span className="font-label-sm text-[10px] font-bold mt-2 bg-[#1A1A1C] text-white/80 px-2 py-0.5 shadow-sm border border-white/10 rounded">CX</span>
              </button>

              {/* Connection Lines (SVG) */}
              <svg className="absolute inset-0 w-full h-full -z-10 pointer-events-none" viewBox="0 0 100 100">
                <circle cx="50" cy="50" fill="none" r="35" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" strokeWidth="0.5"></circle>
                <line stroke="rgba(255,62,0,0.15)" strokeWidth="0.5" x1="50" x2="50" y1="50" y2="10"></line>
                <line stroke="rgba(255,62,0,0.15)" strokeWidth="0.5" x1="50" x2="82" y1="50" y2="28"></line>
                <line stroke="rgba(255,62,0,0.15)" strokeWidth="0.5" x1="50" x2="82" y1="50" y2="72"></line>
                <line stroke="rgba(255,62,0,0.15)" strokeWidth="0.5" x1="50" x2="50" y1="50" y2="90"></line>
                <line stroke="rgba(255,62,0,0.15)" strokeWidth="0.5" x1="50" x2="18" y1="50" y2="72"></line>
                <line stroke="rgba(255,62,0,0.15)" strokeWidth="0.5" x1="50" x2="18" y1="50" y2="28"></line>
              </svg>
            </div>
          </div>

          {/* Pillar Details (col-span-5) */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPillarData.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-[#1A1A1C] border border-white/10 p-8 shadow-2xl relative text-white rounded-sm"
              >
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2 py-1 bg-[#141416] border border-white/5 text-[9px] font-mono text-on-surface-variant uppercase rounded">
                  <Info className="w-3.5 h-3.5 text-primary" /> Pillar Node Info
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-primary text-white rounded-md shadow-[0_0_15px_rgba(255,62,0,0.25)]">
                    <currentPillarData.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-on-surface-variant uppercase block">
                      {currentPillarData.englishLabel}
                    </span>
                    <h4 className="font-sans font-bold text-2xl text-white">
                      {currentPillarData.name}
                    </h4>
                  </div>
                </div>

                <p className="text-white font-semibold text-base mb-4 leading-relaxed">
                  「{currentPillarData.description}」
                </p>

                <p className="text-on-surface-variant font-body-md text-sm leading-relaxed mb-6">
                  {currentPillarData.extendedDetail}
                </p>

                <div className="pt-5 border-t border-white/5 flex items-center justify-between text-xs text-on-surface-variant font-mono">
                  <span>PORSAS CORE COMPONENT</span>
                  <span className="text-primary font-bold flex items-center gap-1">
                    ACTIVE MODULE <ArrowRight className="w-3 h-3 animate-pulse" />
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick switcher buttons */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {pillars.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActivePillar(p.id)}
                  className={`px-2 py-2.5 border text-center text-xs font-bold transition-all truncate rounded-sm ${
                    activePillar === p.id
                      ? "bg-primary text-white border-primary shadow-[0_0_10px_rgba(255,62,0,0.2)]"
                      : "bg-[#1A1A1C] text-white/70 border-white/10 hover:bg-[#242426]"
                  }`}
                >
                  {p.englishLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
