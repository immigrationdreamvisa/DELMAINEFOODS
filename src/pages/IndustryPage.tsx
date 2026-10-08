import React from 'react';
import { ArrowRight, Factory, ShieldCheck, Cog, CheckCircle2, FileText, FlaskConical, Package } from 'lucide-react';
import { PageId } from '../types';
import { CONTRACT_PACKING_CAPABILITIES } from '../data/industry';

interface IndustryPageProps {
  onNavigate: (page: PageId) => void;
  onOpenB2BModal: () => void;
}

export const IndustryPage: React.FC<IndustryPageProps> = ({ onNavigate, onOpenB2BModal }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* Header Banner with Facility Photography */}
      <div className="bg-[#252721] text-[#F7F1E6] rounded-2xl p-8 sm:p-12 border border-[#3E4237]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E7C85A]" />
              <span className="text-xs font-bold tracking-widest uppercase text-[#E7C85A]">
                B2B & Commercial Food Manufacturing
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight">
              Food Industry Solutions, Contract Packing & Private Label.
            </h1>

            <p className="text-sm sm:text-base text-[#C4B9A3] max-w-2xl leading-relaxed">
              Delmaine delivers high-performance food manufacturing, commercial sauce batching, fresh pasta extrusion, and co-packing capabilities from our certified Auckland facilities.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenB2BModal}
                className="px-6 py-3 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-md transition-colors"
              >
                Submit Commercial Specification Request
              </button>
              <button
                onClick={() => onNavigate('industrial-products')}
                className="px-6 py-3 bg-[#30332B] hover:bg-[#3E4237] text-[#F7F1E6] border border-[#484B3F] text-xs font-semibold rounded-md transition-colors"
              >
                View Industrial Product Range →
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-[#484B3F] shadow-lg aspect-[4/3] group">
              <img
                src="/images/culinary_facility.jpg"
                alt="Auckland FSSC 22000 production facility"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                <span className="text-xs font-bold text-[#E7C85A] uppercase tracking-wider">Auckland Facility</span>
                <span className="text-xs text-white/90">FSSC 22000 Certified Cleanroom & Extrusion Lines</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Core Capabilities */}
      <section className="space-y-8">
        <div>
          <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
            Production Infrastructure
          </span>
          <h2 className="font-editorial text-3xl font-bold text-[#252721] mt-1">
            Certified Manufacturing Capabilities
          </h2>
          <p className="text-xs sm:text-sm text-[#736B5C] mt-2 max-w-2xl">
            Designed to scale from pilot batch trials to high-speed commercial production runs with strict temperature integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CONTRACT_PACKING_CAPABILITIES.map((cap, i) => (
            <div
              key={cap.title}
              className="bg-white p-7 rounded-xl border border-[#E8DFC9] flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-[#C94F3D]">0{i + 1}.</span>
                  <h3 className="font-editorial text-xl font-bold text-[#252721]">
                    {cap.title}
                  </h3>
                </div>
                <p className="text-xs text-[#524B3D] leading-relaxed">
                  {cap.details}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F2ECE0] text-[11px] text-[#596746] font-medium flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#596746] shrink-0" />
                <span>{cap.standards}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quality & Food Safety Standards */}
      <section className="bg-[#FAF6EE] rounded-2xl border border-[#E8DFC9] p-8 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
              Audit & Compliance
            </span>
            <h2 className="font-editorial text-3xl font-bold text-[#252721]">
              Uncompromising Quality Standards
            </h2>
            <p className="text-xs sm:text-sm text-[#524B3D] leading-relaxed">
              Our East Tamaki manufacturing plant operates under the world's most demanding food safety management systems, audited annually by international certifying bodies and major supermarket retailers.
            </p>
            
            <div className="space-y-2 pt-2 text-xs text-[#252721]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#596746]" />
                <span className="font-semibold">FSSC 22000 Certified (Global Food Safety Initiative)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#596746]" />
                <span className="font-semibold">Full HACCP System & Preventive Control Protocols</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#596746]" />
                <span className="font-semibold">MPI Registered Exporter (Ministry for Primary Industries NZ)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#596746]" />
                <span className="font-semibold">Woolworths (WQA) & Foodstuffs Approved Vendor</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl border border-[#E0D5C1] text-center">
              <span className="font-editorial text-2xl font-bold text-[#C94F3D] block">FSSC 22000</span>
              <span className="text-[11px] text-[#736B5C] mt-1 block">GFSI Benchmark</span>
            </div>
            <div className="bg-white p-5 rounded-xl border border-[#E0D5C1] text-center">
              <span className="font-editorial text-2xl font-bold text-[#596746] block">HACCP</span>
              <span className="text-[11px] text-[#736B5C] mt-1 block">Systematic Risk Control</span>
            </div>
            <div className="bg-white p-5 rounded-xl border border-[#E0D5C1] text-center">
              <span className="font-editorial text-2xl font-bold text-[#252721] block">MPI Registered</span>
              <span className="text-[11px] text-[#736B5C] mt-1 block">NZ Export Verification</span>
            </div>
            <div className="bg-white p-5 rounded-xl border border-[#E0D5C1] text-center">
              <span className="font-editorial text-2xl font-bold text-[#B96C4C] block">WQA & Woolworths</span>
              <span className="text-[11px] text-[#736B5C] mt-1 block">Retail Approved</span>
            </div>
          </div>

        </div>
      </section>

      {/* Commercial Inquiry CTA Callout */}
      <div className="bg-white rounded-2xl border border-[#E8DFC9] p-8 sm:p-12 text-center space-y-4 max-w-3xl mx-auto shadow-xs">
        <h3 className="font-editorial text-3xl font-bold text-[#252721]">
          Ready to Discuss Your Manufacturing Project?
        </h3>
        <p className="text-xs sm:text-sm text-[#736B5C] max-w-lg mx-auto leading-relaxed">
          Whether you need a private label recipe formulation or a reliable contract packing partner in New Zealand, our technical team is ready to assist.
        </p>
        <button
          onClick={onOpenB2BModal}
          className="mt-2 px-6 py-3 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-md shadow-xs transition-colors"
        >
          Open Commercial Enquiry Form
        </button>
      </div>

    </div>
  );
};
