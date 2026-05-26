import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { CheckSquare, FileText, Mail, MapPin } from 'lucide-react';
import { EMAILJS_CONFIG, RECIPIENT_EMAIL } from '../lib/emailjs';
import { buildPortfolioPayload } from '../lib/emailPayload';

export default function ContactSection() {
  const [form, setForm] = useState({
    company: '',
    name: '',
    details: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const showStatus = (type, message) => {
    setStatus({ type, message });
    if (type === 'success') {
      setTimeout(() => setStatus({ type: '', message: '' }), 6000);
    }
  };

  const handleSubmit = async () => {
    const { company, name, details, message } = form;
    if (!name.trim() || !details.trim()) {
      showStatus('error', 'Name and Contact Details are mandatory.');
      return;
    }

    setSubmitting(true);
    try {
      const body = [
        message.trim() || 'No additional details provided.',
        company.trim() ? `Company: ${company.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');

      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        buildPortfolioPayload({
          firstName: name.trim(),
          lastName: company.trim() || 'PRO-TECH Contact',
          contact: details.trim(),
          message: body,
        }),
        EMAILJS_CONFIG.publicKey
      );

      showStatus(
        'success',
        `Thank you ${name.trim()}! Your inquiry has been routed to Directors Pratik Kalaskar & Sanket Shinde.`
      );
      setForm({ company: '', name: '', details: '', message: '' });
    } catch (err) {
      console.error(err);
      showStatus('error', 'Failed to send message. Please check EmailJS configuration or try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-xs font-extrabold tracking-[0.2em] uppercase text-brand-500">DIRECT CONNECT</h2>
            <p className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
              Talk To Our Engineering Directors
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Have technical prints, 3D files, or operational bottlenecks? Share your details with our directors for
              specialized engineering review.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40">
              <div className="text-xs font-bold text-brand-500 mb-1">Director - Technical Design</div>
              <div className="text-base font-bold text-slate-900 dark:text-white">Pratik Kalaskar</div>
              <div className="text-xs text-slate-500 font-medium">M. Tech. Mechanical Design</div>
              <div className="text-sm font-extrabold mt-2 text-slate-800 dark:text-slate-200">+91 7721924997</div>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40">
              <div className="text-xs font-bold text-brand-500 mb-1">Director - Production Operations</div>
              <div className="text-base font-bold text-slate-900 dark:text-white">Sanket Shinde</div>
              <div className="text-xs text-slate-500 font-medium">B.E. Mechanical</div>
              <div className="text-sm font-extrabold mt-2 text-slate-800 dark:text-slate-200">+91 7798153838</div>
            </div>
          </div>

          <div className="space-y-2 text-xs font-semibold text-slate-500">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-500 shrink-0" />
              <span>GAT No. 223, Dehu-Alandi Road, near D-MART, Moshi, Pune – 411062</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-500 shrink-0" />
              <a href={`mailto:${RECIPIENT_EMAIL}`} className="hover:text-brand-500 transition">
                {RECIPIENT_EMAIL}
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="text-brand-500 w-5 h-5" /> Send RFP / Custom Query
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Company Name</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={handleChange('company')}
                  placeholder="e.g. Anandji Haridas"
                  className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Point of Contact</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="e.g. Mr. Patil"
                  className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Primary Contact Email / Phone</label>
              <input
                type="text"
                value={form.details}
                onChange={handleChange('details')}
                placeholder="e.g. quality@yourcompany.com"
                className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400">
                Technical Specifications or Part Details
              </label>
              <textarea
                rows={4}
                value={form.message}
                onChange={handleChange('message')}
                placeholder="Briefly describe raw material requirements, quantities, or tolerance standards..."
                className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm"
              />
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full p-3.5 rounded-lg bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition shadow-md flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <CheckSquare className="w-4 h-4" /> {submitting ? 'Sending...' : 'Send Message To Directors'}
            </button>

            {status.message && (
              <div
                className={`p-3 rounded-lg text-xs text-center font-bold border ${
                  status.type === 'success'
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                    : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                }`}
              >
                {status.message}
              </div>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500">
            Industrial Shed operations are open Monday to Saturday (9:00 AM to 7:00 PM).
          </div>
        </div>
      </div>
    </section>
  );
}
