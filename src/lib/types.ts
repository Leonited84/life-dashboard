export interface DailyLog {
  id?: number;
  date: string;
  text: string;
  mood?: number;
  energy?: number;
  tasks_completed?: number;
  highlights?: string;
  created_at?: string;
}

export interface DailyStats {
  date: string;
  mood: number | null;
  energy: number | null;
  tasks_done: number | null;
  has_entry: boolean;
}

export interface StreakData {
  current_streak: number;
  longest_streak: number;
  total_entries: number;
}
