'use client';

import { useEffect, useState } from 'react';
import { getLogs } from '@/lib/data';
import type { DailyLog } from '@/lib/types';

function moodEmoji(m?: number) {
  if (!m) return '';
  if (m >= 8) return '🔥';
  if (m >= 6) return '👍';
  if (m >= 4) return '😐';
  return '😴';
}

export default function LogHistory({ refreshKey }: { refreshKey?: number }) {
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLogs(50)
      .then(setLogs)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [refreshKey]);

  if (loading) return <p className="text-gray-500 text-sm">Loading entries...</p>;

  if (logs.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-4xl mb-2">📝</p>
        <p>No entries yet. Start logging above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="font-semibold text-lg">Recent Entries</h2>
      {logs.map(log => (
        <div key={log.id} className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">{log.date}</span>
            <div className="flex gap-2 text-xs text-gray-500">
              {log.mood != null && <span>mood {log.mood}/10 {moodEmoji(log.mood)}</span>}
              {log.energy != null && <span>energy {log.energy}/10</span>}
              {log.tasks_completed != null && <span>{log.tasks_completed} tasks</span>}
            </div>
          </div>
          <p className="text-sm whitespace-pre-wrap">{log.text}</p>
          {log.highlights && (
            <p className="text-xs text-green-600 mt-2">⭐ {log.highlights}</p>
          )}
        </div>
      ))}
    </div>
  );
}
