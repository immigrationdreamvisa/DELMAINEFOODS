import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, Heart, Bell } from 'lucide-react';

interface FineFoodClubModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FineFoodClubModal: React.FC<FineFoodClubModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    email: '',
    region: 'Auckland',
    interests: {
      freshPasta: true,
      antipastoPlatters: true,
      quickDinners: false,
      productTrials: true
    },
    agreedTerms: true
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && formData.firstName) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#252721]/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-[#FAF6EE] border border-[#E4DAC6] rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="relative bg-[#596746] text-[#F7F1E6] p-6 text-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex justify-center mb-3">
            <div className="bg-white/95 px-3 py-1.5 rounded-md shadow-xs">
              <img
                src="/images/delmaine-logo.png"
                alt="Delmaine Foods"
                className="h-7 w-auto object-contain"
              />
            </div>
          </div>
          <span className="text-[10px] tracking-widest uppercase font-semibold text-[#E7C85A]">
            Delmaine Culinary Community
          </span>
          <h3 className="font-editorial text-2xl font-bold mt-1">
            The Fine Food Club
          </h3>
          <p className="text-xs text-[#FAF6EE]/80 mt-1 max-w-sm mx-auto">
            A little more goodness in your inbox. Receive authentic seasonal recipe booklets, pantry hacks, and opportunities to test new recipe batches before retail launch.
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#596746]/10 text-[#596746] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-[#596746]" />
              </div>
              <h4 className="font-editorial text-xl font-bold text-[#252721]">
                Welcome to the Table, {formData.firstName}!
              </h4>
              <p className="text-xs text-[#736B5C] leading-relaxed max-w-md mx-auto">
                Your confirmation email and digital copy of our <em>Autumn Mediterranean Pantry Journal</em> have been sent to <strong>{formData.email}</strong>.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2.5 bg-[#C94F3D] text-white text-xs font-semibold rounded-md hover:bg-[#B33E2E] transition-colors"
              >
                Close & Return to Journal
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#252721] mb-1">
                  Your First Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  placeholder="e.g. Matteo"
                  className="w-full text-xs bg-white border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252721] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="matteo@example.co.nz"
                  className="w-full text-xs bg-white border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252721] mb-1">
                  Region in New Zealand
                </label>
                <select
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  className="w-full text-xs bg-white border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                >
                  <option value="Auckland">Auckland & Northland</option>
                  <option value="Waikato">Waikato & Bay of Plenty</option>
                  <option value="Wellington">Wellington & Hawke's Bay</option>
                  <option value="Canterbury">Canterbury & West Coast</option>
                  <option value="Otago">Otago & Southland</option>
                  <option value="Other">Other / International</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252721] mb-2">
                  What culinary inspiration excites you most?
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <label className="flex items-center gap-2 p-2 bg-[#F3ECE0] rounded cursor-pointer hover:bg-[#ECE3D5]">
                    <input
                      type="checkbox"
                      checked={formData.interests.freshPasta}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          interests: { ...formData.interests, freshPasta: e.target.checked }
                        })
                      }
                      className="accent-[#C94F3D]"
                    />
                    <span>Fresh Pasta & Sauces</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 bg-[#F3ECE0] rounded cursor-pointer hover:bg-[#ECE3D5]">
                    <input
                      type="checkbox"
                      checked={formData.interests.antipastoPlatters}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          interests: { ...formData.interests, antipastoPlatters: e.target.checked }
                        })
                      }
                      className="accent-[#C94F3D]"
                    />
                    <span>Antipasto & Entertaining</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 bg-[#F3ECE0] rounded cursor-pointer hover:bg-[#ECE3D5]">
                    <input
                      type="checkbox"
                      checked={formData.interests.quickDinners}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          interests: { ...formData.interests, quickDinners: e.target.checked }
                        })
                      }
                      className="accent-[#C94F3D]"
                    />
                    <span>15-Minute Dinners</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 bg-[#F3ECE0] rounded cursor-pointer hover:bg-[#ECE3D5]">
                    <input
                      type="checkbox"
                      checked={formData.interests.productTrials}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          interests: { ...formData.interests, productTrials: e.target.checked }
                        })
                      }
                      className="accent-[#C94F3D]"
                    />
                    <span>New Recipe Tasting Trials</span>
                  </label>
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-2 text-[11px] text-[#736B5C] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.agreedTerms}
                    onChange={(e) => setFormData({ ...formData, agreedTerms: e.target.checked })}
                    className="accent-[#C94F3D] mt-0.5"
                  />
                  <span>
                    I agree to receive communications from Delmaine Foods NZ. You can unsubscribe anytime in a single click.
                  </span>
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-md shadow-xs transition-colors"
                >
                  Join the Fine Food Club
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
