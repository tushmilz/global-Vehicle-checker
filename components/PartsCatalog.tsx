// components/PartsCatalog.tsx
"use client";

import React, { useState } from "react";
import { ShoppingCart } from "@phosphor-icons/react";

interface PartItem {
  ref: string;
  name: string;
  number: string;
  msrp: string;
  price: string;
}

interface DiagramCategory {
  title: string;
  path: string;
  parts: PartItem[];
  hotspots: { ref: string; cx: number; cy: number }[];
}

interface PartsCatalogProps {
  initialMake: string;
  model: string;
  year: number;
}

export default function PartsCatalog({ initialMake, model, year }: PartsCatalogProps) {
  const [activeCat, setActiveCat] = useState<"shortBlock" | "cylinderHead" | "hvac">("hvac");
  const [highlightedPart, setHighlightedPart] = useState<string | null>(null);

  const makeLower = initialMake.toLowerCase();
  const modelLower = model.toLowerCase().replace(/[^a-z0-9]+/g, "");

  // Dynamically resolve dealer platforms based on the vehicle make
  let targetDomain = "www.partsvoice.com";
  if (makeLower.includes("lexus")) {
    targetDomain = "www.lexusdirectparts.com";
  } else if (makeLower.includes("toyota")) {
    targetDomain = "www.toyotapartsdeal.com";
  } else if (makeLower.includes("bmw")) {
    targetDomain = "www.bmwoemparts.com";
  }

  const catalogData: Record<"shortBlock" | "cylinderHead" | "hvac", DiagramCategory> = {
    shortBlock: {
      title: "Engine Short Block Assembly",
      path: "engine--engine-parts",
      parts: [
        { ref: "1", name: "Engine Short Block Assembly", number: "11400-50580", msrp: "$4,250.00", price: "$3,812.45" },
        { ref: "2", name: "Crankshaft OE Journal Bearings", number: "11701-38020", msrp: "$85.00", price: "$68.20" },
        { ref: "3", name: "Piston Pin Snap Ring Guide Assembly", number: "13101-38030", msrp: "$182.00", price: "$144.10" }
      ],
      hotspots: [
        { ref: "1", cx: 200, cy: 100 },
        { ref: "2", cx: 160, cy: 180 },
        { ref: "3", cx: 100, cy: 220 }
      ]
    },
    cylinderHead: {
      title: "Cylinder Head Components & Valvetrain",
      path: "engine--cylinder-head",
      parts: [
        { ref: "1", name: "Cylinder Head Gasket (Right Side)", number: "11115-38040", msrp: "$145.00", price: "$112.50" },
        { ref: "2", name: "Engine Valve Guide Spec Pin", number: "11122-31020", msrp: "$32.00", price: "$24.15" },
        { ref: "3", name: "Cylinder Head Core Bolt Assembly", number: "90910-02640", msrp: "$12.50", price: "$9.90" }
      ],
      hotspots: [
        { ref: "1", cx: 220, cy: 120 },
        { ref: "2", cx: 130, cy: 160 },
        { ref: "3", cx: 170, cy: 210 }
      ]
    },
    hvac: {
      title: "HVAC Condenser & Cooling Fan Assembly",
      path: "hvac--condenser-fan",
      parts: [
        { ref: "1", name: "HVAC Condenser Assembly Core", number: "88460-60440", msrp: "$680.00", price: "$512.20" },
        { ref: "2", name: "Radiator & Condenser Cooling Fan Motor", number: "16363-38010", msrp: "$210.00", price: "$164.50" },
        { ref: "3", name: "A/C Condenser Fan Blade Unit", number: "16361-38020", msrp: "$95.00", price: "$74.10" }
      ],
      hotspots: [
        { ref: "1", cx: 80, cy: 120 },
        { ref: "2", cx: 160, cy: 160 },
        { ref: "3", cx: 240, cy: 160 }
      ]
    }
  };

  const currentData = catalogData[activeCat];

  return (
    <div className="bg-dark-900 border border-dark-800 rounded-3xl p-6 shadow-xl space-y-6 w-full">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-dark-800 pb-4">
        {(Object.keys(catalogData) as Array<keyof typeof catalogData>).map((cat) => (
          <button
            key={cat}
            onClick={() => { setActiveCat(cat); setHighlightedPart(null); }}
            className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
              activeCat === cat 
                ? "bg-brand-600 border-brand-500 text-white shadow-lg" 
                : "bg-dark-950 border-dark-800 text-gray-400 hover:text-white"
            }`}
          >
            {cat === "hvac" ? "HVAC Condenser Fan" : cat === "shortBlock" ? "Short Block" : "Cylinder Head"}
          </button>
        ))}
      </div>

      <h3 className="text-base font-bold text-white font-mono tracking-tight">{currentData.title}</h3>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive SVG Diagram Block */}
        <div className="lg:col-span-5 bg-dark-950 border border-dark-800 rounded-2xl p-4 flex items-center justify-center relative min-h-[280px]">
          <svg width="100%" height="280" viewBox="0 0 320 280" className="text-dark-700">
            {activeCat === "hvac" ? (
              <g stroke="currentColor" strokeWidth="2" fill="none" className="opacity-30">
                <rect x="50" y="60" width="220" height="160" rx="4" strokeDasharray="4 4" />
                <circle cx="160" cy="140" r="50" className="stroke-tealAccent/40" />
                <line x1="160" y1="90" x2="160" y2="190" />
                <line x1="110" y1="140" x2="210" y2="140" />
              </g>
            ) : (
              <g stroke="currentColor" strokeWidth="2" fill="none" className="opacity-30">
                <rect x="70" y="50" width="180" height="180" rx="8" />
                <circle cx="160" cy="140" r="35" className="stroke-brand-500/40" />
              </g>
            )}

            {currentData.hotspots.map((spot) => (
              <g 
                key={spot.ref} 
                className="cursor-pointer"
                onClick={() => setHighlightedPart(spot.ref)}
              >
                <circle
                  cx={spot.cx}
                  cy={spot.cy}
                  r="14"
                  className={`transition-all ${
                    highlightedPart === spot.ref 
                      ? "fill-brand-600 stroke-brand-400 font-bold scale-110" 
                      : "fill-dark-900 stroke-gray-600 hover:stroke-brand-500"
                  }`}
                  strokeWidth="2"
                />
                <text
                  x={spot.cx}
                  y={spot.cy + 4}
                  textAnchor="middle"
                  className="fill-white font-mono text-xs font-bold pointer-events-none"
                >
                  {spot.ref}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Parts Table Matrix with Affiliate Redirection */}
        <div className="lg:col-span-7 overflow-x-auto w-full">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-dark-800 text-gray-500 uppercase font-bold text-[10px] tracking-wider">
                <th className="pb-3 pl-2 w-8 text-center">Ref</th>
                <th className="pb-3 px-3">Part Description / OEM Code</th>
                <th className="pb-3 px-3 text-right">Price</th>
                <th className="pb-3 pr-2 text-center w-20">Link</th>
              </tr>
            </thead>
            <tbody>
              {currentData.parts.map((part) => {
                const isSelected = highlightedPart === part.ref;
                
                // Construct the destination URL layout matching your requirements exactly
                const affiliateUrl = `https://${targetDomain}/v-${year}-${makeLower}-${modelLower}--base--5-7l-v8-gas/${currentData.path}?affiliate=vinshift&part=${part.number}`;
                
                return (
                  <tr
                    key={part.ref}
                    onClick={() => setHighlightedPart(part.ref)}
                    className={`border-b border-dark-850/60 transition-colors cursor-pointer ${
                      isSelected ? "bg-brand-500/10 border-brand-500/20" : "hover:bg-dark-950/45"
                    }`}
                  >
                    <td className="py-4 pl-2 font-mono font-bold text-center text-gray-500">{part.ref}</td>
                    <td className="py-4 px-3">
                      <p className="font-bold text-white leading-tight">{part.name}</p>
                      <p className="font-mono text-[11px] text-tealAccent mt-0.5">{part.number}</p>
                    </td>
                    <td className="py-4 px-3 text-right font-mono">
                      <span className="text-xs text-gray-500 line-through block">{part.msrp}</span>
                      <span className="text-sm font-bold text-white block">{part.price}</span>
                    </td>
                    <td className="py-4 pr-2 text-center">
                      <a
                        href={affiliateUrl}
                        target="_blank"
                        rel="noopener sponsored"
                        onClick={(e) => e.stopPropagation()}
                        className="h-8 px-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1 shadow-md shadow-brand-500/10"
                      >
                        <ShoppingCart size={13} />
                        <span>Buy</span>
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
