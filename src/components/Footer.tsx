import React from 'react';
import { MapPin, Phone, Mail, GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-12 pb-24 md:pb-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left pb-8 border-b border-slate-900">
        
        {/* Colonne 1 : Logo & Présentation */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-white font-black text-lg">
            <GraduationCap className="w-6 h-6 text-amber-400" />
            <span>CFPP CONGO</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Centre de Formation Professionnelle Polyvalente du Congo. L'excellence technique et l'insertion professionnelle garantie pour la jeunesse congolaise.
          </p>
        </div>

        {/* Colonne 2 : Nos Campus */}
        <div className="space-y-3">
          <h4 className="text-xs font-black uppercase tracking-wider text-amber-400">Implantations à Pointe-Noire</h4>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span><strong>Site de Songolo :</strong> Arrondissement 5 Mongo-Mpoukou, Pointe-Noire</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span><strong>Site de Tié-Tié :</strong> Arrondissement 3 Tié-Tié, Pointe-Noire</span>
            </li>
          </ul>
        </div>

        {/* Colonne 3 : Inscriptions 2026 */}
        <div className="space-y-3">
          <h4 className="text-xs font-black uppercase tracking-wider text-amber-400">Session 2026 - 2027</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Les pré-inscriptions sont en cours pour l'ensemble de nos filières (Santé, BTP, Industrie, Gestion & Numérique).
          </p>
          <div className="text-xs text-emerald-400 font-bold flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Secrétariat ouvert du Lundi au Samedi</span>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-6xl mx-auto pt-6 text-center text-xs text-slate-500 space-y-1">
        <p>© 2026 CFPP CONGO. Tous droits réservés.</p>
        <p className="text-[11px] text-slate-600">Démonstration stratégique de la page de capture conçue pour la Direction Générale du CFPP CONGO.</p>
      </div>
    </footer>
  );
}