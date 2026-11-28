'use client';

import React, { useState } from 'react';
import {
  PhoneCall,
  Activity,
  Train,
  Calendar,
  Send,
  MapPin,
  Clock,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';

export default function DistrictSidebar() {
  const [tipSubmitted, setTipSubmitted] = useState(false);
  const [tipMessage, setTipMessage] = useState('');
  const [tipBarangay, setTipBarangay] = useState('Novaliches Proper');

  const handleTipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tipMessage.trim()) return;
    setTipSubmitted(true);
    setTimeout(() => {
      setTipSubmitted(false);
      setTipMessage('');
    }, 4000);
  };

  return (
    <aside className="space-y-6">
      {/* Tullahan River & Flood Watch Widget */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-600" />
            <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900">
              Tullahan River Sensor Watch
            </h3>
          </div>
          <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
            NORMAL LEVEL
          </span>
        </div>

        <div className="mt-3 space-y-2.5 text-xs font-sans">
          <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            <div>
              <p className="font-bold text-slate-800">San Bartolome Sensor</p>
              <p className="text-[10px] text-slate-500">Quirino Hwy Bridge</p>
            </div>
            <div className="text-right">
              <span className="font-mono font-bold text-emerald-700">11.4m</span>
              <p className="text-[10px] text-slate-400">Safe threshold</p>
            </div>
          </div>

          <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            <div>
              <p className="font-bold text-slate-800">Gulod - Bagbag Estero</p>
              <p className="text-[10px] text-slate-500">Villareal Weir Gauge</p>
            </div>
            <div className="text-right">
              <span className="font-mono font-bold text-emerald-700">9.8m</span>
              <p className="text-[10px] text-slate-400">Normal flow</p>
            </div>
          </div>
        </div>
        <p className="text-[10px] text-slate-400 mt-2 text-center">
          Source: QCDRRMC Novaliches Telemetry Monitoring Unit
        </p>
      </div>

      {/* MRT-7 & Quirino Hwy Traffic Pulse */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Train className="w-4 h-4 text-qc-blue" />
          <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900">
            MRT-7 & Traffic Pulse
          </h3>
        </div>

        <div className="mt-3 space-y-2 text-xs">
          <div className="border-l-2 border-emerald-500 pl-2.5 py-1">
            <p className="font-bold text-slate-800 text-[11px]">Fairview / Belfast Ave Corridor</p>
            <p className="text-[11px] text-slate-600">Moderate flow toward Commonwealth; UV Express active.</p>
          </div>
          <div className="border-l-2 border-amber-500 pl-2.5 py-1">
            <p className="font-bold text-slate-800 text-[11px]">Quirino Hwy / Jordan Plains (Nov. Proper)</p>
            <p className="text-[11px] text-slate-600">Heavy volume around market area; traffic enforcers on site.</p>
          </div>
          <div className="border-l-2 border-emerald-500 pl-2.5 py-1">
            <p className="font-bold text-slate-800 text-[11px]">Regalado Ave & Greater Lagro</p>
            <p className="text-[11px] text-slate-600">Normal flow; MRT station civil works within curb line.</p>
          </div>
        </div>
      </div>

      {/* QC District 5 Directory & Hotlines */}
      <div className="bg-qc-blue-dark text-white rounded-xl p-4 shadow-md">
        <div className="flex items-center gap-2 pb-2.5 border-b border-slate-700">
          <PhoneCall className="w-4 h-4 text-qc-gold" />
          <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-qc-gold">
            District 5 Directory
          </h3>
        </div>

        <ul className="mt-3 space-y-2.5 text-xs">
          <li className="flex justify-between items-start gap-2">
            <div>
              <p className="font-bold text-slate-100">QC Emergency Hotline</p>
              <p className="text-[10px] text-slate-400">Police, Rescue, Ambulance</p>
            </div>
            <span className="font-mono font-bold bg-qc-gold text-slate-950 px-2 py-0.5 rounded text-[11px]">
              122
            </span>
          </li>
          <li className="flex justify-between items-start gap-2">
            <div>
              <p className="font-bold text-slate-100">Novaliches District Center</p>
              <p className="text-[10px] text-slate-400">Mini-City Hall (Jordan Plains)</p>
            </div>
            <span className="font-mono text-[11px] text-slate-300">
              (02) 8936-3184
            </span>
          </li>
          <li className="flex justify-between items-start gap-2">
            <div>
              <p className="font-bold text-slate-100">Novaliches District Hospital</p>
              <p className="text-[10px] text-slate-400">Quirino Hwy, San Bartolome</p>
            </div>
            <span className="font-mono text-[11px] text-slate-300">
              (02) 8938-0911
            </span>
          </li>
          <li className="flex justify-between items-start gap-2">
            <div>
              <p className="font-bold text-slate-100">PNP Police Station 4</p>
              <p className="text-[10px] text-slate-400">Novaliches Proper</p>
            </div>
            <span className="font-mono text-[11px] text-slate-300">
              (02) 8936-4357
            </span>
          </li>
          <li className="flex justify-between items-start gap-2">
            <div>
              <p className="font-bold text-slate-100">BFP Novaliches Fire Station</p>
              <p className="text-[10px] text-slate-400">Emergency Dispatch</p>
            </div>
            <span className="font-mono text-[11px] text-slate-300">
              (02) 8936-1606
            </span>
          </li>
        </ul>
      </div>

      {/* Community Calendar / Barangay Assemblies */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Calendar className="w-4 h-4 text-qc-blue" />
          <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900">
            Barangay Community Calendar
          </h3>
        </div>

        <div className="mt-3 space-y-3 text-xs">
          <div className="flex gap-2.5 items-start">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-qc-blue flex flex-col items-center justify-center flex-shrink-0 font-bold">
              <span className="text-[10px] uppercase leading-none">NOV</span>
              <span className="text-sm leading-tight">30</span>
            </div>
            <div>
              <p className="font-bold text-slate-800">Bonifacio Day Anti-Rabies Vaccination</p>
              <p className="text-[11px] text-slate-500">Brgy. Greater Lagro Covered Court &bull; 8:00 AM</p>
            </div>
          </div>

          <div className="flex gap-2.5 items-start">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex flex-col items-center justify-center flex-shrink-0 font-bold">
              <span className="text-[10px] uppercase leading-none">DEC</span>
              <span className="text-sm leading-tight">04</span>
            </div>
            <div>
              <p className="font-bold text-slate-800">District 5 Senior Citizens Wellness Assembly</p>
              <p className="text-[11px] text-slate-500">Fairview Terraces Activity Hall &bull; 9:00 AM</p>
            </div>
          </div>

          <div className="flex gap-2.5 items-start">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex flex-col items-center justify-center flex-shrink-0 font-bold">
              <span className="text-[10px] uppercase leading-none">DEC</span>
              <span className="text-sm leading-tight">08</span>
            </div>
            <div>
              <p className="font-bold text-slate-800">Feast of the Immaculate Conception Town Fiesta</p>
              <p className="text-[11px] text-slate-500">Novaliches Proper Parish Grounds &bull; All Day</p>
            </div>
          </div>
        </div>
      </div>

      {/* Citizen News Tip Line */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-300 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Send className="w-4 h-4 text-qc-blue" />
          <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900">
            Citizen News Tip Box
          </h3>
        </div>
        <p className="text-xs text-slate-600 mb-3">
          May balita, sumbong, o kaganapan sa inyong barangay sa District 5? Ipadala sa editorial desk:
        </p>

        {tipSubmitted ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg p-3 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Salamat! Ang inyong ulat ay naipadala sa QC D5 News Desk para sa beripikasyon.</span>
          </div>
        ) : (
          <form onSubmit={handleTipSubmit} className="space-y-2">
            <select
              value={tipBarangay}
              onChange={(e) => setTipBarangay(e.target.value)}
              className="w-full text-xs p-2 rounded border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-qc-blue"
            >
              <option>Novaliches Proper</option>
              <option>Fairview</option>
              <option>Greater Lagro</option>
              <option>San Bartolome</option>
              <option>Gulod</option>
              <option>Bagbag</option>
              <option>Kaligayahan</option>
              <option>North Fairview</option>
              <option>Santa Monica</option>
              <option>Other D5 Barangay</option>
            </select>

            <textarea
              rows={3}
              value={tipMessage}
              onChange={(e) => setTipMessage(e.target.value)}
              placeholder="Ilarawan ang balita o insidente (lokasyon, petsa, detalye)..."
              className="w-full text-xs p-2 rounded border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-qc-blue"
              required
            />

            <button
              type="submit"
              className="w-full py-1.5 px-3 bg-qc-blue text-white rounded text-xs font-semibold hover:bg-qc-blue-light transition shadow-xs"
            >
              Ipadala ang Balita / Tip
            </button>
          </form>
        )}
      </div>
    </aside>
  );
}
