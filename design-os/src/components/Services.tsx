import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, 
  Users, 
  Network, 
  RefreshCw, 
  GraduationCap,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  CalendarDays
} from "lucide-react";

interface ServiceItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  deliverables: string[];
  duration: string;
}

export default function Services() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const services: ServiceItem[] = [
    {
      id: "architecture",
      icon: Compass,
      title: "Design OS 設計",
      description: "企業の思想・ブランド・戦略・顧客体験・AI活用方針を整理し、独自のDesign OSとして構築します。",
      deliverables: [
        "ブランド・思想コアガイドライン策定",
        "AIコンテキスト基本テンプレート（システムプロンプト等）",
        "CX（顧客体験）タッチポイント評価設計書"
      ],
      duration: "通常：2〜3ヶ月"
    },
    {
      id: "workshop",
      icon: Users,
      title: "Design OS Workshop",
      description: "経営者・事業責任者・デザインチーム向けに、Design OSを構築するためのワークショップを実施します。",
      deliverables: [
        "コアバリュー＆暗黙知の抽出セッション",
        "Design OS概念マップ初期ドラフト作成",
        "ネクストアクションロードマップの合意"
      ],
      duration: "通常：2日間集中 + 事前準備"
    },
    {
      id: "ai",
      icon: Network,
      title: "Design OS AI導入支援",
      description: "Design OSを生成AIに組み込み、日常業務で活用できる形にします。AI活用を業務成果につなげます。",
      deliverables: [
        "思想チューニング済みカスタムAI（GPTsなど）の構築",
        "社内標準プロンプト・ライブラリの整備",
        "実務適用のためのAIハンズオン研修（チーム単位）"
      ],
      duration: "通常：1〜2ヶ月"
    },
    {
      id: "advisory",
      icon: RefreshCw,
      title: "Design OS 顧問",
      description: "Design OSを継続的に更新し、企業の変化に合わせて運用を支援します。企業の判断基準を育て続けます。",
      deliverables: [
        "月次アライメント・レビュー会議",
        "技術トレンド（新LLM等）に伴うAIコンテキスト最適化",
        "クリエイティブおよびメッセージのアドバイザリー"
      ],
      duration: "最低6ヶ月〜（月次サブスクリプション）"
    },
    {
      id: "academy",
      icon: GraduationCap,
      title: "Design OS Academy",
      description: "経営者向け講座、社員研修、教育プログラム、講演など、Design OSの考え方を広めます。",
      deliverables: [
        "経営幹部向けデザイン経営/AI時代の戦略セミナー",
        "全社向け生成AI共創リテラシー講習",
        "継続学習用eラーニングビデオ・テキスト教材"
      ],
      duration: "単発、または週次プログラム（カスタマイズ）"
    }
  ];

  const handleToggle = (id: string) => {
    if (expandedCard === id) {
      setExpandedCard(null);
    } else {
      setExpandedCard(id);
    }
  };

  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-background border-b border-white/10 grid-bg scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-primary block">// OUR WORKSHOPS & ENGAGEMENTS</span>
          <h2 className="font-sans font-bold text-3xl md:text-4xl lg:text-5xl text-white mt-2">提供サービス</h2>
          <div className="w-12 h-1 bg-primary mx-auto mt-4"></div>
          <p className="text-on-surface-variant text-sm mt-4 max-w-lg mx-auto">
            現状ヒアリングから、AIへの思想注入、組織浸透、Academyまで、各企業の成熟度に合わせたトータル支援。
          </p>
        </div>
 
        {/* 5-Column responsive grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-white/10 border border-white/10 shadow-2xl overflow-hidden rounded-sm">
          {services.map((svc) => {
            const IconComponent = svc.icon;
            const isExpanded = expandedCard === svc.id;
 
            return (
              <div
                key={svc.id}
                className={`bg-[#1A1A1C] p-6 md:p-8 flex flex-col h-full transition-all duration-300 relative select-none ${
                  isExpanded ? "ring-2 ring-primary ring-inset z-10" : "hover:bg-[#202022]"
                }`}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-black/40 rounded-md text-primary">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-on-surface-variant uppercase tracking-widest bg-black/30 px-2 py-0.5 rounded-sm">
                    {svc.id.toUpperCase()}
                  </span>
                </div>
 
                <h3 className="font-sans font-bold text-lg md:text-xl text-white mb-3">
                  {svc.title}
                </h3>
                
                <p className="text-on-surface-variant text-sm mb-6 flex-grow leading-relaxed">
                  {svc.description}
                </p>
 
                {/* Collapsible Action */}
                <button
                  onClick={() => handleToggle(svc.id)}
                  className="w-full py-2.5 px-3 border border-white/10 text-xs font-bold text-white hover:bg-white/5 hover:border-primary transition-all flex items-center justify-between cursor-pointer rounded-sm"
                >
                  <span>{isExpanded ? "詳細を閉じる" : "成果物・期間を見る"}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5 text-on-surface-variant" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-on-surface-variant" />
                  )}
                </button>
 
                {/* Dropdown details panel */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden mt-4 pt-4 border-t border-white/5"
                    >
                      {/* Deliverables */}
                      <div className="space-y-3 mb-4">
                        <span className="text-[10px] font-mono text-on-surface-variant uppercase flex items-center gap-1">
                          <FileCheck2 className="w-3 h-3 text-primary" /> Deliverables
                        </span>
                        <ul className="space-y-2 pl-1">
                          {svc.deliverables.map((del, index) => (
                            <li key={index} className="text-xs text-on-surface-variant leading-relaxed flex gap-2">
                              <span className="text-primary mt-0.5 font-bold">•</span>
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
 
                      {/* Duration */}
                      <div className="flex items-center gap-2 text-xs font-medium text-white bg-black/40 px-2 py-1.5 border border-white/10 rounded-sm">
                        <CalendarDays className="w-3.5 h-3.5 text-primary" />
                        <span>{svc.duration}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
