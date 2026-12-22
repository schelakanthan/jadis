'use client';

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import Header from '../../components/dashboard/Header';
import JobsHeader from '../../components/jobs/JobsHeader';
import JobsOverview from '../../components/jobs/JobsOverview';
import CareerAssistant from '../../components/jobs/CareerAssistant';
import JobSearchFilters, {
  type JobFilterState,
  DEFAULT_JOB_FILTERS,
} from '../../components/jobs/JobSearchFilters';
import JobCard from '../../components/jobs/JobCard';
import JobDetails from '../../components/jobs/JobDetails';
import JobMatching from '../../components/jobs/JobMatching';
import CVAssistant from '../../components/jobs/CVAssistant';
import ApplicationTracker from '../../components/jobs/ApplicationTracker';
import InterviewPreparation from '../../components/jobs/InterviewPreparation';
import EmploymentGuide from '../../components/jobs/EmploymentGuide';
import CareerDevelopment from '../../components/jobs/CareerDevelopment';
import { DEMO_PROFILE, DEMO_NOTIFICATIONS } from '../../data/dashboard';
import {
  DEMO_JOBS,
  DEFAULT_CAREER_PROFILE,
} from '../../lib/jobs/mock-data';
import type {
  ApplicationStage,
  Job,
  JobApplication,
  JobMatch,
  StudentCareerProfile,
} from '../../types/jobs';
import type { Notification } from '../../types/dashboard';

const SAVED_KEY = 'jadis.demo.jobs.saved.v1';
const APPS_KEY = 'jadis.demo.jobs.applications.v1';
const PROFILE_KEY = 'jadis.demo.jobs.profile.v1';

export default function JobsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifications] = useState<Notification[]>(DEMO_NOTIFICATIONS);

  const [filters, setFilters] = useState<JobFilterState>(DEFAULT_JOB_FILTERS);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [profile, setProfile] = useState<StudentCareerProfile>(DEFAULT_CAREER_PROFILE);

  const searchRef = useRef<HTMLDivElement | null>(null);

  /* Load persisted demo state */
  useEffect(() => {
    try {
      const s = window.localStorage.getItem(SAVED_KEY);
      if (s) setSavedIds(JSON.parse(s) as string[]);
      const a = window.localStorage.getItem(APPS_KEY);
      if (a) setApplications(JSON.parse(a) as JobApplication[]);
      const p = window.localStorage.getItem(PROFILE_KEY);
      if (p) setProfile(JSON.parse(p) as StudentCareerProfile);
    } catch {
      /* ignore */
    }
  }, []);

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
    document.body.style.overflow = mobileOpen || selectedJob ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, selectedJob]);

  /* Filtering */
  const filteredJobs = useMemo(() => {
    return DEMO_JOBS.filter((j) => {
      if (filters.query.trim()) {
        const q = filters.query.trim().toLowerCase();
        const hay = [j.title, j.companyName, j.city, ...j.requiredSkills].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.location.trim()) {
        const q = filters.location.trim().toLowerCase();
        if (!j.city.toLowerCase().includes(q)) return false;
      }
      if (filters.employmentTypes.length > 0 && !filters.employmentTypes.includes(j.employmentType))
        return false;
      if (
        filters.workArrangements.length > 0 &&
        !filters.workArrangements.includes(j.workArrangement)
      )
        return false;
      if (filters.language !== 'any' && j.language !== filters.language) return false;
      if (
        filters.weeklyHoursMin !== null &&
        j.weeklyHours < filters.weeklyHoursMin
      )
        return false;
      if (
        filters.weeklyHoursMax !== null &&
        j.weeklyHours > filters.weeklyHoursMax
      )
        return false;
      if (filters.startDate) {
        if (new Date(j.startDate) > new Date(filters.startDate)) return false;
      }
      if (filters.noGermanRequired && j.language !== 'no_german_required' && j.language !== 'english')
        return false;
      return true;
    });
  }, [filters]);

  /* Matching */
  const matches: JobMatch[] = useMemo(() => {
    const profileSkills = profile.technicalSkills.map((s) => s.toLowerCase());
    return DEMO_JOBS.map((j) => {
      const jobSkills = j.requiredSkills.map((s) => s.toLowerCase());
      const matching = jobSkills.filter((s) => profileSkills.includes(s));
      const missing = jobSkills.filter((s) => !profileSkills.includes(s));
      let score = 40;
      score += matching.length * 15;
      if (j.employmentType === profile.preferredEmploymentTypes[0]) score += 10;
      if (profile.preferredCities.some((c) => c.toLowerCase() === j.city.toLowerCase())) score += 10;
      if (j.weeklyHours <= profile.desiredWeeklyHours) score += 5;
      if (j.language === 'english' || j.language === 'no_german_required') score += 10;
      else if (profile.germanLevel !== 'A1' && profile.germanLevel !== 'A2') score += 5;

      const suggestions: string[] = [];
      if (missing.length > 0) suggestions.push(`Consider learning: ${missing.slice(0, 2).join(', ')}`);
      if (
        j.language === 'german' &&
        (profile.germanLevel === 'A1' || profile.germanLevel === 'A2')
      )
        suggestions.push('Improve German to B1 for more roles');
      if (j.weeklyHours > profile.desiredWeeklyHours)
        suggestions.push(`This role requires ${j.weeklyHours}h/week — above your preference`);

      return {
        jobId: j.id,
        matchScore: Math.min(100, score),
        matchingSkills: matching,
        missingSkills: missing,
        languageCompatibility:
          j.language === 'no_german_required'
            ? 'No German required'
            : j.language === 'english'
              ? 'English sufficient'
              : j.language === 'german'
                ? `German required (your level: ${profile.germanLevel})`
                : 'English & German required',
        locationCompatibility:
          profile.preferredCities.some((c) => c.toLowerCase() === j.city.toLowerCase())
            ? `In preferred city (${j.city})`
            : `${j.city} — not in preferred cities`,
        suggestions,
      };
    })
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 4);
  }, [profile]);

  /* Handlers */
  const toggleSave = useCallback((id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const addApplication = useCallback((jobId: string) => {
    setApplications((prev) => {
      if (prev.find((a) => a.jobId === jobId)) return prev;
      return [
        ...prev,
        {
          id: `app-${Date.now()}`,
          jobId,
          stage: 'saved',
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

  /* Derived stats */
  const activeApplications = applications.filter(
    (a) => a.stage !== 'offer_received' && a.stage !== 'rejected'
  ).length;
  const upcomingInterviews = applications.filter(
    (a) => a.stage === 'interview_scheduled'
  ).length;

  const scrollToSearch = () => {
    searchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToApplications = () => {
    document.getElementById('jobs-applications')?.scrollIntoView({ behavior: 'smooth' });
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
          <JobsHeader onSearchJobs={scrollToSearch} onCreateApplication={scrollToApplications} />

          <JobsOverview
            recommendedJobs={matches.length}
            savedJobs={savedIds.length}
            activeApplications={activeApplications}
            upcomingInterviews={upcomingInterviews}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <CareerAssistant />
            <div ref={searchRef}>
              <JobSearchFilters
                filters={filters}
                resultCount={filteredJobs.length}
                onChange={setFilters}
                onReset={() => setFilters(DEFAULT_JOB_FILTERS)}
              />
            </div>
          </div>

          <section aria-label="Job listings">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#F8FAFC]">
                Job discovery
                <span className="ml-2 text-xs font-normal text-[#94A3B8]">
                  {filteredJobs.length} demo listing{filteredJobs.length === 1 ? '' : 's'}
                </span>
              </h2>
            </div>

            {filteredJobs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-700/40 px-4 py-12 text-center">
                <p className="text-sm text-[#94A3B8]">
                  No jobs match your filters. Try resetting or broadening your search.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    saved={savedIds.includes(job.id)}
                    onSaveToggle={() => toggleSave(job.id)}
                    onViewDetails={() => setSelectedJob(job)}
                    onApply={() => {
                      addApplication(job.id);
                      setSelectedJob(job);
                    }}
                  />
                ))}
              </div>
            )}
          </section>

          <JobMatching
            profile={profile}
            matches={matches}
            jobs={DEMO_JOBS}
            onChangeProfile={setProfile}
            onViewJob={setSelectedJob}
          />

          <CVAssistant onGenerated={() => {}} />

          <div id="jobs-applications">
            <ApplicationTracker
              applications={applications}
              jobs={DEMO_JOBS}
              onAdd={addApplication}
              onChangeStage={changeStage}
              onChangeNotes={changeNotes}
              onRemove={removeApplication}
            />
          </div>

          <InterviewPreparation />

          <EmploymentGuide />

          <CareerDevelopment />

          <p className="pb-4 text-center text-[11px] text-[#64748B]">
            Jobs &amp; Employment Agent — demonstration data only. Real job listings, actual applications,
            employer partnerships and AI responses will be enabled once the FastAPI and LangGraph backend
            is connected.
          </p>
        </main>
      </div>

      <JobDetails
        job={selectedJob}
        saved={selectedJob ? savedIds.includes(selectedJob.id) : false}
        onClose={() => setSelectedJob(null)}
        onSaveToggle={() => {
          if (selectedJob) toggleSave(selectedJob.id);
        }}
        onPrepareApplication={() => {
          if (selectedJob) addApplication(selectedJob.id);
          setSelectedJob(null);
          scrollToApplications();
        }}
        onGenerateCoverLetter={() => {
          setSelectedJob(null);
          window.setTimeout(() => {
            document.querySelector('section[aria-label="CV and cover letter assistant"]')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
      />
    </div>
  );
}