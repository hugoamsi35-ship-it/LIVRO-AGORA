
import React, { useState } from 'react';
import { Book, BookFormat } from '../types';
import { Button } from './Button';
import { Book3D } from './Book3D';

interface CoverPreviewProps {
  book: Book;
  onDownload: (type: string) => void;
}

export const CoverPreview: React.FC<CoverPreviewProps> = ({ book, onDownload }) => {
  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);
  const [activeMetric, setActiveMetric] = useState<string | null>(null);
  const [show3D, setShow3D] = useState(false);
  
  if (!book.cover) return null;

  const isEbook = book.config.format === BookFormat.EBOOK;
  const backCoverWidth = (140 / 286) * 100;
  const spineWidth = (6 / 286) * 100;
  const frontCoverWidth = (140 / 286) * 100;

  const downloadFormats = [
    { id: 'cover-pdf-print', label: 'PDF Impressão (CMYK)', sub: 'Padrão Gráfico', icon: '🖨️', desc: 'Ideal para KDP/Gráficas' },
    { id: 'cover-pdf-digital', label: 'PDF Digital (RGB)', sub: 'Web Ready', icon: '📱', desc: 'Ideal para Redes Sociais' },
    { id: 'cover-jpg-high', label: 'JPG Alta (300 DPI)', sub: 'UHD', icon: '🖼️', desc: 'Qualidade Máxima' },
    { id: 'cover-png-transp', label: 'PNG Transparente', sub: 'Sem Fundo', icon: '💎', desc: 'Para Montagens' },
    { id: 'cover-tiff', label: 'TIFF Profissional', sub: 'Lossless', icon: '🏗️', desc: 'Arquivamento Editorial' },
  ];

  const metrics = [
    { 
      id: 'gabarito',
      label: 'Formato Gabarito', 
      val: isEbook ? 'Full HD Responsive' : 'KDP 140x210x6mm', 
      icon: '📐',
      detail: 'Configuração exata de 14cm x 21cm com 6mm de lombada. Inclui sangria de 3mm em todas as bordas para evitar cortes indesejados na produção física.',
      technical: ['Corte: 140x210mm', 'Sangria: 3.175mm', 'Segurança: 6.35mm']
    },
    { 
      id: 'definicao',
      label: 'Definição Visual', 
      val: 'UHD Print Quality', 
      icon: '📸',
      detail: 'Resolução otimizada para 300 pixels por polegada (DPI). Garante que cada detalhe da arte, texturas e fontes permaneçam nítidos mesmo sob inspeção técnica.',
      technical: ['Pixels: 3307 x 4961', 'Resolução: 300 DPI', 'Interpolação: Bicúbica']
    },
    { 
      id: 'colorimetria',
      label: 'Colorimetria', 
      val: isEbook ? 'RGB Digital Master' : 'CMYK Press Ready', 
      icon: '🌈',
      detail: 'Perfil de cores Fogra39/Coated GRACoL para impressão ou sRGB para digital. Balanço de brancos e saturação ajustados para fidelidade visual absoluta.',
      technical: ['Perfil: CMYK U.S. Web Coated', 'Gamma: 2.2', 'Bit Depth: 16-bit']
    },
    { 
      id: 'seguranca',
      label: 'Segurança', 
      val: 'Gutter & Bleed Comp.', 
      icon: '🛡️',
      detail: 'Compensação automática de "Gutter" para a dobra da lombada. Margens internas generosas que impedem que o texto ou elementos vitais fiquem ocultos.',
      technical: ['Gutter: 6mm', 'Margens: Adobe Std.', 'Safe Zone: 100% Ok']
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-16 px-6 animate-in fade-in slide-in-from-bottom-12 duration-1000 pb-48 relative">
      <div className="text-center mb-16 space-y-4">
        <div className="flex justify-center items-center gap-3">
          <span className="bg-[#FFD700]/10 text-[#FFD700] text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] border border-[#FFD700]/20">
            {isEbook ? 'Layout Digital Otimizado' : 'Gabarito Técnico KDP Finalizado'}
          </span>
        </div>
        <h2 className="text-6xl md:text-7xl font-black text-white uppercase tracking-tighter italic leading-none">
          {show3D ? 'Maquete 3D' : 'Arte Final'}
        </h2>
        <p className="text-slate-400 font-medium text-xl max-w-2xl mx-auto leading-relaxed italic">
          {show3D ? 'Gire o exemplar físico para conferir o acabamento.' : 'Projeto gráfico pronto para envio imediato à gráfica.'}
        </p>
      </div>
      
      {show3D ? (
        <div className="relative h-[650px] flex items-center justify-center bg-black/40 rounded-[4rem] border-2 border-white/5 shadow-inner animate-in zoom-in duration-700 overflow-hidden">
           <div className="absolute top-10 left-10 flex items-center gap-3 bg-black/60 px-5 py-2.5 rounded-full border border-white/10 backdrop-blur-xl">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-white text-[9px] font-black tracking-widest uppercase">Editoria 3D Ativa</span>
           </div>
           <Book3D book={book} />
        </div>
      ) : (
        <div className="relative group max-w-5xl mx-auto">
          <div className="absolute -inset-10 bg-[#0038A8]/20 rounded-[5rem] blur-[100px] opacity-30 group-hover:opacity-50 transition-opacity duration-1000"></div>
          
          <div className="relative bg-[#0F172A] p-2 lg:p-4 shadow-[0_60px_120px_-30px_rgba(0,0,0,1)] rounded-[3.5rem] overflow-hidden border border-white/5">
            {!isEbook && (
              <div className="flex justify-between items-center px-10 py-4 bg-[#131C2E]/80 backdrop-blur-xl text-[9px] font-black text-slate-400 uppercase tracking-[0.4em] border-b border-white/5">
                <span>◄ Quarta Capa</span>
                <div className="flex items-center gap-4">
                  <span className="text-[#FFD700] italic">Lombada ({ (book.config.targetPages/15).toFixed(1) }mm)</span>
                </div>
                <span>Capa Principal ►</span>
              </div>
            )}

            <div 
              className={`relative overflow-hidden flex bg-[#131C2E] transition-all duration-1000 ease-out cursor-default mx-auto ${isEbook ? 'max-w-xl' : 'w-full'}`} 
              style={{ aspectRatio: isEbook ? '2 / 3' : '286 / 210' }}
            >
              {!isEbook && (
                <div style={{ width: `${backCoverWidth}%` }} className="h-full bg-[#131C2E] relative flex flex-col shrink-0">
                  <div className="relative z-10 flex flex-col h-full p-8 lg:p-12">
                    <div className="w-12 h-1 bg-[#FFD700] mb-8 shadow-lg rounded-full"></div>
                    <h3 className="font-display text-2xl font-black mb-4 text-[#FFD700] uppercase italic tracking-tighter">Sinopse</h3>
                    <div className="font-serif-book text-xs lg:text-sm text-slate-300 leading-relaxed text-justify mb-8 flex-1 italic overflow-hidden pr-2 custom-scrollbar">
                      {book.cover.backText}
                    </div>
                  </div>
                </div>
              )}

              {!isEbook && (
                <div style={{ width: `${spineWidth}%` }} className="h-full bg-[#0038A8] flex items-center justify-center relative shadow-[inset_0_0_80px_rgba(0,0,0,1)] z-20 shrink-0 overflow-hidden">
                   <div className="rotate-90 flex items-center justify-center gap-12 whitespace-nowrap min-w-[500px]">
                      <span className="text-[#FFD700] font-black tracking-[0.2em] text-xl uppercase font-display truncate max-w-[280px] drop-shadow-xl">{book.config.title}</span>
                      <div className="h-2 w-2 rounded-full bg-white/30"></div>
                      <span className="text-white/50 font-black text-[10px] uppercase tracking-[0.4em] truncate max-w-[120px]">{book.config.author}</span>
                   </div>
                </div>
              )}

              <div style={{ width: isEbook ? '100%' : `${frontCoverWidth}%` }} className="h-full relative overflow-hidden flex flex-col shrink-0" >
                <div className="absolute inset-0 z-0" style={{ backgroundImage: `url(${book.cover.frontUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                  <div className="absolute inset-0 bg-blue-950/60 backdrop-blur-[2px]"></div>
                </div>
                <div className="relative z-10 flex flex-col h-full p-8 lg:p-12 text-white text-center">
                   <div className="flex-1 flex flex-col justify-center items-center">
                    <h1 className="font-display font-black text-4xl lg:text-6xl uppercase tracking-tighter leading-none mb-6 drop-shadow-2xl">{book.config.title}</h1>
                    <div className="w-16 h-1 bg-[#FFD700] mb-6 shadow-lg"></div>
                    <p className="font-bold tracking-widest italic text-base drop-shadow-xl">{book.config.author}</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RIGHT VERTICAL VIEW DASHBOARD */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-6 z-50">
        <div className="bg-[#131C2E]/90 backdrop-blur-3xl border-2 border-[#FFD700]/20 rounded-full p-2 shadow-2xl flex flex-col items-center gap-4 py-8">
          <div className="rotate-90 origin-center whitespace-nowrap mb-6">
            <span className="text-[10px] font-black text-white uppercase tracking-[0.5em] italic flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
              Modo de Exibição
            </span>
          </div>
          <div className="w-full h-px bg-white/10 my-2"></div>
          <button 
            onClick={() => setShow3D(!show3D)}
            className={`w-16 h-16 rounded-full flex items-center justify-center text-xl shadow-xl transition-all duration-500 hover:scale-110 active:scale-95 group border-2 ${show3D ? 'bg-[#FFD700] text-[#0038A8] border-[#FFD700]' : 'bg-[#0038A8] text-white border-white/10'}`}
            title={show3D ? "Ver Planificado" : "Ver em 3D"}
          >
            <span>{show3D ? '👓' : '📦'}</span>
          </button>
          <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest text-center mt-2">{show3D ? '2D' : '3D'}</p>
        </div>
      </div>

      {/* FIXED BOTTOM COMMAND BAR */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-4xl px-6 z-50">
        <div className="bg-[#131C2E]/90 backdrop-blur-2xl border-2 border-white/5 rounded-full shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] p-3 flex items-center justify-between px-8 relative">
          
          <div className="flex items-center gap-4">
             <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em]">Exportar</span>
             <div className="h-4 w-px bg-white/10"></div>
          </div>

          <div className="flex items-center gap-3 flex-1 justify-center relative">
            <Button 
              variant="gold" 
              onClick={() => setDownloadMenuOpen(!downloadMenuOpen)}
              className="h-11 px-10 text-xs group shadow-2xl rounded-full"
            >
              <span className="mr-3">📥</span> BAIXAR CAPA MASTER
              <span className={`ml-4 transition-transform duration-500 inline-block ${downloadMenuOpen ? 'rotate-180' : ''}`}>▼</span>
            </Button>
            
            {downloadMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setDownloadMenuOpen(false)}></div>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 w-80 bg-[#131C2E] border-2 border-[#FFD700]/20 rounded-[2rem] shadow-[0_-20px_50px_rgba(0,0,0,0.8)] overflow-hidden z-50 animate-in slide-in-from-bottom-4 duration-500">
                  <div className="p-4 bg-[#0038A8] border-b border-white/10">
                    <p className="text-[10px] font-black text-white uppercase tracking-widest text-center">Formatos de Capa</p>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto no-scrollbar">
                    {downloadFormats.map((format) => (
                      <button
                        key={format.id}
                        onClick={() => {
                          onDownload(format.id);
                          setDownloadMenuOpen(false);
                        }}
                        className="w-full p-5 flex items-center gap-5 hover:bg-white/5 transition-all duration-300 text-left group border-b border-white/5 last:border-0"
                      >
                        <span className="text-2xl">{format.icon}</span>
                        <div className="flex-1">
                          <p className="text-white font-black text-[11px] uppercase tracking-tighter">{format.label}</p>
                          <p className="text-slate-500 text-[9px] uppercase font-bold group-hover:text-[#FFD700] transition-colors">{format.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <div className="h-4 w-px bg-white/10 mr-2"></div>
            <p className="text-[#FFD700] font-black text-[9px] uppercase tracking-widest italic">300 DPI - CMYK</p>
          </div>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {metrics.map((item, i) => (
          <div 
            key={i} 
            onClick={() => setActiveMetric(activeMetric === item.id ? null : item.id)}
            className={`bg-[#131C2E] p-10 rounded-[2.5rem] border transition-all duration-500 group relative overflow-hidden cursor-pointer ${activeMetric === item.id ? 'border-[#FFD700] shadow-[0_30px_70px_-15px_rgba(255,215,0,0.2)] scale-105' : 'border-white/5 hover:border-white/10 shadow-2xl'}`}
          >
             <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rounded-bl-[2.5rem]"></div>
             <div className="flex justify-between items-start mb-6">
                <div className="text-4xl group-hover:scale-110 transition-transform duration-500">{item.icon}</div>
                <span className="text-slate-600 text-[10px] uppercase font-black tracking-widest">{activeMetric === item.id ? '✕' : 'Info'}</span>
             </div>
             <p className="text-slate-500 font-black text-[10px] uppercase tracking-[0.3em] mb-2">{item.label}</p>
             <p className="text-white font-black text-lg tracking-tight leading-tight mb-4">{item.val}</p>
             {activeMetric === item.id && (
               <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <p className="text-[10px] text-slate-300 font-medium italic leading-relaxed mb-4">{item.detail}</p>
                  <div className="bg-black/30 p-4 rounded-xl space-y-2">
                    {item.technical.map((tech, idx) => (
                      <div key={idx} className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest">
                         <span className="text-slate-500">SPEC {idx + 1}</span>
                         <span className="text-[#FFD700]">{tech}</span>
                      </div>
                    ))}
                  </div>
               </div>
             )}
          </div>
        ))}
      </div>
    </div>
  );
};
