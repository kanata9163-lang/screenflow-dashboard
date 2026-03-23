export interface Screenshot {
  id: number;
  timestamp: string;
  filepath: string;
  app_name: string;
  window_title: string;
  is_duplicate: boolean;
  analyzed: boolean;
  thumbnail_url?: string;
}

export interface WorkSession {
  id: number;
  start_time: string;
  end_time: string;
  app_name: string;
  category: string;
  description: string;
  communication_with: string;
}

export interface DailyLog {
  id: number;
  date: string;
  summary: string;
  time_breakdown: Record<string, number>;
  app_stats: Record<string, number>;
  communication_stats: Record<string, number>;
}

export interface Workflow {
  id: number;
  name: string;
  description: string;
  steps: WorkflowStep[];
  frequency: number;
  created_at: string;
  manual_md?: string;
}

export interface WorkflowStep {
  order: number;
  action: string;
  screenshot_index?: number;
}

export interface DashboardStats {
  total_screenshots: number;
  today_screenshots: number;
  unanalyzed: number;
  active_hours: number;
  top_apps: { name: string; seconds: number; color: string }[];
  categories: { name: string; minutes: number; color: string }[];
  hourly_activity: { hour: number; count: number }[];
  recent_sessions: WorkSession[];
  communication: { name: string; count: number }[];
}

export interface StorageStats {
  total_files: number;
  total_size_mb: number;
  total_records: number;
  unanalyzed: number;
  days: number;
  db_size_mb: number;
  retention_days: number;
}
