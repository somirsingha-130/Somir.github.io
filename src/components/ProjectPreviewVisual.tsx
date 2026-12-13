import { Compass, CalendarDays, Palette, Cpu, Navigation, Database, Users, Activity } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectPreviewVisualProps {
  visualType: Project['visualType'];
  title: string;
}

export function ProjectPreviewVisual({ visualType, title }: ProjectPreviewVisualProps) {
  if (visualType === 'ai-navigation') {
    return (
      <div
        className="w-full h-full bg-zinc-950 text-zinc-200 p-5 flex flex-col justify-between relative overflow-hidden select-none"
        aria-label={`${title} diagram preview`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 z-10">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <Navigation className="w-3.5 h-3.5" />
            <span>Route Finder · A* / Graph Search</span>
          </span>
          <span>Campus Map Graph</span>
        </div>

        {/* Clean SVG Pathfinding Graph */}
        <svg viewBox="0 0 360 130" className="w-full h-28 my-auto z-10">
          {/* Graph Edges */}
          <line x1="45" y1="95" x2="115" y2="40" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="115" y1="40" x2="210" y2="35" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="115" y1="40" x2="180" y2="95" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="210" y1="35" x2="310" y2="65" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="180" y1="95" x2="265" y2="100" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Optimal AI Path */}
          <polyline
            points="45,95 115,40 210,35 310,65"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Nodes */}
          <circle cx="45" cy="95" r="6" fill="#10b981" />
          <text x="24" y="116" fill="#a1a1aa" fontSize="9" fontFamily="monospace">Main Gate</text>

          <circle cx="115" cy="40" r="5" fill="#18181b" stroke="#10b981" strokeWidth="2" />
          <text x="90" y="26" fill="#a1a1aa" fontSize="9" fontFamily="monospace">Academic A</text>

          <circle cx="210" cy="35" r="5" fill="#18181b" stroke="#10b981" strokeWidth="2" />
          <text x="188" y="21" fill="#a1a1aa" fontSize="9" fontFamily="monospace">CSE Dept</text>

          <circle cx="180" cy="95" r="4" fill="#27272a" stroke="#52525b" strokeWidth="1.5" />
          <text x="162" y="114" fill="#71717a" fontSize="8" fontFamily="monospace">Library</text>

          <circle cx="265" cy="100" r="4" fill="#27272a" stroke="#52525b" strokeWidth="1.5" />

          <circle cx="310" cy="65" r="7" fill="#10b981" />
          <text x="278" y="85" fill="#e4e4e7" fontSize="9" fontFamily="monospace">Auditorium</text>
        </svg>

        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 border-t border-zinc-800/80 pt-2 z-10">
          <span>Shortest Path Computed</span>
          <span className="text-emerald-400">Intelligent Navigation</span>
        </div>
      </div>
    );
  }

  if (visualType === 'cultural-club') {
    return (
      <div
        className="w-full h-full bg-zinc-950 text-zinc-200 p-5 flex flex-col justify-between select-none"
        aria-label={`${title} interface preview`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <CalendarDays className="w-3.5 h-3.5" />
            <span>MU Cultural Club Portal</span>
          </span>
          <span>Web & MySQL</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-auto">
          <div className="rounded-lg bg-zinc-900 border border-zinc-800 p-2.5">
            <div className="text-[10px] text-zinc-400">Events</div>
            <div className="text-sm font-bold text-zinc-100 mt-1">Program Schedule</div>
            <div className="h-1.5 w-14 bg-emerald-500/60 rounded mt-2" />
          </div>
          <div className="rounded-lg bg-zinc-900 border border-zinc-800 p-2.5">
            <div className="text-[10px] text-zinc-400">Performers</div>
            <div className="text-sm font-bold text-zinc-100 mt-1">Member Directory</div>
            <div className="h-1.5 w-12 bg-zinc-700 rounded mt-2" />
          </div>
          <div className="rounded-lg bg-zinc-900 border border-zinc-800 p-2.5">
            <div className="text-[10px] text-zinc-400">Coordination</div>
            <div className="text-sm font-bold text-zinc-100 mt-1">Activity Tracker</div>
            <div className="h-1.5 w-16 bg-zinc-700 rounded mt-2" />
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 border-t border-zinc-800/80 pt-2">
          <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Club Administration</span>
          <span className="text-emerald-400">Frontend · Backend · DB</span>
        </div>
      </div>
    );
  }

  if (visualType === 'art-gallery') {
    return (
      <div
        className="w-full h-full bg-zinc-950 text-zinc-200 p-5 flex flex-col justify-between select-none"
        aria-label={`${title} interface preview`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <Palette className="w-3.5 h-3.5" />
            <span>Art Gallery Management</span>
          </span>
          <span>Node.js · MySQL</span>
        </div>

        <div className="space-y-2 my-auto">
          <div className="grid grid-cols-4 gap-2 text-[10px] font-mono text-zinc-400 px-2.5 py-1 bg-zinc-900 rounded border border-zinc-800">
            <span>ART_ID</span>
            <span>TITLE</span>
            <span>ARTIST</span>
            <span>STATUS</span>
          </div>
          <div className="grid grid-cols-4 gap-2 text-[11px] px-2.5 py-1.5 bg-zinc-900/60 rounded border border-zinc-800/70 text-zinc-200">
            <span className="font-mono text-emerald-400">#AG-101</span>
            <span className="truncate">Sylhet Dusk</span>
            <span className="truncate text-zinc-400">R. Rahman</span>
            <span className="text-emerald-400">Exhibited</span>
          </div>
          <div className="grid grid-cols-4 gap-2 text-[11px] px-2.5 py-1.5 bg-zinc-900/60 rounded border border-zinc-800/70 text-zinc-200">
            <span className="font-mono text-emerald-400">#AG-102</span>
            <span className="truncate">Monsoon Hills</span>
            <span className="truncate text-zinc-400">T. Chowdhury</span>
            <span className="text-zinc-300">Cataloged</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 border-t border-zinc-800/80 pt-2">
          <span className="flex items-center gap-1"><Database className="w-3 h-3" /> Relational Records</span>
          <span className="text-emerald-400">HTML · Bootstrap · SQL</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full bg-zinc-950 text-zinc-200 p-5 flex flex-col justify-between select-none"
      aria-label={`${title} robotics preview`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5 text-emerald-400">
          <Cpu className="w-3.5 h-3.5" />
          <span>Line Following Robot</span>
        </span>
        <span>IR Sensors · PID</span>
      </div>

      {/* SVG Track + PID Wave */}
      <svg viewBox="0 0 360 120" className="w-full h-24 my-auto">
        <path
          d="M 20 85 C 90 85, 110 30, 180 45 C 250 60, 270 90, 340 35"
          fill="none"
          stroke="#27272a"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 20 85 C 90 85, 110 30, 180 45 C 250 60, 270 90, 340 35"
          fill="none"
          stroke="#10b981"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          strokeLinecap="round"
        />
        {/* Robot chassis indicator */}
        <g transform="translate(166, 31)">
          <rect x="0" y="0" width="28" height="28" rx="6" fill="#18181b" stroke="#10b981" strokeWidth="2" />
          <circle cx="8" cy="6" r="2" fill="#10b981" />
          <circle cx="14" cy="6" r="2" fill="#10b981" />
          <circle cx="20" cy="6" r="2" fill="#10b981" />
          <text x="4" y="21" fill="#e4e4e7" fontSize="8" fontFamily="monospace">PID</text>
        </g>
      </svg>

      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 border-t border-zinc-800/80 pt-2">
        <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> Closed-Loop Control</span>
        <span className="text-emerald-400">Sensor Feedback</span>
      </div>
    </div>
  );
}
