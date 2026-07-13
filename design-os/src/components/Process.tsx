import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MessageSquare, 
  Layers, 
  FileText, 
  Cpu, 
  LineChart,
  ArrowRight,
  ClipboardList,
  UserCheck2,
  CheckCircle2
} from "lucide-react";

interface StepItem {
  id: string;
  stepNum: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  activities: string[];
  inputRequired: string;
  milestone: string;
}

export default function Process() {
  const [activeStep, setActiveStep] = useState<string>("01");

  const steps: StepItem[] = [
    {
      id: "01",
      stepNum: "01",
      title: "ヒアリング",
      description: "企業の歴史、強み、課題、顧客、未来像を整理します。",
      icon: MessageSquare,
      activities: [
        "経営陣・主要リーダーへの1on1インタビュー実施",
        "既存のブランド資産、マニュアル、パンフレット等の徹底分析",
        "現在社内で使用されているAIツールや技術スタックの棚卸し"
      ],
      inputRequired: "インタビュー参加（計2〜3時間）、既存資料のご提供",
      milestone: "アライメントレポート・初期課題マップの納品"
    },
    {
      id: "02",
      stepNum: "02",
      title: "構造化",
      description: "モノ・コト・シクミ・イミの視点で、企業価値を分解します。",
      icon: Layers,
      activities: [
        "暗黙知や職人のこだわりを4つの次元（製品・体験・仕組み・意味）で再配置",
        "競合他社と比較した際の、真に代替不可能なコア優位性の言語化",
        "AIに理解・共有させるための『ナレッジツリー（思考階層）』の構築"
      ],
      inputRequired: "中間ドラフトの確認・評価フィードバック",
      milestone: "企業価値構造マトリクス（Design OS骨子設計図）"
    },
    {
      id: "03",
      stepNum: "03",
      title: "Design OS作成",
      description: "ブランド、AI活用、発信、顧客体験、判断基準を一つのドキュメントにまとめます。",
      icon: FileText,
      activities: [
        "人間とAIが共有できる、共通行動規範（プロトコル）の執筆",
        "対外発信・デザインワークフローにおける一貫したトーン＆マナー定義",
        "企業倫理、ブランド保護のための安全なセキュリティガードレール設定"
      ],
      inputRequired: "完成ドキュメントの承認および最終確認",
      milestone: "Design OS Master Document（公式仕様ガイド）"
    },
    {
      id: "04",
      stepNum: "04",
      title: "AI接続",
      description: "Design OSを生成AIに読み込ませ、実務で使えるプロンプト・テンプレートへ展開します。",
      icon: Cpu,
      activities: [
        "ガイドラインをシステム指示書へコード化・LLMに注入",
        "営業支援・カスタマーサービス・広報用プロンプト・テンプレートの実装",
        "セキュアな自社専用GPTプラットフォームのセットアップ"
      ],
      inputRequired: "実務メンバーによるAIアシスタントの試用評価",
      milestone: "接続済み実用AIインスタンス（プロンプト・セット一式）"
    },
    {
      id: "05",
      stepNum: "05",
      title: "運用改善",
      description: "実際に業務に使いながら、継続的にアップデートします。",
      icon: LineChart,
      activities: [
        "実際の現場業務でのAI利用データ・生成精度のアナリティクス測定",
        "市場トレンドや新LLMアップデートに合わせたモデルの微調整",
        "変化するビジネス戦略に伴うDesign OSドキュメント自体の改訂（アジャイル保守）"
      ],
      inputRequired: "定期ミーティングでの課題共有と業務成果レポート",
      milestone: "月次改善レビュー・アップデートログのご報告"
    }
  ];

  const currentStep = steps.find((s) => s.id === activeStep) || steps[0];

  return (
    <section id="process" className="py-24 px-6 md:px-12 bg-background border-b border-white/10 grid-bg scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-primary block">// IMPLEMENTATION PIPELINE</span>
          <h2 className="font-sans font-bold text-3xl md:text-4xl lg:text-5xl text-white mt-2">導入プロセス</h2>
          <div className="w-12 h-1 bg-primary mx-auto mt-4"></div>
          <p className="text-on-surface-variant text-sm mt-4 max-w-lg mx-auto">
            5つのフェーズを通じて、企業の強みを正確にインフラ（OS）へと昇華させ、持続可能な自走体制を確立します。
          </p>
        </div>

        {/* Process Flow Cards (5 columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 mb-12">
          {steps.map((st) => {
            const IconComponent = st.icon;
            const isSelected = activeStep === st.id;

            return (
              <div
                key={st.id}
                onClick={() => setActiveStep(st.id)}
                className={`relative p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between rounded-sm ${
                  isSelected 
                    ? "border-primary bg-[#1E1E20] shadow-md ring-1 ring-primary shadow-[0_0_15px_rgba(255,62,0,0.15)]" 
                    : "border-white/10 hover:border-primary bg-[#1A1A1C]"
                }`}
              >
                {/* Arrow only for desktop (excluding last) */}
                {st.id !== "05" && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-white/25 font-bold text-xl">
                    →
                  </div>
                )}

                <div>
                  <div className={`text-4xl font-bold mb-4 tracking-tight transition-colors duration-300 ${
                    isSelected ? "text-primary" : "text-white/20"
                  }`}>
                    {st.stepNum}
                  </div>
                  <h3 className="font-sans font-bold text-base md:text-lg mb-3 text-white">
                    {st.title}
                  </h3>
                  <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed mb-6">
                    {st.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <div className={`p-2.5 rounded-full transition-colors ${
                    isSelected ? "bg-primary text-white" : "bg-black/30 text-on-surface-variant"
                  }`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                  {isSelected && (
                    <span className="text-[10px] font-mono font-bold tracking-widest text-primary animate-pulse uppercase">
                      ACTIVE
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Detail Card with Animations */}
        <div className="bg-[#1A1A1C] border border-white/10 p-6 md:p-10 shadow-2xl rounded-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8"
            >
              {/* Left Details column */}
              <div className="md:col-span-7 space-y-6">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-primary uppercase block mb-1">
                    // PHASE {currentStep.stepNum} DETAIL
                  </span>
                  <h4 className="font-sans font-bold text-2xl text-white flex items-center gap-2">
                    <span>{currentStep.title}</span>
                    <span className="text-sm font-normal text-on-surface-variant">での主な活動</span>
                  </h4>
                </div>

                <div className="space-y-4">
                  {currentStep.activities.map((act, index) => (
                    <div key={index} className="flex gap-3 items-start">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black/40 border border-white/10 flex items-center justify-center text-xs font-bold text-primary shadow-[0_0_8px_rgba(255,62,0,0.15)]">
                        {index + 1}
                      </span>
                      <p className="text-on-surface-variant text-sm leading-relaxed mt-0.5">
                        {act}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Requirements column */}
              <div className="md:col-span-5 bg-black/30 border border-white/10 p-6 flex flex-col justify-between rounded-sm">
                <div className="space-y-6">
                  {/* Client contribution */}
                  <div className="space-y-2">
                    <span className="text-xs font-mono text-on-surface-variant uppercase flex items-center gap-1.5">
                      <UserCheck2 className="w-4 h-4 text-primary" /> 御社にご協力いただく内容
                    </span>
                    <p className="text-white font-semibold text-sm leading-relaxed">
                      {currentStep.inputRequired}
                    </p>
                  </div>

                  {/* Milestone output */}
                  <div className="space-y-2 pt-4 border-t border-white/5">
                    <span className="text-xs font-mono text-on-surface-variant uppercase flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-primary" /> 主要成果物・マイルストーン
                    </span>
                    <p className="text-white font-semibold text-sm leading-relaxed">
                      {currentStep.milestone}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 text-[10px] font-mono text-on-surface-variant/55 flex items-center justify-between">
                  <span>STANDARD MILESTONE REGISTERED</span>
                  <span>v2 // AGILITY</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
