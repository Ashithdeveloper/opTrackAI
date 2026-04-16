import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Building2, X, ExternalLink, Calendar as CalendarIcon, Sparkles } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

interface CalendarOpportunity {
  id: string;
  title: string;
  type: 'internship' | 'job' | 'hackathon';
  location: string;
  company?: string;
  deadline: string; // Formatting handled by parent or converted here
  link: string;
  reward?: string;
  match?: number;
}

interface CalendarViewProps {
  opportunities: CalendarOpportunity[];
}

export function CalendarView({ opportunities }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Group opportunities by date (YYYY-MM-DD)
  const groupedEvents = useMemo(() => {
    const groups: Record<string, CalendarOpportunity[]> = {};
    opportunities.forEach(opp => {
      // Create a stable date string for grouping
      const date = new Date(opp.deadline);
      if (isNaN(date.getTime())) return;
      
      const key = date.toISOString().split('T')[0];
      if (!groups[key]) groups[key] = [];
      groups[key].push(opp);
    });
    return groups;
  }, [opportunities]);

  // Calendar Logic
  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const totalDays = daysInMonth(year, month);
  const startingDay = firstDayOfMonth(year, month);
  
  const days = [];
  // Add leading empty days
  for (let i = 0; i < startingDay; i++) {
    days.push(null);
  }
  // Add actual days
  for (let d = 1; d <= totalDays; d++) {
    days.push(d);
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'internship': return 'bg-emerald-500';
      case 'job': return 'bg-blue-600';
      case 'hackathon': return 'bg-purple-600';
      default: return 'bg-slate-400';
    }
  };

  const selectedEvents = selectedDate ? groupedEvents[selectedDate] : [];

  return (
    <div className="relative">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-cyan-600" />
            {monthNames[month]} {year}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={prevMonth}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button 
            onClick={() => setCurrentDate(new Date())}
            className="px-3 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider"
          >
            Today
          </button>
          <button 
            onClick={nextMonth}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-[26px] border border-slate-200 overflow-hidden shadow-[0_24px_80px_-48px_rgba(15,23,42,0.1)]">
        <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/50">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="py-3 text-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {days.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="h-32 border-b border-r border-slate-50 bg-slate-50/20" />;
            }

            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const events = groupedEvents[dateStr] || [];
            const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();
            const isSelected = selectedDate === dateStr;

            return (
              <div 
                key={day}
                onClick={() => setSelectedDate(dateStr)}
                className={`h-32 p-2 border-b border-r border-slate-100 transition-all cursor-pointer group relative hover:bg-cyan-50/30 ${isSelected ? 'bg-cyan-50/50 ring-1 ring-inset ring-cyan-200' : ''}`}
              >
                <div className="flex justify-between items-start">
                  <span className={`text-sm font-black ${isToday ? 'h-7 w-7 flex items-center justify-center rounded-full bg-cyan-600 text-white shadow-md shadow-cyan-200' : 'text-slate-500'}`}>
                    {day}
                  </span>
                  {events.length > 0 && (
                    <span className="text-[10px] font-black text-slate-400">
                      {events.length}
                    </span>
                  )}
                </div>
                
                <div className="mt-2 flex flex-wrap gap-1">
                  {events.slice(0, 4).map((event, eIdx) => (
                    <div 
                      key={`${event.id}-${eIdx}`}
                      className={`h-1.5 w-1.5 rounded-full ${getTypeColor(event.type)}`}
                    />
                  ))}
                  {events.length > 4 && (
                    <div className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                  )}
                </div>

                {events.length > 0 && (
                  <div className="mt-2 text-[10px] font-bold text-slate-700 truncate group-hover:text-cyan-800">
                    {events[0].title}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {groupedEvents && Object.keys(groupedEvents).length === 0 && (
        <div className="mt-8 text-center py-12 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
          <CalendarIcon className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-bold">No deadlines this month</p>
        </div>
      )}

      {/* Side Panel / Detail Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full sm:w-[420px] bg-white shadow-[-20px_0_60px_-15px_rgba(15,23,42,0.15)] z-[60] transform transition-transform duration-300 ease-out p-0 border-l border-slate-200 ${selectedDate ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-cyan-700">Deadlines for</p>
              <h3 className="text-xl font-black text-slate-900 mt-1">
                {selectedDate ? new Date(selectedDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }) : ''}
              </h3>
            </div>
            <button 
              onClick={() => setSelectedDate(null)}
              className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {selectedEvents.length > 0 ? (
              selectedEvents.map(event => (
                <div key={event.id} className="group rounded-2xl border border-slate-200 p-4 hover:border-cyan-200 hover:bg-cyan-50/20 transition-all">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-black text-slate-900 leading-tight group-hover:text-cyan-900">
                      {event.title}
                    </h4>
                    <Badge>{event.type}</Badge>
                  </div>
                  
                  {event.company && (
                    <div className="mt-2 flex items-center gap-1.5 text-sm font-bold text-slate-600">
                      <Building2 className="h-3.5 w-3.5" />
                      {event.company}
                    </div>
                  )}
                  
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {event.location}
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <a 
                      href={event.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 h-9 flex items-center justify-center gap-1.5 bg-slate-900 text-white text-[11px] font-black uppercase tracking-wider rounded-xl hover:bg-slate-800 transition-colors"
                    >
                      Apply Now
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-48 text-center">
                <Sparkles className="h-8 w-8 text-slate-200 mb-2" />
                <p className="text-slate-400 font-bold">No opportunities on this day</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Backdrop for Drawer */}
      {selectedDate && (
        <div 
          className="fixed inset-0 bg-slate-950/20 backdrop-blur-[2px] z-[50] transition-opacity"
          onClick={() => setSelectedDate(null)}
        />
      )}
    </div>
  );
}
