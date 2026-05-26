import { useMemo, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Cpu, PenTool, Send, ShieldCheck } from 'lucide-react';
import { rfqMaterials, rfqTargets, rfqVolumes } from '../data/services';
import { calculateRfqEstimate } from '../lib/rfqCalculator';
import { EMAILJS_CONFIG } from '../lib/emailjs';
import { buildPortfolioPayload } from '../lib/emailPayload';

const defaultQa = { cmm: true, fea: true, hardening: true, welding: true };

export default function RFQEstimator() {
  const [target, setTarget] = useState('fixtures');
  const [material, setMaterial] = useState('h13');
  const [volume, setVolume] = useState('proto');
  const [qa, setQa] = useState(defaultQa);
  const [contact, setContact] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const estimate = useMemo(
    () => calculateRfqEstimate({ target, material, volume, qa }),
    [target, material, volume, qa]
  );

  const qaChecksLabel = [
    qa.cmm && '3D Coordinate Report',
    qa.fea && 'Solid-stress Simulation',
    qa.hardening && 'Hardness Verification (HRC)',
    qa.welding && 'Weld Dye-Penetrant check',
  ]
    .filter(Boolean)
    .join(', ');

  const handleQaChange = (key) => (e) => {
    setQa((prev) => ({ ...prev, [key]: e.target.checked }));
  };

  const showStatus = (type, message) => {
    setStatus({ type, message });
    if (type === 'success') {
      setTimeout(() => setStatus({ type: '', message: '' }), 6000);
    }
  };

  const handleSubmit = async () => {
    const trimmed = contact.trim();
    if (!trimmed) {
      showStatus('error', 'Please specify a direct contact method.');
      return;
    }

    setSubmitting(true);
    try {
      const targetLabel = rfqTargets.find((t) => t.value === target)?.label ?? target;
      const materialLabel = rfqMaterials.find((m) => m.value === material)?.label ?? material;
      const volumeLabel = rfqVolumes.find((v) => v.id === volume)?.label ?? volume;

      const rfqMessage = [
        '--- PRO-TECH RFQ Submission ---',
        `Engineering target: ${targetLabel}`,
        `Material: ${materialLabel}`,
        `Batch size: ${volumeLabel}`,
        `QA checks: ${qaChecksLabel || 'None selected'}`,
        `Design hours: ${estimate.designHrs} Hrs`,
        `Lead time: ${estimate.totalDays} Days`,
        `Phase 1: ${estimate.phase1} Days | Phase 2: ${estimate.phase2} Days | Phase 3: ${estimate.phase3} Days`,
        `Contact: ${trimmed}`,
      ].join('\n');

      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        buildPortfolioPayload({
          firstName: 'RFQ',
          lastName: 'PRO-TECH Website',
          contact: trimmed,
          message: rfqMessage,
        }),
        EMAILJS_CONFIG.publicKey
      );

      showStatus(
        'success',
        'RFQ Profile Registered! Our team will send your complete blueprint roadmap via email/phone.'
      );
      setContact('');
    } catch (err) {
      console.error(err);
      showStatus('error', 'Failed to send RFQ. Please check EmailJS configuration or try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rfq-tool" className="py-24 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-extrabold tracking-[0.2em] uppercase text-brand-500">REAL-TIME PLANNER</h2>
          <p className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
            Interactive RFQ & Project Planner
          </p>
          <p className="text-slate-600 dark:text-slate-400">
            Map out design parameters, material profiles, and production amounts to build a customized engineering
            package ready for our directors to review.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-sm">
                  1
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Specify Job Requirements</h3>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Core Engineering Target</label>
                <select
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-medium focus:ring-2 focus:ring-brand-500"
                >
                  {rfqTargets.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                  Raw Material Specification
                </label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-medium focus:ring-2 focus:ring-brand-500"
                >
                  {rfqMaterials.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Desired Order Batch Size</label>
                <div className="grid grid-cols-4 gap-2">
                  {rfqVolumes.map((vol) => (
                    <button
                      key={vol.id}
                      type="button"
                      onClick={() => setVolume(vol.id)}
                      className={`py-2.5 rounded-lg border font-bold text-xs ${
                        volume === vol.id
                          ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-400'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {vol.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                  Mandatory QA Verification Protocols
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { key: 'cmm', label: '3D Coordinate Report' },
                    { key: 'fea', label: 'Solid-stress Simulation' },
                    { key: 'hardening', label: 'Hardness Verification (HRC)' },
                    { key: 'welding', label: 'Weld Dye-Penetrant check' },
                  ].map(({ key, label }) => (
                    <label
                      key={key}
                      className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={qa[key]}
                        onChange={handleQaChange(key)}
                        className="rounded border-slate-300 text-brand-500 focus:ring-brand-500"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-sm">
                    2
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Estimates & Lead-Times</h3>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-500 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> READY TO SUBMIT
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-center">
                  <div className="text-slate-500 text-xs font-bold uppercase tracking-wider">Design Phase</div>
                  <div className="text-2xl font-tech font-bold text-brand-600 dark:text-brand-400 mt-1">
                    {estimate.designHrs} Hrs
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">3D Modeling & FEA Analysis</div>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-center">
                  <div className="text-slate-500 text-xs font-bold uppercase tracking-wider">Lead Time</div>
                  <div className="text-2xl font-tech font-bold text-brand-600 dark:text-brand-400 mt-1">
                    {estimate.totalDays} Days
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Fabrication to Quality Check</div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-extrabold tracking-wider text-slate-500 uppercase">
                  PROJECT PHASES DETAILED TIMELINE
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between p-2 rounded bg-slate-50 dark:bg-slate-950 text-xs font-semibold">
                    <span className="flex items-center gap-1.5">
                      <PenTool className="w-3.5 h-3.5 text-blue-500" /> Phase 1: CAD Design & Modeling Simulation
                    </span>
                    <span className="text-slate-500">{estimate.phase1} Days</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-50 dark:bg-slate-950 text-xs font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-orange-500" /> Phase 2: CNC Milling & Tooling Execution
                    </span>
                    <span className="text-slate-500">{estimate.phase2} Days</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-50 dark:bg-slate-950 text-xs font-semibold">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Phase 3: QA Precision Dimensional Checks
                    </span>
                    <span className="text-slate-500">{estimate.phase3} Days</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
              <div className="text-xs text-slate-500 text-center">
                Our team can generate detailed pricing proposals within 24 hours of print submission.
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Your Phone or Email"
                  className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-sm font-medium focus:ring-2 focus:ring-brand-500 bg-slate-50 dark:bg-slate-950"
                />
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="bg-gradient-to-r from-brand-900 to-brand-600 text-white p-3 rounded-lg font-bold text-sm hover:shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Send className="w-4 h-4" /> {submitting ? 'Sending...' : 'Submit Tech Profile RFQ'}
                </button>
              </div>
              {status.message && (
                <div
                  className={`p-3 rounded-lg text-xs text-center font-semibold border ${
                    status.type === 'success'
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                      : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                  }`}
                >
                  {status.message}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
