import { DailyScheduleEntry, MonthKey } from '../../types';
import { JUNE_DAILY_DATA } from './june';
import { JULY_DAILY_DATA } from './july';
import { AUGUST_DAILY_DATA } from './august';
import { SEPTEMBER_DAILY_DATA } from './september';
import { OCTOBER_DAILY_DATA } from './october';

// 6/2 〜 10/26 全145日分の統合スケジュールリスト
export const ALL_DAILY_SCHEDULES: DailyScheduleEntry[] = [
  ...JUNE_DAILY_DATA,
  ...JULY_DAILY_DATA,
  ...AUGUST_DAILY_DATA,
  ...SEPTEMBER_DAILY_DATA,
  ...OCTOBER_DAILY_DATA,
];

// 高速検索用のマップ（キー: "6-2" 〜 "10-26"）
export const DAILY_SCHEDULE_MAP: Record<string, DailyScheduleEntry> = Object.fromEntries(
  ALL_DAILY_SCHEDULES.map((entry) => [entry.dateKey, entry])
);

// 月ごとの選択可能な日付一覧を返すヘルパー
export function getDaysForMonth(month: MonthKey): DailyScheduleEntry[] {
  return ALL_DAILY_SCHEDULES.filter((entry) => entry.month === month);
}

// 前日・翌日のエントリを取得するヘルパー
export function getAdjacentDates(currentDateKey: string): {
  prev: DailyScheduleEntry | null;
  next: DailyScheduleEntry | null;
  index: number;
} {
  const idx = ALL_DAILY_SCHEDULES.findIndex((e) => e.dateKey === currentDateKey);
  if (idx === -1) {
    return { prev: null, next: ALL_DAILY_SCHEDULES[1] ?? null, index: 0 };
  }
  return {
    prev: idx > 0 ? ALL_DAILY_SCHEDULES[idx - 1] : null,
    next: idx < ALL_DAILY_SCHEDULES.length - 1 ? ALL_DAILY_SCHEDULES[idx + 1] : null,
    index: idx,
  };
}
