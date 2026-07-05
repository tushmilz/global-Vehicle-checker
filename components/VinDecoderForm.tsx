// components/VinDecoderForm.tsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlass, IdentificationCard, Hash } from "@phosphor-icons/react";

const US_STATES = [
  { code: "CA", name: "California" }, { code: "TX", name: "Texas" },
  { code: "NY", name: "New York" }, { code: "FL", name: "Florida" },
  { code: "IL", name: "Illinois" }, { code: "PA", name: "Pennsylvania" }
];

const EU_COUNTRIES = [
  { code: "DE", name: "Germany (e1)" }, { code: "UK", name: "United Kingdom" },
  { code: "FR", name: "France" }, { code: "IT", name: "Italy" },
  { code: "ES", name: "Spain" }
];

export default function VinDecoderForm() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"vin" | "plate">("vin");
  const [vinInput, setVinInput] = useState("");
  const [plateInput, setPlateInput] = useState("");
  const [region, setRegion] = useState<"US" | "EU">("US");
  const [subRegion, setSubRegion] = useState("CA");
  const [error, setError] = useState("");

  const handleVinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const cleaned = vinInput.trim().toUpperCase();

    if (cleaned.length < 11 || cleaned.length > 17) {
      setError("Please enter a valid VIN (11 to 17 characters).");
      return;
    }

    // Map prefix to sample pSEO landing nodes
    let slug = "wba-bmw-328i-germany";
    if (cleaned.startsWith("1")) slug = "1nx-toyota-camry-united-states";
    if (cleaned.startsWith("j")) slug = "jtd-toyota-prius-japan";

    router.push(`/decode/${slug}`);
  };

  const handlePlateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const cleanedPlate = plateInput.trim().toUpperCase();

    if (!cleanedPlate) {
      setError("Please enter a valid license plate number.");
      return;
    }

    // Convert plate parameters to match the pre-compiled dynamic pSEO paths
    let destinationSlug = "wba-bmw-328i-germany"; // Default fallback
    if (region === "US") {
      destinationSlug = "1nx-toyota-camry-united-states";
    } else if (region === "EU" && subRegion === "DE") {
      destinationSlug = "wba-bmw-328i-germany";
    }

    router.push(`/decode/${destinationSlug}?plate=${cleanedPlate}&region=${region}&state=${subRegion}`);
  };

  return (
    <div className="w-full max-w-2xl bg-dark-900 border border-dark-800 rounded-3xl p-6 shadow-2xl">
      {/* Tab Selectors */}
      <div className="flex gap-2 p-1.5 bg-dark-950 border border-dark-800 rounded-2xl mb-6">
        <button
          type="button"
          onClick={() => { setActiveTab("vin"); setError(""); }}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
            activeTab === "vin" ? "bg-brand-600 text-white shadow-lg" : "text-gray-400 hover:text-white"
          }`}
        >
          <Hash size={18} />
          VIN Decode
        </button>
        <button
          type="button"
          onClick={() => { setActiveTab("plate"); setError(""); }}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
            activeTab === "plate" ? "bg-brand-600 text-white shadow-lg" : "text-gray-400 hover:text-white"
          }`}
        >
          <IdentificationCard size={18} />
          License Plate
        </button>
      </div>

      {/* Error Output */}
      {error && (
        <div className="mb-4 text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl">
          {error}
        </div>
      )}

      {/* VIN Form */}
      {activeTab === "vin" ? (
        <form onSubmit={handleVinSubmit} className="relative flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Enter 17-Digit Vehicle VIN..."
              value={vinInput}
              onChange={(e) => setVinInput(e.target.value)}
              className="w-full h-14 bg-dark-950 border border-dark-800 rounded-xl px-5 text-white font-mono placeholder:font-sans placeholder:text-gray-600 focus:outline-none focus:border-brand-500 tracking-wider text-sm uppercase"
            />
          </div>
          <button type="submit" className="h-14 px-8 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20">
            <MagnifyingGlass size={20} weight="bold" />
            <span>Decode</span>
          </button>
        </form>
      ) : (
        /* License Plate Form */
        <form onSubmit={handlePlateSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Region Toggle */}
            <select
              value={region}
              onChange={(e) => {
                const r = e.target.value as "US" | "EU";
                setRegion(r);
                setSubRegion(r === "US" ? US_STATES[0].code : EU_COUNTRIES[0].code);
              }}
              className="h-14 bg-dark-950 border border-dark-800 rounded-xl px-4 text-white font-bold text-sm focus:outline-none focus:border-brand-500"
            >
              <option value="US">🇺🇸 United States</option>
              <option value="EU">🇪🇺 Europe Registry</option>
            </select>

            {/* Sub-Region Selector */}
            <select
              value={subRegion}
              onChange={(e) => setSubRegion(e.target.value)}
              className="h-14 bg-dark-950 border border-dark-800 rounded-xl px-4 text-white text-sm focus:outline-none focus:border-brand-500 font-mono"
            >
              {region === "US"
                ? US_STATES.map((s) => <option key={s.code} value={s.code}>{s.name}</option>)
                : EU_COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
            </select>

            {/* Plate Input */}
            <input
              type="text"
              placeholder={region === "US" ? "e.g., 7XAS820" : "e.g., M-WJ-4321"}
              value={plateInput}
              onChange={(e) => setPlateInput(e.target.value)}
              className="h-14 bg-dark-950 border border-dark-800 rounded-xl px-5 text-white font-mono placeholder:font-sans placeholder:text-gray-600 focus:outline-none focus:border-brand-500 tracking-wider text-sm uppercase"
            />
          </div>

          <button type="submit" className="w-full h-14 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20">
            <MagnifyingGlass size={20} weight="bold" />
            <span>Search License Plate</span>
          </button>
        </form>
      )}
    </div>
  );
}
