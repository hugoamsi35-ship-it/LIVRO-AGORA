
import React, { useState } from 'react';
import { Button } from './Button';
import { supabase } from '../lib/supabase';

interface LoginProps {
  onLogin: (user: any) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      if (isRegistering) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;
        alert("Cadastro realizado! Verifique seu e-mail para confirmação.");
        setIsRegistering(false);
      } else {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        if (data.user) {
          onLogin(data.user);
        }
      }
    } catch (err: any) {
      setError(err.message || "Erro inesperado na autenticação.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0A0F1E] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(0,56,168,0.15),_transparent_70%)]"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FFD700]/5 rounded-full blur-[100px]"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#0038A8]/10 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md relative animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="bg-[#131C2E] rounded-[3rem] p-10 md:p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] border border-white/5 backdrop-blur-xl">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-[#0038A8] rounded-2xl flex items-center justify-center text-[#FFD700] shadow-2xl mx-auto mb-6 border border-white/10 group hover:scale-110 transition-all duration-500">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
                <path d="M2 6s1.5-2 5-2 5 2 5 2v14s-1.5-2-5-2-5 2-5 2V6z" />
                <path d="M12 6s1.5-2 5-2 5 2 5 2v14s-1.5-2-5-2-5 2-5 2V6z" />
                <path d="M12 18v3" />
                <path d="M9 21h6" />
                <path d="M8 18c0-2 1.5-3.5 4-3.5s4 1.5 4 3.5" strokeOpacity="0.5" />
              </svg>
            </div>
            <h1 className="text-3xl font-black text-white uppercase tracking-tighter italic leading-none mb-2">
              {isRegistering ? 'Criar Acesso' : 'Livro agora'}
            </h1>
            <p className="text-[10px] text-slate-500 font-black tracking-[0.4em] uppercase">
              {isRegistering ? 'Junte-se ao Prelo Editorial' : 'Portal Editorial Premium'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-[10px] font-black uppercase tracking-widest text-center animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-[#FFD700] uppercase tracking-[0.3em] ml-2">Identidade (E-mail)</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemplo@editorial.com"
                className="w-full bg-black/40 border-2 border-white/5 rounded-2xl p-4 text-white placeholder-slate-700 focus:border-[#FFD700] outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-[#FFD700] uppercase tracking-[0.3em] ml-2">Assinatura Digital (Senha)</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black/40 border-2 border-white/5 rounded-2xl p-4 text-white placeholder-slate-700 focus:border-[#FFD700] outline-none transition-all"
              />
            </div>

            <div className="flex items-center justify-between px-2">
              {!isRegistering && (
                <>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-black/20 accent-[#0038A8]" />
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest group-hover:text-slate-300">Lembrar-me</span>
                  </label>
                  <a href="#" className="text-[10px] text-[#FFD700] font-bold uppercase tracking-widest hover:underline italic">Esqueci a senha</a>
                </>
              )}
            </div>

            <Button 
              type="submit" 
              variant="gold" 
              isLoading={isLoading}
              className="w-full h-14 mt-4 shadow-xl text-sm"
            >
              {isRegistering ? 'EFETUAR CADASTRO' : 'ACESSAR PRELO'}
            </Button>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="text-slate-500 text-[10px] font-medium uppercase tracking-widest">
              {isRegistering ? 'Já possui acesso?' : 'Não possui acesso?'} 
              <button 
                onClick={() => setIsRegistering(!isRegistering)}
                className="ml-2 text-white font-black hover:text-[#FFD700] transition-colors uppercase"
              >
                {isRegistering ? 'Voltar ao Login' : 'Solicitar Convite'}
              </button>
            </p>
          </div>
        </div>
        
        <p className="mt-8 text-center text-slate-600 text-[10px] font-black uppercase tracking-[0.5em] italic opacity-50">
          SaaS Editorial © 2025 • Powered by Supabase
        </p>
      </div>
    </div>
  );
};
