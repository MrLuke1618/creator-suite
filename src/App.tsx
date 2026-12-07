
import React, { useState, useCallback, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import IdeaLab from './components/BrainstormingHub'; // Renamed component, filename kept for simplicity
import ProductionStudio from './components/ContentOptimizer'; // Repurposed component for the new studio
import ContentCalendar from './components/ContentCalendar';
import VideoLab from './components/VideoLab';
import AnalyticsHub from './components/AnalyticsHub';
import HelpModal from './components/HelpModal';
import { EcosystemHudShell } from './components/hud/EcosystemHudShell';
import { Tool, CalendarEvent, ContentStatus, Task, TaskPriority, Language } from './types';
import { LocalizationProvider, useLocalization } from './contexts/LocalizationContext';
import { PresetProvider } from './contexts/PresetContext';

const initialEvents: CalendarEvent[] = [
    {id: '1', title: 'Unboxing New Camera', date: '2024-07-15', status: ContentStatus.PUBLISHED, platform: 'YouTube'},
    {id: '2', title: 'Top 5 Editing Tricks', date: '2024-07-22', status: ContentStatus.SCRIPTING, platform: 'YouTube'},
    {id: '3', title: 'Quick TikTok transition', date: '2024-07-25', status: ContentStatus.IDEA, platform: 'TikTok'},
    {id: '4', title: 'The Future of AI', date: '2024-07-28', status: ContentStatus.FILMING, platform: 'YouTube'},
    {id: '5', title: 'My Desk Setup Tour', date: '2024-08-02', status: ContentStatus.EDITING, platform: 'YouTube'},
    {id: '6', title: 'How to grow on TikTok', date: '2024-07-29', status: ContentStatus.IDEA, platform: 'TikTok'},
];

const initialTasks: Task[] = [
    { id: 1, text: 'Outline Q3 video strategy', completed: false, priority: TaskPriority.HIGH },
    { id: 2, text: 'Research new microphone', completed: true, priority: TaskPriority.MEDIUM },
    { id: 3, text: 'Schedule collab with @creator', completed: false, priority: TaskPriority.LOW },
    { id: 4, text: 'Finalize editing for "Future of AI"', completed: false, priority: TaskPriority.HIGH },
    { id: 5, text: 'Reply to sponsorship emails', completed: false, priority: TaskPriority.MEDIUM },
];

const AppContent: React.FC = () => {
  const [activeTool, setActiveTool] = useState<Tool>(Tool.DASHBOARD);
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [showHelp, setShowHelp] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [ideaLabSeedTopic, setIdeaLabSeedTopic] = useState<string>('');
  const [script, setScript] = useState<string>('');

  useEffect(() => {
    try {
        const storedTasks = localStorage.getItem('creator-suite-tasks');
        if (storedTasks) {
            setTasks(JSON.parse(storedTasks));
        } else {
            setTasks(initialTasks);
        }
    } catch (error) {
        console.error("Failed to load tasks from localStorage", error);
        setTasks(initialTasks);
    }
  }, []);

  useEffect(() => {
    try {
        localStorage.setItem('creator-suite-tasks', JSON.stringify(tasks));
    } catch (error) {
        console.error("Failed to save tasks to localStorage", error);
    }
  }, [tasks]);

  const handleGenerateRelated = useCallback((topic: string) => {
    setIdeaLabSeedTopic(topic);
    setActiveTool(Tool.IDEA_LAB);
  }, []);

  const handleSeedTopicUsed = useCallback(() => {
    setIdeaLabSeedTopic('');
  }, []);


  const renderActiveTool = useCallback(() => {
    switch (activeTool) {
      case Tool.DASHBOARD:
        return <Dashboard 
            setActiveTool={setActiveTool} 
            events={events} 
            setEvents={setEvents} 
            tasks={tasks}
            setTasks={setTasks}
            onGenerateRelated={handleGenerateRelated}
        />;
      case Tool.IDEA_LAB:
        return <IdeaLab 
            setEvents={setEvents} 
            seedTopic={ideaLabSeedTopic} 
            onSeedTopicUsed={handleSeedTopicUsed} 
        />;
      case Tool.PRODUCTION_STUDIO:
        return <ProductionStudio script={script} setScript={setScript} />;
      case Tool.VIDEO_LAB:
        return <VideoLab />;
       case Tool.ANALYTICS_HUB:
        return <AnalyticsHub scriptFromStudio={script} />;
      case Tool.CONTENT_CALENDAR:
        return <ContentCalendar events={events} setEvents={setEvents} />;
      default:
        return <Dashboard 
            setActiveTool={setActiveTool} 
            events={events} 
            setEvents={setEvents}
            tasks={tasks}
            setTasks={setTasks}
            onGenerateRelated={handleGenerateRelated}
        />;
    }
  }, [activeTool, events, tasks, script, handleGenerateRelated, handleSeedTopicUsed]);

  const { language, setLanguage } = useLocalization();

  const navTabs: { id: Tool; label: string; guide: string }[] = [
    {
      id: Tool.DASHBOARD,
      label: 'Dashboard',
      guide: 'Open the Creator Suite command hub for brand presets, daily tasks, and quick tool launch.',
    },
    {
      id: Tool.IDEA_LAB,
      label: 'Idea Lab',
      guide: 'Brainstorm fresh video concepts, hooks, and content angles tailored to your brand preset.',
    },
    {
      id: Tool.PRODUCTION_STUDIO,
      label: 'Studio',
      guide: 'Draft, refine, and optimize video scripts and retention pacing.',
    },
    {
      id: Tool.CONTENT_CALENDAR,
      label: 'Calendar',
      guide: 'Track upcoming uploads across YouTube and TikTok from Idea to Published.',
    },
    {
      id: Tool.VIDEO_LAB,
      label: 'Video Lab',
      guide: 'Experiment with framing, teleprompter timing, and production checklists.',
    },
    {
      id: Tool.ANALYTICS_HUB,
      label: 'Analytics',
      guide: 'Audit script performance, retention curves, and audience engagement signals.',
    },
  ];

  const headerCenter = (
    <nav className="flex items-center gap-1 rounded-xl border border-[#1E293B] bg-[#05070B] p-1">
      {navTabs.map((tab) => {
        const active = activeTool === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTool(tab.id)}
            data-guide={tab.guide}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
              active
                ? 'bg-[#2DD4BF]/20 text-[#2DD4BF] border border-[#2DD4BF]/50'
                : 'text-[#CBD5E1] hover:text-white border border-transparent'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );

  const headerRight = (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center bg-[#05070B] border border-[#1E293B] p-0.5 rounded-lg">
        <button
          type="button"
          onClick={() => setLanguage(Language.EN)}
          data-guide="Switch Creator Suite interface text to English."
          className={`px-2 py-1 text-xs font-bold rounded-md transition-colors ${
            language === Language.EN ? 'bg-[#2DD4BF] text-[#05070B]' : 'text-[#CBD5E1] hover:text-white'
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => setLanguage(Language.VI)}
          data-guide="Chuyển giao diện Creator Suite sang Tiếng Việt."
          className={`px-2 py-1 text-xs font-bold rounded-md transition-colors ${
            language === Language.VI ? 'bg-[#2DD4BF] text-[#05070B]' : 'text-[#CBD5E1] hover:text-white'
          }`}
        >
          VI
        </button>
      </div>
      <button
        type="button"
        onClick={() => setShowHelp(true)}
        data-guide="Open the Creator Suite Help Guide for the currently active tool."
        className="min-h-[34px] px-2.5 rounded-lg border border-[#1E293B] bg-[#05070B] hover:border-[#334155] text-xs font-semibold text-[#CBD5E1] hover:text-white transition"
      >
        Guide
      </button>
    </div>
  );

  return (
    <>
      <EcosystemHudShell
        title="Creator Suite"
        wing="creator-lab"
        watermarkText={`2025-${new Date().getFullYear()} Developed by MrLuke1618.`}
        badgeIcon={<span className="font-mono text-[10px] font-extrabold">CS</span>}
        headerCenter={headerCenter}
        headerRight={headerRight}
        defaultGuide="Hover any workspace tab, task control, or module card to see what it does before clicking. Press [F11] for Fullscreen."
      >
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          {renderActiveTool()}
        </div>
      </EcosystemHudShell>
      {showHelp && <HelpModal tool={activeTool} onClose={() => setShowHelp(false)} />}
    </>
  );
};


const App: React.FC = () => {
    return (
        <PresetProvider>
            <LocalizationProvider>
                <AppContent />
            </LocalizationProvider>
        </PresetProvider>
    );
}

export default App;