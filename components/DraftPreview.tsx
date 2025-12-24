
import React, { useState } from 'react';
import { BookDraft, BookCover } from '../types';
import { Button } from './Button';

interface DraftPreviewProps {
  draft: BookDraft;
  onConfirm: (selectedCover: BookCover) => void;
  onBack: () => void;
  isGenerating: boolean;
}

export const DraftPreview: React.FC<DraftPreviewProps> = ({ draft, onConfirm, onBack, isGenerating }) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  return (
    <div className="max-w-7xl mx-auto py-10 px-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="bg-[#131C2E] rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] overflow-hidden border border-white/5">
        <div className="bg-[#0038A8] p-10 text-white flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-left">
            <h2 className="text-4xl font-black uppercase tracking-tighter italic mb-2">Prévia Editorial</h2>
            <p className="text-blue-200 font-bold uppercase tracking-widest text-xs">Selecione uma das 4 capas e revise a estrutura</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" onClick={onBack} className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-[#0038A8]">
              Ajustar Configuração
            </Button>
            <Button 
              variant="gold" 
              onClick={() => onConfirm(draft.coverOptions[selectedIdx])} 
              isLoading={isGenerating} 
              className="shadow-xl"
            >
              CONFIRMAR E GERAR TEXTO
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Seleção de Capas */}
          <div className="lg:col-span-7 bg-[#0F172A] p-12 border-r border-white/5">
            <div className="text-center mb-8">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Escolha sua Identidade Visual</span>
              <h4 className="text-[#FFD700] font-black uppercase text-xl mt-2 italic">4 Variantes Literárias</h4>
            </div>
            
            <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
              {draft.coverOptions.map((cover, idx) => (
                <div 
                  key={idx}
                  onClick={() => setSelectedIdx(idx)}
                  className={`relative cursor-pointer transition-all duration-300 transform rounded-2xl overflow-hidden border-4 ${
                    selectedIdx === idx 
                      ? 'border-[#FFD700] scale-105 shadow-2xl z-10' 
                      : 'border-[#131C2E] hover:border-blue-900 opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-[3/4] bg-[#131C2E] relative">
                    <img src={cover.frontUrl} className="absolute inset-0 w-full h-full object-cover" alt={`Opção ${idx + 1}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <p className="text-[8px] font-black uppercase tracking-widest text-[#FFD700] mb-1">{draft.config.author}</p>
                      <h5 className="font-display text-[10px] font-black uppercase leading-tight line-clamp-2">{draft.config.title}</h5>
                    </div>
                    {selectedIdx === idx && (
                      <div className="absolute top-3 right-3 bg-[#FFD700] text-[#0038A8] w-8 h-8 rounded-full flex items-center justify-center font-black shadow-lg animate-bounce">
                        ✓
                      </div>
                    )}
                  </div>
                  <div className={`py-2 text-center text-[10px] font-black uppercase tracking-widest ${selectedIdx === idx ? 'bg-[#FFD700] text-[#0038A8]' : 'bg-[#1E293B] text-slate-400'}`}>
                    Estilo {idx + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sumário Estruturado */}
          <div className="lg:col-span-5 p-16 bg-[#131C2E]">
            <div className="flex items-center gap-4 mb-10">
               <div className="w-12 h-1 bg-[#0038A8]"></div>
               <h3 className="font-display text-3xl font-black text-[#FFD700] uppercase tracking-tighter">Sumário Estruturado</h3>
            </div>
            
            <div className="space-y-5 max-h-[500px] overflow-y-auto no-scrollbar pr-2">
              {draft.outline.map((title, idx) => (
                <div key={idx} className="flex items-center gap-5 group">
                   <span className="w-8 h-8 rounded-full border-2 border-slate-800 flex items-center justify-center text-slate-500 font-black text-xs group-hover:bg-[#0038A8] group-hover:text-[#FFD700] group-hover:border-[#0038A8] transition-all">
                     {idx + 1}
                   </span>
                   <div className="flex-1 border-b border-white/5 pb-2 group-hover:border-[#FFD700] transition-colors">
                     <p className="font-serif-book text-base text-slate-200 line-clamp-1">{title}</p>
                   </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-white/5 p-6 rounded-2xl border-2 border-white/5">
               <div className="flex items-center gap-4 mb-2">
                  <span className="text-xl">📊</span>
                  <p className="font-black text-blue-400 text-xs uppercase tracking-widest">Resumo de Produção</p>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">
                    Tom: <span className="font-black text-white">{draft.config.tone}</span>
                  </div>
                  <div className="text-slate-400 text-[10px] uppercase font-bold">
                    Extensão: <span className="font-black text-white">{draft.config.targetPages} págs</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
