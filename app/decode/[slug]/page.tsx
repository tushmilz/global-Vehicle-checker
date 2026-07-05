// app/decode/[slug]/page.tsx
import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { pseoDatabase } from "@/config/catalogData";
import { fetchLiveVinData, decodeLicensePlate } from "@/lib/vinAggregator"; // Updated Engine Imports
import PartsCatalog from "@/components/PartsCatalog";
import { ShieldCheck, WarningOctagon, ArrowSquareOut } from "@phosphor-icons/react/dist/ssr";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ plate?: string; region?: string; state?: string }>;
}

export async function generateStaticParams() {
  const routes: { slug: string }[] = [];
  Object.keys(pseoDatabase.wmi).forEach((wmiPrefix) => {
    const wmiObj = pseoDatabase.wmi[wmiPrefix];
    pseoDatabase.popularModels.forEach((modelObj) => {
      const pathSlug = `${wmiPrefix}-${wmiObj.make.toLowerCase().replace(/\s+/g, "")}-${modelObj.model.toLowerCase().replace(/\s+/g, "-")}-${wmiObj.country.toLowerCase().replace(/\s+/g, "-")}`;
      routes.push({ slug: pathSlug });
    });
  });
  return routes.slice(0, 100);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const parts = resolvedParams.slug.split("-");
  const prefix = parts[0].toLowerCase();
  const wmiObj = pseoDatabase.wmi[prefix];
  const targetMake = wmiObj ? wmiObj.make : "Global";
  const targetCountry = wmiObj ? wmiObj.country : "OEM";

  return {
    title: `${targetMake} VIN Decoder & OE Part Number History | VinShift`,
    description: `Lookup dynamic parts catalog breakdowns and factory engine build specifications for ${targetMake} series assets manufactured out of the ${targetCountry} market matrix.`,
  };
}

export default function DecodePage({ params, searchParams }: PageProps) {
  // 1. Resolve Promises to maintain compliance with Next.js async standards
  const resolvedParams = React.use(params);
  const resolvedSearch = React.use(searchParams);

  const parts = resolvedParams.slug.split("-");
  const prefix = parts[0].toUpperCase();

  let data = null;

  // 2. LIVE INTERCEPT LOGIC: Check for active inbound license plate queries
  if (resolvedSearch.plate && resolvedSearch.region) {
    data = React.use(
      decodeLicensePlate(
        resolvedSearch.plate,
        resolvedSearch.region, // "NA" or "EU"
        resolvedSearch.state || "" // US State (e.g., TX) or European Country Code (e.g., DE)
      )
    );
  } else {
    // 3. PROGRAMMATIC FALLBACK: Standard keyword browsing resolution path
    const lookupVin = `${prefix}TP8CF8H5123456`.substring(0, 17);
    data = React.use(fetchLiveVinData(lookupVin));
  }

  // Safely trigger 404 views if external APIs return no workable metadata fields
  if (!data) return notFound();

  // Map high-quality production stock photography URLs to match the factory brand
  let factoryImageUrl = "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1200"; // Default Sports Car
  if (data.make.toLowerCase().includes("bmw")) {
    factoryImageUrl = "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200";
  } else if (data.make.toLowerCase().includes("toyota")) {
    factoryImageUrl = "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=1200";
  } else if (data.make.toLowerCase().includes("honda")) {
    factoryImageUrl = "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200";
  }

  // Define custom affiliate and salvage verification endpoints
  const myAffiliateLink = `https://www.carfax.com/vehicle-history-reports/?vin=${data.vin}&affiliate=vinshift_2026`;
  const copartSalvageLink = `https://www.copart.com/lotSearchResults?freeForm=true&query=${data.vin}`;
  const auctionExportLink = `https://www.auctionexport.com/en/Inventory?keyword=${data.vin}`;

  return (
    <main className="max-w-7xl mx-auto p-4 sm:p-8 flex flex-col items-center">
      
      {/* Search Source Indicator Card */}
      {resolvedSearch.plate && (
        <div className="w-full max-w-6xl mb-6 bg-brand-500/10 border border-brand-500/30 px-5 py-3 rounded-xl flex items-center justify-between text-xs sm:text-sm">
          <span className="text-gray-300">
            Resolved Plate Entry: <strong className="font-mono text-white bg-dark-950 px-2 py-1 rounded border border-dark-800 ml-1">{resolvedSearch.plate}</strong>
          </span>
          <span className="text-brand-400 font-bold uppercase text-[11px] tracking-wider">
            {resolvedSearch.region === "NA" ? "North American" : "European Union"} ({resolvedSearch.state}) Registry Sync
          </span>
        </div>
      )}

      {/* Main Jumbotron Title Layout */}
      <div className="w-full max-w-4xl text-center mt-2 mb-8">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Decoded <span className="text-tealAccent">{data.year} {data.make} {data.model}</span> Specifications
        </h1>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Media Showcase & Verification Engines */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Factory Vehicle Image Frame */}
          <div className="bg-dark-900 border border-dark-800 rounded-2xl overflow-hidden shadow-xl group">
            <div className="relative h-56 sm:h-64 w-full bg-dark-950 flex items-center justify-center border-b border-dark-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={factoryImageUrl}
                alt={`${data.year} ${data.make} ${data.model} Factory Visual Layout`}
                className="object-cover h-full w-full opacity-90 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-dark-950/90 text-white font-mono text-[10px] font-bold px-2.5 py-1 rounded-md border border-dark-700 backdrop-blur">
                {resolvedSearch.plate ? "LIVE RECOGNITION DATABASE" : "OEM FACTORY ARCHIVE"}
              </div>
            </div>
            <div className="p-4 bg-dark-900 flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Chassis Profile Match</p>
                <h4 className="text-sm font-bold text-white">{data.make} Assembly Line Model</h4>
              </div>
              <span className="text-xs font-mono text-gray-400 bg-dark-950 px-2.5 py-1 rounded border border-dark-800">{data.body}</span>
            </div>
          </div>

          {/* Action Module: History and Salvage Verifications */}
          <div className="bg-dark-900 border border-dark-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white border-b border-dark-800 pb-3">Dynamic Shield Verification</h3>
            
            {/* BUTTON 1: Premium History Hub (Affiliate Channel) */}
            <div className="space-y-2">
              <a
                href={myAffiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/10 group"
              >
                <ShieldCheck size={18} weight="bold" />
                <span>See Vehicle History Report</span>
                <ArrowSquareOut size={14} className="opacity-60 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <p className="text-[10px] text-gray-500 text-center leading-normal px-2">
                Affiliate Track: <span className="text-gray-400 font-mono break-all">{myAffiliateLink}</span>
              </p>
            </div>

            <div className="border-t border-dark-800/60 my-2 pt-2" />

            {/* BUTTON 2 & 3: Cross-Check Salvage Database (Copart & AuctionExport Engines) */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold text-gray-400 flex items-center gap-1.5">
                <WarningOctagon size={15} className="text-amber-500" />
                Cross-Check Active Scrap & Salvage Status:
              </p>
              
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={copartSalvageLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 bg-dark-950 border border-dark-800 hover:border-brand-500 text-gray-200 hover:text-white font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Search Copart</span>
                  <ArrowSquareOut size={12} className="opacity-50" />
                </a>
                <a
                  href={auctionExportLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 bg-dark-950 border border-dark-800 hover:border-brand-500 text-gray-200 hover:text-white font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5"
                >
                  <span>AuctionExport</span>
                  <ArrowSquareOut size={12} className="opacity-50" />
                </a>
              </div>
              <p className="text-[10px] text-gray-600 text-center leading-relaxed">
                Queries pass the target asset sequence <span className="font-mono text-gray-400 bg-dark-950 px-1 py-0.5 rounded border border-dark-850">{data.vin}</span> directly onto salvage inventory tracking matrices.
              </p>
            </div>
          </div>

          {/* Technical Spec Ledger Summary Block */}
          <div className="bg-dark-900 border border-dark-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-bold text-white mb-4">Core Specifications</h2>
            <ul className="space-y-3 font-mono text-xs sm:text-sm text-gray-300">
              <li className="flex justify-between border-b border-dark-800 pb-2">
                <span className="text-gray-500 uppercase font-sans font-bold">VIN Serial:</span>
                <span className="text-white text-right break-all max-w-[180px] font-bold text-xs sm:text-sm">{data.vin}</span>
              </li>
              <li className="flex justify-between border-b border-dark-800 pb-2">
                <span className="text-gray-500 uppercase font-sans font-bold">Brand:</span>
                <span className="text-white font-bold">{data.make}</span>
              </li>
              <li className="flex justify-between border-b border-dark-800 pb-2">
                <span className="text-gray-500 uppercase font-sans font-bold">Model Line:</span>
                <span className="text-white">{data.model}</span>
              </li>
              <li className="flex justify-between border-b border-dark-800 pb-2">
                <span className="text-gray-500 uppercase font-sans font-bold">Engine Config:</span>
                <span className="text-tealAccent font-bold">{data.engine}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* RIGHT COLUMN: Interactive Exploded Parts Assembly Breakdown */}
        <div className="lg:col-span-7 w-full">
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
