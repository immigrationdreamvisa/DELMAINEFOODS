import React, { useState } from 'react';
import {
  Users,
  Heart,
  Award,
  CheckCircle2,
  Send,
  Sparkles,
  ShieldCheck,
  Briefcase,
  MapPin,
  Clock,
  ChevronRight,
  TrendingUp,
  GraduationCap,
  Coffee,
  Check,
  ArrowRight,
  FileCheck2,
  Search,
  Building2,
  Compass
} from 'lucide-react';
import { PageId } from '../types';
import { OfferLetterVerification } from '../components/OfferLetterVerification';

interface CareersPageProps {
  onNavigate: (page: PageId) => void;
  initialTab?: 'overview' | 'verify';
}

interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  highlights: string[];
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    title: 'Senior Artisan Pasta Maker & Line Supervisor',
    department: 'Culinary Production',
    location: 'East Tamaki, Auckland',
    type: 'Full-time · Permanent',
    experience: '3+ years food manufacturing',
    description: 'Oversee daily fresh pasta extrusion, lamination, and stuffed ravioli production while mentoring junior dough artisans.',
    highlights: ['State-of-the-art Italian lamination lines', 'NZ free-range egg recipe integrity', 'Shift leadership allowance']
  },
  {
    id: 'job-2',
    title: 'Food Quality Assurance & HACCP Auditor',
    department: 'Quality & Food Technology',
    location: 'East Tamaki, Auckland',
    type: 'Full-time · Permanent',
    experience: '2+ years QA / FSSC 22000',
    description: 'Conduct sensory assessments, line hygiene audits, and documentation conformance to MPI exporter standards.',
    highlights: ['FSSC 22000 certified plant', 'Direct collaboration with Head Food Technologist', 'Ongoing NZQA audit training']
  },
  {
    id: 'job-3',
    title: 'Cold-Chain Warehouse & Logistics Coordinator',
    department: 'Supply Chain',
    location: 'East Tamaki, Auckland',
    type: 'Full-time · Day Shift',
    experience: 'Forklift license (Reach / Counterbalance)',
    description: 'Coordinate fresh product dispatch across New Zealand retailers and industrial foodservice distribution networks.',
    highlights: ['Modern temperature-controlled warehouse', 'Full safety gear & uniform provided', 'Growth pathways to Dispatch Supervisor']
  },
  {
    id: 'job-4',
    title: 'Commercial Key Account Manager – Foodservice & B2B',
    department: 'Sales & Commercial',
    location: 'Auckland HQ (Hybrid)',
    type: 'Full-time · Permanent',
    experience: '4+ years FMCG or Foodservice sales',
    description: 'Grow strategic partnerships with leading New Zealand hotel chains, restaurant distributors, and airline culinary partners.',
    highlights: ['Company vehicle + performance incentive', 'Supportive executive leadership', 'Delmaine culinary showcase product allowance']
  }
];

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate, initialTab = 'overview' }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'verify'>(initialTab);
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'culinary',
    role: '',
    message: '',
    linkedIn: ''
  });

  const filteredJobs = departmentFilter === 'all'
    ? JOB_OPENINGS
    : JOB_OPENINGS.filter((job) => job.department.toLowerCase().includes(departmentFilter.toLowerCase()));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  const handleApplyClick = (job: JobOpening) => {
    setSelectedJob(job);
    setFormData((prev) => ({
      ...prev,
      department: job.department.toLowerCase().includes('culinary')
        ? 'culinary'
        : job.department.toLowerCase().includes('quality')
        ? 'qa'
        : job.department.toLowerCase().includes('supply')
        ? 'warehouse'
        : 'sales',
      role: job.title
    }));
    const formElement = document.getElementById('apply-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12">
      
      {/* Top Breadcrumb & Executive Segmented Tabs */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#FAF6EE] p-3 sm:p-4 rounded-2xl border border-[#E8DFC9] shadow-2xs">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#736B5C]">
          <span onClick={() => onNavigate('home')} className="hover:text-[#C94F3D] cursor-pointer">Delmaine Home</span>
          <span>/</span>
          <span className="text-[#252721] font-bold">Careers & Verification</span>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center p-1 bg-[#EFE7D8] rounded-xl border border-[#DFD3BE] w-full md:w-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-[#252721] text-white shadow-xs'
                : 'text-[#61594A] hover:text-[#252721]'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Openings & Culture</span>
          </button>

          <button
            onClick={() => setActiveTab('verify')}
            className={`flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'verify'
                ? 'bg-[#C94F3D] text-white shadow-xs'
                : 'text-[#61594A] hover:text-[#252721]'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Verify Offer Letter</span>
            <span className="ml-1 px-1.5 py-0.5 text-[9px] uppercase font-bold rounded-full bg-emerald-600 text-white">
              Official
            </span>
          </button>
        </div>
      </div>

      {/* Conditionally Render Active Tab */}
      {activeTab === 'verify' ? (
        <section className="animate-in fade-in duration-300">
          <OfferLetterVerification />
        </section>
      ) : (
        <>
          {/* Executive Hero Banner */}
          <div className="relative bg-[#252721] rounded-3xl overflow-hidden border border-[#3E4237] shadow-xl text-white">
            <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay">
              <img
                src="/images/culinary_facility.jpg"
                alt="Delmaine Kitchen Plant"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 sm:p-14 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7C85A]/15 border border-[#E7C85A]/30 text-[#E7C85A] text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Careers at Delmaine Foods · Auckland, NZ</span>
                </div>
                
                <h1 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight">
                  Where Mediterranean Craft Meets Modern Culinary Careers.
                </h1>
                
                <p className="text-sm sm:text-base text-[#D5CDBC] leading-relaxed max-w-xl">
                  Since 1980, Delmaine has united culinary artisans, food technologists, and supply chain specialists in East Tamaki. Join an authentic Kiwi-Mediterranean team passionate about great ingredients and mutual growth.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#open-roles"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs"
                  >
                    <span>View Current Openings</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => setActiveTab('verify')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-colors backdrop-blur-xs cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Candidate Offer Verification</span>
                  </button>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-[#A69B88] border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E7C85A]" />
                    <span>Living Wage Employer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E7C85A]" />
                    <span>FSSC 22000 Certified Plant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E7C85A]" />
                    <span>NZQA Food Qualifications</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl aspect-[4/3] group">
                  <img
                    src="/images/chef_kitchen.jpg"
                    alt="Delmaine culinary development team in Auckland"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-5">
                    <div>
                      <p className="text-xs font-bold text-white">East Tamaki Culinary Kitchen</p>
                      <p className="text-[11px] text-[#D5CDBC]">Chef development & fresh pasta production suites</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Employee Benefits & Perks */}
          <section className="space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
                Why Join Our Whānau
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#252721]">
                Benefits Crafted Around People
              </h2>
              <p className="text-xs sm:text-sm text-[#736B5C]">
                We ensure every team member thrives in a safe, rewarding, and inclusive manufacturing environment.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white p-6 rounded-2xl border border-[#E8DFC9] space-y-3 shadow-2xs hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-[#C94F3D]/10 text-[#C94F3D] flex items-center justify-center font-bold">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-base font-bold text-[#252721]">
                  Growth & Qualifications
                </h3>
                <p className="text-xs text-[#736B5C] leading-relaxed">
                  Fully sponsored NZQA qualifications, food hygiene certifications, and clear supervisor advancement steps.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E8DFC9] space-y-3 shadow-2xs hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-[#596746]/10 text-[#596746] flex items-center justify-center font-bold">
                  <Heart className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-base font-bold text-[#252721]">
                  Health & Wellbeing
                </h3>
                <p className="text-xs text-[#736B5C] leading-relaxed">
                  Comprehensive health insurance plans, confidential employee support (EAP), and ergonomic facility design.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E8DFC9] space-y-3 shadow-2xs hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-[#B96C4C]/10 text-[#B96C4C] flex items-center justify-center font-bold">
                  <Coffee className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-base font-bold text-[#252721]">
                  Culinary Allowances
                </h3>
                <p className="text-xs text-[#736B5C] leading-relaxed">
                  Generous monthly staff product hampers of fresh ravioli, pestos, olives, and imported Italian delicacies.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E8DFC9] space-y-3 shadow-2xs hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-[#252721]/10 text-[#252721] flex items-center justify-center font-bold">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-base font-bold text-[#252721]">
                  Inclusive Workplace
                </h3>
                <p className="text-xs text-[#736B5C] leading-relaxed">
                  A multi-cultural whānau celebrating shared heritage, language weeks, and regular plant kitchen lunches.
                </p>
              </div>
            </div>
          </section>

          {/* Current Job Openings with Department Filters */}
          <section id="open-roles" className="space-y-6 pt-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E4DAC6] pb-4">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
                  Current Opportunities
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#252721] mt-0.5">
                  Explore Roles at East Tamaki & Auckland HQ
                </h2>
              </div>

              {/* Department Filters */}
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'All Openings', value: 'all' },
                  { label: 'Culinary Production', value: 'culinary' },
                  { label: 'Quality & Tech', value: 'quality' },
                  { label: 'Supply Chain', value: 'supply' },
                  { label: 'Commercial & Sales', value: 'commercial' }
                ].map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => setDepartmentFilter(tab.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      departmentFilter === tab.value
                        ? 'bg-[#C94F3D] text-white shadow-2xs'
                        : 'bg-white text-[#736B5C] hover:bg-[#FAF6EE] border border-[#E8DFC9]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Job Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl border border-[#E8DFC9] p-6 space-y-4 hover:border-[#C94F3D]/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#596746]/10 text-[#596746]">
                          {job.department}
                        </span>
                        <h3 className="font-editorial text-lg font-bold text-[#252721] mt-1.5">
                          {job.title}
                        </h3>
                      </div>
                      <span className="text-[11px] font-semibold text-[#8C8271] bg-[#FAF6EE] px-2.5 py-1 rounded-md border border-[#E8DFC9] shrink-0">
                        {job.type}
                      </span>
                    </div>

                    <p className="text-xs text-[#524B3D] leading-relaxed">
                      {job.description}
                    </p>

                    <div className="space-y-1.5 pt-1">
                      {job.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-[11px] text-[#736B5C]">
                          <Check className="w-3.5 h-3.5 text-[#596746] shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#F2EBDC] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 text-xs text-[#8C8271]">
                      <MapPin className="w-3.5 h-3.5 text-[#C94F3D]" />
                      <span>{job.location}</span>
                    </div>

                    <button
                      onClick={() => handleApplyClick(job)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FAF6EE] hover:bg-[#C94F3D] text-[#252721] hover:text-white text-xs font-semibold rounded-lg border border-[#D5C9B3] hover:border-[#C94F3D] transition-colors cursor-pointer"
                    >
                      <span>Apply for Role</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Offer Verification Callout Banner */}
          <div className="bg-gradient-to-r from-[#2A3423] to-[#3A4930] rounded-2xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-emerald-300 shrink-0">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-editorial text-xl sm:text-2xl font-bold">
                  Already Received an Employment Offer Letter?
                </h3>
                <p className="text-xs sm:text-sm text-[#D5CDBC] max-w-xl">
                  Authenticate your official reference number (e.g. <code className="bg-white/15 px-1.5 py-0.5 rounded font-mono">OFF-2026-CZY9LD</code>), review issuing credentials, and access verified PDF records.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setActiveTab('verify');
                window.scrollTo({ top: 100, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#E7C85A] hover:bg-[#DFBF4E] text-[#252721] text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-colors whitespace-nowrap cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4" />
              <span>Verify My Offer Letter</span>
            </button>
          </div>

          {/* Application & Expression of Interest Form */}
          <section id="apply-form-section" className="bg-white rounded-3xl border border-[#E8DFC9] p-8 sm:p-12 max-w-3xl mx-auto shadow-sm">
            <div className="text-center mb-8 space-y-1">
              <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
                Direct Talent Submission
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#252721]">
                {selectedJob ? `Apply: ${selectedJob.title}` : 'Submit an Expression of Interest'}
              </h3>
              <p className="text-xs sm:text-sm text-[#736B5C]">
                Send your credentials directly to the Delmaine HR & People team at our Auckland facility.
              </p>
            </div>

            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-editorial text-xl font-bold text-[#252721]">
                  Thank you, {formData.name}!
                </h4>
                <p className="text-xs sm:text-sm text-[#736B5C] max-w-md mx-auto leading-relaxed">
                  Your application for {formData.role || 'Delmaine Careers'} has been securely routed to our hiring coordinators. If shortlisted, our team will contact you via email or phone.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setSelectedJob(null);
                  }}
                  className="px-4 py-2 bg-[#FAF6EE] text-[#252721] text-xs font-semibold rounded-lg border border-[#D5C9B3] hover:bg-[#EFE7D8]"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {selectedJob && (
                  <div className="bg-[#FAF6EE] p-3 rounded-xl border border-[#E8DFC9] flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[#736B5C]">Selected Role: </span>
                      <span className="font-bold text-[#252721]">{selectedJob.title}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedJob(null);
                        setFormData((prev) => ({ ...prev, role: '' }));
                      }}
                      className="text-[#C94F3D] hover:underline font-semibold"
                    >
                      Clear
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#252721] mb-1">
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Liam Taylor"
                      className="w-full text-xs sm:text-sm bg-[#FAF6EE] border border-[#D5C9B3] rounded-xl px-3.5 py-2.5 text-[#252721] focus:outline-none focus:ring-2 focus:ring-[#C94F3D]"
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
                      placeholder="liam.taylor@example.co.nz"
                      className="w-full text-xs sm:text-sm bg-[#FAF6EE] border border-[#D5C9B3] rounded-xl px-3.5 py-2.5 text-[#252721] focus:outline-none focus:ring-2 focus:ring-[#C94F3D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#252721] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+64 21 000 0000"
                      className="w-full text-xs sm:text-sm bg-[#FAF6EE] border border-[#D5C9B3] rounded-xl px-3.5 py-2.5 text-[#252721] focus:outline-none focus:ring-2 focus:ring-[#C94F3D]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#252721] mb-1">
                      Department of Interest
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full text-xs sm:text-sm bg-[#FAF6EE] border border-[#D5C9B3] rounded-xl px-3.5 py-2.5 text-[#252721] focus:outline-none focus:ring-2 focus:ring-[#C94F3D]"
                    >
                      <option value="culinary">Culinary & Pasta Lamination</option>
                      <option value="qa">Food Tech & Quality Assurance</option>
                      <option value="warehouse">Supply Chain & Cold Logistics</option>
                      <option value="sales">Commercial & Customer Accounts</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252721] mb-1">
                    LinkedIn or Portfolio URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={formData.linkedIn}
                    onChange={(e) => setFormData({ ...formData, linkedIn: e.target.value })}
                    placeholder="https://linkedin.com/in/liamtaylor"
                    className="w-full text-xs sm:text-sm bg-[#FAF6EE] border border-[#D5C9B3] rounded-xl px-3.5 py-2.5 text-[#252721] focus:outline-none focus:ring-2 focus:ring-[#C94F3D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252721] mb-1">
                    Brief Experience & Culinary Passion
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your previous experience in commercial kitchens, food processing, or why you want to work at Delmaine..."
                    className="w-full text-xs sm:text-sm bg-[#FAF6EE] border border-[#D5C9B3] rounded-xl px-3.5 py-2.5 text-[#252721] focus:outline-none focus:ring-2 focus:ring-[#C94F3D]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Candidate Application</span>
                </button>
              </form>
            )}
          </section>
        </>
      )}

    </div>
  );
};
