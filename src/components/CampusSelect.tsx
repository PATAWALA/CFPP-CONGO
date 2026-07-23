"use client";
import { useState } from 'react';
import { MapPin, CheckCircle2 } from 'lucide-react';

export default function CampusSelect() {
  const [selectedCampus, setSelectedCampus] = useState<'songolo' | 'tie-tie'>('songolo');

  return (
    <section className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 sm:p-5 shadow-xl space-y-3">
      <div className="text-center">
        <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">Étape 1 sur 2</span>
        <h2 className="text-sm sm:text-base font-bold text-white">Sélectionnez votre centre d'étude</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setSelectedCampus('songolo')}
          className={`p-3.5 rounded-xl border text-left transition-all relative overflow-hidden ${
            selectedCampus === 'songolo'
              ? 'bg-amber-500/10 border-amber-500 text-white shadow-lg shadow-amber-500/10'
              : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
          }`}
        >
          {selectedCampus === 'songolo' && (
            <CheckCircle2 className="w-4 h-4 text-amber-400 absolute top-2 right-2" />
          )}
          <MapPin className={`w-4 h-4 mb-1.5 ${selectedCampus === 'songolo' ? 'text-amber-400' : 'text-slate-500'}`} />
          <div className="font-bold text-xs">Site de Songolo</div>
          <div className="text-[10px] text-slate-400">Pointe-Noire</div>
        </button>

        <button
          type="button"
          onClick={() => setSelectedCampus('tie-tie')}
          className={`p-3.5 rounded-xl border text-left transition-all relative overflow-hidden ${
            selectedCampus === 'tie-tie'
              ? 'bg-amber-500/10 border-amber-500 text-white shadow-lg shadow-amber-500/10'
              : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
          }`}
        >
          {selectedCampus === 'tie-tie' && (
            <CheckCircle2 className="w-4 h-4 text-amber-400 absolute top-2 right-2" />
          )}
          <MapPin className={`w-4 h-4 mb-1.5 ${selectedCampus === 'tie-tie' ? 'text-amber-400' : 'text-slate-500'}`} />
          <div className="font-bold text-xs">Site de Tié-Tié</div>
          <div className="text-[10px] text-slate-400">Pointe-Noire</div>
        </button>
      </div>
    </section>
  );
}