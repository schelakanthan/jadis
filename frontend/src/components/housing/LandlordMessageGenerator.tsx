'use client';

import { useMemo, useState } from 'react';
import { Copy, Check, MessageSquare, RotateCcw } from 'lucide-react';
import { GENERATED_MESSAGE_TEMPLATES } from '../../lib/housing/mock-data';
import type { LandlordEnquiry } from '../../types/housing';

export default function LandlordMessageGenerator() {
  const [enquiry, setEnquiry] = useState<LandlordEnquiry>({
    salutation: '',
    propertyReference: '',
    occupants: 1,
    moveInDate: '',
    status: 'student',
    extraDetails: '',
  });
  const [copied, setCopied] = useState<'german' | 'english' | null>(null);

  const generated = useMemo(() => {
    const template = GENERATED_MESSAGE_TEMPLATES[enquiry.status];
    const replace = (str: string) =>
      str
        .replace(/\{salutation\}/g, enquiry.salutation || 'Damen und Herren')
        .replace(/\{reference\}/g, enquiry.propertyReference || '[Wohnungsreferenz]')
        .replace(/\{occupants\}/g, String(enquiry.occupants))
        .replace(
          /\{moveIn\}/g,
          enquiry.moveInDate || '[Einzugsdatum]'
        )
        .replace(
          /\{extra\}/g,
          enquiry.extraDetails.trim() ? `${enquiry.extraDetails.trim()}\n\n` : ''
        );
    return {
      german: replace(template.german),
      english: replace(template.english),
    };
  }, [enquiry]);

  const copy = async (kind: 'german' | 'english') => {
    try {
      await navigator.clipboard.writeText(generated[kind]);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      /* clipboard not available */
    }
  };

  const reset = () => {
    setEnquiry({
      salutation: '',
      propertyReference: '',
      occupants: 1,
      moveInDate: '',
      status: 'student',
      extraDetails: '',
    });
    setCopied(null);
  };

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-[#A78BFA]" />
          <div>
            <h2 className="text-lg font-semibold text-[#F8FAFC]">German landlord message generator</h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Generate a polite German rental enquiry and its English translation.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-1.5 text-xs text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {/* Form */}
        <div className="space-y-3">
          <div>
            <label htmlFor="lm-salutation" className="block text-xs font-medium text-[#94A3B8]">
              Landlord salutation (optional)
            </label>
            <input
              id="lm-salutation"
              type="text"
              value={enquiry.salutation}
              onChange={(e) => setEnquiry({ ...enquiry, salutation: e.target.value })}
              placeholder="Frau Müller / Herr Schmidt / Team"
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>

          <div>
            <label htmlFor="lm-reference" className="block text-xs font-medium text-[#94A3B8]">
              Property reference
            </label>
            <input
              id="lm-reference"
              type="text"
              value={enquiry.propertyReference}
              onChange={(e) => setEnquiry({ ...enquiry, propertyReference: e.target.value })}
              placeholder="e.g. Prop-1 / Südvorstadt 2-room"
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="lm-occupants" className="block text-xs font-medium text-[#94A3B8]">
                Number of occupants
              </label>
              <input
                id="lm-occupants"
                type="number"
                min={1}
                value={enquiry.occupants}
                onChange={(e) =>
                  setEnquiry({ ...enquiry, occupants: Number(e.target.value) || 1 })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>

            <div>
              <label htmlFor="lm-movein" className="block text-xs font-medium text-[#94A3B8]">
                Desired move-in date
              </label>
              <input
                id="lm-movein"
                type="date"
                value={enquiry.moveInDate}
                onChange={(e) => setEnquiry({ ...enquiry, moveInDate: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
          </div>

          <div>
            <label htmlFor="lm-status" className="block text-xs font-medium text-[#94A3B8]">
              Employment / study status
            </label>
            <select
              id="lm-status"
              value={enquiry.status}
              onChange={(e) =>
                setEnquiry({ ...enquiry, status: e.target.value as LandlordEnquiry['status'] })
              }
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="student">Student</option>
              <option value="employed">Employed</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="lm-extra" className="block text-xs font-medium text-[#94A3B8]">
              Optional message details
            </label>
            <textarea
              id="lm-extra"
              rows={3}
              value={enquiry.extraDetails}
              onChange={(e) => setEnquiry({ ...enquiry, extraDetails: e.target.value })}
              placeholder="Any additional details you'd like to add (optional)"
              className="mt-1.5 w-full resize-none rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>
        </div>

        {/* Output */}
        <div className="space-y-4">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                German message
              </p>
              <button
                type="button"
                onClick={() => copy('german')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/40 bg-[#0E1422] px-2.5 py-1 text-xs text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
              >
                {copied === 'german' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </>
                )}
              </button>
            </div>
            <pre className="whitespace-pre-wrap rounded-xl border border-slate-700/30 bg-[#0E1422] p-4 font-sans text-sm leading-relaxed text-[#F8FAFC]">
{generated.german}
            </pre>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                English translation
              </p>
              <button
                type="button"
                onClick={() => copy('english')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/40 bg-[#0E1422] px-2.5 py-1 text-xs text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
              >
                {copied === 'english' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </>
                )}
              </button>
            </div>
            <pre className="whitespace-pre-wrap rounded-xl border border-slate-700/30 bg-[#0E1422] p-4 font-sans text-sm leading-relaxed text-[#F8FAFC]">
{generated.english}
            </pre>
          </div>
        </div>
      </div>

      <p className="mt-4 text-[11px] text-[#64748B]">
        Generated locally from a fixed template. No message is sent — this is a demo tool. Real
        German landlord messaging will be available when the AI backend is connected.
      </p>
    </section>
  );
}