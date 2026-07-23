import React from 'react';
import { ArrowRight, Flame } from 'lucide-react';

export default function StickyNavigation() {
  const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/votre-lien-groupe-cfpp";

  return (
    <>
      {/* BARRE FIXE HAUT DE PAGE (DESKTOP) */}
      <header className="hidden md:block fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-amber-500/30 px-8 py-3 shadow-2xl">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <p className="text-sm font-bold text-white">
              CFPP CONGO <span className="text-slate-400 font-normal">(Songolo & Tié-Tié)</span> • <span className="text-amber-400 font-bold">Inscriptions Rentrée 2026</span>
            </p>
          </div>

          <a
            href={WHATSAPP_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-black px-6 py-2.5 rounded-xl text-xs sm:text-sm transition shadow-lg shadow-emerald-500/20 active:scale-95 flex items-center gap-2"
          >
            <span>Rejoindre Le Groupe WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* BARRE FIXE BAS DE PAGE MAGNÉTIQUE (MOBILE) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 border-t border-amber-500/40 p-3 backdrop-blur-lg shadow-2xl">
        <a
          href={WHATSAPP_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-black py-3.5 px-4 rounded-xl text-center flex items-center justify-center gap-2 text-sm shadow-xl shadow-emerald-500/30 transition active:scale-95"
        >
          <Flame className="w-4 h-4 animate-bounce" />
          <span>Intégrer Le Groupe WhatsApp Gratuit</span>
        </a>
      </div>
    </>
  );
}