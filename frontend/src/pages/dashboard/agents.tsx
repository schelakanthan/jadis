'use client';

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useRouter } from 'next/router';
import Sidebar from '../../components/dashboard/Sidebar';
import Header from '../../components/dashboard/Header';
import AgentsHeader from '../../components/agents/AgentsHeader';
import AgentOverview from '../../components/agents/AgentOverview';
import AgentFilters from '../../components/agents/AgentFilters';
import AgentCard from '../../components/agents/AgentCard';
import AgentDetails from '../../components/agents/AgentDetails';
import StudentJourney from '../../components/agents/StudentJourney';
import AgentActivity from '../../components/agents/AgentActivity';
import RecommendedAgents from '../../components/agents/RecommendedAgents';
import { DEMO_PROFILE, DEMO_NOTIFICATIONS } from '../../data/dashboard';
import {
  AGENTS,
  DEMO_ACTIVITY,
  DEMO_RECOMMENDATIONS,
} from '../../lib/agents/mock-data';
import type { AgentAvailability, AgentCategory, AgentDefinition } from '../../types/agents';
import type { Notification } from '../../types/dashboard';

export default function AgentsPage() {
  const router = useRouter();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifications] = useState<Notification[]>(DEMO_NOTIFICATIONS);

  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<AgentCategory | 'all'>('all');
  const [availability, setAvailability] = useState<AgentAvailability | 'all'>('all');
  const [selectedAgent, setSelectedAgent] = useState<AgentDefinition | null>(null);

  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || selectedAgent ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, selectedAgent]);

  /* Filtering */
  const filteredAgents = useMemo(() => {
    return AGENTS.filter((a) => {
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = [a.name, a.shortName, a.description, ...a.capabilities]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (category !== 'all' && a.category !== category) return false;
      if (availability !== 'all' && a.availability !== availability) return false;
      return true;
    });
  }, [searchQuery, category, availability]);

  const availableAgents = AGENTS.filter((a) => a.availability === 'available').length;

  const handleOpenAgent = useCallback(
    (agent: AgentDefinition) => {
      if (agent.availability === 'available' && agent.route) {
        router.push(agent.route);
      }
    },
    [router]
  );

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategory('all');
    setAvailability('all');
  };

  const scrollToGrid = () => {
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
          <AgentsHeader
            totalAgents={AGENTS.length}
            availableAgents={availableAgents}
            onExplore={scrollToGrid}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <AgentOverview
            totalAgents={AGENTS.length}
            activeAgents={availableAgents}
            tasksCompleted={27}
            savedTime="~12 h"
          />

          <AgentFilters
            category={category}
            availability={availability}
            resultCount={filteredAgents.length}
            onChangeCategory={setCategory}
            onChangeAvailability={setAvailability}
            onReset={handleResetFilters}
          />

          {/* Agent grid */}
          <section aria-label="Agent listings" ref={gridRef}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#F8FAFC]">
                Specialist agents
                <span className="ml-2 text-xs font-normal text-[#94A3B8]">
                  {filteredAgents.length} of {AGENTS.length}
                </span>
              </h2>
            </div>

            {filteredAgents.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-700/40 px-4 py-12 text-center">
                <p className="text-sm text-[#94A3B8]">
                  No agents match your filters. Try resetting or broadening your search.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredAgents.map((agent) => (
                  <AgentCard
                    key={agent.id}
                    agent={agent}
                    onOpenDetails={() => setSelectedAgent(agent)}
                    onOpenAgent={() => handleOpenAgent(agent)}
                  />
                ))}
              </div>
            )}
          </section>

          <StudentJourney agents={AGENTS} />

          <div className="grid gap-6 lg:grid-cols-2">
            <AgentActivity items={DEMO_ACTIVITY} />
            <RecommendedAgents
              recommendations={DEMO_RECOMMENDATIONS}
              agents={AGENTS}
              onOpenDetails={(agent) => {
                if (agent.availability === 'available' && agent.route) {
                  router.push(agent.route);
                } else {
                  setSelectedAgent(agent);
                }
              }}
            />
          </div>

          <p className="pb-4 text-center text-[11px] text-[#64748B]">
            AI Agents Control Centre — demonstration data only. Real AI functionality, cross-agent
            coordination and shared student-profile context will be enabled once the FastAPI and
            LangGraph backend is connected.
          </p>
        </main>
      </div>

      <AgentDetails
        agent={selectedAgent}
        onClose={() => setSelectedAgent(null)}
        onOpenAgent={() => {
          if (selectedAgent) {
            handleOpenAgent(selectedAgent);
            setSelectedAgent(null);
          }
        }}
      />
    </div>
  );
}