import React, { useState } from 'react';
import {
  Search,
  CheckCircle,
  AlertCircle,
  FileText,
  Download,
  ExternalLink,
  Building,
  Mail,
  Phone,
  Calendar,
  ShieldCheck,
  RefreshCw,
  FileCheck2,
  Eye,
  FileBadge2,
  Info
} from 'lucide-react';

export interface OfferCompany {
  _id?: string;
  name?: string;
  email?: string;
  phone?: string;
}

export interface OfferFile {
  url: string;
  originalName?: string;
  size?: number;
  format?: string;
}

export interface OfferData {
  _id?: string;
  reference: string;
  status?: string;
  company?: OfferCompany;
  file?: OfferFile;
  notes?: string;
  createdAt?: string;
}

export interface OfferLetterVerificationProps {
  initialReference?: string;
  className?: string;
}

export const OfferLetterVerification: React.FC<OfferLetterVerificationProps> = ({
  initialReference = '',
  className = ''
}) => {
  const [reference, setReference] = useState(initialReference);
  const [isLoading, setIsLoading] = useState(false);
  const [offer, setOffer] = useState<OfferData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const cleanRef = reference.trim().toUpperCase();
    if (!cleanRef) {
      setError('Please enter a valid Offer Letter Reference Number.');
      setOffer(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      // API call with query params: companyId and reference
      const companyId = '6b07fcbcd4520adeb0794161';
      const url = `https://offer-letter-app-one.vercel.app/api/v1/public/offers?companyId=${encodeURIComponent(
        companyId
      )}&reference=${encodeURIComponent(cleanRef)}`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Accept: 'application/json'
        }
      });

      const result = await response.json();

      if (response.ok && result?.success && result?.data) {
        setOffer(result.data);
        setError(null);
      } else {
        setOffer(null);
        setError(
          result?.message ||
            'Offer letter not found. Please verify your reference number and try again.'
        );
      }
    } catch (err: any) {
      setOffer(null);
      setError(
        'Unable to complete verification at this time. Please check your network connection and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Automatically uppercase and clean
    setReference(e.target.value.toUpperCase());
    if (error) setError(null);
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return null;
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    return `${(kb / 1024).toFixed(1)} MB`;
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-NZ', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const getStatusBadge = (status?: string) => {
    const s = (status || '').toLowerCase();
    if (s === 'approved') {
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
          Approved & Verified
        </span>
      );
    }
    if (s === 'sent') {
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-300">
          Sent
        </span>
      );
    }
    if (s === 'draft') {
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-300">
          Draft
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-300">
        {status || 'Recorded'}
      </span>
    );
  };

  const isPdf = (file?: OfferFile) => {
    if (!file) return false;
    const format = (file.format || '').toLowerCase();
    const url = (file.url || '').toLowerCase();
    return format === 'pdf' || url.endsWith('.pdf') || url.includes('/pdf/');
  };

  const isImage = (file?: OfferFile) => {
    if (!file) return false;
    const format = (file.format || '').toLowerCase();
    const url = (file.url || '').toLowerCase();
    const imageFormats = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg'];
    return (
      imageFormats.includes(format) ||
      imageFormats.some((ext) => url.endsWith(`.${ext}`))
    );
  };

  return (
    <div className={`w-full max-w-5xl mx-auto space-y-8 ${className}`}>
      {/* Header Title Section */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#596746]/10 text-[#596746] text-xs font-bold tracking-wide uppercase">
          <ShieldCheck className="w-4 h-4 text-[#596746]" />
          <span>Official Verification Portal</span>
        </div>
        <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#252721] tracking-tight">
          Offer Letter & Document Verification
        </h2>
        <p className="text-sm sm:text-base text-[#61594A] max-w-2xl mx-auto">
          Authenticate and inspect official Delmaine employment offers, contracts, and credential records in real time using your unique reference number.
        </p>
      </div>

      {/* Verification Search Bar Card */}
      <div className="bg-white rounded-2xl border border-[#E4DAC6] p-4 sm:p-6 shadow-md transition-shadow hover:shadow-lg">
        <form onSubmit={handleSearch} className="space-y-3">
          <label
            htmlFor="offer-ref-input"
            className="block text-xs font-bold uppercase tracking-wider text-[#736B5C]"
          >
            Enter Reference Number (e.g. OFF-2026-CZY9LD)
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9E9481]">
                <FileBadge2 className="w-5 h-5" />
              </div>
              <input
                id="offer-ref-input"
                type="text"
                value={reference}
                onChange={handleInputChange}
                placeholder="e.g. OFF-2026-CZY9LD"
                className="w-full pl-11 pr-4 py-3 bg-[#FAF6EE] text-[#252721] font-mono text-sm sm:text-base font-semibold border border-[#D5C9B3] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C94F3D] focus:border-transparent transition-all placeholder:text-[#AAA08E] tracking-wider uppercase"
                disabled={isLoading}
              />
              {reference && !isLoading && (
                <button
                  type="button"
                  onClick={() => {
                    setReference('');
                    setError(null);
                  }}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-xs text-[#9E9481] hover:text-[#252721]"
                >
                  Clear
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading || !reference.trim()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C94F3D] hover:bg-[#B33E2E] disabled:bg-[#C94F3D]/60 text-white font-semibold text-sm rounded-xl shadow-xs transition-all cursor-pointer disabled:cursor-not-allowed whitespace-nowrap active:scale-[0.99]"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Verifying Record...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Verify Reference</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between text-xs text-[#8C8271] pt-1">
            <span className="flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-[#596746]" />
              Secure live lookup against authorized immigration & HR databases.
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] text-[#A69B88]">
              Press [Enter] to search
            </span>
          </div>
        </form>
      </div>

      {/* Loading Skeleton / Spinner State */}
      {isLoading && (
        <div className="bg-white rounded-2xl border border-[#E4DAC6] p-10 text-center space-y-4 shadow-sm animate-pulse">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#FAF6EE] flex items-center justify-center">
            <RefreshCw className="w-6 h-6 text-[#C94F3D] animate-spin" />
          </div>
          <div>
            <h3 className="font-editorial text-lg font-bold text-[#252721]">
              Connecting to Document Verification Network...
            </h3>
            <p className="text-xs text-[#736B5C] mt-1">
              Validating signature, reference hash, and cryptographic authenticity.
            </p>
          </div>
        </div>
      )}

      {/* Error Alert State */}
      {!isLoading && error && (
        <div className="bg-[#FFF5F5] border border-red-200 rounded-2xl p-6 sm:p-7 shadow-xs">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-red-100 rounded-xl text-red-600 shrink-0">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 flex-1">
              <h3 className="font-editorial text-lg font-bold text-red-900">
                Verification Unsuccessful
              </h3>
              <p className="text-xs sm:text-sm text-red-700 leading-relaxed">
                {error}
              </p>
              <div className="pt-2 text-xs text-red-800">
                <span className="font-semibold">Troubleshooting tips:</span>
                <ul className="list-disc list-inside mt-1 space-y-0.5 text-[#736B5C]">
                  <li>Check for any missing hyphens or characters (e.g. <code className="bg-white/80 px-1 py-0.5 rounded font-mono">OFF-2026-CZY9LD</code>).</li>
                  <li>Ensure the offer was officially approved and issued by the hiring agency or company.</li>
                  <li>Contact Delmaine HR or your talent representative if you believe this is an error.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Result Card */}
      {!isLoading && offer && (
        <div className="bg-white rounded-2xl border-2 border-[#596746]/40 shadow-lg overflow-hidden animate-in fade-in duration-300">
          {/* Card Top Banner */}
          <div className="bg-gradient-to-r from-[#2B3524] to-[#3C4A32] text-white p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shrink-0">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                      Verified Genuine Document
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-xs text-emerald-200">Official Record</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-mono font-bold tracking-wider mt-0.5">
                    {offer.reference}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {getStatusBadge(offer.status)}
                {offer.file?.url && (
                  <a
                    href={offer.file.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg border border-white/20 transition-colors backdrop-blur-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Original</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="p-6 sm:p-8 border-b border-[#E4DAC6] bg-[#FAF6EE]/50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Reference & Issue Date */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#736B5C] uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#C94F3D]" />
                  Issue Date & Timestamp
                </span>
                <p className="text-sm font-semibold text-[#252721]">
                  {formatDate(offer.createdAt)}
                </p>
                {offer.notes && (
                  <p className="text-xs text-[#596746] font-medium pt-1">
                    Status Note: {offer.notes}
                  </p>
                )}
              </div>

              {/* Issuing Organisation */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#736B5C] uppercase tracking-wider flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-[#C94F3D]" />
                  Issuing Organisation
                </span>
                <p className="text-sm font-semibold text-[#252721]">
                  {offer.company?.name || 'Delmaine Fine Foods Limited'}
                </p>
                <div className="text-xs text-[#736B5C] space-y-0.5">
                  {offer.company?.email && (
                    <p className="flex items-center gap-1">
                      <Mail className="w-3 h-3 text-[#9E9481]" />
                      <span>{offer.company.email}</span>
                    </p>
                  )}
                  {offer.company?.phone && (
                    <p className="flex items-center gap-1">
                      <Phone className="w-3 h-3 text-[#9E9481]" />
                      <span>{offer.company.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Document Metadata */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#736B5C] uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#C94F3D]" />
                  Document Information
                </span>
                <p className="text-sm font-semibold text-[#252721] truncate" title={offer.file?.originalName}>
                  {offer.file?.originalName || 'Offer_Letter.pdf'}
                </p>
                <p className="text-xs text-[#736B5C]">
                  Format: <span className="uppercase font-mono font-semibold">{offer.file?.format || (isPdf(offer.file) ? 'PDF' : 'DOC')}</span>
                  {offer.file?.size ? ` · ${formatFileSize(offer.file.size)}` : ''}
                </p>
              </div>
            </div>
          </div>

          {/* Document Preview & Viewer Section */}
          <div className="p-6 sm:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="font-editorial text-xl font-bold text-[#252721] flex items-center gap-2">
                  <Eye className="w-5 h-5 text-[#596746]" />
                  Official Document Preview
                </h4>
                <p className="text-xs text-[#736B5C] mt-0.5">
                  Interactive view of the verified offer letter document.
                </p>
              </div>

              {offer.file?.url && (
                <div className="flex items-center gap-2">
                  <a
                    href={offer.file.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#FAF6EE] hover:bg-[#EFE7D8] text-[#252721] text-xs font-semibold rounded-lg border border-[#D5C9B3] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open in New Tab</span>
                  </a>
                  <a
                    href={offer.file.url}
                    download={offer.file?.originalName || 'Offer_Letter.pdf'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-lg shadow-2xs transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                </div>
              )}
            </div>

            {/* Viewer Render */}
            <div className="bg-[#F4EFE6] rounded-xl border border-[#E4DAC6] overflow-hidden p-2 sm:p-4 min-h-[360px] sm:min-h-[420px] flex items-center justify-center">
              {offer.file?.url ? (
                isPdf(offer.file) ? (
                  <div className="w-full h-[520px] sm:h-[650px] rounded-lg overflow-hidden border border-[#D5C9B3] bg-white shadow-inner flex flex-col">
                    <iframe
                      src={`${offer.file.url}#toolbar=1&navpanes=0&scrollbar=1`}
                      title="Offer Letter Document Preview"
                      className="w-full h-full flex-1 border-0"
                    />
                  </div>
                ) : isImage(offer.file) ? (
                  <div className="w-full flex flex-col items-center justify-center py-2 sm:py-4">
                    <img
                      src={offer.file.url}
                      alt="Offer Document"
                      className="max-h-[500px] sm:max-h-[600px] w-auto max-w-full object-contain mx-auto rounded-xl shadow-md border border-[#D5C9B3] bg-white"
                    />
                  </div>
                ) : (
                  <div className="text-center py-12 px-4 space-y-4">
                    <FileCheck2 className="w-12 h-12 text-[#596746] mx-auto" />
                    <div className="space-y-1">
                      <p className="font-semibold text-sm text-[#252721]">
                        Document is ready for review
                      </p>
                      <p className="text-xs text-[#736B5C]">
                        {offer.file.originalName || 'Offer letter file is attached to this record.'}
                      </p>
                    </div>
                    <a
                      href={offer.file.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-lg shadow-xs transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Offer Document</span>
                    </a>
                  </div>
                )
              ) : (
                <div className="text-center py-12 text-xs text-[#736B5C]">
                  No document file was linked to this verified reference record.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Helpful Info Footer */}
      {!offer && !isLoading && !hasSearched && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-white/70 border border-[#E8DFC9] p-5 rounded-xl space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#C94F3D]/10 text-[#C94F3D] flex items-center justify-center font-bold">
              1
            </div>
            <h4 className="font-editorial text-sm font-bold text-[#252721]">
              Locate Reference Code
            </h4>
            <p className="text-xs text-[#736B5C] leading-relaxed">
              Find your unique reference number on the top-right corner of your official offer email or physical letter.
            </p>
          </div>

          <div className="bg-white/70 border border-[#E8DFC9] p-5 rounded-xl space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#596746]/10 text-[#596746] flex items-center justify-center font-bold">
              2
            </div>
            <h4 className="font-editorial text-sm font-bold text-[#252721]">
              Instant Verification
            </h4>
            <p className="text-xs text-[#736B5C] leading-relaxed">
              Our central registry verifies the issue date, authorized signature, and current approval status.
            </p>
          </div>

          <div className="bg-white/70 border border-[#E8DFC9] p-5 rounded-xl space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#B96C4C]/10 text-[#B96C4C] flex items-center justify-center font-bold">
              3
            </div>
            <h4 className="font-editorial text-sm font-bold text-[#252721]">
              Download Authenticated Copy
            </h4>
            <p className="text-xs text-[#736B5C] leading-relaxed">
              Preview and save your tamper-evident PDF or image document for visa, bank, or immigration purposes.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
