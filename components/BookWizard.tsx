
import React, { useState, useRef } from 'react';
import { BookConfig, WritingTone, BookFormat, ProjectType } from '../types';
import { Button } from './Button';

interface BookWizardProps {
  onGenerate: (config: BookConfig) => void;
  isGenerating: boolean;
  initialConfig?: BookConfig;
}

export const BookWizard: React.FC<BookWizardProps> = ({ onGenerate, isGenerating, initialConfig }) => {
  const [step, setStep] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [config, setConfig] = useState<BookConfig>(initialConfig || {
    title: '',
    subtitle: '',
    author: '',
    theme: '',
    audience: '',
    tone: WritingTone.FORMAL,
    format: BookFormat.PHYSICAL,
    projectType: ProjectType.NEW,
    chaptersCount: 5,
    targetPages: 30,
    language: 'Português'
  });

  const nextStep = () => {
    if (step === 1 && config.projectType === ProjectType.NEW && (!config.title.trim() || !config.author.trim())) return;
    if (step === 1 && config.projectType === ProjectType.FILE_CORRECTION && !config.sourceFile) return;
    if (step === 2 && (!config.theme.trim() || !config.audience.trim())) return;
    setStep(s => s + 1);
  };
  
  const prevStep = () => setStep(s => s - 1);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setConfig(prev => ({ 
      ...prev, 
      [name]: name === 'chaptersCount' || name === 'targetPages' ? parseInt(value) || 0 : value 
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setConfig(prev => ({ ...prev, sourceFile: file, title: file.name.replace(/\.(pdf|docx|doc)$/i, '') }));
    }
  };

  const setFormat = (format: BookFormat) => setConfig(prev => ({ ...prev, format }));
  const setProjectType = (projectType: ProjectType) => setConfig(prev => ({ ...prev, projectType }));

  const tones = Object.values(WritingTone);

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div className="bg-[#131C2E] rounded-[3rem] p-8 md:p-16 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] border border-white/5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#0038A8]/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        
        {/* Progress Bar */}
        <div className="flex justify-between items-center mb-16 relative z-10">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex flex-col items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all duration-500 border-2 ${step >= s ? 'bg-[#0038A8] text-[#FFD700] border-[#FFD700] scale-110 shadow-lg shadow-blue-900/40' : 'bg-slate-800 text-slate-500 border-transparent opacity-50'}`}>
                {s}
              </div>
              <span className={`text-[9px] uppercase font-black tracking-widest ${step >= s ? 'text-[#FFD700]' : 'text-slate-600'}`}>Etapa {s}</span>
            </div>
          ))}
          <div className="absolute top-6 left-12 right-12 h-0.5 bg-slate-800 -z-10">
            <div className="h-full bg-[#FFD700] transition-all duration-700 shadow-[0_0_10px_rgba(255,215,0,0.5)]" style={{ width: `${(step - 1) * 50}%` }}></div>
          </div>
        </div>

        <div className="relative z-10 animate-in fade-in slide-in-from-right-4 duration-500">
          {step === 1 && (
            <div className="space-y-10">
              <div className="text-center">
                <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Definição do Projeto</h2>
                <p className="text-slate-500 mt-2 font-medium">Inicie uma nova obra ou aprimore um manuscrito existente.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setProjectType(ProjectType.NEW)}
                  className={`p-6 rounded-[2rem] border-2 transition-all duration-500 text-left relative overflow-hidden group ${config.projectType === ProjectType.NEW ? 'border-[#FFD700] bg-[#0038A8]/20 shadow-xl' : 'border-white/5 bg-white/5 hover:bg-white/10'}`}
                >
                  <span className="text-3xl mb-4 block">✨</span>
                  <p className="font-black text-white text-xs uppercase tracking-widest mb-1">Criação do Zero</p>
                  <p className="text-[10px] text-slate-500 font-medium">IA gera toda a estrutura narrativa</p>
                </button>
                <button 
                  onClick={() => setProjectType(ProjectType.FILE_CORRECTION)}
                  className={`p-6 rounded-[2rem] border-2 transition-all duration-500 text-left relative overflow-hidden group ${config.projectType === ProjectType.FILE_CORRECTION ? 'border-[#FFD700] bg-[#0038A8]/20 shadow-xl' : 'border-white/5 bg-white/5 hover:bg-white/10'}`}
                >
                  <span className="text-3xl mb-4 block">🛠️</span>
                  <p className="font-black text-white text-xs uppercase tracking-widest mb-1">Ajuste de Original</p>
                  <p className="text-[10px] text-slate-500 font-medium">Corrigimos e diagramamos seu PDF/Word</p>
                </button>
              </div>

              {config.projectType === ProjectType.NEW ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#FFD700] uppercase tracking-[0.3em]">Título da Obra</label>
                    <input name="title" value={config.title} onChange={handleChange} placeholder="Ex: O Código da Prosperidade" className="w-full bg-black/40 border-2 border-white/5 rounded-2xl p-4 text-white placeholder-slate-700 focus:border-[#FFD700] outline-none transition-all font-serif-book italic" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#FFD700] uppercase tracking-[0.3em]">Nome do Autor</label>
                    <input name="author" value={config.author} onChange={handleChange} placeholder="Seu nome ou pseudônimo" className="w-full bg-black/40 border-2 border-white/5 rounded-2xl p-4 text-white placeholder-slate-700 focus:border-[#FFD700] outline-none transition-all" />
                  </div>
                </div>
              ) : (
                <div className="p-10 border-2 border-dashed border-white/10 rounded-[2.5rem] bg-black/20 text-center hover:border-[#FFD700]/50 transition-all cursor-pointer group" onClick={() => fileInputRef.current?.click()}>
                   <input type="file" ref={fileInputRef} className="hidden" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
                   <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">📄</div>
                   <p className="text-white font-black uppercase tracking-widest text-sm mb-2">
                     {config.sourceFile ? config.sourceFile.name : 'Selecione seu Manuscrito'}
                   </p>
                   <p className="text-slate-500 text-xs italic">Formatos aceitos: PDF, DOCX, DOC</p>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-10">
              <div className="text-center">
                <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Ficha Literária</h2>
                <p className="text-slate-500 mt-2 font-medium">Forneça os detalhes que guiarão a inteligência criativa.</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-[#FFD700] uppercase tracking-[0.3em]">Conceito & Tema Central</label>
                  <textarea name="theme" value={config.theme} onChange={handleChange} rows={4} placeholder="Sobre o que é o livro? Qual a mensagem principal?" className="w-full bg-black/40 border-2 border-white/5 rounded-[2rem] p-6 text-white placeholder-slate-700 focus:border-[#FFD700] outline-none transition-all font-serif-book italic resize-none" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#FFD700] uppercase tracking-[0.3em]">Público-Alvo</label>
                    <input name="audience" value={config.audience} onChange={handleChange} placeholder="Ex: Jovens Empreendedores" className="w-full bg-black/40 border-2 border-white/5 rounded-2xl p-4 text-white focus:border-[#FFD700] outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#FFD700] uppercase tracking-[0.3em]">Voz Editorial (Tom)</label>
                    <select name="tone" value={config.tone} onChange={handleChange} className="w-full bg-black/40 border-2 border-white/5 rounded-2xl p-4 text-white focus:border-[#FFD700] outline-none appearance-none">
                      {tones.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-10">
              <div className="text-center">
                <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Formatação & Metas</h2>
                <p className="text-slate-500 mt-2 font-medium">Ajuste os parâmetros físicos e de diagramação da obra.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setFormat(BookFormat.PHYSICAL)}
                  className={`p-6 rounded-[2rem] border-2 transition-all duration-500 text-left relative overflow-hidden group ${config.format === BookFormat.PHYSICAL ? 'border-[#FFD700] bg-[#0038A8]/20 shadow-xl' : 'border-white/5 bg-white/5 hover:bg-white/10'}`}
                >
                  <span className="text-3xl mb-4 block">📚</span>
                  <p className="font-black text-white text-xs uppercase tracking-widest mb-1">Livro Físico</p>
                  <p className="text-[10px] text-slate-500 font-medium">Gabarito KDP 14x21cm</p>
                </button>
                <button 
                  onClick={() => setFormat(BookFormat.EBOOK)}
                  className={`p-6 rounded-[2rem] border-2 transition-all duration-500 text-left relative overflow-hidden group ${config.format === BookFormat.EBOOK ? 'border-[#FFD700] bg-[#0038A8]/20 shadow-xl' : 'border-white/5 bg-white/5 hover:bg-white/10'}`}
                >
                  <span className="text-3xl mb-4 block">📱</span>
                  <p className="font-black text-white text-xs uppercase tracking-widest mb-1">E-book Digital</p>
                  <p className="text-[10px] text-slate-500 font-medium">Otimizado para Kindle/ePub</p>
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-[#FFD700] uppercase tracking-[0.3em]">Qtd Capítulos</label>
                  <input type="number" name="chaptersCount" value={config.chaptersCount} onChange={handleChange} className="w-full bg-black/40 border-2 border-white/5 rounded-2xl p-4 text-white focus:border-[#FFD700] outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-[#FFD700] uppercase tracking-[0.3em]">Meta Páginas</label>
                  <input type="number" name="targetPages" value={config.targetPages} onChange={handleChange} className="w-full bg-black/40 border-2 border-white/5 rounded-2xl p-4 text-white focus:border-[#FFD700] outline-none" />
                </div>
                <div className="space-y-2 col-span-2 md:col-span-1">
                  <label className="text-[10px] font-black text-[#FFD700] uppercase tracking-[0.3em]">Idioma</label>
                  <input name="language" value={config.language} onChange={handleChange} className="w-full bg-black/40 border-2 border-white/5 rounded-2xl p-4 text-white focus:border-[#FFD700] outline-none" />
                </div>
              </div>
            </div>
          )}

          <div className="mt-16 flex items-center justify-between gap-6 pt-10 border-t border-white/5">
            {step > 1 && (
              <Button variant="outline" onClick={prevStep} className="px-10 h-14 border-white/10 hover:border-white text-white">
                Retornar
              </Button>
            )}
            <div className="flex-1"></div>
            {step < 3 ? (
              <Button variant="primary" onClick={nextStep} className="px-12 h-14 shadow-[#0038A8]/20">
                Próxima Etapa <span className="ml-2">→</span>
              </Button>
            ) : (
              <Button 
                variant="gold" 
                onClick={() => onGenerate(config)} 
                isLoading={isGenerating} 
                className="px-16 h-14"
              >
                PRODUZIR OBRA PREMIUM
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
