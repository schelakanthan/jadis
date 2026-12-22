'use client';

import { FileText, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { RENTAL_DOCUMENTS } from '../../lib/housing/mock-data';

export default function RentalDocumentGuide() {
  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">German rental document guide</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Common documents landlords may request in Germany — and why.
          </p>
        </div>
        <span className="rounded-full border border-slate-700/40 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#94A3B8]">
          Guide
        </span>
      </div>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {RENTAL_DOCUMENTS.map((doc) => (
          <li key={doc.id} className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <div className="flex items-start gap-2.5">
              <FileText className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#A78BFA]" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#F8FAFC]">{doc.germanName}</p>
                <p className="text-xs text-[#94A3B8]">{doc.englishName}</p>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">{doc.explanation}</p>

            <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
              <span className="font-medium text-[#F8FAFC]">Why landlords request it: </span>
              {doc.whyRequested}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px]">
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 ${
                  doc.commonlyRequested
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : 'border-slate-700/40 bg-slate-800/40 text-[#94A3B8]'
                }`}
              >
                {doc.commonlyRequested ? (
                  <>
                    <CheckCircle2 className="h-3 w-3" /> Commonly requested
                  </>
                ) : (
                  'Sometimes requested'
                )}
              </span>
            </div>

            {doc.privacyWarning && (
              <p className="mt-3 flex items-start gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-amber-200">
                <AlertTriangle className="mt-0.5 h-3 w-3 flex-shrink-0" />
                <span>{doc.privacyWarning}</span>
              </p>
            )}
          </li>
        ))}
      </ul>

      <p className="mt-4 text-[11px] text-[#64748B]">
        This guide is general information, not legal advice. Do not upload sensitive documents to this
        prototype — no upload or storage is implemented here.
      </p>
    </section>
  );
}