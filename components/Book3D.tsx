
import React, { useState } from 'react';
import { Book } from '../types';

interface Book3DProps {
  book: Book;
}

export const Book3D: React.FC<Book3DProps> = ({ book }) => {
  const [rotation, setRotation] = useState(0);

  if (!book.cover) return null;

  // Cálculo dinâmico da espessura da lombada (aproximadamente 1mm para cada 15-20 páginas)
  // Em pixels para o modelo 3D: 
  const spineWidthPx = Math.max(12, (book.config.targetPages / 100) * 25);
  const halfSpine = spineWidthPx / 2;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-12">
      {/* 3D Perspective Container */}
      <div className="perspective-container" style={{ perspective: '1500px' }}>
        <div 
          className="book-3d" 
          style={{ 
            width: '240px', 
            height: '360px', 
            position: 'relative', 
            transformStyle: 'preserve-3d',
            transform: `rotateY(${rotation}deg) rotateX(10deg)`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          {/* Front Cover */}
          <div 
            className="face front"
            style={{
              position: 'absolute',
              width: '240px',
              height: '360px',
              transform: `translateZ(${halfSpine}px)`,
              backgroundImage: `url(${book.cover.frontUrl})`,
              backgroundSize: 'cover',
              boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)',
              borderRadius: '2px 8px 8px 2px',
              overflow: 'hidden'
            }}
          >
            <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-[1px]"></div>
            <div className="relative h-full flex flex-col items-center justify-center text-center p-6 border-l border-white/20">
               <span className="text-[8px] font-black uppercase tracking-[0.4em] text-[#FFD700] mb-4">{book.config.author}</span>
               <h1 className="text-2xl font-black text-white uppercase tracking-tighter leading-tight mb-2 drop-shadow-xl">{book.config.title}</h1>
               <div className="w-8 h-0.5 bg-[#FFD700] mb-4"></div>
               <p className="text-[10px] text-white/80 font-medium italic line-clamp-2">{book.config.subtitle}</p>
            </div>
          </div>

          {/* Back Cover */}
          <div 
            className="face back"
            style={{
              position: 'absolute',
              width: '240px',
              height: '360px',
              transform: `rotateY(180deg) translateZ(${halfSpine}px)`,
              backgroundColor: '#131C2E',
              color: 'white',
              padding: '30px',
              borderRadius: '8px 2px 2px 8px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)'
            }}
          >
            <div className="w-8 h-1 bg-[#FFD700] mb-6"></div>
            <p className="text-[10px] text-slate-300 italic leading-relaxed text-justify flex-1 overflow-hidden">
              {book.cover.backText}
            </p>
            <div className="mt-4 flex justify-between items-end opacity-50">
              <div className="flex gap-0.5">
                {[...Array(15)].map((_, i) => <div key={i} className="w-0.5 h-6 bg-white"></div>)}
              </div>
              <span className="text-[6px] font-black tracking-widest uppercase">ISBN-LIVROAGORA</span>
            </div>
          </div>

          {/* Spine */}
          <div 
            className="face spine"
            style={{
              position: 'absolute',
              width: `${spineWidthPx}px`,
              height: '360px',
              left: `calc(120px - ${halfSpine}px)`,
              transform: 'rotateY(-90deg) translateZ(120px)',
              backgroundColor: '#0038A8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)',
              overflow: 'hidden'
            }}
          >
            <div className="rotate-90 flex items-center justify-center gap-6 whitespace-nowrap w-[320px]">
               <span className="text-[#FFD700] font-black tracking-[0.2em] text-[10px] uppercase truncate max-w-[180px]">{book.config.title}</span>
               <div className="w-1 h-1 rounded-full bg-white/20"></div>
               <span className="text-white/40 text-[7px] uppercase tracking-widest truncate max-w-[80px]">{book.config.author}</span>
            </div>
          </div>

          {/* Pages Edge (Right) */}
          <div 
            className="face right"
            style={{
              position: 'absolute',
              width: `${spineWidthPx - 2}px`,
              height: '356px',
              top: '2px',
              transform: `rotateY(90deg) translateZ(${240 - halfSpine}px)`,
              backgroundColor: '#f1f1f1',
              backgroundImage: 'linear-gradient(to right, #e0e0e0 1px, transparent 1px)',
              backgroundSize: '3px 100%'
            }}
          ></div>

          {/* Top Edge */}
          <div 
            className="face top"
            style={{
              position: 'absolute',
              width: '236px',
              height: `${spineWidthPx - 2}px`,
              left: '2px',
              transform: `rotateX(90deg) translateZ(${halfSpine - 2}px)`,
              backgroundColor: '#f1f1f1',
              backgroundImage: 'linear-gradient(to bottom, #e0e0e0 1px, transparent 1px)',
              backgroundSize: '100% 3px'
            }}
          ></div>

          {/* Bottom Edge */}
          <div 
            className="face bottom"
            style={{
              position: 'absolute',
              width: '236px',
              height: `${spineWidthPx - 2}px`,
              left: '2px',
              transform: `rotateX(-90deg) translateZ(${360 - halfSpine + 2}px)`,
              backgroundColor: '#f1f1f1',
              backgroundImage: 'linear-gradient(to bottom, #e0e0e0 1px, transparent 1px)',
              backgroundSize: '100% 3px'
            }}
          ></div>
        </div>
      </div>

      {/* Rotation Control */}
      <div className="mt-20 w-full max-w-md px-10">
        <div className="flex justify-between items-center mb-4">
           <div className="flex flex-col">
             <span className="text-[10px] font-black text-[#FFD700] uppercase tracking-widest">Maquete Editorial</span>
             <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest italic">Lombada de {(book.config.targetPages / 15).toFixed(1)}mm</span>
           </div>
           <span className="text-[10px] text-white font-black">{rotation}°</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="360" 
          value={rotation} 
          onChange={(e) => setRotation(parseInt(e.target.value))}
          className="w-full h-1.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-[#FFD700]"
        />
        <div className="flex justify-between mt-2 text-[8px] font-black text-slate-600 uppercase tracking-widest">
           <span>FRENTE</span>
           <span>VERSO</span>
           <span>360°</span>
        </div>
      </div>
    </div>
  );
};
