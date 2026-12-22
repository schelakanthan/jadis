'use client';

import { useState } from 'react';
import { FileText, CheckCircle2, Circle, AlertCircle } from 'lucide-react';

interface DocumentItem {
  id: string;
  name: string;
  explanation: string;
  requirement: 'required' | 'optional' | 'depends';
  status: 'uploaded' | 'missing' | 'not_applicable';
  notes: string;
}

interface DocumentChecklistProps {
  documents: DocumentItem[];
  onChangeStatus: (id: string, status: DocumentItem['status']) => void;
  onChangeNotes: (id: string, notes: string) => void;
}

export const DEFAULT_DOCUMENTS: DocumentItem[] = [
  {
    id: 'passport',
    name: 'Passport or ID',
    explanation: 'Official identification — usually required for all applications.',
    requirement: 'required',
    status: 'missing',
    notes: '',
  },
  {
    id: 'transcripts',
    name: 'Academic transcripts',
    explanation: 'Records of your previous academic performance.',
    requirement: 'required',
    status: 'missing',
    notes: '',
  },
  {
    id: 'degree',
    name: 'Degree certificate',
    explanation: 'Proof of completed degree — required if you have graduated.',
    requirement: 'depends',
    status: 'missing',
    notes: '',
  },
  {
    id: 'grading',
    name: 'University grading explanation',
    explanation: 'A document explaining the grading system of your previous university.',
    requirement: 'optional',
    status: 'missing',
    notes: '',
  },
  {
    id: 'cv',
    name: 'Curriculum Vitae (CV)',
    explanation: 'A concise summary of your academic and professional background.',
    requirement: 'required',
    status: 'missing',
    notes: '',
  },
  {
    id: 'motivation',
    name: 'Motivation letter',
    explanation: 'A short letter explaining why you want to study this programme.',
    requirement: 'required',
    status: 'missing',
    notes: '',
  },
  {
    id: 'english',
    name: 'English language certificate',
    explanation: 'IELTS, TOEFL or equivalent — depends on the programme.',
    requirement: 'required',
    status: 'missing',
    notes: '',
  },
  {
    id: 'german',
    name: 'German language certificate',
    explanation: 'TestDaF, DSH or equivalent — only for German-taught programmes.',
    requirement: 'depends',
    status: 'missing',
    notes: '',
  },
  {
    id: 'school',
    name: 'School certificates',
    explanation: 'Secondary school leaving certificates.',
    requirement: 'optional',
    status: 'missing',
    notes: '',
  },
  {
    id: 'aps',
    name: 'APS certificate',
    explanation:
      'Academic Evaluation Centre certificate — required for applicants from certain countries only.',
    requirement: 'depends',
    status: 'missing',
    notes: '',
  },
  {
    id: 'uni-assist',
    name: 'Uni-assist evaluation',
    explanation: 'Credential evaluation — required by some universities only.',
    requirement: 'depends',
    status: 'missing',
    notes: '',
  },
];

const REQUIREMENT_STYLE: Record<DocumentItem['requirement'], string> = {
  required: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
  optional: 'border-slate-700/40 bg-slate-800/40 text-[#94A3B8]',
  depends: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
};

const STATUS_META: Record<
  DocumentItem['status'],
  { label: string; color: string; icon: typeof CheckCircle2 }
> = {
  uploaded: { label: 'Ready', color: 'text-emerald-400', icon: CheckCircle2 },
  missing: { label: 'Missing', color: 'text-rose-400', icon: AlertCircle },
  not_applicable: { label: 'Not applicable', color: 'text-[#64748B]', icon: Circle },
};

export default function DocumentChecklist({
  documents,
  onChangeStatus,
  onChangeNotes,
}: DocumentChecklistProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-[#A78BFA]" />
          <div>
            <h2 className="text-lg font-semibold text-[#F8FAFC]">Document checklist</h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Track the documents you need. Files are not uploaded to this prototype.
            </p>
          </div>
        </div>
      </div>

      <ul className="mt-5 space-y-2">
        {documents.map((doc) => {
          const statusMeta = STATUS_META[doc.status];
          const StatusIcon = statusMeta.icon;
          const open = expanded === doc.id;
          return (
            <li
              key={doc.id}
              className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium text-[#F8FAFC]">{doc.name}</p>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] ${REQUIREMENT_STYLE[doc.requirement]}`}
                    >
                      {doc.requirement}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#94A3B8]">{doc.explanation}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 text-xs ${statusMeta.color}`}>
                    <StatusIcon className="h-3.5 w-3.5" />
                    {statusMeta.label}
                  </span>
                  <select
                    aria-label={`Document status for ${doc.name}`}
                    value={doc.status}
                    onChange={(e) => onChangeStatus(doc.id, e.target.value as DocumentItem['status'])}
                    className="rounded-lg border border-slate-700/40 bg-[#111827] px-2 py-1 text-xs text-[#F8FAFC] outline-none focus:border-violet-500/60"
                  >
                    <option value="uploaded">Ready</option>
                    <option value="missing">Missing</option>
                    <option value="not_applicable">Not applicable</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setExpanded(open ? null : doc.id)}
                    className="rounded-lg border border-slate-700/40 px-2 py-1 text-xs text-[#94A3B8] hover:text-[#F8FAFC]"
                  >
                    {open ? 'Close' : 'Notes'}
                  </button>
                </div>
              </div>

              {open && (
                <textarea
                  value={doc.notes}
                  onChange={(e) => onChangeNotes(doc.id, e.target.value)}
                  rows={2}
                  placeholder="Optional notes about this document…"
                  className="mt-2 w-full resize-none rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-xs text-[#F8FAFC] outline-none focus:border-violet-500/60"
                />
              )}
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-[11px] text-[#64748B]">
        Status is stored locally on this device. Files are never uploaded here. A future secure upload
        service can be integrated for document storage.
      </p>
    </section>
  );
}