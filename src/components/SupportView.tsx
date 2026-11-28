import React, { useState } from 'react';
import { 
  Mail, 
  Clock, 
  MessageSquare, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  CheckCircle2, 
  Copy, 
  Check, 
  ShieldCheck, 
  Headphones, 
  FileText,
  AlertCircle,
  ArrowRight,
  Loader2
} from 'lucide-react';

interface SupportViewProps {
  onNavigateTracking: (trackingNumber?: string) => void;
  darkMode: boolean;
}

export const SupportView: React.FC<SupportViewProps> = ({
  onNavigateTracking,
  darkMode,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    trackingNumber: '',
    category: 'tracking_inquiry',
    message: ''
  });

  const supportEmail = 'fedeex14outlook.com';

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(supportEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setLoading(true);
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'a81a4bc1-aa64-4295-ae7b-d63f2bd1b75f',
          subject: `New Cargo Dispatch Inquiry from ${formData.name}`,
          name: formData.name,
          email: formData.email,
          tracking_number: formData.trackingNumber || 'N/A',
          category: formData.category,
          message: formData.message,
          to: 'fedeex14outlook.com'
        })
      });

      const result = await response.json();
      if (result.success) {
        setFormSubmitted(true);
      } else {
        setErrorMessage(result.message || 'Failed to submit inquiry. Please try again.');
      }
    } catch (err) {
      setErrorMessage('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      question: 'How frequently is real-time shipment telemetry updated?',
      answer: 'Our global scanning checkpoints at all 8 major facilities, aircraft ramps, and transit corridors stream telemetry instantaneously upon optical and barcode induction. In-flight air cargo altitude and GPS coordinates are updated continuously.'
    },
    {
      question: 'What do the different FedEEXX status indicators mean?',
      answer: 'Shipment Created (manifest generated), Package Received (inducted at origin facility), In Transit (moving via air or ground freight), Processing (under sorting or customs inspection), Out For Delivery (on courier vehicle), and Delivered (recipient signature captured).'
    },
    {
      question: 'How do I resolve customs or clearance holds on international freight?',
      answer: 'Our licensed in-house customs brokerage at each hub handles regulatory clearances. If supplementary documentation or duty payments are required, dispatch will contact the listed recipient email directly with instructions.'
    },
    {
      question: 'Can I re-route or hold a package at a FedEEXX facility for pickup?',
      answer: 'Yes. Authorized account holders or recipients can request a hold at any of our 8 official global facilities before the package is marked "Out For Delivery" by contacting our support team with the tracking number.'
    },
    {
      question: 'Where can I find my tracking number?',
      answer: 'Your tracking number is printed on your air waybill (AWB) or provided in your booking confirmation email in the standard FedEEXX format (e.g., NXG123456789).'
    }
  ];

  return (
    <div className={`space-y-12 pb-16 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      {/* Header Banner */}
      <div className={`relative overflow-hidden border-b ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-[#F2F2F2] border-slate-200 text-slate-900'
      }`}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#4D148C]/15 via-[#FF6200]/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold bg-[#4D148C]/10 text-[#4D148C] dark:bg-purple-900/40 dark:text-purple-300 border border-[#4D148C]/20">
              <Headphones className="w-3.5 h-3.5 text-[#FF6200]" />
              <span>FEDEEXX CUSTOMER CARE & DISPATCH</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
              How Can We <span className="text-[#4D148C] dark:text-purple-400">Help You?</span>
            </h1>
            
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
              Contact our 24/7 global support team, submit a cargo inquiry, or review common questions regarding tracking and customs clearances.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Highlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email Support Card (Prominently featured) */}
          <div className={`p-6 sm:p-7 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
            darkMode 
              ? 'bg-slate-900/90 border-slate-800 shadow-lg' 
              : 'bg-white border-purple-200 shadow-md ring-1 ring-purple-100'
          }`}>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#4D148C]/10 dark:bg-purple-900/40 flex items-center justify-center text-[#4D148C] dark:text-purple-400 border border-[#4D148C]/20">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6200]">Official Support Channel</span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1 leading-snug">
                  Need help with your shipment? Contact FedEEXX Support.
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2">
                  Our dedicated dispatchers and support specialists are standing by 24/7.
                </p>
              </div>

              {/* Email Address Display Box */}
              <div className={`p-3.5 rounded-xl border flex items-center justify-between ${
                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-purple-50/70 border-purple-200'
              }`}>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Official Support Email</span>
                  <span className="font-mono font-bold text-sm text-[#4D148C] dark:text-purple-300 select-all">
                    {supportEmail}
                  </span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 text-slate-400 hover:text-[#4D148C] dark:hover:text-white transition-colors cursor-pointer rounded-lg hover:bg-white dark:hover:bg-slate-900 shadow-xs"
                  title="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-6">
              <a
                href={`mailto:${supportEmail}`}
                className="w-full bg-[#4D148C] hover:bg-[#3b0f6e] text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#FF6200]" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* Quick Tracking Query Card */}
          <div className={`p-6 sm:p-7 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
            darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Self-Service Lookup</span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1">
                  Instant Telemetry
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2">
                  Check status, facility milestones, and estimated delivery times instantly using your tracking number.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={() => onNavigateTracking()}
                className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer border ${
                  darkMode 
                    ? 'bg-slate-950 hover:bg-slate-800 text-white border-slate-700' 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                }`}
              >
                <span>Open Tracking Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Contact Form & FAQ Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inquiry Form */}
          <div className={`lg:col-span-6 p-6 sm:p-8 rounded-2xl border ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <div className="space-y-2 mb-6">
              <div className="inline-flex items-center space-x-1.5 text-xs font-extrabold text-[#4D148C] dark:text-purple-400 uppercase tracking-wider">
                <MessageSquare className="w-3.5 h-3.5 text-[#FF6200]" />
                <span>Submit Ticket</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                Contact Cargo Dispatch
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Provide your shipment details and inquiry. Submissions route directly to <span className="font-bold text-[#4D148C] dark:text-purple-300">{supportEmail}</span>.
              </p>
            </div>

            {formSubmitted ? (
              <div className={`p-6 rounded-xl text-center space-y-4 border ${
                darkMode ? 'bg-emerald-950/30 border-emerald-800/60 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
              }`}>
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <div>
                  <h4 className="font-extrabold text-lg">Inquiry Received</h4>
                  <p className="text-xs sm:text-sm mt-1">
                    Thank you! Your inquiry has been successfully dispatched to <span className="font-bold">{supportEmail}</span>. Our dispatch team will review and reply shortly.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({ name: '', email: '', trackingNumber: '', category: 'tracking_inquiry', message: '' });
                  }}
                  className="text-xs font-bold underline cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs font-semibold flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm border font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                        darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm border font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                        darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Tracking Number (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.trackingNumber}
                      onChange={(e) => setFormData({ ...formData, trackingNumber: e.target.value.toUpperCase() })}
                      placeholder="e.g. NXG123456789"
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm border font-mono font-bold uppercase transition-colors focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                        darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm border font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                        darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="tracking_inquiry">Tracking & Status Update</option>
                      <option value="customs_brokerage">Customs & Duties Clearance</option>
                      <option value="reroute_hold">Hold at Facility / Reroute</option>
                      <option value="commercial_freight">Commercial Air Cargo Booking</option>
                      <option value="general_support">General Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Message Details *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your inquiry, package contents, or urgent dispatch instructions..."
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm border font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                      darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#FF6200] hover:bg-[#e05600] active:bg-[#cc4e00] text-white font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting to Dispatch...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* FAQs Accordion */}
          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-1">
              <div className="inline-flex items-center space-x-1.5 text-xs font-extrabold text-[#FF6200] uppercase tracking-wider">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Knowledge Base</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className={`rounded-2xl border transition-all ${
                      darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 dark:text-white cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <span className="p-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0">
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
