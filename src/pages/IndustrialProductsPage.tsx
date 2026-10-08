import React, { useState } from 'react';
import { ArrowLeft, FileText, Download, Building2, Package, Check, ShieldCheck } from 'lucide-react';
import { PageId } from '../types';
import { INDUSTRIAL_PRODUCTS } from '../data/industry';

interface IndustrialProductsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenB2BModal: () => void;
}

export const IndustrialProductsPage: React.FC<IndustrialProductsPageProps> = ({
  onNavigate,
  onOpenB2BModal
}) => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadSpec = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      {/* Back button */}
      <div>
        <button
          onClick={() => onNavigate('industry')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#596746] hover:text-[#C94F3D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Industry Solutions Overview</span>
        </button>
      </div>

      {/* Header Banner */}
      <div className="bg-[#FAF6EE] rounded-2xl border border-[#E8DFC9] p-8 sm:p-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
              Commercial Formats & Bulk Specifications
            </span>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#252721]">
              Industrial & Foodservice Products
            </h1>
            <p className="text-xs sm:text-sm text-[#524B3D] leading-relaxed">
              Standard commercial product specifications available in bulk 2kg pouches, 10kg pails, and aseptic 1000L IBC tanks for New Zealand and international food manufacturers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadSpec}
              className="px-4 py-2.5 bg-white border border-[#D5C8B2] hover:bg-[#FAF6EE] text-[#252721] text-xs font-semibold rounded-md shadow-2xs transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-[#596746]" />
              <span>{downloaded ? 'Downloaded PDF' : 'Download Spec Brochure'}</span>
            </button>
            <button
              onClick={onOpenB2BModal}
              className="px-4 py-2.5 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-md transition-colors"
            >
              Request Custom Spec
            </button>
          </div>
        </div>
      </div>

      {/* Industrial Specification Table */}
      <section className="bg-white rounded-xl border border-[#E8DFC9] overflow-hidden shadow-xs">
        <div className="p-6 border-b border-[#E8DFC9] flex items-center justify-between">
          <h2 className="font-editorial text-xl font-bold text-[#252721]">
            Commercial Product Directory
          </h2>
          <span className="text-xs text-[#736B5C]">
            All batches certified to FSSC 22000 standards
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#FAF6EE] border-b border-[#E8DFC9] text-[#252721] font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Item Code</th>
                <th className="py-3 px-4">Product Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Standard Formats</th>
                <th className="py-3 px-4">Shelf Life & Storage</th>
                <th className="py-3 px-4">Key Applications</th>
                <th className="py-3 px-4 text-right">Inquire</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2ECE0] text-[#524B3D]">
              {INDUSTRIAL_PRODUCTS.map((prod) => (
                <tr key={prod.id} className="hover:bg-[#FAF6EE]/50 transition-colors">
                  <td className="py-4 px-4 font-mono font-bold text-[#C94F3D] tabular-nums whitespace-nowrap">
                    {prod.code}
                  </td>
                  <td className="py-4 px-4 font-semibold text-[#252721] max-w-[200px]">
                    {prod.name}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    {prod.category}
                  </td>
                  <td className="py-4 px-4 max-w-[180px]">
                    {prod.formats.join(' · ')}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <p className="font-medium text-[#252721]">{prod.shelfLife}</p>
                    <p className="text-[11px] text-[#8C8271]">{prod.storage}</p>
                  </td>
                  <td className="py-4 px-4 max-w-[220px]">
                    {prod.applications.slice(0, 2).join(', ')}
                  </td>
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={onOpenB2BModal}
                      className="px-2.5 py-1 text-xs font-semibold text-[#C94F3D] hover:bg-[#FAF6EE] rounded border border-[#C94F3D]/30 transition-colors"
                    >
                      Enquire
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Logistics & Cold-Chain Integrity */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#FAF6EE] p-6 rounded-xl border border-[#E8DFC9] space-y-2">
          <Package className="w-5 h-5 text-[#596746]" />
          <h3 className="font-editorial text-base font-bold text-[#252721]">
            Standardised Palletisation
          </h3>
          <p className="text-xs text-[#736B5C] leading-relaxed">
            Standard Chep pallet configurations with corner boards and stretch-wrapping for export and domestic transport.
          </p>
        </div>

        <div className="bg-[#FAF6EE] p-6 rounded-xl border border-[#E8DFC9] space-y-2">
          <ShieldCheck className="w-5 h-5 text-[#C94F3D]" />
          <h3 className="font-editorial text-base font-bold text-[#252721]">
            Certificates of Analysis (COA)
          </h3>
          <p className="text-xs text-[#736B5C] leading-relaxed">
            Batch-specific micro testing, Brix verification, and pH documentation provided with every commercial consignment.
          </p>
        </div>

        <div className="bg-[#FAF6EE] p-6 rounded-xl border border-[#E8DFC9] space-y-2">
          <Building2 className="w-5 h-5 text-[#252721]" />
          <h3 className="font-editorial text-base font-bold text-[#252721]">
            Nationwide Distribution
          </h3>
          <p className="text-xs text-[#736B5C] leading-relaxed">
            Integrated with major wholesale food distributors across Auckland, Wellington, Christchurch, and export ports.
          </p>
        </div>
      </div>

    </div>
  );
};
