import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { CalendarView } from './CalendarView';
import { useAuthStore } from '../store/useAuthStore';
import { fetchRecommendations } from '../services/recommendationService';
import type { IOpportunity } from '../types/opportunity';

export function CalendarPage() {
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const navigate = useNavigate();

  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      if (!user?.id || !token) return;

      try {
        setIsLoading(true);
        const response = await fetchRecommendations(user.id, token);
        
        // Transform backend opportunities to match CalendarView interface
        const transformed = response.opportunities.map((opp: IOpportunity) => ({
          id: opp._id,
          title: opp.title,
          type: opp.type as 'internship' | 'job' | 'hackathon',
          location: opp.location,
          company: opp.company,
          deadline: opp.deadline, // CalendarView handles the date parsing
          link: opp.link,
          reward: opp.reward,
          match: opp.skillMatch
        }));

        setOpportunities(transformed);
      } catch (err) {
        console.error("Failed to load calendar data:", err);
        setError("Could not load your opportunity calendar.");
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [user?.id, token]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.1),_transparent_40%),#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="group flex h-10 w-10 items-center justify-center rounded-full bg-white border border-slate-200 text-slate-600 shadow-sm transition-all hover:border-cyan-200 hover:bg-cyan-50 hover:text-cyan-700"
            >
              <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-600">Timeline</span>
                <Sparkles className="h-3 w-3 text-cyan-500" />
              </div>
              <h1 className="text-3xl font-black tracking-[-0.04em] text-slate-900">Opportunity Calendar</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-3 rounded-2xl border border-white/50 bg-white/30 p-2 backdrop-blur-sm">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-bold text-slate-600">Synced with your trajectory</span>
          </div>
        </header>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-cyan-400 border-t-transparent" />
            <p className="font-bold text-slate-400 animate-pulse">Building your timeline...</p>
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-red-100 bg-red-50 p-12 text-center">
            <p className="font-bold text-red-600">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 bg-white border border-red-200 rounded-xl text-sm font-bold text-red-700 hover:bg-red-100 transition-colors"
            >
              Try again
            </button>
          </div>
        ) : (
          <CalendarView opportunities={opportunities} />
        )}
      </div>
    </main>
  );
}
