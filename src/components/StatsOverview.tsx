'use client';

import { useEffect, useState } from 'react';
import { getLogs } from '@/lib/data';
import type { DailyLog } from '@/lib/types';

export default function StatsOverview() {
  const [logs, setLogs] = useState<DailyLog[]>([]);

  useEffect(() => {
    getLogs(365).then(setLogs).catch(console.error);
  }, []);

  const totalEntries = logs.length;

  const avgMood = logs.filter(l => l.mood).length
    ? (logs.filter(l => l.mood).reduce((s, l) => s + (l.mood || 0), 0) / logs.filter(l => l.mood).length).toFixed(1)
    : '—';

  const avgEnergy = logs.filter(l => l.energy).length
    ? (logs.filter(l => l.energy).reduce((s, l) => s + (l.energy || 0), 0) / logs.filter(l => l.energy).length).toFixed(1)
    : '—';

  const totalTasks = logs.reduce((s, l) => s + (l.tasks_completed || 0), 0);

  function calcStreak(logs: DailyLog[]): number {
    if (!logs.length) return 0;
    const dates = new Set(logs.map(l => l.date));
    let streak = 0;
    const d = new Date();
    while (true) {
      const dateStr = d.toISOString().split('T')[0];
      if (dates.has(dateStr)) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else {
        if (streak === 0) {
          d.setDate(d.getDate() - 1);
          continue;
        }
        break;
      }
    }
    return streak;
  }

  const streak = calcStreak(logs);

  const stats = [
    { label: 'Current Streak', value: `${streak} days`, icon: '🔥' },
    { label: 'Total Entries', value: totalEntries, icon: '📝' },
    { label: 'Avg Mood', value: `${avgMood}/10`, icon: '😊' },
    { label: 'Avg Energy', value: `${avgEnergy}/10`, icon: '⚡' },
    { label: 'Total Tasks', value: totalTasks, icon: '✅' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
      {stats.map(s => (
        <div key={s.label} className="bg-white rounded-xl shadow-sm border p-4 text-center">
          <div className="text-2xl mb-1">{s.icon}</div>
          <div className="text-xl font-bold">{s.value}</div>
          <div className="text-xs text-gray-500">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
