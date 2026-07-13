import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TrendingUp, Factory, Globe, ShieldCheck, Landmark } from "lucide-react";

interface CaseStudy {
  id: string;
  industry: string;
  icon: React.ComponentType<{ className?: string }>;
  headline: string;
  subTitle: string;
  description: string;
  points: string[];
}

export default function CaseStudies() {
  const [activeTab, setActiveTab] = useState<string>("manufacturing");

  const cases: CaseStudy[] = [
    {
      id: "manufacturing",
      industry: "製造業 (Manufacturing)",
      icon: Factory,
      headline: "たとえば、製造業の場合。",
      subTitle: "図面の裏に隠された職人技、暗黙知のナレッジ化",
      description: "高い技術力を持つ製造業ほど、言語化されていない価値が多く眠っています。精度、経験、職人の判断、納期への責任、顧客との信頼。図面の裏側にある『暗黙知』。Design OSはそれらを整理し、AIが扱える形に変換します。",
      points: [
        "Webサイト・営業資料・展示会が、整合された独自のメッセージでつながる",
        "熟練エンジニアの高度な思考プロセスをプロンプトベースに構造化",
        "新人社員やAIアシスタントの教育・オンボーディングコストを劇的に圧縮",
        "顧客からの複雑な技術要件に対して、ブレのない均質な初期回答を迅速化"
      ]
    },
    {
      id: "tech",
      industry: "IT・スタートアップ (Tech & SaaS)",
      icon: Globe,
      headline: "急成長を遂げる、テック企業の場合。",
      subTitle: "急激なスケールアウトに伴う思想の希薄化を防止",
      description: "プロダクトの進化とチームの急拡大により、企業のコア思想やブランド哲学は分散・薄まりやすくなります。Design OSで開発思想とマーケティング基準を一貫化し、属人性を排除します。",
      points: [
        "新規メンバーが自社の『トーン＆マナー』と『コア価値』を瞬時に学習",
        "AIライティングやクリエイティブ生成において、ブランドの品格を完全に保持",
        "プロダクト開発（UX）とマーケティング広報間の価値観ズレをゼロへ",
        "自社独自のカルチャーOSを反映した強固なミッションドリブン体制の維持"
      ]
    },
    {
      id: "retail",
      industry: "リテール・ブランド (D2C & Retail)",
      icon: ShieldCheck,
      headline: "多角化する、小売・D2Cブランドの場合。",
      subTitle: "すべての顧客タッチポイントで感性を同期させる",
      description: "店舗、EC、SNS、アプリ、カスタマーサポート。顧客接点が多角化するほど、ブランド体験の一貫性を保つ難易度は高まります。デザイン思想をプロトコル（規約）化し、感性をシステムで再現します。",
      points: [
        "SNS運用やプレスリリースにおいて、AIによる自動生成でも1pxもブレない一貫性",
        "実店舗の接客ポリシーとECのデジタルUX体験の完全なる統合",
        "新商品ローンチ時のクリエイティブディレクションをシステム主導で高速化",
        "ブランドの思想・ファン作りの文脈を反映した高コンバージョンな訴求力"
      ]
    },
    {
      id: "service",
      industry: "専門サービス・経営コンサル (Professional)",
      icon: Landmark,
      headline: "知見を売る、専門サービス業の場合。",
      subTitle: "長年のノウハウを『知のインフラ』としてシステム化",
      description: "コンサルティング、法律事務所、会計事務所。最高峰のプロフェッショナルが持つ膨大な知識・思考法は最も重要な資産です。Design OSが知を構造化し、AIとの共創環境を整えます。",
      points: [
        "専門知見のデータベースを、セキュリティを担保したAIナレッジに変換",
        "顧客向け提案資料やシミュレーションの作成スピードを10倍以上に向上",
        "属人化しがちな『コンサルタントの眼』を社内標準のフレームワークに実装",
        "高度な分析力に、PORSAS独自の情緒的デザインアプローチを掛け合わせ"
      ]
    }
  ];

  const currentCase = cases.find((c) => c.id === activeTab) || cases[0];

  return (
    <section id="case" className="bg-tertiary text-on-tertiary overflow-hidden scroll-mt-20">
      {/* Industry Tabs */}
      <div className="border-b border-white/10 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-wrap gap-1.5 md:gap-4 py-4 justify-start">
          {cases.map((c) => {
            const IconComponent = c.icon;
            return (
              <button
                key={c.id}
                onClick={() => setActiveTab(c.id)}
                className={`px-4 py-2.5 font-sans font-bold text-xs md:text-sm tracking-wider flex items-center gap-2 border transition-all duration-300 rounded-sm cursor-pointer ${
                  activeTab === c.id
                    ? "bg-primary text-white border-primary shadow-[0_0_15px_rgba(255,62,0,0.3)]"
                    : "bg-[#1A1A1C]/50 text-white/60 border-white/10 hover:text-white hover:bg-white/5"
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{c.industry}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row min-h-[580px]">
        {/* Left Side: Grayscale Machinery Image */}
        <div className="lg:w-1/2 h-[300px] lg:h-auto relative overflow-hidden bg-black group">
          <div
            className="w-full h-full bg-cover bg-center grayscale opacity-60 transition-transform duration-1000 group-hover:scale-105"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBzBlvH6rLfiDDhrbTfFNGQE4fMvdSasHN6Vz2pdV5gNY9J0o2ai1Of8hwgptrQTFOw323vff0E4_fM6kIL0TyrtgTbMXq7OCuzs39hJ5jFk88UQeQ5nJiNdjovQLLOFQfbgpO5BuyDk2c5jAQ_ySKwTadtIhez4Hbf1iqJDu7TZ4t7E4-l1Lh5hNliYrZNG6Erv1FyPMAPTDzVxN2pt85eVLrGhrqR-6LKO1tQa9qLH0uNh3aOlxid')`,
            }}
          />
          {/* Overlay Grid */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/80" />
          <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 z-10">
            <span className="text-[10px] font-mono tracking-widest text-white/40 block">PORSAS CASE VISUAL STUDY</span>
            <span className="text-sm font-bold text-white/80 block mt-1">HIGH-PRECISION MANUFACTURING LAB</span>
          </div>
        </div>

        {/* Right Side: Case Content with Animations */}
        <div className="lg:w-1/2 py-16 px-6 md:px-16 lg:px-20 flex flex-col justify-center bg-black/95">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-mono tracking-[0.2em] text-outline uppercase block mb-2">
                  CASE STUDY SHOWCASE
                </span>
                <h2 className="font-sans font-bold text-3xl md:text-4xl text-white leading-tight">
                  {currentCase.headline}
                </h2>
                <p className="text-white/50 text-xs md:text-sm font-bold mt-2 font-sans">
                  — {currentCase.subTitle}
                </p>
              </div>

              <div className="text-on-tertiary/80 leading-relaxed text-[15px] space-y-4">
                <p>{currentCase.description}</p>
              </div>

              {/* Structured outcomes list */}
              <div className="pt-6 border-t border-white/10 space-y-3">
                <span className="text-xs font-mono text-primary block mb-1 uppercase tracking-widest">
                  // DESIGN OS による具現化効果
                </span>
                {currentCase.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0 shadow-[0_0_8px_#FF3E00]" />
                    <p className="text-white/90 text-sm leading-relaxed">{pt}</p>
                  </div>
                ))}
              </div>

              <div className="pt-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <span className="text-[10px] font-mono text-outline uppercase">
                  IND. REF: PORSAS-{currentCase.id.toUpperCase()}-01
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
