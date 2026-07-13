import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Building, 
  User, 
  Mail, 
  MessageSquare, 
  CheckCircle2, 
  Loader2, 
  Download,
  ShieldAlert,
  ClipboardList
} from "lucide-react";

interface ConsultModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Helper to generate unique reference code
const generateRef = (prefix: string) => {
  return `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
};

export function ConsultModal({ isOpen, onClose }: ConsultModalProps) {
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phase, setPhase] = useState("general");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [refCode, setRefCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !name || !email) return;

    setIsSubmitting(true);

    // Simulate server action
    setTimeout(() => {
      const code = generateRef("PORSAS-CNS");
      setRefCode(code);

      // Save to local storage for user tracking
      const previous = JSON.parse(localStorage.getItem("porsas_consultations") || "[]");
      const newSubmission = {
        ref: code,
        company,
        name,
        email,
        phase,
        notes,
        date: new Date().toLocaleString()
      };
      localStorage.setItem("porsas_consultations", JSON.stringify([newSubmission, ...previous]));

      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1500);
  };

  const handleReset = () => {
    setCompany("");
    setName("");
    setEmail("");
    setPhase("general");
    setNotes("");
    setSubmitSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative bg-[#1A1A1C] text-white w-full max-w-lg p-6 md:p-8 shadow-2xl border border-white/10 rounded-sm z-10 max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-on-surface-variant hover:text-primary hover:bg-white/5 rounded-sm transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono tracking-[0.2em] text-primary uppercase block mb-1">
                    // CONSULTATION REQUEST
                  </span>
                  <h3 className="font-sans font-bold text-2xl text-white">
                    初回相談を申し込む
                  </h3>
                  <p className="text-on-surface-variant text-xs mt-1">
                    Design OSの導入・構築に関して、専門コンサルタントが無料にてご相談を承ります。
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Company Name */}
                  <div>
                    <label className="text-xs font-bold text-white block mb-1.5">
                      会社名 <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                        <Building className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="例：株式会社ポルサス"
                        className="w-full pl-10 pr-4 py-2.5 bg-black/40 text-white border border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm rounded-sm font-sans"
                      />
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="text-xs font-bold text-white block mb-1.5">
                      お名前 <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="例：山田 太郎"
                        className="w-full pl-10 pr-4 py-2.5 bg-black/40 text-white border border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm rounded-sm font-sans"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-xs font-bold text-white block mb-1.5">
                      メールアドレス <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="例：taro.yamada@porsas.jp"
                        className="w-full pl-10 pr-4 py-2.5 bg-black/40 text-white border border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm rounded-sm font-sans"
                      />
                    </div>
                  </div>

                  {/* Phase Selector */}
                  <div>
                    <label className="text-xs font-bold text-white block mb-1.5">
                      検討段階・お悩み内容
                    </label>
                    <select
                      value={phase}
                      onChange={(e) => setPhase(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#1A1A1C] text-white border border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm rounded-sm font-sans cursor-pointer"
                    >
                      <option value="general">検討中・詳細が聞きたい</option>
                      <option value="blueprint">自社のDesign OSの構築・言語化をしたい</option>
                      <option value="ai">AIへの設計思想の注入・接続を行いたい</option>
                      <option value="workshop">幹部・メンバー向けのワークショップを検討中</option>
                      <option value="other">その他</option>
                    </select>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="text-xs font-bold text-white block mb-1.5">
                      具体的なご相談・ご要望
                    </label>
                    <div className="relative">
                      <div className="absolute top-3 left-3.5 pointer-events-none text-on-surface-variant">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={3}
                        placeholder="ご質問、既存の課題、希望の日程などございましたら自由にご記入ください。"
                        className="w-full pl-10 pr-4 py-2.5 bg-black/40 text-white border border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm rounded-sm font-sans resize-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 text-[10px] text-on-surface-variant font-mono">
                    <ShieldAlert className="w-3.5 h-3.5 text-primary" />
                    <span>SSL暗号化により保護されています</span>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-6 py-3 bg-primary text-white font-bold text-sm tracking-wider hover:bg-white hover:text-black disabled:bg-white/10 disabled:text-white/30 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 transform active:scale-98 cursor-pointer rounded-sm shadow-[0_0_15px_rgba(255,62,0,0.3)]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>送信中...</span>
                      </>
                    ) : (
                      <span>送信する</span>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              /* Success Screen */
              <div className="text-center py-8 space-y-6">
                <div className="inline-flex p-3.5 bg-green-500/10 text-green-400 border border-green-500/30 rounded-full">
                  <CheckCircle2 className="w-12 h-12" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-sans font-bold text-2xl text-white">
                    お申し込み完了
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed max-w-sm mx-auto">
                    ご相談のお申し込みを承りました。担当コンサルタントより、2営業日以内にご連絡いたします。
                  </p>
                </div>

                <div className="bg-black/40 border border-white/10 p-4 max-w-xs mx-auto text-left rounded-sm">
                  <span className="text-[10px] font-mono text-on-surface-variant uppercase block">SUBMISSION REF CODE</span>
                  <span className="text-base font-mono font-bold text-primary block mt-0.5">{refCode}</span>
                  <span className="text-[9px] font-mono text-on-surface-variant block mt-2">DATE: {new Date().toLocaleDateString()}</span>
                </div>

                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 border border-white/15 text-xs font-bold text-white hover:bg-white/5 transition-all cursor-pointer rounded-sm"
                >
                  ウィンドウを閉じる
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function DownloadModal({ isOpen, onClose }: DownloadModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [interestedIn, setInterestedIn] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [downloadReady, setDownloadReady] = useState(false);
  const [refCode, setRefCode] = useState("");

  const handleCheckboxChange = (value: string) => {
    if (interestedIn.includes(value)) {
      setInterestedIn(interestedIn.filter((i) => i !== value));
    } else {
      setInterestedIn([...interestedIn, value]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);

    // Simulate submission and document prep
    setTimeout(() => {
      const code = generateRef("PORSAS-DOC");
      setRefCode(code);

      // Save to local storage
      const previous = JSON.parse(localStorage.getItem("porsas_downloads") || "[]");
      const newDownload = {
        ref: code,
        name,
        email,
        role,
        interests: interestedIn,
        date: new Date().toLocaleString()
      };
      localStorage.setItem("porsas_downloads", JSON.stringify([newDownload, ...previous]));

      setIsSubmitting(false);
      setDownloadReady(true);
    }, 1200);
  };

  const triggerMockDownload = () => {
    // Show a alert or open the mock PDF
    alert(`【デモ資料ダウンロード成功】\n仕様書ID: ${refCode}\nPORSAS Design OS導入概要書（PDF）のダミーダウンロード処理が完了しました。`);
    handleReset();
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setRole("");
    setInterestedIn([]);
    setDownloadReady(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative bg-[#1A1A1C] text-white w-full max-w-lg p-6 md:p-8 shadow-2xl border border-white/10 rounded-sm z-10 max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-on-surface-variant hover:text-primary hover:bg-white/5 rounded-sm transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {!downloadReady ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono tracking-[0.2em] text-primary uppercase block mb-1">
                    // DOCUMENT SERVICE
                  </span>
                  <h3 className="font-sans font-bold text-2xl text-white">
                    サービス資料を請求する
                  </h3>
                  <p className="text-on-surface-variant text-xs mt-1">
                    Design OSの思想、全ワークショップモジュール、および導入事例の技術仕様が網羅された特別ホワイトペーパー（PDF）をご提供します。
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="text-xs font-bold text-white block mb-1.5">
                      お名前 <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="例：山田 太郎"
                        className="w-full pl-10 pr-4 py-2.5 bg-black/40 text-white border border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm rounded-sm font-sans"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-xs font-bold text-white block mb-1.5">
                      メールアドレス <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="例：taro.yamada@porsas.jp"
                        className="w-full pl-10 pr-4 py-2.5 bg-black/40 text-white border border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm rounded-sm font-sans"
                      />
                    </div>
                  </div>

                  {/* Department & Role */}
                  <div>
                    <label className="text-xs font-bold text-white block mb-1.5">
                      部署名・役職
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                        <ClipboardList className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="例：経営企画部 / ディレクター"
                        className="w-full pl-10 pr-4 py-2.5 bg-black/40 text-white border border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm rounded-sm font-sans"
                      />
                    </div>
                  </div>

                  {/* Interests */}
                  <div>
                    <label className="text-xs font-bold text-white block mb-2">
                      興味のある分野（複数選択可）
                    </label>
                    <div className="grid grid-cols-2 gap-3.5 bg-black/40 border border-white/10 p-4 rounded-sm">
                      {[
                        { val: "blueprint", label: "Design OSの概念設計" },
                        { val: "ai", label: "AI接続・プロンプト注入" },
                        { val: "workshop", label: "企業幹部向けワークショップ" },
                        { val: "advisory", label: "継続的な顧問・保守" },
                      ].map((interest) => (
                        <label key={interest.val} className="flex items-center gap-2 cursor-pointer select-none">
                          <input
                             type="checkbox"
                             checked={interestedIn.includes(interest.val)}
                             onChange={() => handleCheckboxChange(interest.val)}
                             className="w-4 h-4 border-white/20 rounded-sm cursor-pointer accent-primary"
                          />
                          <span className="text-xs text-on-surface-variant font-medium">
                            {interest.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <span className="text-[10px] font-mono text-on-surface-variant">
                    PDF format // Size: 4.8MB
                  </span>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-6 py-3 bg-primary text-white font-bold text-sm tracking-wider hover:bg-white hover:text-black disabled:bg-white/10 disabled:text-white/30 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 transform active:scale-98 cursor-pointer rounded-sm shadow-[0_0_15px_rgba(255,62,0,0.3)]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>処理中...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>資料ダウンロード</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              /* Success & Download Button */
              <div className="text-center py-8 space-y-6">
                <div className="inline-flex p-3.5 bg-green-500/10 text-green-400 border border-green-500/30 rounded-full">
                  <CheckCircle2 className="w-12 h-12" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-sans font-bold text-2xl text-white">
                    資料ダウンロードの準備完了
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed max-w-sm mx-auto">
                    情報の送信が完了しました。以下のボタンをクリックして、資料（PDF）をお受け取りください。
                  </p>
                </div>

                <div className="bg-black/40 border border-white/10 p-4 max-w-xs mx-auto text-left rounded-sm">
                  <span className="text-[10px] font-mono text-on-surface-variant uppercase block">DOWNLOAD KEY</span>
                  <span className="text-base font-mono font-bold text-primary block mt-0.5">{refCode}</span>
                  <span className="text-[9px] font-mono text-on-surface-variant block mt-2">AUTHORIZED FOR ACCESS</span>
                </div>

                <div className="flex flex-col gap-2.5 max-w-xs mx-auto">
                  <button
                    onClick={triggerMockDownload}
                    className="w-full py-4 bg-primary text-white font-bold text-sm tracking-wider hover:bg-white hover:text-black transition-all flex justify-center items-center gap-2 cursor-pointer rounded-sm shadow-[0_0_15px_rgba(255,62,0,0.3)]"
                  >
                    <Download className="w-4 h-4" />
                    <span>資料を保存する（PDF）</span>
                  </button>
                  <button
                    onClick={handleReset}
                    className="w-full py-2 border border-white/15 text-xs text-white hover:bg-white/5 transition-all cursor-pointer rounded-sm"
                  >
                    キャンセル / 閉じる
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
