import { supabase } from './supabase';
import type { DailyLog } from './types';

export async function insertDailyLog(entry: Omit<DailyLog, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('daily_logs')
    .insert(entry)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getLogs(limit = 30, offset = 0) {
  const { data, error } = await supabase
    .from('daily_logs')
    .select('*')
    .order('date', { ascending: false })
    .range(offset, offset + limit - 1);
  if (error) throw error;
  return data as DailyLog[];
}

export async function getLogsInRange(startDate: string, endDate: string) {
  const { data, error } = await supabase
    .from('daily_logs')
    .select('*')
    .gte('date', startDate)
    .lte('date', endDate)
    .order('date', { ascending: true });
  if (error) throw error;
  return data as DailyLog[];
}

export async function updateLog(id: number, updates: Partial<DailyLog>) {
  const { data, error } = await supabase
    .from('daily_logs')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteLog(id: number) {
  const { error } = await supabase.from('daily_logs').delete().eq('id', id);
  if (error) throw error;
}
