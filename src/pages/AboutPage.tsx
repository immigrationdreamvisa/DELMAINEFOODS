import React from 'react';
import { ArrowRight, ShieldCheck, Heart, Award, Building, Sparkles } from 'lucide-react';
import { PageId } from '../types';
import { COMPANY_MILESTONES, FOOD_PHILOSOPHY } from '../data/company';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenB2BModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenB2BModal }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* Editorial Story Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
          Our Heritage & Craft
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#252721] leading-tight">
          Bringing the Warmth of the Mediterranean to New Zealand.
        </h1>
        <p className="text-sm sm:text-base text-[#524B3D] leading-relaxed">
          For over four decades, Delmaine Foods has championed honest ingredients, traditional European pasta-making craft, and the generous spirit of Mediterranean dining in Aotearoa.
        </p>
      </div>

      {/* Main Story Narrative */}
      <div className="bg-white rounded-2xl border border-[#E8DFC9] p-8 sm:p-12 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#252721]">
              From a Modest Auckland Kitchen in 1980 to New Zealand’s Benchmark Fine Food Maker.
            </h2>
            <p className="text-xs sm:text-sm text-[#524B3D] leading-relaxed">
              In 1980, when fresh filled pasta was virtually unknown in New Zealand, Delmaine imported its first traditional pasta dies and rolling machines from Northern Italy into Auckland. We believed that Kiwi families deserved the comforting bite of genuine fresh egg pasta, pillow-soft ricotta tortellini, and slow-simmered tomato sauces made without shortcuts.
            </p>
            <p className="text-xs sm:text-sm text-[#524B3D] leading-relaxed">
              As New Zealand's palate evolved, Delmaine expanded from pasta into authentic imported Mediterranean antipasto: Greek Kalamata olives naturally cured on the branch, sun-dried tomatoes, caperberries, and hand-stuffed baby bell peppers with feta.
            </p>
            <p className="text-xs sm:text-sm text-[#524B3D] leading-relaxed">
              Today, our state-of-the-art culinary kitchens in East Tamaki, Auckland continue to crack fresh New Zealand free-range eggs every morning, kneading durum semolina with the same care and respect that began our journey.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#FAF6EE] p-6 sm:p-8 rounded-xl border border-[#E0D5C1] space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#596746]">
              <Sparkles className="w-4 h-4 text-[#C94F3D]" />
              <span>Delmaine by the Numbers</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-4 rounded-lg border border-[#E8DFC9]">
                <span className="font-editorial text-3xl font-bold text-[#C94F3D] block">1980</span>
                <span className="text-xs text-[#736B5C]">Founded in Auckland, NZ</span>
              </div>
              <div className="bg-white p-4 rounded-lg border border-[#E8DFC9]">
                <span className="font-editorial text-3xl font-bold text-[#596746] block">100%</span>
                <span className="text-xs text-[#736B5C]">NZ Free-Range Eggs</span>
              </div>
              <div className="bg-white p-4 rounded-lg border border-[#E8DFC9]">
                <span className="font-editorial text-3xl font-bold text-[#252721] block">FSSC</span>
                <span className="text-xs text-[#736B5C]">22000 Certified Plant</span>
              </div>
              <div className="bg-white p-4 rounded-lg border border-[#E8DFC9]">
                <span className="font-editorial text-3xl font-bold text-[#B96C4C] block">12</span>
                <span className="text-xs text-[#736B5C]">Mediterranean Categories</span>
              </div>
            </div>

            <p className="text-[11px] text-[#8C8271] pt-2">
              Serving everyday home cooks and commercial foodservice operators across New Zealand and the Pacific.
            </p>
          </div>

        </div>
      </div>

      {/* Visual Photography Panorama */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
            Our Artisanal Footprint
          </span>
          <span className="text-xs text-[#736B5C]">
            From European Groves to East Tamaki Kitchens
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="group relative rounded-xl overflow-hidden border border-[#E8DFC9] aspect-[4/3] shadow-2xs">
            <img
              src="/images/making_tortellini.jpg"
              alt="Handcrafted fresh pasta"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex items-end p-3">
              <span className="text-white text-xs font-semibold">Daily Pasta Craft</span>
            </div>
          </div>

          <div className="group relative rounded-xl overflow-hidden border border-[#E8DFC9] aspect-[4/3] shadow-2xs">
            <img
              src="/images/olive_grove.jpg"
              alt="Mediterranean olive groves"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex items-end p-3">
              <span className="text-white text-xs font-semibold">Greek Kalamata Groves</span>
            </div>
          </div>

          <div className="group relative rounded-xl overflow-hidden border border-[#E8DFC9] aspect-[4/3] shadow-2xs">
            <img
              src="/images/harvest_tomatoes.jpg"
              alt="Sun-ripened Italian tomatoes"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex items-end p-3">
              <span className="text-white text-xs font-semibold">Campania Sun Tomatoes</span>
            </div>
          </div>

          <div className="group relative rounded-xl overflow-hidden border border-[#E8DFC9] aspect-[4/3] shadow-2xs">
            <img
              src="/images/chef_kitchen.jpg"
              alt="Delmaine culinary development"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex items-end p-3">
              <span className="text-white text-xs font-semibold">Auckland Test Kitchen</span>
            </div>
          </div>
        </div>
      </section>

      {/* Food Philosophy 4 Pillars */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
            The Delmaine Standard
          </span>
          <h2 className="font-editorial text-3xl font-bold text-[#252721] mt-1">
            Our Food Philosophy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FOOD_PHILOSOPHY.map((item, idx) => (
            <div
              key={item.pillar}
              className="bg-white p-6 rounded-xl border border-[#E8DFC9] flex flex-col justify-between shadow-2xs"
            >
              <div>
                <span className="text-xs font-bold text-[#C94F3D] tracking-wider uppercase">
                  0{idx + 1}. {item.pillar}
                </span>
                <h3 className="font-editorial text-lg font-bold text-[#252721] mt-2">
                  {item.tagline}
                </h3>
                <p className="text-xs text-[#524B3D] leading-relaxed mt-2.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Verified History Timeline */}
      <section className="bg-[#FAF6EE] rounded-2xl border border-[#E8DFC9] p-8 sm:p-12 space-y-8">
        <div>
          <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
            Milestones of Flavour
          </span>
          <h2 className="font-editorial text-3xl font-bold text-[#252721] mt-1">
            Over 40 Years in New Zealand
          </h2>
        </div>

        <div className="relative border-l-2 border-[#D5C8B2] pl-6 sm:pl-8 space-y-8 ml-2">
          {COMPANY_MILESTONES.map((m) => (
            <div key={m.year} className="relative group">
              {/* Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-3.5 h-3.5 rounded-full bg-[#C94F3D] border-2 border-white shadow-2xs" />
              
              <div className="flex items-center gap-3">
                <span className="font-editorial text-2xl font-bold text-[#C94F3D]">
                  {m.year}
                </span>
                <span className="text-xs font-semibold text-[#596746]">
                  {m.location}
                </span>
              </div>
              
              <h3 className="font-editorial text-base font-bold text-[#252721] mt-1">
                {m.title}
              </h3>
              
              <p className="text-xs text-[#524B3D] leading-relaxed mt-1 max-w-2xl">
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pathways to Careers & Business Solutions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
        <div className="bg-white p-8 rounded-xl border border-[#E8DFC9] flex flex-col justify-between">
          <div>
            <h3 className="font-editorial text-2xl font-bold text-[#252721]">
              Careers at Delmaine
            </h3>
            <p className="text-xs text-[#736B5C] mt-2 leading-relaxed">
              Passionate about great food? Explore opportunities in culinary operations, QA food safety, logistics, and supply chain at our Auckland plant.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#F2ECE0]">
            <button
              onClick={() => onNavigate('careers')}
              className="text-xs font-bold text-[#C94F3D] hover:underline flex items-center gap-1.5"
            >
              <span>Explore Open Departments & Culture</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl border border-[#E8DFC9] flex flex-col justify-between">
          <div>
            <h3 className="font-editorial text-2xl font-bold text-[#252721]">
              Commercial & Food Industry
            </h3>
            <p className="text-xs text-[#736B5C] mt-2 leading-relaxed">
              Explore contract packing, private label formulation, and bulk foodservice solutions for restaurants, airlines, and manufacturers.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#F2ECE0]">
            <button
              onClick={() => onNavigate('industry')}
              className="text-xs font-bold text-[#596746] hover:underline flex items-center gap-1.5"
            >
              <span>Food Industry Capabilities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
