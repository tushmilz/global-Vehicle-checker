// app/vin/[vin]/page.tsx
import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchLiveVinData } from "@/lib/vinAggregator";
import PartsCatalog from "@/components/PartsCatalog";
import { ShieldCheck, WarningOctagon, ArrowSquareOut, Activity } from "@phosphor-icons/react/dist/ssr";

interface PageProps {
  params: Promise<{ vin: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolved = await params;
  const data = await fetchLiveVinData(resolved.vin);
  
  if (!data) return { title: "Invalid VIN Configuration | VinShift" };

  return {
    title: `Live Decoded: ${data.year} ${data.make} ${data.model} Specs & Parts`,
    description: `Dynamic component inventory specifications, pricing matrices, and history checks for asset sequence ${data.vin}.`,
  };
}

export default async function LiveVinPage({ params }: PageProps) {
  const resolved = await params;
  
  // Direct dynamic query directly to the live automotive database network
  const data = await fetchLiveVinData(resolved.vin);

  // If the API cannot decode the sequence, throw a clean 404 page
  if (!data) return notFound();

  // Set up custom context images dynamically
  let factoryImageUrl = "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1200"; 
  if (data.make.toLowerCase().includes("toyota")) {
    factoryImageUrl = "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=1200";
  } else if (data.make.toLowerCase().includes("bmw")) {
    factoryImageUrl = "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200";
  }

  const myAffiliateLink = `https://www.carfax.com/vehicle-history-reports/?vin=${data.vin}&affiliate=vinshift_2026`;

  return (
    <main className="max-w-7xl mx-auto p-4 sm:p-8 flex flex-col items-center">
      
      {/* Live Sync Status Banner */}
      <div className="w-full max-w-6xl mb-6 bg-emerald-500/10 border border-emerald-500/30 px-5 py-3 rounded-xl flex items-center gap-2 text-xs sm:text-sm text-emerald-400">
        <Activity size={16} className="animate-pulse" />
        <span>Live Real-Time Query Resolved Successfully via Public Registry Network</span>
      </div>

      <div className="w-full max-w-4xl text-center mt-2 mb-8">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Live Analysis: <span className="text-tealAccent">{data.year} {data.make} {data.model}</span>
        </h1>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Data Metrics */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-dark-900 border border-dark-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="relative h-56 w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={factoryImageUrl} alt="Asset Visual Layout" className="object-cover h-full w-full" />
            </div>
          </div>

          {/* Action Module */}
          <div className="bg-dark-900 border border-dark-800 rounded-2xl p-6 space-y-4">
            <a
              href={myAffiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg"
            >
              <ShieldCheck size={18} weight="bold" />
              <span>Verify History Report</span>
              <ArrowSquareOut size={14} />
            </a>
          </div>

          {/* Technical Specs Ledger */}
          <div className="bg-dark-900 border border-dark-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-bold text-white mb-4">Registry Metrics</h2>
            <ul className="space-y-3 font-mono text-xs sm:text-sm text-gray-300">
              <li className="flex justify-between border-b border-dark-800 pb-2">
                <span className="text-gray-500 uppercase font-sans font-bold">Raw VIN Sequence:</span>
                <span className="text-white text-right break-all max-w-[200px] font-bold">{data.vin}</span>
              </li>
              <li className="flex justify-between border-b border-dark-800 pb-2">
                <span className="text-gray-500 uppercase font-sans font-bold">Brand Manufacturer:</span>
                <span className="text-white font-bold">{data.make}</span>
              </li>
              <li className="flex justify-between border-b border-dark-800 pb-2">
                <span className="text-gray-500 uppercase font-sans font-bold">Model Tier:</span>
                <span className="text-white">{data.model}</span>
              </li>
              <li className="flex justify-between border-b border-dark-800 pb-2">
                <span className="text-gray-500 uppercase font-sans font-bold">Engine Details:</span>
                <span className="text-tealAccent font-bold">{data.engine}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Parts Distribution Matrix */}
        <div className="lg:col-span-7 w-full">
          {/* Passes live, genuine metadata properties into the engine block component */}
          <PartsCatalog
            initialMake={data.make} 
            model={data.model} 
            year={data.year} 
          />
        </div>

      </div>
    </main>
  );
}
