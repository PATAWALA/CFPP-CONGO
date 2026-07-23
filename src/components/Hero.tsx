import React from 'react';
import { ArrowRight, Flame, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/votre-lien-groupe-cfpp"; // Lien du groupe WhatsApp

  return (
    <section className="relative pt-24 md:pt-32 pb-12 px-4 sm:px-6 max-w-6xl mx-auto text-left md:text-center space-y-6">
      
      {/* Badge Urgence Émotionnel */}
      <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-red-500/20 border border-amber-500/40 px-4 py-2 rounded-full backdrop-blur-md">
        <Flame className="w-4 h-4 text-amber-400 animate-bounce" />
        <span className="text-amber-300 text-xs sm:text-sm font-black uppercase tracking-wider">
          Rentrée 2026-2027 : Les Inscriptions Battent leur Plein
        </span>
      </div>

      {/* Titre choc orienté résultat & émotions */}
      <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-tight tracking-tight max-w-5xl mx-auto">
        Ne Laissez Pas Votre Avenir au Hasard : Obtenez un <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent">Métier Qui Paye En 2026</span>
      </h1>

      {/* Sous-titre captivant */}
      <p className="text-slate-300 text-base sm:text-xl leading-relaxed max-w-3xl mx-auto font-medium">
        Rejoignez le groupe WhatsApp officiel des candidats du <strong className="text-white font-bold">CFPP CONGO (Songolo & Tié-Tié)</strong>. Recevez les programmes de formation, le calendrier des rentrées et réservez votre place avant la clôture des sessions.
      </p>

      {/* CTA Ultra Accessible en plein milieu */}
      <div className="pt-4 max-w-md md:mx-auto space-y-3">
        <a 
          href={WHATSAPP_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-black px-8 py-4 rounded-2xl text-base sm:text-lg transition shadow-2xl shadow-emerald-500/30 active:scale-95 w-full text-center"
        >
          <span>🚀 Rejoindre Le Groupe WhatsApp Officiel</span>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </a>

        <div className="flex items-center justify-start md:justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Accès 100% Gratuit • Information Instantanée</span>
        </div>
      </div>

      {/* Arguments chocs en 3 colonnes larges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-slate-800 max-w-5xl mx-auto text-left">
        <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800/80">
          <div className="flex items-center gap-2 text-amber-400 font-bold mb-1">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Diplômes Homologués</span>
          </div>
          <p className="text-xs text-slate-300 leading-normal">
            Formations certifiantes reconnues par l'État pour intégrer directement le marché du travail.
          </p>
        </div>

        <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800/80">
          <div className="flex items-center gap-2 text-amber-400 font-bold mb-1">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>2 Campus à Pointe-Noire</span>
          </div>
          <p className="text-xs text-slate-300 leading-normal">
            Ateliers pratiques de pointe installés sur nos sites de <strong>Songolo</strong> et <strong>Tié-Tié</strong>.
          </p>
        </div>

        <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800/80">
          <div className="flex items-center gap-2 text-amber-400 font-bold mb-1">
            <Users className="w-4 h-4 shrink-0" />
            <span>Communauté Active</span>
          </div>
          <p className="text-xs text-slate-300 leading-normal">
            Posez toutes vos questions en direct aux chargés d'admission sur WhatsApp.
          </p>
        </div>
      </div>

    </section>
  );
}