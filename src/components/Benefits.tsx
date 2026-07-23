import React from 'react';
import { Award, BookOpen, Users, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Benefits() {
  const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/votre-lien-groupe-cfpp";

  return (
    <section className="py-10 max-w-6xl mx-auto px-4 space-y-8">
      
      {/* Titre & Accroche Massive */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full inline-block">
          La Garantie CFPP CONGO
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
          Pourquoi Choisir le CFPP CONGO pour Votre Avenir ?
        </h2>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Une structure organisée, des équipements modernes à <strong className="text-white">Songolo & Tié-Tié</strong>, et des diplômes taillés sur-mesure pour le marché du travail congolais.
        </p>
      </div>

      {/* Cartes Spacieuses & Imposantes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Carte 1 */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition shadow-xl space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white">Diplômes Homologués & Reconnus</h3>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Toutes nos formations sont validées par les autorités compétences du Congo. Un diplôme du CFPP est une garantie solide aux yeux des recruteurs et entreprises de la place.
          </p>
        </div>

        {/* Carte 2 */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition shadow-xl space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white">80% de Pratique en Atelier</h3>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Pas seulement de la théorie. Nos sites de <strong>Songolo</strong> et <strong>Tié-Tié</strong> disposent d'ateliers techniques modernes pour vous manipuler et pratiquer dès le premier mois.
          </p>
        </div>

        {/* Carte 3 */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition shadow-xl space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white">Encadrement d'Experts & Pros</h3>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Vos formateurs sont des professionnels actifs du secteur privé et industriel. Vous apprenez les exigences réelles des entreprises de Pointe-Noire et Brazzaville.
          </p>
        </div>

        {/* Carte 4 */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition shadow-xl space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white">Accompagnement & Stage Garanti</h3>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Notre cellule d'insertion accompagne chaque étudiant dans la rédaction du CV, la préparation aux entretiens et l'obtention de stages académiques et professionnels.
          </p>
        </div>

      </div>

      {/* Rappel CTA sous la section */}
      <div className="text-center pt-4">
        <a
          href={WHATSAPP_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-bold text-sm sm:text-base underline underline-offset-4"
        >
          <span>Posez vos questions directement aux conseillers du CFPP sur WhatsApp</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

    </section>
  );
}