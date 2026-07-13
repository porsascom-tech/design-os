import { Smile, Camera, Youtube, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background text-on-surface border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-2 md:grid-cols-6 gap-12">
        
        {/* Leftmost Column - Brand */}
        <div className="col-span-2 space-y-6">
          <div className="flex flex-col">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_#FF3E00] mr-2"></div>
              <span className="font-sans font-bold text-2xl tracking-tight text-white">
                PORSAS design
              </span>
            </div>
            <span className="font-mono text-[9px] tracking-[0.25em] text-on-surface-variant uppercase mt-1">
              Design OS Architectures
            </span>
          </div>
          
          <p className="text-sm text-on-surface-variant max-w-xs leading-relaxed font-sans">
            PORSAS designは、企業の価値を構造化し、AI時代に最適なデザインと経営のOSを設計します。
          </p>
          
          <div className="flex space-x-4">
            <a 
              href="#" 
              aria-label="Social link Smile"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-white hover:border-primary hover:bg-[#FF3E00]/10 transition-all duration-300"
            >
              <Smile className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              aria-label="Social link Camera"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-white hover:border-primary hover:bg-[#FF3E00]/10 transition-all duration-300"
            >
              <Camera className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              aria-label="Social link Youtube"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-white hover:border-primary hover:bg-[#FF3E00]/10 transition-all duration-300"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              aria-label="Social link Mail"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-white hover:border-primary hover:bg-[#FF3E00]/10 transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* ABOUT Segment */}
        <div>
          <h4 className="font-sans font-bold mb-6 text-xs tracking-widest text-white uppercase">
            ABOUT
          </h4>
          <ul className="space-y-4 text-xs font-semibold">
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                PORSAS designについて
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                代表プロフィール
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                私たちの考え方
              </a>
            </li>
          </ul>
        </div>

        {/* SERVICE Segment */}
        <div>
          <h4 className="font-sans font-bold mb-6 text-xs tracking-widest text-white uppercase">
            SERVICE
          </h4>
          <ul className="space-y-4 text-xs font-semibold">
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                Design OS設計
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                Workshop
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                AI導入支援
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                顧問サービス
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                Academy
              </a>
            </li>
          </ul>
        </div>

        {/* CASE Segment */}
        <div>
          <h4 className="font-sans font-bold mb-6 text-xs tracking-widest text-white uppercase">
            CASE
          </h4>
          <ul className="space-y-4 text-xs font-semibold">
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                導入事例
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                業種別事例
              </a>
            </li>
          </ul>
        </div>

        {/* CONTACT Segment */}
        <div>
          <h4 className="font-sans font-bold mb-6 text-xs tracking-widest text-white uppercase">
            CONTACT
          </h4>
          <ul className="space-y-4 text-xs font-semibold">
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                お問い合わせ
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                初回相談の申込み
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-white hover:translate-x-1 inline-block transition-transform duration-300">
                資料請求
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 border-t border-white/5 text-[10px] font-mono text-center text-on-surface-variant">
        © {currentYear} PORSAS design All Rights Reserved.
      </div>
    </footer>
  );
}
