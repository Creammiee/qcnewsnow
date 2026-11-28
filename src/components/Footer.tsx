'use client';

import React from 'react';
import Link from 'next/link';
import { useNews } from '@/context/NewsContext';
import { D5_BARANGAYS } from '@/types/news';
import { Shield, Phone, MapPin, Building, Lock } from 'lucide-react';

export default function Footer() {
  const { setSelectedBarangay } = useNews();

  return (
    <footer className="bg-slate-950 text-slate-300 font-sans border-t-4 border-qc-gold">
      {/* Upper Footer: Branding & Summary */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-qc-blue flex items-center justify-center text-white border-2 border-qc-gold font-black text-sm">
                D5
              </div>
              <div>
                <h3 className="font-serif font-black text-lg text-white">QC NEWS NOW</h3>
                <p className="text-[10px] text-qc-gold uppercase tracking-wider font-bold">
                  Novaliches & Fairview Bureau
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Dedicated, independent hyper-local community reporting covering the 14 barangays of Quezon City 5th Congressional District. Delivering news on governance, traffic, safety, health, and local enterprises.
            </p>

            <div className="pt-2 text-xs text-slate-400">
              <p className="font-semibold text-slate-200">Bureau Action Desk:</p>
              <p>Novaliches District Center, Jordan Plains</p>
              <p>San Bartolome / Novaliches Proper, Quezon City</p>
            </div>
          </div>

          {/* Col 2: 14 Barangays of D5 */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-qc-gold" />
              14 District 5 Barangays
            </h4>
            <div className="grid grid-cols-2 gap-1.5 text-xs text-slate-400">
              {D5_BARANGAYS.map((b) => (
                <button
                  key={b}
                  onClick={() => {
                    setSelectedBarangay(b);
                    window.scrollTo({ top: 350, behavior: 'smooth' });
                  }}
                  className="text-left hover:text-qc-gold transition truncate"
                >
                  &bull; Brgy. {b}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: Emergency Contacts */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-red-500" />
              Quezon City Hotlines
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex justify-between items-center bg-slate-900 p-2 rounded border border-slate-800">
                <span>QC Unified Helpline</span>
                <span className="font-mono font-bold text-amber-400">122</span>
              </li>
              <li className="flex justify-between items-center bg-slate-900 p-2 rounded border border-slate-800">
                <span>PNP Police Station 4 (Novaliches)</span>
                <span className="font-mono text-slate-200">(02) 8936-4357</span>
              </li>
              <li className="flex justify-between items-center bg-slate-900 p-2 rounded border border-slate-800">
                <span>BFP Novaliches Fire Station</span>
                <span className="font-mono text-slate-200">(02) 8936-1606</span>
              </li>
              <li className="flex justify-between items-center bg-slate-900 p-2 rounded border border-slate-800">
                <span>Novaliches District Hospital</span>
                <span className="font-mono text-slate-200">(02) 8938-0911</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Editorial & Admin Access */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-qc-blue" />
              Editorial Integrity & Admin
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Articles and advisories comply with Philippine Press Institute community reporting standards. For press releases, public works advisories, and barangay notices:
            </p>
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 text-xs space-y-2">
              <p className="text-slate-300 font-medium">Editorial Staff Portal:</p>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-qc-blue text-white rounded text-xs font-semibold hover:bg-qc-blue-light transition w-full justify-center"
              >
                <Lock className="w-3.5 h-3.5 text-qc-gold" />
                <span>Access Admin / Post News</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="bg-black py-4 px-4 border-t border-slate-900 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>&copy; {new Date().getFullYear()} QC News Now &bull; 5th District of Quezon City, Philippines.</p>
          <p className="text-[11px] text-slate-600">
            Covering Fairview, Novaliches, Lagro, San Bartolome, Gulod, and surrounding barangays.
          </p>
        </div>
      </div>
    </footer>
  );
}
