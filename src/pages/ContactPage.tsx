import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, ChevronDown, Building2, HelpCircle } from 'lucide-react';
import { PageId } from '../types';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  onOpenB2BModal: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, onOpenB2BModal }) => {
  const [activeTab, setActiveTab] = useState<'consumer' | 'business'>('consumer');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'product-inquiry',
    message: ''
  });

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Where can I buy Delmaine fresh pasta and antipasto in New Zealand?',
      a: 'Delmaine products are available nationwide in the chilled pasta section and specialty deli aisles of Woolworths / Countdown, New World, and PAK’nSAVE supermarkets. Independent food stores including Farro Fresh (Auckland) and Moore Wilson’s (Wellington) also stock select ranges.'
    },
    {
      q: 'Can Delmaine fresh pasta be frozen?',
      a: 'Yes! Our fresh pasta packs can be frozen before the use-by date for up to 3 months. When cooking frozen pasta, do not thaw beforehand—drop frozen pasta directly into rapidly boiling salted water and add 1 extra minute to cooking time.'
    },
    {
      q: 'How do you handle allergens at your Auckland manufacturing facility?',
      a: 'We operate comprehensive Allergen Management Programs under our FSSC 22000 and HACCP food safety certifications. Strict clean-in-place (CIP) protocols, visual inspections, and validated allergen swab testing are performed between production shifts.'
    },
    {
      q: 'How do I submit an enquiry for contract packing or commercial bulk foodservice?',
      a: 'You can use the Business Enquiries tab on this page or launch our Commercial Specification Enquiry form. Our Auckland B2B technical team reviews requests within 1 business day.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="flex justify-center mb-2">
          <img
            src="/images/delmaine-logo.png"
            alt="Delmaine Fine Foods Ltd"
            className="h-12 w-auto object-contain"
          />
        </div>
        <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
          East Tamaki, Auckland Headquarters
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#252721]">
          Get in Touch With Delmaine.
        </h1>
        <p className="text-sm sm:text-base text-[#524B3D] leading-relaxed">
          Whether you have a kitchen question about our products, or wish to explore commercial contract packing opportunities, we're always happy to connect.
        </p>
      </div>

      {/* Contact Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-[#E8DFC9] space-y-3 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-[#FAF6EE] text-[#596746] flex items-center justify-center">
            <MapPin className="w-5 h-5 text-[#596746]" />
          </div>
          <h3 className="font-editorial text-lg font-bold text-[#252721]">
            Head Office & Manufacturing
          </h3>
          <p className="text-xs text-[#524B3D] leading-relaxed">
            Delmaine Fine Foods Limited<br />
            7 Stonedon Drive, East Tamaki<br />
            Auckland 2013, New Zealand
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-[#E8DFC9] space-y-3 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-[#FAF6EE] text-[#C94F3D] flex items-center justify-center">
            <Phone className="w-5 h-5 text-[#C94F3D]" />
          </div>
          <h3 className="font-editorial text-lg font-bold text-[#252721]">
            Telephone & Enquiries
          </h3>
          <p className="text-xs text-[#524B3D] leading-relaxed">
            Main Phone: <strong>+64 9 274 8798</strong><br />
            Hours: Monday – Friday<br />
            8:00 AM – 4:30 PM (NZST)
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-[#E8DFC9] space-y-3 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-[#FAF6EE] text-[#B96C4C] flex items-center justify-center">
            <Mail className="w-5 h-5 text-[#B96C4C]" />
          </div>
          <h3 className="font-editorial text-lg font-bold text-[#252721]">
            Electronic Correspondence
          </h3>
          <p className="text-xs text-[#524B3D] leading-relaxed">
            General Inquiries: info@delmaine.co.nz<br />
            Commercial B2B: commercial@delmaine.co.nz<br />
            Quality Assurance: qa@delmaine.co.nz
          </p>
        </div>
      </div>

      {/* Main Interactive Form with Consumer vs Business Tabs */}
      <div className="bg-white rounded-2xl border border-[#E8DFC9] p-8 sm:p-12 shadow-xs max-w-3xl mx-auto">
        
        {/* Tab Switcher */}
        <div className="flex border-b border-[#E8DFC9] mb-8">
          <button
            onClick={() => setActiveTab('consumer')}
            className={`py-3 px-6 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'consumer'
                ? 'border-[#C94F3D] text-[#C94F3D]'
                : 'border-transparent text-[#736B5C] hover:text-[#252721]'
            }`}
          >
            Consumer / General Enquiry
          </button>
          <button
            onClick={() => setActiveTab('business')}
            className={`py-3 px-6 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'business'
                ? 'border-[#C94F3D] text-[#C94F3D]'
                : 'border-transparent text-[#736B5C] hover:text-[#252721]'
            }`}
          >
            Business / Contract Packing
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-10 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#596746]/10 text-[#596746] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-[#596746]" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-[#252721]">
              Thank you, {formData.name}!
            </h3>
            <p className="text-xs text-[#736B5C] max-w-md mx-auto leading-relaxed">
              We have received your message. Our Auckland customer care team will respond to <strong>{formData.email}</strong> within 1 business day.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({ name: '', email: '', phone: '', subject: 'product-inquiry', message: '' });
              }}
              className="mt-4 px-6 py-2 bg-[#FAF6EE] text-[#252721] border border-[#D5C8B2] text-xs font-semibold rounded-md hover:bg-white"
            >
              Send Another Enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {activeTab === 'business' && (
              <div className="bg-[#FAF6EE] p-4 rounded-lg border border-[#E0D5C1] mb-2 flex items-center justify-between text-xs">
                <span>Looking for technical co-packing specifications?</span>
                <button
                  type="button"
                  onClick={onOpenB2BModal}
                  className="font-bold text-[#C94F3D] hover:underline"
                >
                  Open Full B2B Form →
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#252721] mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Nicola Rossi"
                  className="w-full text-xs bg-[#FAF6EE] border border-[#D5C9B3] rounded-md px-3.5 py-2.5 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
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
                  placeholder="nicola@example.co.nz"
                  className="w-full text-xs bg-[#FAF6EE] border border-[#D5C9B3] rounded-md px-3.5 py-2.5 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#252721] mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+64 9 000 0000"
                  className="w-full text-xs bg-[#FAF6EE] border border-[#D5C9B3] rounded-md px-3.5 py-2.5 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252721] mb-1">
                  Enquiry Subject
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full text-xs bg-[#FAF6EE] border border-[#D5C9B3] rounded-md px-3.5 py-2.5 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                >
                  {activeTab === 'consumer' ? (
                    <>
                      <option value="product-inquiry">Product Question or Stockist</option>
                      <option value="recipe-feedback">Recipe Feedback & Journal</option>
                      <option value="fine-food-club">Fine Food Club Membership</option>
                      <option value="quality-feedback">Quality / Packaging Observation</option>
                    </>
                  ) : (
                    <>
                      <option value="contract-packing">Contract Packing & Co-Man</option>
                      <option value="private-label">Private Label Recipe Development</option>
                      <option value="foodservice-supply">Commercial Foodservice Bulk Formats</option>
                      <option value="export-distributor">Export Distribution Enquiry</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#252721] mb-1">
                Message Details *
              </label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="How can our Auckland team assist you today?"
                className="w-full text-xs bg-[#FAF6EE] border border-[#D5C9B3] rounded-md px-3.5 py-2.5 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-md shadow-xs transition-colors"
            >
              Submit Message to Delmaine
            </button>
          </form>
        )}

      </div>

      {/* Frequently Asked Questions Accordion */}
      <section className="bg-[#FAF6EE] rounded-2xl border border-[#E8DFC9] p-8 sm:p-12 space-y-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#596746]">
          <HelpCircle className="w-4 h-4 text-[#C94F3D]" />
          <span>Frequently Asked Questions</span>
        </div>
        <h2 className="font-editorial text-2xl font-bold text-[#252721]">
          Common Answers About Delmaine Foods
        </h2>

        <div className="space-y-3 pt-2">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="bg-white rounded-lg border border-[#E0D5C1] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-4 text-left font-editorial text-sm font-bold text-[#252721] flex items-center justify-between gap-4"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#8C8271] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-[#C94F3D]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-[#524B3D] leading-relaxed border-t border-[#F2ECE0]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
