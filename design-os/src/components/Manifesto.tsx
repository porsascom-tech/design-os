import { ArrowRight, Download } from "lucide-react";

interface ManifestoProps {
  onConsultClick: () => void;
  onDownloadClick: () => void;
}

export default function Manifesto({ onConsultClick, onDownloadClick }: ManifestoProps) {
  return (
    <section id="manifesto" className="py-24 px-6 md:px-12 bg-background grid-bg scroll-mt-16">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row shadow-2xl overflow-hidden rounded-sm border border-white/10">
        
        {/* Left column - Manifesto */}
        <div className="lg:w-1/2 bg-[#1A1A1C] p-8 md:p-16 lg:p-20 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
          <div>
            <span className="font-mono text-xs font-bold text-primary mb-4 block uppercase tracking-[0.2em]">
              // Design OS Manifesto
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-8 leading-tight tracking-tight">
              デザインは、もう
              <br />
              成果物だけを意味しない。
            </h2>
          </div>
          
          <div className="space-y-6 text-on-surface-variant font-body-md text-base md:text-lg leading-relaxed max-w-lg">
            <p className="font-bold text-primary">ロゴでも、Webサイトでも、ポスターでも、UIでもない。</p>
            <p>
              デザインとは、企業が何を大切にし、何を選び、どのように社会と関わるかを決めるための基盤である。
            </p>
            <p className="border-l-2 border-primary pl-4 text-white">
              AIが作る時代だからこそ、人間には思想が必要になる。
            </p>
            <p>
              企業には、OSがある。デザインにも、OSがある。
            </p>
            <p className="font-semibold text-primary">
              PORSAS designは、Design OSを通じて、AI時代の企業の考え方を設計する。
            </p>
          </div>
        </div>

        {/* Right column - CTA */}
        <div className="lg:w-1/2 bg-[#141416] text-white p-8 md:p-16 lg:p-20 flex flex-col justify-center relative overflow-hidden">
          {/* Subtle overlay decorative circle */}
          <div className="absolute -right-32 -bottom-32 w-96 h-96 border border-white/5 rounded-full pointer-events-none" />
          <div className="absolute -right-16 -bottom-16 w-64 h-64 border border-dashed border-white/5 rounded-full pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#FF3E00]/5 to-transparent pointer-events-none" />

          <div className="relative z-10">
            <span className="font-mono text-xs font-bold text-primary mb-3 block uppercase tracking-[0.2em]">
              // NEXT STEPS FOR ENTERPRISE
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-8 leading-tight tracking-tight">
              あなたの会社にも、
              <br />
              Design OSを。
            </h2>
            <p className="mb-12 text-on-surface-variant text-base md:text-lg leading-relaxed max-w-md">
              AIを導入する前に、まず企業の考え方を整理しませんか。
              Design OSは、AI時代に企業が迷わず判断し、発信し、価値を生み出し続けるための基盤です。
            </p>
            
            <div className="flex flex-col gap-4">
              <button
                onClick={onConsultClick}
                className="w-full px-8 py-5 bg-primary text-white font-bold text-sm tracking-wider hover:bg-white hover:text-black transition-all duration-300 flex justify-between items-center group transform active:scale-98 cursor-pointer rounded-sm shadow-[0_0_20px_rgba(255,62,0,0.3)]"
              >
                <span>初回相談を申し込む（無料）</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>
              
              <button
                onClick={onDownloadClick}
                className="w-full px-8 py-5 border border-white/15 text-white font-bold text-sm tracking-wider hover:bg-white/5 hover:border-white transition-all duration-300 flex justify-between items-center group transform active:scale-98 cursor-pointer rounded-sm"
              >
                <span>導入概要資料をダウンロードする</span>
                <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
