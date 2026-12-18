import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock, Swords } from 'lucide-react';
import { DUNGEONS_DATA } from '../data/dungeonsData';
import { DAILY_SCHEDULE_MAP } from '../data/daily';
import { DungeonBuildGuide, MonthKey, UserProgressState } from '../types';
import { DungeonCard } from './DungeonCard';

interface DungeonBuildsViewProps {
  progress: UserProgressState;
  initialDungeonId?: string | null;
  onUnlockMonth: (month: MonthKey) => void;
  onLockMonth: (month: MonthKey) => void;
  onJumpToDailyDate: (dateKey: string) => void;
}

const MONTHS: MonthKey[] = ['6月', '7月', '8月', '9月', '10月'];
type CategoryFilter = 'すべて' | DungeonBuildGuide['category'];

/**
 * 主要ダンジョン・賞金首・試練のおすすめスキル＆アーキタイプ構成一覧ページ
 */
export const DungeonBuildsView: React.FC<DungeonBuildsViewProps> = ({
  progress,
  initialDungeonId,
  onUnlockMonth,
  onLockMonth,
  onJumpToDailyDate,
}) => {
  // 現在の日別ナビ進行月をデフォルト選択月にする
  const currentDailyMonth =
    DAILY_SCHEDULE_MAP[progress.currentDateKey]?.month ?? '6月';

  const [selectedMonth, setSelectedMonth] = useState<MonthKey>(() => {
    if (initialDungeonId) {
      const found = DUNGEONS_DATA.find((d) => d.id === initialDungeonId);
      if (found) return found.month;
    }
    return currentDailyMonth;
  });

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('すべて');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    if (initialDungeonId) {
      return { [initialDungeonId]: true };
    }
    // 初期状態は選択月の最初のダンジョンを展開
    const first = DUNGEONS_DATA.find((d) => d.month === currentDailyMonth);
    return first ? { [first.id]: true } : {};
  });

  useEffect(() => {
    if (initialDungeonId) {
      const found = DUNGEONS_DATA.find((d) => d.id === initialDungeonId);
      if (found) {
        setSelectedMonth(found.month);
        setExpandedIds((prev) => ({ ...prev, [found.id]: true }));
      }
    }
  }, [initialDungeonId]);

  // 日別ナビで既にその月に到達しているか、または月別ロック解除済みなら表示許可
  const monthOrder: Record<MonthKey, number> = {
    '6月': 6,
    '7月': 7,
    '8月': 8,
    '9月': 9,
    '10月': 10,
  };
  const isUnlocked =
    progress.unlockedMonths.includes(selectedMonth) ||
    monthOrder[selectedMonth] <= monthOrder[currentDailyMonth];

  const dungeonsInMonth = DUNGEONS_DATA.filter((d) => {
    if (d.month !== selectedMonth) return false;
    if (categoryFilter !== 'すべて' && d.category !== categoryFilter) return false;
    return true;
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAllInMonth = (open: boolean) => {
    const nextState: Record<string, boolean> = { ...expandedIds };
    for (const d of dungeonsInMonth) {
      nextState[d.id] = open;
    }
    setExpandedIds(nextState);
  };

  return (
    <div className="space-y-4">
      {/* 月切り替えバー */}
      <div className="sticky top-0 z-20 -mx-4 border-b border-metaphor-border bg-metaphor-bg/95 px-4 py-2.5 backdrop-blur sm:mx-0 sm:rounded-xl sm:border">
        <div className="grid grid-cols-5 gap-1.5">
          {MONTHS.map((m) => {
            const count = DUNGEONS_DATA.filter((d) => d.month === m).length;
            const active = selectedMonth === m;
            const locked =
              !progress.unlockedMonths.includes(m) &&
              monthOrder[m] > monthOrder[currentDailyMonth];

            return (
              <button
                key={m}
                type="button"
                onClick={() => setSelectedMonth(m)}
                className={`flex flex-col items-center justify-center rounded-lg py-2 px-1 text-center transition ${
                  active
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                    : 'border border-slate-800 bg-metaphor-card text-slate-200 hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-0.5 text-xs sm:text-sm">
                  {locked && <Lock className="h-3 w-3 opacity-75" />}
                  {m}
                </span>
                <span
                  className={`mt-0.5 text-[10px] ${
                    active ? 'font-semibold text-slate-900' : 'text-slate-400'
                  }`}
                >
                  {count}箇所
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 未到達月の先読みネタバレ防止シールド */}
      {!isUnlocked ? (
        <div className="rounded-2xl border border-amber-500/30 bg-metaphor-panel p-6 text-center shadow-lg">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-400">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="text-base font-bold text-white sm:text-lg">
            {selectedMonth}のダンジョン編成データは保護されています
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
            現在プレイ中の月（{currentDailyMonth}）より先のダンジョン名や試練内容を誤って目に入れないためのロックです。
            （※ボス名や中盤以降の仲間名は解除後も秘匿表記になっています）
          </p>
          <button
            type="button"
            onClick={() => onUnlockMonth(selectedMonth)}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-md transition hover:bg-amber-400"
          >
            <Eye className="h-4 w-4" />
            {selectedMonth}のダンジョン編成を表示する
          </button>
        </div>
      ) : (
        <>
          {/* ヘッダー説明＆種別フィルタ */}
          <section className="rounded-2xl border border-metaphor-border bg-metaphor-panel p-4 shadow-md sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Swords className="h-5 w-5 text-amber-400" />
                  <h2 className="text-base font-bold text-white sm:text-lg">
                    {selectedMonth}のダンジョン・賞金首 おすすめスキル＆編成
                  </h2>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  各攻略日時点で実際に解禁されているアーキタイプのみで構成した最適パーティ・継承スキル・反射/禁忌ギミック一覧です。
                </p>
              </div>

              {selectedMonth !== '6月' &&
                monthOrder[selectedMonth] > monthOrder[currentDailyMonth] && (
                  <button
                    type="button"
                    onClick={() => onLockMonth(selectedMonth)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-700"
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                    再ロック
                  </button>
                )}
            </div>

            {/* 種別フィルタ ＆ 全展開/折りたたみボタン */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    'すべて',
                    'メインダンジョン',
                    '賞金首',
                    '依頼ダンジョン',
                    '重要ボス・試練',
                  ] as CategoryFilter[]
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                      categoryFilter === cat
                        ? 'border-amber-500 bg-amber-500 text-slate-950 font-bold'
                        : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => expandAllInMonth(true)}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] text-slate-200 hover:bg-slate-700"
                >
                  すべて開く
                </button>
                <button
                  type="button"
                  onClick={() => expandAllInMonth(false)}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] text-slate-300 hover:bg-slate-700"
                >
                  折りたたむ
                </button>
              </div>
            </div>
          </section>

          {/* ダンジョンカードリスト */}
          {dungeonsInMonth.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-metaphor-panel p-6 text-center text-xs text-slate-400">
              この条件に一致するダンジョンはありません。
            </div>
          ) : (
            <div className="space-y-3">
              {dungeonsInMonth.map((dng) => (
                <DungeonCard
                  key={dng.id}
                  dungeon={dng}
                  isExpanded={Boolean(expandedIds[dng.id])}
                  onToggleExpand={() => toggleExpand(dng.id)}
                  onJumpToDate={onJumpToDailyDate}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
