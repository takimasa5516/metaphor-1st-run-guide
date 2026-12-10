import React from 'react';
import { CalendarCheck2, ShieldCheck, Sparkles } from 'lucide-react';
import { ALL_DAILY_SCHEDULES, DAILY_SCHEDULE_MAP } from '../data/daily';
import { FOLLOWERS_DATA } from '../data/followersData';
import { QUESTS_DATA } from '../data/questsData';
import { UserProgressState } from '../types';

interface HeaderProgressProps {
  progress: UserProgressState;
}

/**
 * 画面上部のタイトルヘッダー＆1周目総合達成率サマリーコンポーネント
 */
export const HeaderProgress: React.FC<HeaderProgressProps> = ({ progress }) => {
  // 日別ナビの完了日数（全145日）
  const totalDays = ALL_DAILY_SCHEDULES.length;
  const doneDays = ALL_DAILY_SCHEDULES.filter(
    (d) =>
      progress.completedDateKeys.includes(d.dateKey) ||
      d.tasks.every((t) => progress.checkedDailyTaskIds.includes(t.id))
  ).length;
  const currentDayEntry = DAILY_SCHEDULE_MAP[progress.currentDateKey] ?? ALL_DAILY_SCHEDULES[0];

  // 支援者合計ランク（最大 14名 × 8 = 112）
  const totalFollowerMax = FOLLOWERS_DATA.length * 8;
  const currentFollowerSum = FOLLOWERS_DATA.reduce(
    (sum, f) => sum + (progress.followerRanks[f.id] ?? 0),
    0
  );
  const maxRankCount = FOLLOWERS_DATA.filter(
    (f) => (progress.followerRanks[f.id] ?? 0) === 8
  ).length;

  // 依頼達成数
  const totalQuests = QUESTS_DATA.length;
  const doneQuests = progress.checkedQuestIds.length;

  // 総合進捗パーセンテージ
  const overallPercent = Math.round(
    ((doneDays / totalDays) * 0.5 +
      (currentFollowerSum / totalFollowerMax) * 0.3 +
      (doneQuests / totalQuests) * 0.2) *
      100
  );

  return (
    <header className="border-b border-metaphor-border bg-gradient-to-b from-slate-900 via-metaphor-panel to-metaphor-bg">
      <div className="mx-auto max-w-4xl px-4 pt-4 pb-3 sm:px-6">
        {/* ネタバレ徹底秘匿バッジ & 現在のしおり日付 */}
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            ネタバレ徹底秘匿・1日単独表示対応
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-metaphor-gold-light">
            <CalendarCheck2 className="h-3.5 w-3.5 shrink-0 text-amber-400" />
            現在：{currentDayEntry.month}
            {currentDayEntry.day}日
            <span className="text-slate-500">|</span>
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            達成率 {overallPercent}%
          </span>
        </div>

        {/* タイトル */}
        <h1 className="text-lg font-bold tracking-tight text-white sm:text-2xl">
          メタファー：リファンタジオ
          <span className="mt-0.5 block text-sm font-normal text-amber-200/90 sm:mt-0 sm:ml-2 sm:inline sm:text-base">
            1周目最適攻略ナビ
          </span>
        </h1>

        {/* 総合プログレスバー & ミニ統計 */}
        <div className="mt-3">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-teal-400 transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-center text-[11px] sm:text-xs">
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 px-2 py-1.5">
              <span className="block text-slate-400">日別進行</span>
              <span className="font-bold text-slate-100">
                {doneDays} / {totalDays}日
              </span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 px-2 py-1.5">
              <span className="block text-slate-400">支援者MAX</span>
              <span className="font-bold text-amber-300">
                {maxRankCount} / {FOLLOWERS_DATA.length}名
              </span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 px-2 py-1.5">
              <span className="block text-slate-400">主要依頼・課題</span>
              <span className="font-bold text-teal-300">
                {doneQuests} / {totalQuests}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
