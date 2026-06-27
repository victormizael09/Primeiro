import { useState, useEffect } from "react";
import { collection, addDoc, serverTimestamp, query, where, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import {
  Home,
  Sparkles,
  Clock,
  Heart,
  Settings,
  Plus,
  LayoutDashboard,
  Copy,
  Share2,
  FileText,
  Search,
  User,
  Crown,
  LogOut,
  Moon,
  ArrowLeft,
  Zap,
  X,
  Download,
  Globe,
} from "lucide-react";
import { auth, logout, db } from "../lib/firebase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useTheme } from "../contexts/ThemeContext";
import jsPDF from "jspdf";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Tabs Components ---

function HomeTab({ setActiveTab, setSelectedType, currentLanguage }: any) {
  const user = auth.currentUser;
  const firstName = user?.displayName?.split(" ")[0] || "Criador";
  const t = translations[currentLanguage as keyof typeof translations] || translations["Português"];

  const handleQuickCreate = (type: string) => {
    setSelectedType(type);
    setActiveTab("create");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="pb-24 pt-8 px-4 max-w-lg mx-auto"
    >
      <div className="mb-8">
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-1">{t.hello},</p>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-2">
          {firstName}{" "}
          <Sparkles
            className="text-emerald-400"
            size={24}
            fill="currentColor"
          />
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          {t.whatToCreate}
        </p>
      </div>

      <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-2 pl-4 flex items-center gap-3 mb-10">
        <Sparkles className="text-emerald-500 shrink-0" size={20} />
        <input
          type="text"
          placeholder={t.topicPlaceholder}
          className="bg-transparent border-none text-zinc-900 dark:text-white text-sm focus:outline-none w-full placeholder-zinc-500"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setActiveTab("create");
            }
          }}
        />
        <button
          onClick={() => setActiveTab("create")}
          className="bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 font-medium px-4 py-2 rounded-xl flex items-center gap-2 text-sm transition-colors shrink-0"
        >
          <Zap size={16} /> {t.generateBtn}
        </button>
      </div>

      <div className="mb-10">
        <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">
          {t.quickCreate}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleQuickCreate(t.genType1)}
            className="bg-emerald-50 dark:bg-[#0f1c16] border border-emerald-200 dark:border-emerald-900/50 hover:bg-emerald-100 dark:hover:bg-[#14251d] p-4 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors"
          >
            <div className="text-emerald-400">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18h6" />
                <path d="M10 22h4" />
                <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1.55.75 2.82 1.5 3.5.76.76 1.23 1.52 1.41 2.5" />
                <path d="M12 2v2" />
              </svg>
            </div>
            <span className="text-emerald-900 dark:text-emerald-50 font-medium text-sm">
              {t.genType1}
            </span>
          </button>
          <button
            onClick={() => handleQuickCreate(t.genType2)}
            className="bg-purple-50 dark:bg-[#181024] border border-purple-200 dark:border-purple-900/50 hover:bg-purple-100 dark:hover:bg-[#1f152e] p-4 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors"
          >
            <div className="text-purple-600 dark:text-purple-400">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 20h9" />
                <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
                <path d="m15 5 3 3" />
              </svg>
            </div>
            <span className="text-purple-900 dark:text-purple-50 font-medium text-sm">{t.genType2}</span>
          </button>
          <button
            onClick={() => handleQuickCreate(t.genType3)}
            className="bg-amber-50 dark:bg-[#1a1409] border border-amber-200 dark:border-amber-900/50 hover:bg-amber-100 dark:hover:bg-[#211a0c] p-4 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors"
          >
            <div className="text-amber-600 dark:text-amber-400">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="4 7 4 4 20 4 20 7" />
                <line x1="9" x2="15" y1="20" y2="20" />
                <line x1="12" x2="12" y1="4" y2="20" />
              </svg>
            </div>
            <span className="text-amber-900 dark:text-amber-50 font-medium text-sm">{t.genType3}</span>
          </button>
          <button
            onClick={() => handleQuickCreate(t.genType4)}
            className="bg-blue-50 dark:bg-[#0f1424] border border-blue-200 dark:border-blue-900/50 hover:bg-blue-100 dark:hover:bg-[#141b2e] p-4 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors"
          >
            <div className="text-blue-600 dark:text-blue-400">
              <FileText size={24} />
            </div>
            <span className="text-blue-900 dark:text-blue-50 font-medium text-sm">{t.genType4}</span>
          </button>
          <button
            onClick={() => handleQuickCreate(t.genType5)}
            className="bg-pink-50 dark:bg-[#1e0f18] border border-pink-200 dark:border-pink-900/50 hover:bg-pink-100 dark:hover:bg-[#26131f] p-4 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors"
          >
            <div className="text-pink-600 dark:text-pink-400">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" x2="20" y1="9" y2="9" />
                <line x1="4" x2="20" y1="15" y2="15" />
                <line x1="10" x2="8" y1="3" y2="21" />
                <line x1="16" x2="14" y1="3" y2="21" />
              </svg>
            </div>
            <span className="text-pink-900 dark:text-pink-50 font-medium text-sm">{t.genType5}</span>
          </button>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
            {t.recents}
          </h2>
          <button
            onClick={() => setActiveTab("history")}
            className="text-xs font-medium text-emerald-400 hover:text-emerald-300"
          >
            {t.viewAll}
          </button>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 mb-4 flex flex-col items-center justify-center text-center">
          <FileText className="text-zinc-700 mb-3" size={32} />
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">Nenhum conteúdo gerado ainda.</p>
          <button
            onClick={() => setActiveTab("create")}
            className="mt-4 text-emerald-400 text-sm font-medium hover:text-emerald-300"
          >
            Criar agora
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function CreateTab({ selectedType, setSelectedType, setActiveTab, currentLanguage }: any) {
  const t = translations[currentLanguage as keyof typeof translations] || translations["Português"];
  const contentTypes = [
    t.genType1,
    t.genType2,
    t.genType3,
    t.genType4,
    t.genType5,
  ];
  const platforms = [
    "TikTok",
    "Instagram",
    "YouTube",
    "Facebook",
    "Kwai",
    "Threads",
    "X (Twitter)",
  ];
  const tones = [
    { label: t.tone1, emoji: "😂" },
    { label: t.tone2, emoji: "💼" },
    { label: t.tone3, emoji: "🔥" },
    { label: t.tone6, emoji: "📚" },
    { label: t.tone7, emoji: "📖" },
    { label: t.tone8, emoji: "💪" },
    { label: t.tone4, emoji: "✨" },
    { label: t.tone5, emoji: "🔮" },
    { label: t.tone9, emoji: "💖" },
    { label: t.tone10, emoji: "🎯" },
    { label: t.tone11, emoji: "📰" },
  ];

  const languages = [
    "Português",
    "English",
    "Español",
    "Français",
    "Deutsch",
    "Italiano"
  ];

  const scriptTypes = [
    "Curto",
    "Médio",
    "Longo",
    "Narrado"
  ];

  const [platform, setPlatform] = useState("TikTok");
  const [tone, setTone] = useState(() => {
    const currentLang = localStorage.getItem("preferredLanguage") || "Português";
    const t = translations[currentLang as keyof typeof translations] || translations["Português"];
    return t.tone2;
  });
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState(() => localStorage.getItem("preferredLanguage") || "Português");
  const [scriptType, setScriptType] = useState("Curto");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<{id: string, text: string, isFavorite: boolean} | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    
    setIsGenerating(true);
    setGeneratedContent(null);
    try {
      let quantityStr = selectedType !== t.genType2 ? "20 " : "";
      let scriptTypeStr = selectedType === t.genType2 ? `Tipo de Roteiro: ${scriptType}.\n      ` : "";

      const prompt = `Atue como um especialista em redes sociais. Crie ${quantityStr}${selectedType} para a plataforma ${platform}.
      Tom de voz: ${tone}.
      Idioma: ${language}.
      ${scriptTypeStr}Tema: ${topic}.
      REGRAS DE FORMATAÇÃO (MUITO IMPORTANTE):
      1. NÃO use formatação markdown (como ** ou *).
      2. Estruture o conteúdo de forma extremamente limpa e organizada, usando quebras de linha duplas para separar tópicos ou itens.
      3. DESTAQUE EM LETRAS MAIÚSCULAS as palavras de instrução, elementos de tela e indicações de ação para chamar a atenção (Exemplo: IMAGEM:, FALA:, TEXTO NA TELA:, CENÁRIO:, ÁUDIO:, AÇÃO:, NESTE MOMENTO:).
      4. Forneça apenas o conteúdo final pronto para uso. Se for mais de uma opção, enumere-as claramente com números (1., 2., 3.).`;

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error('Falha ao gerar conteúdo');
      }

      const data = await response.json();
      
      const docRef = await addDoc(collection(db, 'generations'), {
        userId: auth.currentUser?.uid,
        topic,
        content: data.text || "",
        type: selectedType,
        platform,
        tone,
        language,
        ...(selectedType === t.genType2 ? { scriptType } : {}),
        isFavorite: false,
        createdAt: serverTimestamp()
      });

      setGeneratedContent({ id: docRef.id, text: data.text, isFavorite: false });
    } catch (error) {
      console.error(error);
      alert('Erro ao gerar conteúdo. Tente novamente mais tarde.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleToggleFavorite = async () => {
    if (!generatedContent) return;
    try {
      const newFavoriteState = !generatedContent.isFavorite;
      await updateDoc(doc(db, 'generations', generatedContent.id), {
        isFavorite: newFavoriteState
      });
      setGeneratedContent({ ...generatedContent, isFavorite: newFavoriteState });
    } catch (error) {
      console.error("Erro ao favoritar:", error);
    }
  };

  const handleCopy = () => {
    if (generatedContent) {
      navigator.clipboard.writeText(generatedContent.text);
      alert('Conteúdo copiado!');
    }
  };

  const handleExportPDF = () => {
    if (generatedContent) {
      const pdfDoc = new jsPDF();
      
      const margin = 10;
      const pageWidth = pdfDoc.internal.pageSize.getWidth();
      const textWidth = pageWidth - margin * 2;
      
      pdfDoc.setFont("helvetica", "bold");
      pdfDoc.text(topic || 'Conteúdo Gerado', margin, 20);
      
      pdfDoc.setFont("helvetica", "normal");
      pdfDoc.setFontSize(12);
      
      const splitText = pdfDoc.splitTextToSize(generatedContent.text, textWidth);
      pdfDoc.text(splitText, margin, 35);
      
      pdfDoc.save(`${topic ? topic.substring(0, 20) : 'conteudo'}.pdf`);
    }
  };

  const handleShare = async () => {
    if (generatedContent && navigator.share) {
      try {
        await navigator.share({
          title: topic || 'Conteúdo Gerado',
          text: generatedContent.text,
        });
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          console.error('Erro ao compartilhar:', err);
        }
      }
    } else {
      handleCopy();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="pb-24 pt-4 px-4 max-w-lg mx-auto flex flex-col h-full min-h-screen"
    >
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => setActiveTab("home")}
          className="p-2 -ml-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:text-white"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white leading-tight">
            {t.createTitle}
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            {t.quickCreateDesc}
          </p>
        </div>
      </div>

      <div className="space-y-6 flex-1">
        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block">
            {t.topicLabel}
          </label>
          <div className="relative">
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-[#18181b] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 text-zinc-900 dark:text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-emerald-500 resize-none min-h-[100px]"
              placeholder={t.topicPlaceholder}
            ></textarea>
            <span className="absolute bottom-4 right-4 text-xs text-zinc-500">
              {topic.length}
            </span>
          </div>
        </div>

        <div>
          <button className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 text-sm font-medium hover:text-zinc-900 dark:text-white mb-4">
            <span className="rotate-180 inline-block">v</span> Ocultar opções
          </button>
        </div>

        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 block">
            {t.whatToGenerate}
          </label>
          <div className="flex flex-wrap gap-2">
            {contentTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                  selectedType === type
                    ? "bg-[#0f1c16] text-emerald-400 border border-emerald-900"
                    : "bg-zinc-50 dark:bg-[#18181b] text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-800",
                )}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {selectedType === t.genType2 && (
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 block">
              Tipo de Roteiro
            </label>
            <div className="flex flex-wrap gap-2">
              {scriptTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setScriptType(type)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                    scriptType === type
                      ? "bg-[#0f1c16] text-emerald-400 border border-emerald-900"
                      : "bg-zinc-50 dark:bg-[#18181b] text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-800",
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 block">
            {t.platformLabel}
          </label>
          <div className="flex flex-wrap gap-2">
            {platforms.map((p) => (
              <button
                key={p}
                onClick={() => setPlatform(p)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                  platform === p
                    ? "bg-[#0f1c16] text-emerald-400 border border-emerald-900"
                    : "bg-zinc-50 dark:bg-[#18181b] text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-800",
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 block">
            {t.outputLang}
          </label>
          <div className="flex flex-wrap gap-2">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                  language === lang
                    ? "bg-[#0f1c16] text-emerald-400 border border-emerald-900"
                    : "bg-zinc-50 dark:bg-[#18181b] text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-800",
                )}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        <div className="pb-6">
          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 block">
            {t.toneLabel}
          </label>
          <div className="flex flex-wrap gap-2">
            {tones.map((toneObj) => (
              <button
                key={toneObj.label}
                onClick={() => setTone(toneObj.label)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors",
                  tone === toneObj.label
                    ? "bg-[#0f1c16] text-emerald-400 border border-emerald-900"
                    : "bg-zinc-50 dark:bg-[#18181b] text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-800",
                )}
              >
                <span>{toneObj.emoji}</span> {toneObj.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="sticky bottom-20 mt-6 pt-4 pb-2 bg-zinc-50 dark:bg-[#09090b]">
        <button 
          onClick={handleGenerate}
          disabled={!topic.trim() || isGenerating}
          className={cn(
            "w-full font-bold rounded-2xl py-4 flex items-center justify-center gap-2 transition-all",
            !topic.trim() || isGenerating 
              ? "bg-[#1a3a2a] text-emerald-500/50 cursor-not-allowed" 
              : "bg-emerald-500 text-zinc-950 hover:bg-emerald-600"
          )}
        >
          {isGenerating ? (
            <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin"></div> {t.generating}</span>
          ) : (
            <><Zap size={20} /> {t.generateBtn}</>
          )}
        </button>
      </div>

      <AnimatePresence>
        {generatedContent && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-zinc-50 dark:bg-[#09090b] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-[#121214]/50 backdrop-blur-xl shrink-0 pt-safe-top">
              <h2 className="font-bold text-lg text-zinc-900 dark:text-white truncate pr-4">
                {topic || 'Resultado'}
              </h2>
              <div className="flex items-center gap-2">
                <button 
                  onClick={handleToggleFavorite}
                  className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-500 hover:text-rose-500 dark:hover:text-rose-500 transition-colors"
                >
                  <Heart size={20} className={generatedContent.isFavorite ? "fill-rose-500 text-rose-500" : ""} />
                </button>
                <button 
                  onClick={() => setGeneratedContent(null)}
                  className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm">
                <div className="text-zinc-950 dark:text-zinc-100 text-base md:text-lg whitespace-pre-wrap leading-relaxed font-medium tracking-wide">
                  {generatedContent.text}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-[#121214]/50 backdrop-blur-xl shrink-0 pb-safe">
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleCopy}
                  className="flex-1 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <Copy size={18} /> {t.copy}
                </button>
                <button 
                  onClick={handleExportPDF}
                  className="flex-1 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <Download size={18} /> PDF
                </button>
                <button 
                  onClick={handleShare}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <Share2 size={18} /> {t.share}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function HistoryTab({ currentLanguage }: any) {
  const t = translations[currentLanguage as keyof typeof translations] || translations["Português"];
  const filters = [
    t.all,
    t.genType1,
    t.genType2,
    t.genType3,
    t.genType4,
    t.genType5,
  ];
  const [activeFilter, setActiveFilter] = useState(t.all);
  const [searchQuery, setSearchQuery] = useState("");
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    if (!auth.currentUser) return;
    
    const q = query(
      collection(db, 'generations'),
      where('userId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setHistory(docs);
    });

    return () => unsubscribe();
  }, []);

  const filteredHistory = history.filter(item => {
    const matchesSearch = item.topic?.toLowerCase().includes(searchQuery.toLowerCase()) || item.content?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === t.all || item.type === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const handleToggleFavorite = async (id: string, currentStatus: boolean) => {
    try {
      await updateDoc(doc(db, 'generations', id), {
        isFavorite: !currentStatus
      });
    } catch (error) {
      console.error("Erro ao favoritar:", error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'generations', id));
    } catch (error) {
      console.error("Erro ao deletar:", error);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="pb-24 pt-8 px-4 max-w-lg mx-auto"
    >
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">{t.historyTitle}</h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          {t.historyDesc}
        </p>
      </div>

      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500">
          <Search size={18} />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.searchHistoryPlaceholder}
          className="w-full bg-zinc-50 dark:bg-[#18181b] border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-zinc-900 dark:text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
        />
      </div>

      <div className="flex overflow-x-auto pb-4 mb-2 -mx-4 px-4 scrollbar-hide gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-colors",
              activeFilter === filter
                ? "bg-[#0f1c16] text-emerald-400 border border-emerald-900"
                : "bg-zinc-50 dark:bg-[#18181b] text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800",
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredHistory.length === 0 ? (
          <div className="bg-white dark:bg-[#121214] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-10 mt-8 flex flex-col items-center justify-center text-center">
            <Clock className="text-zinc-700 mb-4" size={40} />
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">{t.noHistory}</p>
          </div>
        ) : (
          filteredHistory.map(item => (
            <div key={item.id} className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-sm relative group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md">
                  {item.type}
                </span>
                <div className="flex items-center gap-1">
                  <button onClick={() => handleToggleFavorite(item.id, item.isFavorite)} className="p-2 text-zinc-400 hover:text-rose-500 transition-colors">
                    <Heart size={16} className={item.isFavorite ? "fill-rose-500 text-rose-500" : ""} />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 text-zinc-400 hover:text-red-500 transition-colors">
                    <X size={16} />
                  </button>
                </div>
              </div>
              <h3 className="font-bold text-zinc-900 dark:text-white mb-2">{item.topic}</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm line-clamp-3">
                {item.content}
              </p>
              <button 
                onClick={() => navigator.clipboard.writeText(item.content).then(() => alert("Copiado!"))}
                className="mt-4 flex items-center gap-2 text-sm text-emerald-500 font-medium hover:text-emerald-400"
              >
                <Copy size={14} /> Copiar Conteúdo
              </button>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}

function FavoritesTab({ currentLanguage }: any) {
  const t = translations[currentLanguage as keyof typeof translations] || translations["Português"];
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    if (!auth.currentUser) return;
    
    const q = query(
      collection(db, 'generations'),
      where('userId', '==', auth.currentUser.uid),
      where('isFavorite', '==', true),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setFavorites(docs);
    });

    return () => unsubscribe();
  }, []);

  const handleToggleFavorite = async (id: string, currentStatus: boolean) => {
    try {
      await updateDoc(doc(db, 'generations', id), {
        isFavorite: !currentStatus
      });
    } catch (error) {
      console.error("Erro ao favoritar:", error);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="pb-24 pt-8 px-4 max-w-lg mx-auto flex flex-col min-h-screen"
    >
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">{t.favTitle}</h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          {t.favDesc}
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-4 mt-12">
          <div className="bg-zinc-50 dark:bg-[#18181b] p-6 rounded-3xl mb-6">
            <Heart size={48} className="text-zinc-600" />
          </div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">{t.noFavTitle}</h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-[250px]">
            {t.noFavDesc}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {favorites.map(item => (
            <div key={item.id} className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-sm relative group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md">
                  {item.type}
                </span>
                <div className="flex items-center gap-1">
                  <button onClick={() => handleToggleFavorite(item.id, item.isFavorite)} className="p-2 text-zinc-400 hover:text-rose-500 transition-colors">
                    <Heart size={16} className={item.isFavorite ? "fill-rose-500 text-rose-500" : ""} />
                  </button>
                </div>
              </div>
              <h3 className="font-bold text-zinc-900 dark:text-white mb-2">{item.topic}</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm line-clamp-3">
                {item.content}
              </p>
              <button 
                onClick={() => navigator.clipboard.writeText(item.content).then(() => alert("Copiado!"))}
                className="mt-4 flex items-center gap-2 text-sm text-emerald-500 font-medium hover:text-emerald-400"
              >
                <Copy size={14} /> Copiar Conteúdo
              </button>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

function SettingsTab({ onViewChange, currentLanguage }: any) {
  const user = auth.currentUser;
  const { theme, toggleTheme } = useTheme();
  const t = translations[currentLanguage as keyof typeof translations] || translations["Português"];

  const handleLogout = async () => {
    try {
      await logout();
      onViewChange("home");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="pb-24 pt-8 px-4 max-w-lg mx-auto"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">{t.settingsTitle}</h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">{t.settingsDesc}</p>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 pl-2">
            {t.profile}
          </h2>
          <div className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500 flex items-center justify-center text-zinc-950 shrink-0">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt="Profile"
                  className="w-full h-full rounded-2xl object-cover"
                />
              ) : (
                <User size={32} />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-zinc-900 dark:text-white text-lg truncate">
                {user?.displayName || "Criador"}
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm truncate">{user?.email}</p>
            </div>
          </div>
        </div>

        <div className="bg-emerald-50 dark:bg-[#0f1c16] border border-emerald-200 dark:border-emerald-900/50 rounded-3xl p-5 relative overflow-hidden transition-colors duration-300">
          <div className="flex items-center justify-between mb-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 p-2.5 rounded-xl">
                <Crown size={24} />
              </div>
              <div>
                <h3 className="font-bold text-zinc-900 dark:text-white text-base">
                  {t.freePlan}
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs">
                  {t.upgradeToPremium}
                </p>
              </div>
            </div>
            <div className="text-zinc-500">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </div>
          </div>

          <div className="bg-emerald-100/50 dark:bg-[#12231c] rounded-2xl p-5 border border-emerald-200 dark:border-emerald-900/30 relative z-10 transition-colors duration-300">
            <h4 className="text-emerald-900 dark:text-emerald-50 text-sm font-bold flex items-center gap-2 mb-4">
              <Zap size={16} className="text-emerald-500 dark:text-emerald-400" fill="currentColor" />{" "}
              Creator AI Premium
            </h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-zinc-600 dark:text-zinc-300 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                {t.premiumFeat1}
              </li>
              <li className="flex items-start gap-2 text-zinc-600 dark:text-zinc-300 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                {t.premiumFeat2}
              </li>
              <li className="flex items-start gap-2 text-zinc-600 dark:text-zinc-300 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                {t.premiumFeat3}
              </li>
              <li className="flex items-start gap-2 text-zinc-600 dark:text-zinc-300 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                {t.premiumFeat4}
              </li>
            </ul>
            <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white dark:text-zinc-950 font-bold py-3 rounded-xl transition-colors">
              {t.comingSoon}
            </button>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 pl-2">
            {t.appearance}
          </h2>
          <div className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-2 transition-colors duration-300">
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-3">
                <div className="p-2 text-purple-600 dark:text-purple-400 bg-purple-500/10 rounded-xl">
                  <Moon size={20} />
                </div>
                <div>
                  <div className="text-zinc-900 dark:text-white font-medium text-sm">
                    {t.darkTheme}
                  </div>
                  <div className="text-zinc-500 text-xs">
                    Toque para alternar
                  </div>
                </div>
              </div>
              <div
                onClick={toggleTheme}
                className={cn(
                  "w-12 h-6 rounded-full relative cursor-pointer transition-colors duration-200",
                  theme === "dark" ? "bg-emerald-500" : "bg-zinc-600"
                )}
              >
                <div
                  className={cn(
                    "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200",
                    theme === "dark" ? "right-1" : "left-1"
                  )}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 pl-2">
            Idioma
          </h2>
          <div className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-2 transition-colors duration-300">
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-3">
                <div className="p-2 text-blue-600 dark:text-blue-400 bg-blue-500/10 rounded-xl">
                  <Globe size={20} />
                </div>
                <div>
                  <div className="text-zinc-900 dark:text-white font-medium text-sm">
                    Idioma do App
                  </div>
                  <div className="text-zinc-500 text-xs">
                    Selecione o idioma da interface
                  </div>
                </div>
              </div>
              <select
                value={localStorage.getItem("preferredLanguage") || "Português"}
                onChange={(e) => {
                  localStorage.setItem("preferredLanguage", e.target.value);
                  window.location.reload();
                }}
                className="bg-zinc-100 dark:bg-[#09090b] text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-emerald-500"
              >
                <option value="Português">Português</option>
                <option value="English">English</option>
                <option value="Español">Español</option>
                <option value="Français">Français</option>
                <option value="Deutsch">Deutsch</option>
                <option value="Italiano">Italiano</option>
              </select>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20 font-medium py-4 rounded-3xl flex items-center justify-center gap-2 transition-colors mt-8"
        >
          <LogOut size={18} /> {t.dashLogout}
        </button>
      </div>
    </motion.div>
  );
}

// --- Main Dashboard Component ---

import { translations } from "../lib/i18n";
import { motion, AnimatePresence } from "framer-motion";

export function Dashboard({ onViewChange }: any) {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedType, setSelectedType] = useState(() => {
    const currentLang = localStorage.getItem("preferredLanguage") || "Português";
    const t = translations[currentLang as keyof typeof translations] || translations["Português"];
    return t.genType1;
  });
  
  const currentLanguage = localStorage.getItem("preferredLanguage") || "Português";
  const t = translations[currentLanguage as keyof typeof translations] || translations["Português"];

  const tabs = [
    { id: "home", label: t.dashHome, icon: LayoutDashboard },
    { id: "create", label: t.dashCreate, icon: Sparkles },
    { id: "history", label: t.dashHistory, icon: Clock },
    { id: "favorites", label: t.dashFav, icon: Heart },
    { id: "settings", label: t.dashConfig, icon: Settings },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#09090b] dark:text-zinc-50 font-sans relative transition-colors duration-300"
    >
      <div className="h-full overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <HomeTab
              key="home"
              setActiveTab={setActiveTab}
              setSelectedType={setSelectedType}
              currentLanguage={currentLanguage}
            />
          )}
          {activeTab === "create" && (
            <CreateTab
              key="create"
              selectedType={selectedType}
              setSelectedType={setSelectedType}
              setActiveTab={setActiveTab}
              currentLanguage={currentLanguage}
            />
          )}
          {activeTab === "history" && <HistoryTab key="history" currentLanguage={currentLanguage} />}
          {activeTab === "favorites" && <FavoritesTab key="favorites" currentLanguage={currentLanguage} />}
          {activeTab === "settings" && (
            <SettingsTab key="settings" onViewChange={onViewChange} currentLanguage={currentLanguage} />
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 w-full bg-white/90 dark:bg-[#121214]/90 backdrop-blur-xl border-t border-zinc-200 dark:border-zinc-800/50 pb-safe pt-2 px-2 z-50 transition-colors duration-300">
        <div className="flex justify-between max-w-lg mx-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex flex-col items-center justify-center w-16 h-14 relative"
              >
                {isActive && (
                  <div className="absolute -top-3 w-12 h-1 bg-emerald-500 rounded-b-md shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                )}
                <div
                  className={cn(
                    "p-1.5 rounded-xl mb-1 transition-all",
                    isActive
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "text-zinc-500 hover:text-zinc-600 dark:text-zinc-300",
                  )}
                >
                  <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span
                  className={cn(
                    "text-[10px] font-medium transition-colors",
                    isActive ? "text-emerald-400" : "text-zinc-500",
                  )}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
