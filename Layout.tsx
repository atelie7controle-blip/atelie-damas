
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  isAdmin?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, title, isAdmin }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#fffafb]">
      <header className={`py-6 px-4 ${isAdmin ? 'bg-rose-600' : 'bg-rose-400'} text-white shadow-md sticky top-0 z-50`}>
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className={`font-serif font-bold italic ${isAdmin ? 'text-rose-600' : 'text-rose-400'}`}>AD</span>
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold tracking-tight">Ateliê das Damas</h1>
              <p className="text-[8px] uppercase tracking-widest opacity-80">Beleza & Auto Cuidado</p>
            </div>
          </div>
          {title && <span className="text-xs font-bold bg-white/20 px-4 py-1.5 rounded-full uppercase tracking-wider">{title}</span>}
        </div>
      </header>
      <main className="flex-1 w-full max-w-4xl mx-auto p-4 pb-24">
        {children}
      </main>
      <footer className="py-6 text-center text-rose-300 text-[10px] uppercase tracking-widest">
        &copy; 2024 Ateliê das Damas - Simples & Elegante
      </footer>
    </div>
  );
};
