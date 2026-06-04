'use client';

import { useState } from 'react';
import { insertDailyLog } from '@/lib/data';

export default function LogEntryForm({ onSuccess }: { onSuccess?: () => void }) {
  const [text, setText] = useState('');
  const [mood, setMood] = useState('');
  const [energy, setEnergy] = useState('');
  const [tasksDone, setTasksDone] = useState('');
  const [highlights, setHighlights] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setSaving(true);
    try {
      await insertDailyLog({
        date: today,
        text: text.trim(),
        mood: mood ? parseInt(mood) : undefined,
        energy: energy ? parseInt(energy) : undefined,
        tasks_completed: tasksDone ? parseInt(tasksDone) : undefined,
        highlights: highlights.trim() || undefined,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      setText('');
      setMood('');
      setEnergy('');
      setTasksDone('');
      setHighlights('');
      onSuccess?.();
    } catch (err) {
      console.error(err);
      alert('Failed to save. Check console.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border p-6 mb-6 space-y-4">
      <h2 className="font-semibold text-lg">Today — {today}</h2>

      <div>
        <label className="block text-sm font-medium mb-1">What did you do today?</label>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          className="w-full border rounded-lg p-3 text-sm min-h-[100px] focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Write about your day..."
          required
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-sm font-medium mb-1">Mood (1-10)</label>
          <input
            type="number"
            min="1"
            max="10"
            value={mood}
            onChange={e => setMood(e.target.value)}
            className="w-full border rounded-lg p-2 text-sm"
            placeholder="7"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Energy (1-10)</label>
          <input
            type="number"
            min="1"
            max="10"
            value={energy}
            onChange={e => setEnergy(e.target.value)}
            className="w-full border rounded-lg p-2 text-sm"
            placeholder="6"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Tasks Done</label>
          <input
            type="number"
            min="0"
            value={tasksDone}
            onChange={e => setTasksDone(e.target.value)}
            className="w-full border rounded-lg p-2 text-sm"
            placeholder="5"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Highlights (optional)</label>
        <input
          type="text"
          value={highlights}
          onChange={e => setHighlights(e.target.value)}
          className="w-full border rounded-lg p-2 text-sm"
          placeholder="Best moment of the day..."
        />
      </div>

      <button
        type="submit"
        disabled={saving || !text.trim()}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
      >
        {saving ? 'Saving...' : saved ? '✓ Saved!' : 'Save Entry'}
      </button>
    </form>
  );
}
