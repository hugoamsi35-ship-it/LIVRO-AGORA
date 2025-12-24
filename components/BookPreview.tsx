
import React, { useState, useMemo } from 'react';
import { Book } from '../types';
import { Button } from './Button';

interface BookPreviewProps {
  book: Book;
  onDownload: (format: string) => void;
  onEdit: () => void;
}

export const BookPreview: React.FC<BookPreviewProps> = ({ book, onDownload, onEdit }) => {
  const [currentPage, setCurrentPage] = useState(0);
  
  const BLANK_PAGES_COUNT = 3;
  const SUMMARY_PAGE = 3;
  const CHAPTERS_START_PAGE = 4;
  
  const totalPages = CHAPTERS_START_PAGE + (book.chapters.length * 2);

  const { currentChapter, relativeChapterPage, currentChapterIdx } = useMemo(() => {
    if (currentPage < CHAPTERS_START_PAGE) return { currentChapter: null, relativeChapterPage: 0, currentChapterIdx: -1 };
    
    const offset = currentPage - CHAPTERS_START_PAGE;
    const idx = Math.floor(offset / 2);
    const relPage = offset % 2;
    
    return {
      currentChapter: book.chapters[idx],
      relativeChapterPage: relPage,
      currentChapterIdx: idx
    };
  }, [currentPage, book.chapters]);

  const isDarkPage = currentChapter && relativeChapterPage === 1;

  const splitContent = (content: string) => {
    // Busca um ponto de quebra natural por parágrafo próximo à metade
    const mid = Math.floor(content.length * 0.42);
    const nextParagraph = content.indexOf('\n\n', mid);
    
    if (nextParagraph === -1) return [content, ""];
    return [content.slice(0, nextParagraph).trim(), content.slice(nextParagraph).trim()];
  };

  const [part1, part2] = currentChapter ? splitContent(currentChapter.content) : ["", ""];

  return (
    <div className="flex flex-col items-center max-w-7xl mx-auto py-10 px-6 animate-in fade-in duration-700 pb-40 relative">
      <div className="w-full flex flex-col items-center mb-10">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">{book.config.title}</h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">Layout Editorial Master (InDesign View)</p>
        </div>

        <div className={`w-full max-w-[14cm] aspect-[14/21] relative overflow-hidden flex flex-col p-[1.5cm] border border-white/5 ring-8 ring-black/40 rounded-sm transition-all duration-500 hover:shadow-[0_40px_100px_-15px_rgba(0,0,0,1)] 
          ${isDarkPage ? 'bg-[#0A0F1E] text-white' : 'bg-white text-slate-900'}`}>
          
          {currentPage < BLANK_PAGES_COUNT ? (
            <div className="flex flex-col h-full animate-in fade-in duration-1000 items-center justify-center opacity-20">
               <div className="w-32 h-px bg-slate-400 mb-8"></div>
               <p className="text-slate-500 font-serif italic text-xs text-center px-10">
                 Página de Respiro Editorial
               </p>
               <div className="mt-20 border-b border-slate-300 w-24"></div>
            </div>
          ) : currentPage === SUMMARY_PAGE ? (
            <div className="flex flex-col h-full animate-in fade-in duration-700">
              <div className="text-center mb-10">
                 <h1 className="font-display text-4xl font-black text-[#0038A8] uppercase tracking-widest border-b-2 border-[#0038A8] pb-2 inline-block">Sumário</h1>
              </div>
              <div className="space-y-6 flex-1 overflow-hidden">
                {book.chapters.map((ch, idx) => (
                  <div key={ch.id} className="flex justify-between items-end border-b border-slate-100 pb-1">
                    <span className="font-serif-book text-lg text-slate-800">
                      <span className="text-[#0038A8] font-bold mr-2">{idx + 1}.</span> {ch.title}
                    </span>
                    <span className="font-mono text-slate-400 font-bold text-sm">{(idx * 2) + 5}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : currentChapter ? (
            <div className="flex flex-col h-full overflow-hidden animate-in slide-in-from-right-4 duration-500">
               {relativeChapterPage === 0 ? (
                 <div className="flex flex-col h-full">
                    <div className="mb-8 flex flex-col items-center">
                       <p className="text-[#0038A8] font-black text-[9px] uppercase tracking-[0.4em] mb-4">Início de Capítulo</p>
                       <h2 className="font-display text-2xl font-black text-slate-900 leading-tight uppercase tracking-tighter text-center mb-8 px-4">
                         {currentChapter.title}
                       </h2>
                       {currentChapter.imageUrl && (
                         <div className="w-44 aspect-[3/4] rounded-sm overflow-hidden shadow-2xl ring-1 ring-black/5 mb-8">
                           <img src={currentChapter.imageUrl} alt={currentChapter.title} className="w-full h-full object-cover" />
                         </div>
                       )}
                    </div>
                    <div className="font-serif-book text-[0.9rem] leading-[1.8] text-slate-800 whitespace-pre-wrap text-justify flex-1 overflow-hidden first-letter:text-6xl first-letter:font-black first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#0038A8] first-letter:leading-[0.8] pr-2">
                      {part1}
                    </div>
                 </div>
               ) : (
                 <div className="flex flex-col h-full">
                    <div className="flex items-center gap-4 opacity-20 mb-8">
                       <div className="h-px flex-1 bg-white"></div>
                       <span className="text-white text-[7px] font-black tracking-widest uppercase">{currentChapter.title}</span>
                       <div className="h-px flex-1 bg-white"></div>
                    </div>
                    <div className="font-serif-book text-[0.9rem] leading-[1.8] text-white/90 whitespace-pre-wrap text-justify flex-1 overflow-hidden pr-2">
                      {part2}
                    </div>
                    <div className="mt-8 pt-6 border-t border-white/5 text-center opacity-40">
                       <p className="text-[#FFD700] text-[7px] font-black tracking-[0.5em] uppercase italic">Página de Fluxo Contínuo</p>
                    </div>
                 </div>
               )}
              
              <div className="mt-auto pt-8 flex justify-center items-center">
                <div className={`flex items-center gap-4 ${isDarkPage ? 'opacity-40' : 'opacity-20'}`}>
                  <div className={`w-8 h-px ${isDarkPage ? 'bg-white' : 'bg-slate-900'}`}></div>
                  <span className={`text-[10px] font-black tracking-[0.3em] ${isDarkPage ? 'text-white' : 'text-slate-900'}`}>{currentPage + 1}</span>
                  <div className={`w-8 h-px ${isDarkPage ? 'bg-white' : 'bg-slate-900'}`}></div>
                </div>
              </div>
            </div>
          ) : null}

          {!isDarkPage && <div className="absolute top-0 left-0 w-10 h-full bg-gradient-to-r from-black/[0.03] to-transparent pointer-events-none"></div>}
        </div>

        <div className="flex items-center gap-10 mt-12 bg-[#131C2E] px-8 py-3 rounded-full shadow-2xl border border-white/5">
          <button 
            onClick={() => setCurrentPage(p => Math.max(0, p - 1))} 
            disabled={currentPage === 0}
            className="w-10 h-10 rounded-xl flex items-center justify-center border-2 border-[#0038A8] text-[#FFD700] disabled:opacity-10 hover:bg-[#0038A8] hover:text-white transition-all font-black"
          >
            ←
          </button>
          <div className="text-center min-w-[120px]">
            <span className="text-[#FFD700] font-black text-sm tracking-widest uppercase">{currentPage + 1} / {totalPages}</span>
          </div>
          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))} 
            disabled={currentPage >= totalPages - 1}
            className="w-10 h-10 rounded-xl flex items-center justify-center border-2 border-[#0038A8] text-[#FFD700] disabled:opacity-10 hover:bg-[#0038A8] hover:text-white transition-all font-black"
          >
            →
          </button>
        </div>
      </div>

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-4xl px-6 z-50">
        <div className="bg-[#131C2E]/90 backdrop-blur-2xl border-2 border-white/5 rounded-full shadow-2xl p-3 flex items-center justify-between px-8">
          <div className="flex items-center gap-2">
            <Button variant="gold" className="h-10 px-6 rounded-full text-[10px]" onClick={onEdit}>
              ✏️ EDITAR ESTRUTURA
            </Button>
            <div className="h-4 w-px bg-white/10 mx-2"></div>
            <Button variant="outline" className="h-10 px-5 border-white/5 group rounded-full text-[10px]" onClick={() => onDownload('pdf')}>
              📄 PDF EXPORT
            </Button>
            <Button variant="outline" className="h-10 px-5 border-white/5 group rounded-full text-[10px]" onClick={() => onDownload('epub')}>
              📖 EPUB EXPORT
            </Button>
          </div>
          <div className="hidden md:block">
            <p className="text-[#FFD700] font-black text-[9px] uppercase tracking-widest italic">Miolo sem Interferências de IA</p>
          </div>
        </div>
      </div>
    </div>
  );
};
