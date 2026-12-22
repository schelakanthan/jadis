'use client';

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import Header from '../../components/dashboard/Header';
import UniversityHeader from '../../components/universities/UniversityHeader';
import UniversityOverview from '../../components/universities/UniversityOverview';
import UniversityAssistant from '../../components/universities/UniversityAssistant';
import ProgrammeSearch, {
  type ProgrammeFilters,
  DEFAULT_PROGRAMME_FILTERS,
} from '../../components/universities/ProgrammeSearch';
import ProgrammeCard from '../../components/universities/ProgrammeCard';
import ProgrammeDetails from '../../components/universities/ProgrammeDetails';
import ProgrammeMatching from '../../components/universities/ProgrammeMatching';
import ProgrammeComparison from '../../components/universities/ProgrammeComparison';
import ApplicationTracker from '../../components/universities/ApplicationTracker';
import DocumentChecklist, {
  DEFAULT_DOCUMENTS,
} from '../../components/universities/DocumentChecklist';
import ApplicationPreparation from '../../components/universities/ApplicationPreparation';
import UniversityKnowledgeCentre from '../../components/universities/UniversityKnowledgeCentre';
import { DEMO_PROFILE, DEMO_NOTIFICATIONS } from '../../data/dashboard';
import {
  DEMO_PROGRAMMES,
  DEFAULT_STUDENT_PROFILE,
} from '../../lib/universities/mock-data';
import type {
  ApplicationStage,
  ProgrammeMatch,
  StudentAcademicProfile,
  StudyProgramme,
  UniversityApplication,
} from '../../types/university';
import type { Notification } from '../../types/dashboard';

const SAVED_KEY = 'jadis.demo.uni.saved.v1';
const APPS_KEY = 'jadis.demo.uni.applications.v1';
const PROFILE_KEY = 'jadis.demo.uni.profile.v1';
const DOCS_KEY = 'jadis.demo.uni.documents.v1';

type DocumentItem = React.ComponentProps<typeof DocumentChecklist>['documents'][number];

export default function UniversitiesPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifications] = useState<Notification[]>(DEMO_NOTIFICATIONS);

  const [filters, setFilters] = useState<ProgrammeFilters>(DEFAULT_PROGRAMME_FILTERS);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [selectedProgramme, setSelectedProgramme] = useState<StudyProgramme | null>(null);
  const [applications, setApplications] = useState<UniversityApplication[]>([]);
  const [profile, setProfile] = useState<StudentAcademicProfile>(DEFAULT_STUDENT_PROFILE);
  const [documents, setDocuments] = useState<DocumentItem[]>(DEFAULT_DOCUMENTS);

  const searchRef = useRef<HTMLDivElement | null>(null);

  /* Load */
  useEffect(() => {
    try {
      const s = window.localStorage.getItem(SAVED_KEY);
      if (s) setSavedIds(JSON.parse(s) as string[]);
      const a = window.localStorage.getItem(APPS_KEY);
      if (a) setApplications(JSON.parse(a) as UniversityApplication[]);
      const p = window.localStorage.getItem(PROFILE_KEY);
      if (p) setProfile(JSON.parse(p) as StudentAcademicProfile);
      const d = window.localStorage.getItem(DOCS_KEY);
      if (d) setDocuments(JSON.parse(d) as DocumentItem[]);
    } catch {
      /* ignore */
    }
  }, []);

  /* Persist */
  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      /* ignore */
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(APPS_KEY, JSON.stringify(applications));
    } catch {
      /* ignore */
    }
  }, [applications]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {
      /* ignore */
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(DOCS_KEY, JSON.stringify(documents));
    } catch {
      /* ignore */
    }
  }, [documents]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || selectedProgramme ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, selectedProgramme]);

  /* Filtering */
  const filteredProgrammes = useMemo(() => {
    return DEMO_PROGRAMMES.filter((p) => {
      if (filters.query.trim()) {
        const q = filters.query.trim().toLowerCase();
        const haystack = [
          p.universityName,
          p.programmeName,
          p.city,
          p.federalState,
          p.subjectCategory,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (filters.degreeLevel !== 'any' && p.degreeLevel !== filters.degreeLevel) return false;
      if (filters.universityType !== 'any') {
        // Demo data universities are all public except we don't currently include private ones
        // Treat universityType filter as a soft no-op for public-only demo data
        if (filters.universityType === 'private') return false;
      }
      if (filters.language !== 'any' && p.language !== filters.language) return false;
      if (filters.maxTuition !== null && p.tuitionPerSemester > filters.maxTuition) return false;
      if (filters.semester !== 'any') {
        const start = p.semesterStart;
        if (start !== 'both' && start !== filters.semester) return false;
      }
      if (filters.admission === 'open' && p.admissionRestricted) return false;
      if (filters.admission === 'restricted' && !p.admissionRestricted) return false;
      if (filters.subject !== 'any' && p.subjectCategory !== filters.subject) return false;
      return true;
    });
  }, [filters]);

  /* Matching */
  const matches: ProgrammeMatch[] = useMemo(() => {
    return DEMO_PROGRAMMES.map((p) => {
      const reasons: string[] = [];
      const gaps: string[] = [];
      const languageNotes: string[] = [];
      const missingDocuments: string[] = [];
      let score = 40;

      if (profile.preferredDegree === p.degreeLevel) {
        score += 15;
        reasons.push(`Matches preferred degree (${p.degreeLevel})`);
      } else {
        gaps.push(`Degree level differs from preference (${p.degreeLevel})`);
      }

      if (profile.preferredSubject === 'Any' || profile.preferredSubject === p.subjectCategory) {
        score += 20;
        reasons.push(`Subject matches (${p.subjectCategory})`);
      } else {
        score += 5;
      }

      if (
        profile.preferredLocation === 'Any' ||
        profile.preferredLocation.toLowerCase() === p.city.toLowerCase()
      ) {
        score += 10;
        reasons.push(`Location matches (${p.city})`);
      }

      if (p.tuitionPerSemester <= profile.maxTuitionBudget) {
        score += 10;
        reasons.push('Within tuition budget');
      } else {
        gaps.push(`Tuition €${p.tuitionPerSemester} exceeds budget`);
      }

      if (p.language === 'english' || p.language === 'both') {
        reasons.push('English-taught');
        languageNotes.push('English language certificate required');
      } else {
        languageNotes.push('German language certificate required');
      }

      const missing = p.documents
        .filter((d) => d.status === 'required')
        .map((d) => d.name)
        .slice(0, 3);
      missingDocuments.push(...missing);

      return {
        programmeId: p.id,
        matchScore: Math.min(100, score),
        reasons,
        gaps,
        missingDocuments,
        languageNotes,
      };
    })
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 4);
  }, [profile]);

  /* Handlers */
  const toggleSave = useCallback((id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const toggleCompare = useCallback((id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  }, []);

  const addApplication = useCallback((programmeId: string) => {
    setApplications((prev) => {
      if (prev.find((a) => a.programmeId === programmeId)) return prev;
      return [
        ...prev,
        {
          id: `app-${Date.now()}`,
          programmeId,
          stage: 'interested',
          notes: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
    });
  }, []);

  const changeStage = useCallback((id: string, stage: ApplicationStage) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, stage, updatedAt: new Date().toISOString() } : a))
    );
  }, []);

  const changeNotes = useCallback((id: string, notes: string) => {
    setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, notes } : a)));
  }, []);

  const removeApplication = useCallback((id: string) => {
    setApplications((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const changeDocStatus = useCallback((id: string, status: DocumentItem['status']) => {
    setDocuments((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
  }, []);

  const changeDocNotes = useCallback((id: string, notes: string) => {
    setDocuments((prev) => prev.map((d) => (d.id === id ? { ...d, notes } : d)));
  }, []);

  /* Derived */
  const universitiesDiscovered = new Set(DEMO_PROGRAMMES.map((p) => p.universityId)).size;
  const applicationsInProgress = applications.filter(
    (a) => a.stage !== 'admitted' && a.stage !== 'rejected'
  ).length;
  const upcomingDeadlines = DEMO_PROGRAMMES.filter((p) => {
    const days = (new Date(p.applicationDeadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24);
    return days > 0 && days <= 60;
  }).length;

  const compareProgrammes = compareIds
    .map((id) => DEMO_PROGRAMMES.find((p) => p.id === id))
    .filter((p): p is StudyProgramme => p !== undefined);

  const scrollToSearch = () => {
    searchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToApplications = () => {
    document.getElementById('applications-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC] antialiased selection:bg-[#8B5CF6]/30 selection:text-white">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        profile={DEMO_PROFILE}
      />

      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:pl-16' : 'lg:pl-64'}`}>
        <Header
          profile={DEMO_PROFILE}
          notifications={notifications}
          unreadCount={notifications.filter((n) => !n.read).length}
          onMarkRead={() => {}}
          onMarkAllRead={() => {}}
          onMobileMenuOpen={() => setMobileOpen(true)}
        />

        <main className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <UniversityHeader onSearch={scrollToSearch} onAddApplication={scrollToApplications} />

          <UniversityOverview
            universitiesDiscovered={universitiesDiscovered}
            programmesShortlisted={savedIds.length}
            applicationsInProgress={applicationsInProgress}
            upcomingDeadlines={upcomingDeadlines}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <UniversityAssistant />
            <div ref={searchRef}>
              <ProgrammeSearch
                filters={filters}
                resultCount={filteredProgrammes.length}
                onChange={setFilters}
                onReset={() => setFilters(DEFAULT_PROGRAMME_FILTERS)}
              />
            </div>
          </div>

          {/* Programme grid */}
          <section aria-label="Programme listings">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#F8FAFC]">
                Programme discovery
                <span className="ml-2 text-xs font-normal text-[#94A3B8]">
                  {filteredProgrammes.length} demo listing{filteredProgrammes.length === 1 ? '' : 's'}
                </span>
              </h2>
            </div>

            {filteredProgrammes.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-700/40 px-4 py-12 text-center">
                <p className="text-sm text-[#94A3B8]">
                  No programmes match your filters. Try resetting or broadening your search.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProgrammes.map((programme) => (
                  <ProgrammeCard
                    key={programme.id}
                    programme={programme}
                    saved={savedIds.includes(programme.id)}
                    inComparison={compareIds.includes(programme.id)}
                    onSaveToggle={() => toggleSave(programme.id)}
                    onCompareToggle={() => toggleCompare(programme.id)}
                    onViewDetails={() => setSelectedProgramme(programme)}
                  />
                ))}
              </div>
            )}
          </section>

          <ProgrammeMatching
            profile={profile}
            matches={matches}
            programmes={DEMO_PROGRAMMES}
            onChangeProfile={setProfile}
            onViewProgramme={setSelectedProgramme}
          />

          <ProgrammeComparison
            programmes={compareProgrammes}
            onRemove={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
            onClear={() => setCompareIds([])}
          />

          <div id="applications-section">
            <ApplicationTracker
              applications={applications}
              programmes={DEMO_PROGRAMMES}
              onAdd={addApplication}
              onChangeStage={changeStage}
              onChangeNotes={changeNotes}
              onRemove={removeApplication}
            />
          </div>

          <DocumentChecklist
            documents={documents}
            onChangeStatus={changeDocStatus}
            onChangeNotes={changeDocNotes}
          />

          <ApplicationPreparation />

          <UniversityKnowledgeCentre />

          <p className="pb-4 text-center text-[11px] text-[#64748B]">
            University &amp; Admissions Agent — demonstration data only. Real university search, official
            admission information, and AI responses will be enabled once the FastAPI and LangGraph backend
            is connected.
          </p>
        </main>
      </div>

      <ProgrammeDetails
        programme={selectedProgramme}
        saved={selectedProgramme ? savedIds.includes(selectedProgramme.id) : false}
        onClose={() => setSelectedProgramme(null)}
        onSaveToggle={() => {
          if (selectedProgramme) toggleSave(selectedProgramme.id);
        }}
      />
    </div>
  );
}