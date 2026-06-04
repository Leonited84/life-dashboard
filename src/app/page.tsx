'use client';

import { useState } from 'react';
import LogEntryForm from '@/components/LogEntryForm';
import StatsOverview from '@/components/StatsOverview';
import LogHistory from '@/components/LogHistory';

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);

  function handleNewEntry() {
    setRefreshKey(k => k + 1);
  }

  return (
    <main>
      <StatsOverview />
      <LogEntryForm onSuccess={handleNewEntry} />
      <LogHistory key={refreshKey} />
    </main>
  );
}
