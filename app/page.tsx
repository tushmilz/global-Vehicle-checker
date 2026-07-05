// app/page.tsx
import React from "react";
import Link from "next/link";
import VinDecoderForm from "@/components/VinDecoderForm";
import { pseoDatabase } from "@/config/catalogData";

export default function HomePage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-[75vh]">
      <div className="text-center max-w-4xl mb-10">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-none">
          Universal Vehicle Decoder
        </h1>
        <p className="text-gray-400 mt-4 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Instantly run deep structural scans across dynamic global vehicle histories and extract exploded manufacturing OEM assembly part codes.
        </p>
      </div>

      <VinDecoderForm />

      {/* COMPREHENSIVE REWRITE OF THE PROGRAMMATIC FOOTPRINT SITEMAP INDEX LINK MATRIX */}
      <div className="w-full max-w-5xl mt-16 border-t border-dark-800/80 pt-10">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-6 text-center">
          Supported Indexing Catalogs Matrix (pSEO Paths)
        </h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {Object.keys(pseoDatabase.wmi).map((prefix) => {
            const wmi = pseoDatabase.wmi[prefix];
            const defaultModel = pseoDatabase.popularModels[0].model.toLowerCase();
            const routePath = `${prefix}-${wmi.make.toLowerCase().replace(/\s+/g, "")}-${defaultModel}-${wmi.country.toLowerCase().replace(/\s+/g, "-")}`;
            
            return (
              <Link
                key={prefix}
                href={`/decode/${routePath}`}
                className="bg-dark-900 border border-dark-800 hover:border-brand-500/40 p-3 rounded-xl transition-all text-center group"
              >
                <span className="block text-white font-mono font-bold text-xs uppercase tracking-wide group-hover:text-brand-400">
                  {prefix.toUpperCase()} Catalog
                </span>
                <span className="block text-[11px] text-gray-500 mt-0.5">
                  {wmi.make} ({wmi.country})
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
