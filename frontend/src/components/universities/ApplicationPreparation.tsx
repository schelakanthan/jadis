'use client';

import { useState } from 'react';
import { Copy, Check, FileText } from 'lucide-react';

type ToolId =
  | 'motivation'
  | 'enquiry'
  | 'checklist'
  | 'rejection'
  | 'requirements'
  | 'questions';

interface Tool {
  id: ToolId;
  label: string;
  description: string;
  template: string;
}

const TOOLS: Tool[] = [
  {
    id: 'motivation',
    label: 'Motivation letter outline',
    description: 'A structured draft to guide your motivation letter.',
    template:
      '[Draft — not an official document]\n\nDear Admissions Committee,\n\nI am applying for the [programme name] at [university name] because [your reason — academic interest, career goal, research fit].\n\nI completed my [previous degree] in [subject] at [institution], where I focused on [relevant topics]. My experience with [project, internship, course] has prepared me to contribute to this programme.\n\nI am particularly interested in [specific course, research area, or professor]. I believe the programme\'s focus on [programme strengths] aligns with my goal to [short-term and long-term goals].\n\nI would be honoured to join the [programme] and look forward to contributing to your academic community.\n\nSincerely,\n[Your name]',
  },
  {
    id: 'enquiry',
    label: 'University enquiry email',
    description: 'A polite template for contacting an admissions office.',
    template:
      '[Draft — not an official document]\n\nSubject: Enquiry about [programme name] — [your name]\n\nDear Admissions Office,\n\nI am interested in applying for the [programme name] for the [semester] semester. Could you please confirm:\n\n1. The exact application deadline for international applicants.\n2. Whether uni-assist is required for my country of education ([country]).\n3. The required English language certificate and minimum score.\n4. Whether any additional documents are required for international applicants.\n\nThank you for your time.\n\nKind regards,\n[Your name]\n[Your email]\n[Your applicant ID, if available]',
  },
  {
    id: 'checklist',
    label: 'Application checklist',
    description: 'A general checklist for preparing your application.',
    template:
      '[Draft checklist — customise to your programme]\n\nBefore you submit:\n- [ ] Confirm deadline on official university website\n- [ ] Verify application method (university portal, uni-assist, Hochschulstart)\n- [ ] Check English/German language requirement\n- [ ] Prepare transcripts and degree certificate\n- [ ] Update CV\n- [ ] Draft motivation letter\n- [ ] Request official translations if required\n- [ ] Verify APS or uni-assist requirement for your country\n- [ ] Confirm application fee (if any)\n- [ ] Save a copy of your submitted application\n\nAfter submission:\n- [ ] Note application reference number\n- [ ] Check email for admissions correspondence\n- [ ] Track any further document requests',
  },
  {
    id: 'rejection',
    label: 'Understanding a rejection',
    description: 'General guidance on next steps if a university rejects your application.',
    template:
      '[General guidance — not an official statement]\n\nIf you receive a rejection:\n\n1. Read the rejection letter carefully — reasons may include programme capacity, admission restrictions, missing documents or academic requirements.\n2. Ask the admissions office for feedback — politely request the specific reason if not stated.\n3. Consider whether to appeal — some universities have formal appeal procedures with deadlines.\n4. Reassess your profile — consider whether additional language qualifications, more credits, or a related programme would improve future applications.\n5. Apply to alternative programmes — many universities have similar programmes with different requirements.\n6. Note the timeline — some programmes allow reapplication in the next intake.\n\nNo two universities handle rejections in the same way. Always check the official policy on the university website.',
  },
  {
    id: 'requirements',
    label: 'Admission requirements explained',
    description: 'A template for understanding admission requirements in Germany.',
    template:
      '[General explanation — not an official statement]\n\nCommon admission criteria for German Master\'s programmes:\n\n- Previous degree — usually a Bachelor\'s in a related field.\n- Subject-specific requirements — certain ECTS credits in specific subjects.\n- Minimum grade — some programmes use a Numerus Clausus (NC).\n- Language certificates — English (IELTS, TOEFL) for English-taught programmes; German (TestDaF, DSH) for German-taught programmes.\n- Additional documents — CV, motivation letter, sometimes an essay or portfolio.\n- APS or uni-assist evaluation — required for certain countries/programmes.\n\nRequirements differ significantly between universities and programmes. Always check the official programme page on the university website.',
  },
  {
    id: 'questions',
    label: 'Questions for the admissions office',
    description: 'A set of questions you can ask admissions offices.',
    template:
      '[Draft — not an official enquiry]\n\nQuestions to consider asking:\n- Is the [programme] open to international applicants with [degree/background]?\n- What specific English/German language certificates and minimum scores are required?\n- Are there additional subject-specific ECTS requirements?\n- Is uni-assist required for my country of education?\n- What is the application deadline for the [semester] semester?\n- Is there an application fee?\n- Are there any scholarships for international students in this programme?\n- What documents should I prepare for the application?\n- What support is available for international students during the first semester?',
  },
];

export default function ApplicationPreparation() {
  const [activeTool, setActiveTool] = useState<ToolId>('motivation');
  const [copied, setCopied] = useState(false);

  const tool = TOOLS.find((t) => t.id === activeTool);

  const copy = async () => {
    if (!tool) return;
    try {
      await navigator.clipboard.writeText(tool.template);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard not available */
    }
  };

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center gap-2">
        <FileText className="h-4 w-4 text-[#A78BFA]" />
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Application preparation assistant</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Demo templates to help you draft documents and ask the right questions.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <div className="space-y-1.5">
          {TOOLS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveTool(t.id);
                setCopied(false);
              }}
              className={`w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                activeTool === t.id
                  ? 'bg-[#8B5CF6]/15 text-[#A78BFA]'
                  : 'text-[#94A3B8] hover:bg-slate-800/40 hover:text-[#F8FAFC]'
              }`}
            >
              <span className="block font-medium">{t.label}</span>
              <span className="mt-0.5 block text-xs">{t.description}</span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              {tool?.label}
            </p>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/40 bg-[#0E1422] px-2.5 py-1 text-xs text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
            >
              {copied ? (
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
{tool?.template}
          </pre>
          <p className="mt-2 text-[11px] text-[#64748B]">
            Drafts only — not official university documents. Always review and personalise before use.
          </p>
        </div>
      </div>
    </section>
  );
}