'use client';

import { useState } from 'react';
import { Copy, Check, FileText } from 'lucide-react';

interface CVAssistantProps {
  onGenerated: (text: string) => void;
}

type ToolId = 'cv_review' | 'cover_letter' | 'summary' | 'skills';

const TOOL_LABELS: Record<ToolId, string> = {
  cv_review: 'CV review',
  cover_letter: 'Cover letter generator',
  summary: 'Professional summary',
  skills: 'Skills & experience suggestions',
};

export default function CVAssistant({ onGenerated }: CVAssistantProps) {
  const [tool, setTool] = useState<ToolId>('cover_letter');
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [language, setLanguage] = useState<'english' | 'german'>('english');
  const [experience, setExperience] = useState('');
  const [copied, setCopied] = useState(false);

  const generateCoverLetter = (): string => {
    if (language === 'german') {
      return `[Entwurf — kein offizielles Dokument]\n\nSehr geehrte Damen und Herren,\n\nhiermit bewerbe ich mich um die Position als ${jobTitle || '[Stellenbezeichnung]'} bei ${company || '[Unternehmen]'}.\n\n${experience || '[Kurze Beschreibung Ihrer relevanten Erfahrung]'}\n\nIch freue mich auf Ihre Rückmeldung.\n\nMit freundlichen Grüßen\n[Ihr Name]`;
    }
    return `[Draft — not an official document]\n\nDear Hiring Manager,\n\nI am writing to apply for the ${jobTitle || '[job title]'} position at ${company || '[company]'}.\n\n${experience || '[Brief description of your relevant experience]'}\n\nThank you for your consideration.\n\nSincerely,\n[Your name]`;
  };

  const generateSummary = (): string => {
    return `[Draft — review before use]\n\nMotivated ${jobTitle ? jobTitle.toLowerCase() : 'professional'} with a background in ${experience || '[your field]'}. Strong focus on ${tool === 'skills' ? 'continuous learning and practical application' : 'delivering reliable results'}. Looking to contribute to ${company || 'a forward-thinking team'}.`;
  };

  const generateCVReview = (): string => {
    return `[Demo CV review]\n\nSuggested improvements:\n- Highlight technical skills relevant to ${jobTitle || 'the target role'}\n- Quantify results where possible (e.g. "improved performance by 20%")\n- Keep the CV to 1–2 pages\n- Use consistent formatting\n- Include links to portfolio projects if relevant\n- Tailor the summary to each role you apply for`;
  };

  const generateSkills = (): string => {
    return `[Draft suggestions]\n\nConsider highlighting these skills:\n- Technical: Python, JavaScript, Git, SQL\n- Soft skills: communication, teamwork, problem-solving\n- Languages: English, German (indicate level)\n- Tools: relevant IDEs, version control, project management tools\n\nOnly include skills you actually have — do not invent experience.`;
  };

  const generate = (): string => {
    switch (tool) {
      case 'cover_letter':
        return generateCoverLetter();
      case 'summary':
        return generateSummary();
      case 'cv_review':
        return generateCVReview();
      case 'skills':
        return generateSkills();
    }
  };

  const generated = generate();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
      onGenerated(generated);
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
          <h2 className="text-lg font-semibold text-[#F8FAFC]">CV & cover letter assistant</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Demo templates to help you draft application documents.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-[#94A3B8]">Tool</label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {(Object.keys(TOOL_LABELS) as ToolId[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTool(t)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                    tool === t
                      ? 'bg-[#8B5CF6] text-white'
                      : 'border border-slate-700/40 bg-[#0E1422] text-[#94A3B8] hover:border-violet-500/40 hover:text-[#F8FAFC]'
                  }`}
                >
                  {TOOL_LABELS[t]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="cv-job-title" className="block text-xs font-medium text-[#94A3B8]">
              Target job title
            </label>
            <input
              id="cv-job-title"
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="e.g. Werkstudent AI Engineer"
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>

          <div>
            <label htmlFor="cv-company" className="block text-xs font-medium text-[#94A3B8]">
              Company name
            </label>
            <input
              id="cv-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Demo AI Labs GmbH"
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>

          <div>
            <label htmlFor="cv-language" className="block text-xs font-medium text-[#94A3B8]">
              Language
            </label>
            <select
              id="cv-language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'english' | 'german')}
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="english">English</option>
              <option value="german">German</option>
            </select>
          </div>

          <div>
            <label htmlFor="cv-experience" className="block text-xs font-medium text-[#94A3B8]">
              Relevant experience (brief)
            </label>
            <textarea
              id="cv-experience"
              rows={3}
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="e.g. Two years of Python experience from university projects"
              className="mt-1.5 w-full resize-none rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Generated draft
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
{generated}
          </pre>
          <p className="mt-2 text-[11px] text-[#64748B]">
            Draft only — review and personalise before use. No file is generated.
          </p>
        </div>
      </div>
    </section>
  );
}