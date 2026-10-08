import React, { useState } from 'react';
import { X, Building2, CheckCircle2, ShieldCheck, Factory } from 'lucide-react';

interface B2BEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const B2BEnquiryModal: React.FC<B2BEnquiryModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    email: '',
    phone: '',
    enquiryType: 'contract-packing',
    projectScope: 'Under 10 tonnes/year',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.businessName && formData.contactName && formData.email) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#252721]/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-[#FAF6EE] border border-[#E4DAC6] rounded-xl shadow-2xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="relative bg-[#252721] text-[#F7F1E6] p-6 text-left shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white px-2.5 py-1 rounded-md shadow-xs">
              <img
                src="/images/delmaine-logo.png"
                alt="Delmaine Foods"
                className="h-6 w-auto object-contain"
              />
            </div>
            <span className="text-[10px] tracking-widest uppercase font-semibold text-[#E7C85A]">
              Commercial Partnerships & Manufacturing
            </span>
          </div>
          <h3 className="font-editorial text-2xl font-bold">
            Food Industry Solutions Enquiry
          </h3>
          <p className="text-xs text-[#C4B9A3] mt-1 max-w-md">
            Connect with our Auckland production and culinary development teams for contract packing, private label formulation, or bulk foodservice supply.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#596746]/10 text-[#596746] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-[#596746]" />
              </div>
              <h4 className="font-editorial text-xl font-bold text-[#252721]">
                Enquiry Received for {formData.businessName}
              </h4>
              <p className="text-xs text-[#736B5C] leading-relaxed max-w-md mx-auto">
                Thank you, {formData.contactName}. Our commercial development manager will review your technical specifications and contact you at <strong>{formData.email}</strong> within 1 business day.
              </p>
              <div className="bg-[#EFE7D8] p-3 rounded text-xs text-[#596746] font-medium flex items-center justify-center gap-2 max-w-sm mx-auto">
                <ShieldCheck className="w-4 h-4 text-[#596746]" />
                <span>Confidentiality & NDA agreements respected</span>
              </div>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2 bg-[#252721] text-white text-xs font-semibold rounded-md hover:bg-black transition-colors"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#252721] mb-1">
                    Company / Organisation *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    placeholder="e.g. Pacific Bistro Group"
                    className="w-full text-xs bg-white border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#252721] mb-1">
                    Contact Name & Role *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    placeholder="e.g. Sarah Jenkins (Procurement)"
                    className="w-full text-xs bg-white border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#252721] mb-1">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sarah@pacificbistro.co.nz"
                    className="w-full text-xs bg-white border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#252721] mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+64 9 000 0000"
                    className="w-full text-xs bg-white border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#252721] mb-1">
                    Capability of Interest
                  </label>
                  <select
                    value={formData.enquiryType}
                    onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                    className="w-full text-xs bg-white border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                  >
                    <option value="contract-packing">Contract Packing & Co-Manufacturing</option>
                    <option value="private-label">Private Label Recipe Formulation</option>
                    <option value="foodservice-bulk">Commercial Foodservice (2kg–10kg Pails)</option>
                    <option value="industrial-ingredients">Industrial Bulk (Drums & 1000L IBC Tanks)</option>
                    <option value="export">Export Distribution Enquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#252721] mb-1">
                    Estimated Production Volume
                  </label>
                  <select
                    value={formData.projectScope}
                    onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                    className="w-full text-xs bg-white border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                  >
                    <option value="Under 5 tonnes/year">Pilot / Under 5 tonnes/year</option>
                    <option value="5-25 tonnes/year">5 – 25 tonnes/year</option>
                    <option value="25-100 tonnes/year">25 – 100 tonnes/year</option>
                    <option value="Over 100 tonnes/year">Commercial Enterprise (&gt;100 tonnes/year)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252721] mb-1">
                  Project Details or Target Specifications
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline your recipe profile, packaging requirements (e.g. pouch, tray, pail), target shelf life, or timeline..."
                  className="w-full text-xs bg-white border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                />
              </div>

              <div className="flex items-center gap-2 text-[11px] text-[#736B5C]">
                <Factory className="w-4 h-4 text-[#596746] shrink-0" />
                <span>East Tamaki Auckland plant · FSSC 22000 & HACCP Certified</span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-md shadow-xs transition-colors"
                >
                  Submit Commercial Specification Request
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
