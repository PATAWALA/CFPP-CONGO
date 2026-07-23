"use client";

import React, { useState } from 'react';
import { GraduationCap, ArrowRight, ShieldCheck, MessageSquare } from 'lucide-react';

export default function FormSection() {
  const [fullname, setFullname] = useState('');
  const [phone, setPhone] = useState('');
  const [filiere, setFiliere] = useState('');
  const [campus, setCampus] = useState('Songolo');

  const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/votre-lien-groupe-cfpp";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirection directe vers le groupe WhatsApp
    window.open(WHATSAPP_GROUP_URL, '_blank');
  };

  return (
    <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl max-w-4xl mx-auto my-8">
      
      <div className="text-center space-y-2 mb-6">
        <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
          Passer à l'action
        </span>
        <h2 className="text-xl md:text-3xl font-black text-white">
          Inscrivez-vous directement au Groupe d'Admission
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Complétez le mini-formulaire pour rejoindre les futurs étudiants du CFPP CONGO sur WhatsApp et réserver vos options de formation.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Nom & Prénom(s) *</label>
          <input
            type="text"
            required
            placeholder="Ex: Jean-Paul MAMPOUYA"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Téléphone WhatsApp *</label>
            <input
              type="tel"
              required
              placeholder="Ex: +242 06 000 0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Centre souhaité *</label>
            <select
              value={campus}
              onChange={(e) => setCampus(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition"
            >
              <option value="Songolo">Site de Songolo</option>
              <option value="Tié-Tié">Site de Tié-Tié</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Filière d'intérêt *</label>
          <select
            required
            value={filiere}
            onChange={(e) => setFiliere(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition"
          >
            <option value="">-- Sélectionnez une filière --</option>
            <option value="Santé & Paramédical">Santé & Paramédical (Infirmier, Biologie...)</option>
            <option value="Industrie, Pétrole & BTP">Industrie, Pétrole & BTP</option>
            <option value="Gestion, Comptabilité & Secrétariat">Gestion, Comptabilité & Secrétariat</option>
            <option value="Informatique & Réseaux Télécoms">Informatique & Réseaux Télécoms</option>
            <option value="Autre Formation Qualification">Autre formation qualifiante</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-black py-4 px-6 rounded-2xl text-base sm:text-lg transition flex items-center justify-center gap-3 shadow-xl shadow-emerald-500/25 active:scale-95 mt-4"
        >
          <MessageSquare className="w-5 h-5 fill-slate-950" />
          <span>Accéder Au Groupe WhatsApp Maintenant</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <p className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1.5 pt-1">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Redirection automatique et sécurisée vers le groupe d'information officiel.</span>
        </p>
      </form>
    </section>
  );
}