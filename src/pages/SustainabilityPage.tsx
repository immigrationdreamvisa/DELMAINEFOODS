import React from 'react';
import { ArrowLeft, Recycle, CheckCircle2, ShieldCheck, HelpCircle, ArrowRight } from 'lucide-react';
import { PageId } from '../types';

interface SustainabilityPageProps {
  onNavigate: (page: PageId) => void;
}

export const SustainabilityPage: React.FC<SustainabilityPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* Header Banner */}
      <div className="bg-[#FAF6EE] rounded-2xl border border-[#E8DFC9] p-8 sm:p-14 text-center max-w-4xl mx-auto space-y-4">
        <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
          Packaging & Sourcing Stewardship
        </span>
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#252721]">
          Sustainability & Recycling at Delmaine
        </h1>
        <p className="text-sm sm:text-base text-[#524B3D] max-w-2xl mx-auto leading-relaxed">
          Better choices start with clear, accurate information. Discover how our packaging materials can be properly recycled in New Zealand and how we source responsibly across our supply chains.
        </p>
      </div>

      {/* Australasian Recycling Label (ARL) Detailed Guide */}
      <section className="space-y-8">
        <div>
          <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
            Disposal Guidance
          </span>
          <h2 className="font-editorial text-3xl font-bold text-[#252721] mt-1">
            Understanding the On-Pack ARL Symbols
          </h2>
          <p className="text-xs sm:text-sm text-[#736B5C] mt-2 max-w-2xl">
            We adopt the Australasian Recycling Label (ARL) to give New Zealand households clear, verified disposal instructions on every Delmaine product.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white p-6 rounded-xl border border-[#E8DFC9] flex flex-col justify-between shadow-2xs">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#596746]/10 text-[#596746] flex items-center justify-center font-bold mb-3">
                <Recycle className="w-5 h-5 text-[#596746]" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#596746]">
                100% Recyclable
              </span>
              <h3 className="font-editorial text-lg font-bold text-[#252721] mt-1">
                Fresh Pasta Trays & Tins
              </h3>
              <p className="text-xs text-[#524B3D] leading-relaxed mt-2">
                Our fresh pasta rigid trays and tinned tomato cans are made from curbside-recyclable materials. Simply rinse clean of food residue and place in your standard household recycling bin.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#F2ECE0] text-[11px] text-[#8C8271]">
              Rinse clean · Kerbside bin
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#E8DFC9] flex flex-col justify-between shadow-2xs">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#596746]/10 text-[#596746] flex items-center justify-center font-bold mb-3">
                <Recycle className="w-5 h-5 text-[#596746]" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#596746]">
                Infinitely Recyclable
              </span>
              <h3 className="font-editorial text-lg font-bold text-[#252721] mt-1">
                Glass Jars & Metal Lids
              </h3>
              <p className="text-xs text-[#524B3D] leading-relaxed mt-2">
                Our olive, pickle, and pesto jars are made from durable glass. Separate metal caps from glass containers before placing both in your curbside recycling collection.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#F2ECE0] text-[11px] text-[#8C8271]">
              Remove lid · Rinse jar · Kerbside
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#E8DFC9] flex flex-col justify-between shadow-2xs">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#B96C4C]/10 text-[#B96C4C] flex items-center justify-center font-bold mb-3">
                <Recycle className="w-5 h-5 text-[#B96C4C]" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B96C4C]">
                Store Drop-Off
              </span>
              <h3 className="font-editorial text-lg font-bold text-[#252721] mt-1">
                Soft Plastics & Film
              </h3>
              <p className="text-xs text-[#524B3D] leading-relaxed mt-2">
                Fresh pasta lidding films and flexible pouch wraps are collected via participating New Zealand Soft Plastic Recycling bins located at supermarkets.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#F2ECE0] text-[11px] text-[#8C8271]">
              Clean & dry · Supermarket drop-off
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#E8DFC9] flex flex-col justify-between shadow-2xs">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#596746]/10 text-[#596746] flex items-center justify-center font-bold mb-3">
                <Recycle className="w-5 h-5 text-[#596746]" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#596746]">
                FSC Certified
              </span>
              <h3 className="font-editorial text-lg font-bold text-[#252721] mt-1">
                Cardboard Cartons
              </h3>
              <p className="text-xs text-[#524B3D] leading-relaxed mt-2">
                All transport outer cartons and paperboard packaging are manufactured from responsibly managed forest sources and flatten easily for curbside cardboard collection.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#F2ECE0] text-[11px] text-[#8C8271]">
              Flatten carton · Kerbside paper
            </div>
          </div>

        </div>
      </section>

      {/* Responsible Sourcing Pillars */}
      <section className="bg-white rounded-2xl border border-[#E8DFC9] p-8 sm:p-12 space-y-8">
        <div>
          <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
            Ethical Sourcing
          </span>
          <h2 className="font-editorial text-3xl font-bold text-[#252721] mt-1">
            Ingredient Integrity & Farm Standards
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FAF6EE] rounded-xl border border-[#E8DFC9] overflow-hidden space-y-3 flex flex-col justify-between">
            <div className="h-44 overflow-hidden">
              <img
                src="/images/fresh_fettuccine.jpg"
                alt="NZ free range eggs fresh egg pasta craft"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5 pt-0 space-y-2">
              <h3 className="font-editorial text-lg font-bold text-[#252721]">
                100% NZ Free-Range Eggs
              </h3>
              <p className="text-xs text-[#524B3D] leading-relaxed">
                Every egg cracked into our fresh pasta dough is sourced exclusively from certified New Zealand free-range farms, guaranteeing superior welfare standards and rich golden yolks.
              </p>
            </div>
          </div>

          <div className="bg-[#FAF6EE] rounded-xl border border-[#E8DFC9] overflow-hidden space-y-3 flex flex-col justify-between">
            <div className="h-44 overflow-hidden">
              <img
                src="/images/olive_grove.jpg"
                alt="EU certified olive groves"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5 pt-0 space-y-2">
              <h3 className="font-editorial text-lg font-bold text-[#252721]">
                EU Agricultural Standards
              </h3>
              <p className="text-xs text-[#524B3D] leading-relaxed">
                Our canned tomatoes, olive oils, and vinegars come from growers adhering to strict European Union environmental protections, integrated pest management, and water conservation.
              </p>
            </div>
          </div>

          <div className="bg-[#FAF6EE] rounded-xl border border-[#E8DFC9] overflow-hidden space-y-3 flex flex-col justify-between">
            <div className="h-44 overflow-hidden">
              <img
                src="/images/harvest_tomatoes.jpg"
                alt="Ripe tomatoes harvest"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5 pt-0 space-y-2">
              <h3 className="font-editorial text-lg font-bold text-[#252721]">
                Food Waste Prevention
              </h3>
              <p className="text-xs text-[#524B3D] leading-relaxed">
                In our Auckland plant, pasta trimmings from bronze die extrusion are re-blended into fresh dough batches during the same production shift, virtually eliminating production food scrap waste.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
