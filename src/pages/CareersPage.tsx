import React, { useState } from 'react';
import { ArrowLeft, Users, Heart, Award, CheckCircle2, Send, Sparkles } from 'lucide-react';
import { PageId } from '../types';

interface CareersPageProps {
  onNavigate: (page: PageId) => void;
}

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'culinary',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* Header Banner with Workplace Photography */}
      <div className="bg-[#FAF6EE] rounded-2xl border border-[#E8DFC9] p-8 sm:p-12 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
              Life at Delmaine · Auckland, NZ
            </span>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#252721] leading-tight">
              Crafting Great Food Takes Great People.
            </h1>
            <p className="text-sm sm:text-base text-[#524B3D] leading-relaxed">
              Based in East Tamaki, Auckland, our team blends culinary tradition with modern food manufacturing excellence. Discover what it's like to build your career at New Zealand's leading Mediterranean food maker.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-semibold text-[#596746]">
              <span>East Tamaki Facilities</span>
              <span aria-hidden="true">·</span>
              <span>Diverse & Inclusive Whānau</span>
              <span aria-hidden="true">·</span>
              <span>Growth Pathways</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-[#E8DFC9] shadow-md aspect-[4/3] group">
              <img
                src="/images/chef_kitchen.jpg"
                alt="Delmaine culinary development team"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Values & Culture */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
            Our Workplace Culture
          </span>
          <h2 className="font-editorial text-3xl font-bold text-[#252721] mt-1">
            Values That Guide Our Kitchen & Plant
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-[#E8DFC9] space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-full bg-[#C94F3D]/10 text-[#C94F3D] flex items-center justify-center font-bold">
              <Award className="w-5 h-5 text-[#C94F3D]" />
            </div>
            <h3 className="font-editorial text-lg font-bold text-[#252721]">
              Quality First Always
            </h3>
            <p className="text-xs text-[#524B3D] leading-relaxed">
              We take pride in every tray of ravioli and tub of pesto that leaves our plant. Every team member has the authority to stop a line if quality doesn't meet our exacting standard.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#E8DFC9] space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-full bg-[#596746]/10 text-[#596746] flex items-center justify-center font-bold">
              <Heart className="w-5 h-5 text-[#596746]" />
            </div>
            <h3 className="font-editorial text-lg font-bold text-[#252721]">
              Respect & Whānau Spirit
            </h3>
            <p className="text-xs text-[#524B3D] leading-relaxed">
              Food brings people together. Our multi-cultural Auckland team thrives on open communication, mutual respect, safety-first operations, and celebrating shared achievements.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#E8DFC9] space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-full bg-[#B96C4C]/10 text-[#B96C4C] flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5 text-[#B96C4C]" />
            </div>
            <h3 className="font-editorial text-lg font-bold text-[#252721]">
              Continuous Learning & Growth
            </h3>
            <p className="text-xs text-[#524B3D] leading-relaxed">
              From food technology qualifications to leadership pathways, we actively sponsor employee training, apprenticeships, and NZQA food manufacturing credentials.
            </p>
          </div>
        </div>
      </section>

      {/* Departments Overview */}
      <section className="bg-[#FAF6EE] rounded-2xl border border-[#E8DFC9] p-8 sm:p-12 space-y-6">
        <div>
          <h2 className="font-editorial text-2xl font-bold text-[#252721]">
            Our Operational Departments
          </h2>
          <p className="text-xs text-[#736B5C] mt-1">
            We regularly welcome talent across our Auckland manufacturing and culinary suites.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-lg border border-[#E0D5C1]">
            <h3 className="font-editorial text-base font-bold text-[#252721]">
              Culinary & Production
            </h3>
            <p className="text-xs text-[#736B5C] mt-1">
              Pasta makers, sauce cook chefs, machine operators, batch technicians.
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg border border-[#E0D5C1]">
            <h3 className="font-editorial text-base font-bold text-[#252721]">
              Food Tech & QA
            </h3>
            <p className="text-xs text-[#736B5C] mt-1">
              Quality assurance auditors, microbiologists, product formulation specialists.
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg border border-[#E0D5C1]">
            <h3 className="font-editorial text-base font-bold text-[#252721]">
              Supply Chain & Logistics
            </h3>
            <p className="text-xs text-[#736B5C] mt-1">
              Cold-chain warehouse drivers, procurement coordinators, dispatch supervisors.
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg border border-[#E0D5C1]">
            <h3 className="font-editorial text-base font-bold text-[#252721]">
              Commercial & Brand
            </h3>
            <p className="text-xs text-[#736B5C] mt-1">
              Retail key account managers, foodservice representatives, customer care.
            </p>
          </div>
        </div>
      </section>

      {/* Expression of Interest Form */}
      <div className="bg-white rounded-2xl border border-[#E8DFC9] p-8 sm:p-12 max-w-2xl mx-auto shadow-xs">
        <div className="text-center mb-6">
          <h3 className="font-editorial text-2xl font-bold text-[#252721]">
            Register an Expression of Interest
          </h3>
          <p className="text-xs text-[#736B5C] mt-1">
            Interested in joining Delmaine? Submit your details directly to our Auckland HR team.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#596746] mx-auto" />
            <h4 className="font-editorial text-lg font-bold text-[#252721]">
              Thank you, {formData.name}!
            </h4>
            <p className="text-xs text-[#736B5C] max-w-sm mx-auto">
              Your details have been submitted to Delmaine Careers. If your background matches an upcoming opening, our team will get in touch.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#252721] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Liam Taylor"
                  className="w-full text-xs bg-[#FAF6EE] border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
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
                  placeholder="liam@example.co.nz"
                  className="w-full text-xs bg-[#FAF6EE] border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#252721] mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+64 21 000 0000"
                  className="w-full text-xs bg-[#FAF6EE] border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#252721] mb-1">
                  Department of Interest
                </label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full text-xs bg-[#FAF6EE] border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
                >
                  <option value="culinary">Culinary & Pasta Making</option>
                  <option value="qa">Food Tech & Quality Assurance</option>
                  <option value="warehouse">Warehouse & Supply Chain</option>
                  <option value="sales">Sales & Commercial Accounts</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#252721] mb-1">
                Brief Introduction & Experience
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us a little about your experience in food manufacturing or culinary operations..."
                className="w-full text-xs bg-[#FAF6EE] border border-[#D5C9B3] rounded-md px-3 py-2 text-[#252721] focus:outline-none focus:border-[#C94F3D]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-md shadow-xs transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Expression of Interest</span>
            </button>
          </form>
        )}
      </div>

    </div>
  );
};
