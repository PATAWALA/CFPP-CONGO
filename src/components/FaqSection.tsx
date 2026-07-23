import React from 'react';
import { HelpCircle, MessageSquare } from 'lucide-react';

export default function FaqSection() {
  const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/votre-lien-groupe-cfpp";

  return (
    <section className="py-10 max-w-5xl mx-auto px-4 space-y-8">
      
      {/* En-tête de section */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
          <HelpCircle className="w-4 h-4" />
          <span>Foire Aux Questions</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">Toutes vos Réponses Avant l'Inscription</h2>
      </div>

      {/* Bloc FAQ Aéré */}
      <div className="space-y-4">
        
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2 shadow-lg">
          <h3 className="text-base sm:text-lg font-bold text-amber-400 flex items-center gap-2">
            <span>❓</span> Quels sont les diplômes requis pour intégrer le CFPP ?
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed pl-7">
            Le CFPP CONGO propose des cursus adaptés à tous les profils. Nous accueillons les candidats avec ou sans le Baccalauréat, selon la filière technique ou professionnelle choisie.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2 shadow-lg">
          <h3 className="text-base sm:text-lg font-bold text-amber-400 flex items-center gap-2">
            <span>❓</span> La pré-inscription en ligne me garantit-elle une place ?
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed pl-7">
            Absolument. Intégrer notre groupe WhatsApp ou remplir le formulaire bloque votre priorité de candidature. Le secrétariat vous contactera ensuite sous 24h pour valider la constitution de votre dossier physique.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2 shadow-lg">
          <h3 className="text-base sm:text-lg font-bold text-amber-400 flex items-center gap-2">
            <span>❓</span> Où sont situés les deux campus de Pointe-Noire ?
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed pl-7">
            Le CFPP dispose de deux implantations stratégiques dotées d'ateliers équipés : le <strong>Site de Songolo</strong> et le <strong>Site de Tié-Tié</strong>. Vous pouvez choisir le campus le plus proche de chez vous lors de votre pré-inscription.
          </p>
        </div>

      </div>

      {/* Bloc de Conversion WhatsApp Final dans la FAQ */}
      <div className="bg-gradient-to-r from-emerald-950/60 to-slate-900 border border-emerald-500/40 p-6 sm:p-8 rounded-3xl text-center space-y-4 shadow-2xl">
        <h3 className="text-lg sm:text-2xl font-black text-white">Vous avez une question spécifique sur une filière ?</h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Ne restez pas dans le doute. Rejoignez le groupe d'information WhatsApp et échangez directement avec les conseillers d'orientation du CFPP CONGO.
        </p>
        <a
          href={WHATSAPP_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-3.5 rounded-xl text-sm transition shadow-lg shadow-emerald-500/20 active:scale-95"
        >
          <MessageSquare className="w-4 h-4 fill-slate-950" />
          <span>Discuter avec un Conseiller sur WhatsApp</span>
        </a>
      </div>

    </section>
  );
}