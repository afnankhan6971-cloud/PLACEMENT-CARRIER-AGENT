import React from 'react';
import { usePlacement } from '../../contexts/PlacementContext';
import { Bell, CheckCircle2, Sparkles } from 'lucide-react';

export default function NotificationsPage() {
  const { notifications, markNotificationRead } = usePlacement();

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">Placement Announcements</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time updates regarding new company drives, resume score audits, and interview calls.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            className={`p-5 rounded-3xl border transition-all flex items-start justify-between gap-4 ${
              notif.read
                ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                : 'bg-blue-950/20 border-blue-500/40 ring-1 ring-blue-500/20'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="p-2.5 rounded-2xl bg-blue-500/10 text-blue-500 mt-0.5">
                <Bell size={18} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{notif.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{notif.message}</p>
                <span className="text-[10px] text-slate-400 block pt-1">{notif.time}</span>
              </div>
            </div>

            {!notif.read && (
              <button
                onClick={() => markNotificationRead(notif.id)}
                className="px-3 py-1 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-500 transition-colors flex-shrink-0"
              >
                Mark Read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
