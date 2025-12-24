
import React, { useState } from 'react';
import { Book, BookConfig, Chapter, BookDraft, BookCover } from './types';
import { generateOutline, generateChapterContent, generateCoverImage, generateBackCoverText, generateChapterImage } from './services/geminiService';
import { BookWizard } from './components/BookWizard';
import { BookPreview } from './components/BookPreview';
import { CoverPreview } from './components/CoverPreview';
import { DraftPreview } from './components/DraftPreview';
import { Button } from './components/Button';

const App: React.FC = () => {
  const [book, setBook] = useState<Book | null>(null);
  const [draft, setDraft] = useState<BookDraft | null>(null);
  const [editingConfig, setEditingConfig] = useState<BookConfig | undefined>(undefined);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [currentAction, setCurrentAction] = useState("");
  const [view, setView] = useState<'wizard' | 'preview' | 'content' | 'cover'>('wizard');

  const handleStartPreview = async (config: BookConfig) => {
    setEditingConfig(config);
    setIsGenerating(true);
    setGenerationProgress(10);
    setCurrentAction("Arquitetando estrutura narrativa...");

    try {
      const outlineResult = await generateOutline(config);
      setGenerationProgress(30);
      
      setCurrentAction("Criando conceitos visuais exclusivos...");
      
      const styles = [
        "Vanguarda Minimalista", 
        "Herança Clássica", 
        "Expressão Abstrata", 
        "Fotorrealismo de Luxo"
      ];
      
      const frontUrls = await Promise.all(styles.map(style => generateCoverImage(config, style)));
      
      setGenerationProgress(80);
      setCurrentAction("Redigindo quarta capa persuasiva...");
      const backText = await generateBackCoverText(config);
      
      const coverOptions: BookCover[] = frontUrls.map(url => ({
        frontUrl: url,
        backText,
        spineWidth: "6mm"
      }));

      setGenerationProgress(100);

      setDraft({
        config,
        outline: outlineResult.titles,
        coverOptions
      });
      setView('preview');
    } catch (error: any) {
      console.error("Erro na prévia:", error);
      alert("Houve um erro na geração. Verifique a conexão com o serviço editorial.");
    } finally {
      setIsGenerating(false);
      setGenerationProgress(0);
      setCurrentAction("");
    }
  };

  const handleGenerateFullBook = async (selectedCover: BookCover) => {
    if (!draft) return;
    
    setIsGenerating(true);
    setGenerationProgress(5);
    setCurrentAction("Iniciando tecelagem literária...");

    try {
      const chapters: Chapter[] = [];
      let fullContext = "";
      
      for (let i = 0; i < draft.outline.length; i++) {
        const chapterTitle = draft.outline[i];
        setCurrentAction(`Produzindo Capítulo ${i + 1}: ${chapterTitle}...`);
        
        const [content, imageUrl] = await Promise.all([
          generateChapterContent(draft.config, chapterTitle, fullContext),
          generateChapterImage(draft.config, chapterTitle)
        ]);
        
        const newChapter = {
          id: `ch-${i + 1}`,
          title: chapterTitle,
          content: content,
          imageUrl: imageUrl
        };
        
        chapters.push(newChapter);
        fullContext += content;
        
        const progressPerChapter = 90 / draft.outline.length;
        setGenerationProgress(prev => Math.min(95, prev + progressPerChapter));
      }

      setGenerationProgress(100);

      const newBook: Book = {
        id: crypto.randomUUID(),
        config: draft.config,
        chapters,
        cover: selectedCover,
        createdAt: Date.now()
      };

      setBook(newBook);
      setView('content');
    } catch (error: any) {
      console.error("Erro na geração total:", error);
      alert("Houve um erro técnico durante a produção editorial.");
    } finally {
      setIsGenerating(false);
      setGenerationProgress(0);
      setCurrentAction("");
    }
  };

  const downloadFile = (format: string) => {
    if (!book) return;

    const titles: Record<string, string> = {
      'pdf': 'Livro Digital (HTML/PDF)',
      'epub': 'eBook (EPUB)',
      'docx': 'Manuscrito (DOC)',
      'cover-pdf-print': 'Capa KDP Press Ready (PNG)',
      'cover-pdf-digital': 'Capa Digital (PNG)',
      'cover-jpg-high': 'Capa UHD (JPG)',
      'cover-png-transp': 'Capa Transparente (PNG)',
      'cover-tiff': 'Master Lossless (TIFF)'
    };

    const loadingToast = document.createElement('div');
    loadingToast.className = "fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#0038A8] text-white px-8 py-4 rounded-2xl shadow-2xl font-bold uppercase tracking-widest z-[100] border-2 border-[#FFD700] animate-in slide-in-from-bottom-10 duration-500 flex items-center gap-3";
    loadingToast.innerHTML = `<span class="animate-spin text-xl">⚙️</span> Exportando ${titles[format] || format}...`;
    document.body.appendChild(loadingToast);

    setTimeout(() => {
      let blob: Blob;
      let filename: string;
      const fileSafeTitle = book.config.title.replace(/\s+/g, '-');

      if (format === 'docx' || format === 'pdf' || format === 'epub') {
        const content = book.chapters.map(ch => `<section><h1>${ch.title}</h1><p>${ch.content.replace(/\n/g, '<br>')}</p></section>`).join('<hr>');
        const fullHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${book.config.title}</title><style>body{font-family:serif;padding:2cm;max-width:800px;margin:auto;line-height:1.6;text-align:justify;}h1{text-align:center;text-transform:uppercase;color:#0038A8;margin-top:2cm;}</style></head><body><h1 style="font-size:3em;">${book.config.title}</h1><h2 style="text-align:center;">${book.config.author}</h2><hr>${content}</body></html>`;
        blob = new Blob([fullHtml], { type: 'text/html' });
        filename = `${fileSafeTitle}.${format === 'docx' ? 'doc' : format === 'epub' ? 'epub.html' : 'html'}`;
      } else if (format.startsWith('cover') && book.cover?.frontUrl) {
        const base64Data = book.cover.frontUrl.split(',')[1];
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) byteNumbers[i] = byteCharacters.charCodeAt(i);
        const byteArray = new Uint8Array(byteNumbers);
        blob = new Blob([byteArray], { type: 'image/png' });
        filename = `Capa-${fileSafeTitle}.png`;
      } else {
        const textContent = book.chapters.map(ch => `${ch.title}\n\n${ch.content}\n\n`).join('-------------------\n');
        blob = new Blob([textContent], { type: 'text/plain' });
        filename = `${fileSafeTitle}.txt`;
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      document.body.removeChild(loadingToast);
      const successToast = document.createElement('div');
      successToast.className = "fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#FFD700] text-[#0038A8] px-8 py-4 rounded-2xl shadow-2xl font-bold uppercase tracking-widest z-[100] border-2 border-[#0038A8] animate-in zoom-in duration-300";
      successToast.innerText = "DOWNLOAD CONCLUÍDO!";
      document.body.appendChild(successToast);
      setTimeout(() => document.body.removeChild(successToast), 2000);
    }, 1200);
  };

  const handleEdit = () => setView('wizard');

  return (
    <div className="min-h-screen selection:bg-[#FFD700] selection:text-[#0038A8]">
      <header className="glass-panel border-b-4 border-[#FFD700] sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-4 group cursor-pointer transition-all hover:scale-105" 
            onClick={() => setView('wizard')}
          >
            <div className="w-12 h-12 bg-[#0038A8] rounded-xl flex items-center justify-center text-[#FFD700] shadow-lg group-hover:shadow-[#0038A8]/30 transition-all duration-500">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                <path d="M2 6s1.5-2 5-2 5 2 5 2v14s-1.5-2-5-2-5 2-5 2V6z" />
                <path d="M12 6s1.5-2 5-2 5 2 5 2v14s-1.5-2-5-2-5 2-5 2V6z" />
                <path d="M12 18v3" />
                <path d="M9 21h6" />
                <path d="M8 18c0-2 1.5-3.5 4-3.5s4 1.5 4 3.5" strokeOpacity="0.5" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-black text-[#0038A8] leading-none uppercase tracking-tighter italic">Livro agora</h1>
              <p className="text-[9px] text-slate-400 font-black tracking-[0.4em] mt-1 uppercase">SaaS Editorial Premium</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {(book || draft) && (
              <nav className="hidden lg:flex items-center gap-1 bg-slate-100/50 p-1 rounded-xl border border-slate-200/50">
                <button onClick={() => setView('wizard')} className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${view === 'wizard' ? 'bg-[#0038A8] text-white shadow-md' : 'text-slate-400 hover:text-[#0038A8]'}`}>Início</button>
                {draft && <button onClick={() => setView('preview')} className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${view === 'preview' ? 'bg-[#0038A8] text-white shadow-md' : 'text-slate-400 hover:text-[#0038A8]'}`}>Prévia</button>}
                {book && (
                  <>
                    <button onClick={() => setView('content')} className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${view === 'content' ? 'bg-[#0038A8] text-white shadow-md' : 'text-slate-400 hover:text-[#0038A8]'}`}>Miolo</button>
                    <button onClick={() => setView('cover')} className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${view === 'cover' ? 'bg-[#0038A8] text-white shadow-md' : 'text-slate-400 hover:text-[#0038A8]'}`}>Capa KDP</button>
                  </>
                )}
              </nav>
            )}
            
            <div className="flex items-center gap-3">
              <div className="h-8 w-px bg-[#0038A8]/10 mx-2"></div>
              <p className="text-[9px] text-[#0038A8] font-black uppercase tracking-widest italic animate-pulse">
                Editorial Online
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="py-12 relative min-h-[calc(100vh-5rem)]">
        {isGenerating ? (
          <div className="max-w-2xl mx-auto text-center mt-20 px-6 animate-in zoom-in duration-700">
            <div className="relative w-64 h-64 mx-auto mb-10">
              <div className="absolute inset-0 bg-[#0038A8]/5 rounded-full animate-ping duration-[3s]"></div>
              <div className="absolute inset-2 border-[4px] border-[#FFD700] border-t-transparent rounded-full animate-[spin_3s_linear_infinite]"></div>
              <div className="absolute inset-8 border-[4px] border-[#0038A8] border-b-transparent rounded-full animate-[spin_2s_linear_infinite_reverse]"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-5xl mb-2">📚</span>
                 <span className="text-[#0038A8] font-black text-2xl tracking-tighter">{Math.round(generationProgress)}%</span>
              </div>
            </div>
            <h2 className="text-3xl font-black text-[#0038A8] mb-3 uppercase tracking-tighter italic">Processamento Editorial</h2>
            <p className="text-slate-500 font-medium tracking-wide max-w-sm mx-auto">{currentAction}</p>
          </div>
        ) : (
          <div className="container mx-auto px-4">
            {view === 'wizard' && <BookWizard onGenerate={handleStartPreview} isGenerating={isGenerating} initialConfig={editingConfig} />}
            {view === 'preview' && draft && <DraftPreview draft={draft} onConfirm={handleGenerateFullBook} onBack={() => setView('wizard')} isGenerating={isGenerating} />}
            {book && view === 'content' && <BookPreview book={book} onDownload={downloadFile} onEdit={handleEdit} />}
            {book && view === 'cover' && <CoverPreview book={book} onDownload={downloadFile} />}
          </div>
        )}
      </main>

      <footer className="max-w-4xl mx-auto px-6 pb-12 text-center opacity-40">
        <p className="text-slate-600 text-[9px] font-black uppercase tracking-[0.5em] italic">
          Livro Agora © 2025 • High-End Editorial Software
        </p>
      </footer>
    </div>
  );
};

export default App;
