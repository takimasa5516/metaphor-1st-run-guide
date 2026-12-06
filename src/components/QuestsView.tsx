import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Circle, ClipboardList, Lock } from 'lucide-react';
import { QUESTS_DATA } from '../data/questsData';
import { MonthKey, UserProgressState } from '../types';

interface QuestsViewProps {
  progress: UserProgressState;
  onToggleQuest: (questId: string) => void;
  onUnlockMonth: (month: MonthKey) => void;
}

type QuestFilter = 'all' | 'timeLimited' | 'incomplete' | 'studyOnly';

/**
 * 主要依頼・賞金首・探求課題（全7章）チェックリスト画面
 */
export const QuestsView: React.FC<QuestsViewProps> = ({
  progress,
  onToggleQuest,
  onUnlockMonth,
}) => {
  const [monthFilter, setMonthFilter] = useState<'unlocked' | MonthKey>('unlocked');
  const [typeFilter, setTypeFilter] = useState<QuestFilter>('all');

  const months: MonthKey[] = ['6月', '7月', '8月', '9月', '10月'];

  const visibleQuests = QUESTS_DATA.filter((q) => {
    if (monthFilter === 'unlocked') {
      if (!progress.unlockedMonths.includes(q.month)) return false;
    } else {
      if (q.month !== monthFilter) return false;
    }

    const checked = progress.checkedQuestIds.includes(q.id);
    if (typeFilter === 'timeLimited') return q.isTimeLimited;
    if (typeFilter === 'incomplete') return !checked;
    if (typeFilter === 'studyOnly') return q.type === '探求課題';
    return true;
  });

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-metaphor-border bg-metaphor-panel p-4 shadow-md sm:p-5">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-teal-400" />
          <h2 className="text-base font-bold text-white sm:text-lg">
            主要依頼・賞金首・探求課題チェックリスト
          </h2>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
          時限消滅する納品・対決依頼、支援者解禁に関わる重要依頼、書斎の探求課題（全7章）を網羅しています。
          ネタバレ防止のため、初期状態では「開放済みの月」のみ表示されます。
        </p>

        {/* 月別切り替え */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMonthFilter('unlocked')}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
              monthFilter === 'unlocked'
                ? 'border-teal-400 bg-teal-500 text-slate-950 font-bold'
                : 'border-slate-700 bg-slate-800 text-slate-200'
            }`}
          >
            開放済みの月すべて
          </button>
          {months.map((m) => {
            const locked = !progress.unlockedMonths.includes(m);
            const active = monthFilter === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setMonthFilter(m)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border-amber-500 bg-amber-500 text-slate-950 font-bold'
                    : 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
              >
                {locked && <Lock className="h-3 w-3 opacity-75" />}
                {m}
              </button>
            );
          })}
        </div>

        {/* 種別フィルタ */}
        <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-slate-800 pt-2.5">
          {[
            { id: 'all', label: 'すべて' },
            { id: 'timeLimited', label: '時限依頼のみ' },
            { id: 'incomplete', label: '未完了のみ' },
            { id: 'studyOnly', label: '探求課題(全7章)' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setTypeFilter(btn.id as QuestFilter)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                typeFilter === btn.id
                  ? 'border-amber-500/60 bg-amber-500/20 text-amber-200'
                  : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </section>

      {/* ロック中の月を選んだ場合の確認カード */}
      {monthFilter !== 'unlocked' && !progress.unlockedMonths.includes(monthFilter) ? (
        <div className="rounded-2xl border border-amber-500/30 bg-metaphor-panel p-6 text-center">
          <Lock className="mx-auto mb-2 h-6 w-6 text-amber-400" />
          <p className="text-sm font-bold text-white">
            {monthFilter}の依頼リストは先読み防止ロック中です
          </p>
          <button
            type="button"
            onClick={() => onUnlockMonth(monthFilter)}
            className="mt-4 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400"
          >
            {monthFilter}のロックを解除して表示する
          </button>
        </div>
      ) : visibleQuests.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-metaphor-panel p-6 text-center text-xs text-slate-400">
          条件に一致する依頼項目はありません。
        </div>
      ) : (
        <div className="space-y-2.5">
          {visibleQuests.map((q) => {
            const checked = progress.checkedQuestIds.includes(q.id);
            const typeBadgeClass =
              q.type === '賞金首'
                ? 'bg-orange-950/80 text-orange-300 border-orange-500/40'
                : q.type === '探求課題'
                ? 'bg-indigo-950/80 text-indigo-300 border-indigo-500/40'
                : 'bg-teal-950/80 text-teal-300 border-teal-500/40';

            return (
              <div
                key={q.id}
                onClick={() => onToggleQuest(q.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onToggleQuest(q.id);
                  }
                }}
                className={`cursor-pointer rounded-xl border p-3.5 transition sm:p-4 ${
                  checked
                    ? 'border-slate-800 bg-slate-900/40 opacity-60'
                    : q.isTimeLimited
                    ? 'border-rose-500/50 bg-metaphor-card hover:border-rose-400'
                    : 'border-metaphor-border bg-metaphor-card hover:border-amber-500/40'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 shrink-0">
                    {checked ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-400" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                        {q.month}
                      </span>
                      <span
                        className={`rounded border px-2 py-0.5 text-[11px] font-medium ${typeBadgeClass}`}
                      >
                        {q.type}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold ${
                          q.isTimeLimited
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {q.isTimeLimited && <AlertTriangle className="h-3 w-3 shrink-0" />}
                        期限：{q.deadline}
                      </span>
                      {q.rewardVirtue && (
                        <span className="rounded-full border border-purple-500/30 bg-purple-950/60 px-2 py-0.5 text-[10px] font-medium text-purple-200">
                          {q.rewardVirtue} UP
                        </span>
                      )}
                    </div>

                    <h3
                      className={`text-sm font-bold sm:text-base ${
                        checked ? 'line-through text-slate-400' : 'text-white'
                      }`}
                    >
                      {q.title}
                    </h3>

                    <p className="mt-1 text-xs text-amber-200/90">
                      📍 発注場所：{q.locationHint}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{q.note}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
