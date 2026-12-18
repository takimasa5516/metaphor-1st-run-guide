import React, { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Droplets,
  Eye,
  Moon,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  Swords,
} from 'lucide-react';
import {
  ALL_DAILY_SCHEDULES,
  DAILY_SCHEDULE_MAP,
  getAdjacentDates,
  getDaysForMonth,
} from '../data/daily';
import { getDungeonsForDateKey } from '../data/dungeonsData';
import { DailyTaskItem, MonthKey, UserProgressState } from '../types';
import { DungeonCard } from './DungeonCard';

interface DailyLookupViewProps {
  progress: UserProgressState;
  onSelectDate: (dateKey: string) => void;
  onToggleTask: (taskId: string) => void;
  onCompleteDayAndAdvance: (dateKey: string, nextDateKey?: string | null) => void;
  onOpenDungeonPage?: (dungeonId: string) => void;
}

const MONTHS: MonthKey[] = ['6月', '7月', '8月', '9月', '10月'];

// 時間帯スロット別のラベル＆配色定義
function getSlotBadge(slot: DailyTaskItem['slot']) {
  switch (slot) {
    case '日課・準備(消費なし)':
      return {
        icon: <Clock className="h-3.5 w-3.5 shrink-0" />,
        label: '日課・準備（時間消費なし）',
        badgeClass: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40',
      };
    case '昼':
      return {
        icon: <Sun className="h-3.5 w-3.5 shrink-0" />,
        label: '昼の行動',
        badgeClass: 'bg-orange-950/80 text-orange-200 border-orange-500/40',
      };
    case '夜':
      return {
        icon: <Moon className="h-3.5 w-3.5 shrink-0" />,
        label: '夜の行動',
        badgeClass: 'bg-indigo-950/80 text-indigo-200 border-indigo-500/40',
      };
    default:
      return {
        icon: <Calendar className="h-3.5 w-3.5 shrink-0" />,
        label: 'ストーリー・攻略進行',
        badgeClass: 'bg-blue-950/80 text-blue-200 border-blue-500/40',
      };
  }
}

/**
 * 日付をセットすると「その1日分の活動内容だけ」をピンポイント表示するネタバレ防止ページ
 * （GameWith 6月〜10月100%攻略スケジュール準拠・固有名詞秘匿版）
 */
export const DailyLookupView: React.FC<DailyLookupViewProps> = ({
  progress,
  onSelectDate,
  onToggleTask,
  onCompleteDayAndAdvance,
  onOpenDungeonPage,
}) => {
  const currentEntry =
    DAILY_SCHEDULE_MAP[progress.currentDateKey] ?? ALL_DAILY_SCHEDULES[0];
  const { prev, next, index: currentIndex } = getAdjacentDates(currentEntry.dateKey);
  const todaysDungeons = getDungeonsForDateKey(currentEntry.dateKey);

  // カレンダーグリッド開閉と誤タップ先読み防止ガード状態
  const [showCalendarGrid, setShowCalendarGrid] = useState<boolean>(false);
  const [showInlineDungeon, setShowInlineDungeon] = useState<boolean>(false);
  const [pickerMonth, setPickerMonth] = useState<MonthKey>(currentEntry.month);
  const [spoilerGuardEnabled, setSpoilerGuardEnabled] = useState<boolean>(true);
  const [pendingJumpKey, setPendingJumpKey] = useState<string | null>(null);

  // 日付変更要求（7日以上先へ飛ぶ場合はガードONならワンクッション確認）
  const requestDateChange = (targetKey: string) => {
    const targetIdx = ALL_DAILY_SCHEDULES.findIndex((e) => e.dateKey === targetKey);
    if (targetIdx === -1) return;

    if (spoilerGuardEnabled && targetIdx - currentIndex >= 7) {
      setPendingJumpKey(targetKey);
      return;
    }

    setPendingJumpKey(null);
    setShowInlineDungeon(false);
    onSelectDate(targetKey);
    const targetEntry = DAILY_SCHEDULE_MAP[targetKey];
    if (targetEntry) {
      setPickerMonth(targetEntry.month);
    }
    setShowCalendarGrid(false);
  };

  // ワンクッション確認後の確定ジャンプ
  const confirmJump = () => {
    if (!pendingJumpKey) return;
    const targetEntry = DAILY_SCHEDULE_MAP[pendingJumpKey];
    onSelectDate(pendingJumpKey);
    setShowInlineDungeon(false);
    if (targetEntry) {
      setPickerMonth(targetEntry.month);
    }
    setPendingJumpKey(null);
    setShowCalendarGrid(false);
  };

  // 月プルダウン変更時（その月の最初の日を候補にしつつ、7日以上先なら確認ガードを通す）
  const handleMonthSelectChange = (newMonth: MonthKey) => {
    setPickerMonth(newMonth);
    const days = getDaysForMonth(newMonth);
    if (days.length > 0) {
      requestDateChange(days[0].dateKey);
    }
  };

  const daysInPickerMonth = getDaysForMonth(pickerMonth);
  const doneTaskCount = currentEntry.tasks.filter((t) =>
    progress.checkedDailyTaskIds.includes(t.id)
  ).length;
  const allTasksDone =
    currentEntry.tasks.length > 0 && doneTaskCount === currentEntry.tasks.length;
  const pendingEntry = pendingJumpKey ? DAILY_SCHEDULE_MAP[pendingJumpKey] : null;

  return (
    <div className="space-y-4">
      {/* 上部：日付セット＆前後移動コントロールパネル */}
      <section className="rounded-2xl border border-metaphor-border bg-metaphor-panel p-4 shadow-md sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-bold text-emerald-300">
              1日単独表示モード（翌日以降のネタバレ非表示）
            </span>
          </div>

          <button
            type="button"
            onClick={() => setSpoilerGuardEnabled((v) => !v)}
            className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
              spoilerGuardEnabled
                ? 'border-amber-500/40 bg-amber-950/40 text-amber-200'
                : 'border-slate-700 bg-slate-800 text-slate-400'
            }`}
          >
            先読み誤タップ防止：{spoilerGuardEnabled ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* 月・日ダイレクト選択バー ＆ カレンダー開閉ボタン */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <div className="flex flex-1 items-center gap-2 min-w-[220px]">
            <label htmlFor="month-select" className="sr-only">
              月を選択
            </label>
            <select
              id="month-select"
              value={currentEntry.month}
              onChange={(e) => handleMonthSelectChange(e.target.value as MonthKey)}
              className="h-11 flex-1 rounded-xl border border-slate-700 bg-metaphor-card px-3 text-sm font-bold text-white focus:border-amber-500 focus:outline-none"
            >
              {MONTHS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <label htmlFor="day-select" className="sr-only">
              日を選択
            </label>
            <select
              id="day-select"
              value={currentEntry.dateKey}
              onChange={(e) => requestDateChange(e.target.value)}
              className="h-11 flex-1 rounded-xl border border-slate-700 bg-metaphor-card px-3 text-sm font-bold text-amber-300 focus:border-amber-500 focus:outline-none"
            >
              {getDaysForMonth(currentEntry.month).map((d) => {
                const isDayDone =
                  progress.completedDateKeys.includes(d.dateKey) ||
                  d.tasks.every((t) => progress.checkedDailyTaskIds.includes(t.id));
                return (
                  <option key={d.dateKey} value={d.dateKey}>
                    {d.day}日 {isDayDone ? '✓' : ''}
                  </option>
                );
              })}
            </select>
          </div>

          <button
            type="button"
            onClick={() => {
              setPickerMonth(currentEntry.month);
              setShowCalendarGrid((v) => !v);
            }}
            className={`inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition ${
              showCalendarGrid
                ? 'border-amber-400 bg-amber-500 text-slate-950'
                : 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <Calendar className="h-4 w-4" />
            カレンダー選択
          </button>
        </div>

        {/* 折りたたみ式の数字のみカレンダー（イベント名非表示でネタバレゼロ） */}
        {showCalendarGrid && (
          <div className="mt-3 rounded-xl border border-slate-700 bg-slate-900/95 p-3">
            <div className="mb-2.5 grid grid-cols-5 gap-1">
              {MONTHS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPickerMonth(m)}
                  className={`rounded-lg py-1.5 text-xs font-bold transition ${
                    pickerMonth === m
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-10">
              {daysInPickerMonth.map((d) => {
                const isCurrent = d.dateKey === currentEntry.dateKey;
                const isDone =
                  progress.completedDateKeys.includes(d.dateKey) ||
                  d.tasks.every((t) => progress.checkedDailyTaskIds.includes(t.id));

                return (
                  <button
                    key={d.dateKey}
                    type="button"
                    onClick={() => requestDateChange(d.dateKey)}
                    className={`relative flex h-10 flex-col items-center justify-center rounded-lg border text-xs font-bold transition ${
                      isCurrent
                        ? 'border-amber-400 bg-amber-500 text-slate-950 shadow'
                        : isDone
                        ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-300'
                        : 'border-slate-800 bg-metaphor-card text-slate-200 hover:border-slate-600'
                    }`}
                  >
                    <span>{d.day}</span>
                    {isDone && !isCurrent && (
                      <span className="text-[9px] leading-none text-emerald-400">✓</span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[11px] text-slate-400">
              ※ゲーム内のユークロニア暦に合わせ、6〜9月はすべて30日制、10月は26日までとなっています。
            </p>
          </div>
        )}

        {/* 先読み誤タップ確認ダイアログ */}
        {pendingEntry && (
          <div className="mt-3 rounded-xl border border-amber-500/50 bg-amber-950/40 p-3.5">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-white sm:text-sm">
                  現在の日付（{currentEntry.month}
                  {currentEntry.day}日）より先の「{pendingEntry.month}
                  {pendingEntry.day}日」を表示しますか？
                </p>
                <p className="mt-1 text-xs text-amber-200/90">
                  ※ボス名や中盤以降の仲間名は伏せていますが、進行状況より先の日付を見たくない場合はキャンセルできます。
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={confirmJump}
                    className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {pendingEntry.month}
                    {pendingEntry.day}日を表示する
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingJumpKey(null)}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-700"
                  >
                    キャンセル
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 前日 / 現在日付 / 翌日 ナビゲーション */}
        <div className="mt-3 grid grid-cols-3 items-center gap-2 border-t border-slate-800 pt-3">
          <button
            type="button"
            disabled={!prev}
            onClick={() => prev && requestDateChange(prev.dateKey)}
            className="inline-flex h-10 items-center justify-center gap-1 rounded-xl border border-slate-700 bg-slate-800/90 px-2 text-xs font-bold text-slate-200 transition hover:bg-slate-700 disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" />
            <span>{prev ? `${prev.month.replace('月', '')}/${prev.day}` : '最初'}</span>
          </button>

          <div className="text-center">
            <span className="block text-[10px] text-slate-400">
              全{ALL_DAILY_SCHEDULES.length}日中 {currentIndex + 1}日目
            </span>
            <span className="text-base font-extrabold text-amber-300 sm:text-lg">
              {currentEntry.month}
              {currentEntry.day}日
            </span>
          </div>

          <button
            type="button"
            disabled={!next}
            onClick={() => next && requestDateChange(next.dateKey)}
            className="inline-flex h-10 items-center justify-center gap-1 rounded-xl border border-slate-700 bg-slate-800/90 px-2 text-xs font-bold text-slate-200 transition hover:bg-slate-700 disabled:opacity-35"
          >
            <span>{next ? `${next.month.replace('月', '')}/${next.day}` : '最終日'}</span>
            <ChevronRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </section>

      {/* 中央：選択した「その1日分」だけの活動詳細カード */}
      <section className="rounded-2xl border border-metaphor-border bg-metaphor-panel p-4 shadow-lg sm:p-5">
        {/* 日付タイトル＆属性バッジ（水の日・特売日・行動種別） */}
        <div className="border-b border-slate-800 pb-3.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-amber-500 px-2.5 py-0.5 text-xs font-extrabold text-slate-950">
              {currentEntry.month}
              {currentEntry.day}日
            </span>
            <span className="rounded-md border border-slate-700 bg-slate-800 px-2 py-0.5 text-xs font-semibold text-slate-200">
              {currentEntry.dayType}
            </span>
            {currentEntry.isWaterDay && (
              <span className="inline-flex items-center gap-1 rounded-md border border-cyan-500/40 bg-cyan-950/80 px-2 py-0.5 text-xs font-bold text-cyan-200">
                <Droplets className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                休息日（鎧戦車のお手洗いで運+1！）
              </span>
            )}
            {currentEntry.isSaleDay && (
              <span className="inline-flex items-center gap-1 rounded-md border border-pink-500/40 bg-pink-950/80 px-2 py-0.5 text-xs font-bold text-pink-200">
                <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-pink-400" />
                特売日
              </span>
            )}
          </div>

          <h2 className="mt-2 text-base font-bold text-white sm:text-xl">
            {currentEntry.summaryBadge}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            本日のタスク進捗：{doneTaskCount} / {currentEntry.tasks.length} 完了
          </p>
        </div>

        {/* 時間帯別タスクリスト */}
        <div className="mt-3.5 space-y-3">
          {currentEntry.tasks.map((task) => {
            const checked = progress.checkedDailyTaskIds.includes(task.id);
            const slotMeta = getSlotBadge(task.slot);

            return (
              <div
                key={task.id}
                onClick={() => onToggleTask(task.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onToggleTask(task.id);
                  }
                }}
                className={`cursor-pointer rounded-xl border p-3.5 transition-all sm:p-4 ${
                  checked
                    ? 'border-slate-800 bg-slate-900/40 opacity-65'
                    : task.isImportant
                    ? 'border-amber-500/50 bg-metaphor-card hover:border-amber-400'
                    : 'border-slate-700/80 bg-metaphor-card hover:border-slate-500'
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
                    {/* 時間帯バッジ */}
                    <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-bold ${slotMeta.badgeClass}`}
                      >
                        {slotMeta.icon}
                        {slotMeta.label}
                      </span>
                      {task.isImportant && (
                        <span className="rounded bg-rose-600 px-2 py-0.5 text-[11px] font-bold text-white">
                          重要ポイント
                        </span>
                      )}
                    </div>

                    {/* メイン行動テキスト */}
                    <p
                      className={`text-sm font-bold leading-relaxed sm:text-base ${
                        checked ? 'line-through text-slate-400' : 'text-white'
                      }`}
                    >
                      {task.text}
                    </p>

                    {/* 最適選択肢ボックス */}
                    {task.choiceNote && (
                      <div className="mt-2 rounded-lg border border-amber-500/35 bg-amber-950/40 px-3 py-2 text-xs font-bold leading-relaxed text-amber-200">
                        <Sparkles className="mr-1 inline h-3.5 w-3.5 text-amber-400" />
                        {task.choiceNote}
                      </div>
                    )}

                    {/* 買い物・黄金蟲・攻略補足メモ */}
                    {task.subNotes && task.subNotes.length > 0 && (
                      <ul className="mt-2 space-y-1 rounded-lg bg-slate-900/80 p-2.5 text-xs leading-relaxed text-slate-300">
                        {task.subNotes.map((note, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-teal-400">•</span>
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 本日に該当ダンジョンがある場合の推奨スキル・アーキタイプ編成ワンタップ展開枠 */}
        {todaysDungeons.length > 0 && (
          <div className="mt-4 rounded-xl border border-amber-500/35 bg-amber-950/20 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Swords className="h-4 w-4 shrink-0 text-amber-400" />
                <span className="text-xs font-bold text-amber-200 sm:text-sm">
                  本日の攻略対象：{todaysDungeons.map((d) => d.name).join(' ／ ')}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowInlineDungeon((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 shadow transition hover:bg-amber-400"
                >
                  <Swords className="h-3.5 w-3.5" />
                  {showInlineDungeon ? '推奨編成を閉じる' : '推奨スキル・編成を見る'}
                </button>
                {onOpenDungeonPage && (
                  <button
                    type="button"
                    onClick={() => onOpenDungeonPage(todaysDungeons[0].id)}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
                  >
                    編成一覧ページへ
                  </button>
                )}
              </div>
            </div>

            {showInlineDungeon && (
              <div className="mt-3 space-y-3">
                {todaysDungeons.map((dng) => (
                  <DungeonCard key={dng.id} dungeon={dng} isExpanded={true} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* 下部アクション：この日を完了して翌日へ進むワンタップボタン */}
        <div className="mt-5 border-t border-slate-800 pt-4">
          {next ? (
            <button
              type="button"
              onClick={() => {
                setPendingJumpKey(null);
                setShowInlineDungeon(false);
                onCompleteDayAndAdvance(currentEntry.dateKey, next.dateKey);
                setPickerMonth(next.month);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 px-4 text-sm font-extrabold shadow-md transition active:scale-[0.99] ${
                allTasksDone
                  ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                  : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
              }`}
            >
              <CalendarCheck className="h-5 w-5 shrink-0" />
              <span>
                {currentEntry.month}
                {currentEntry.day}日を完了にして翌日（{next.month}
                {next.day}日）へ進む ▶
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onCompleteDayAndAdvance(currentEntry.dateKey, null)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 px-4 text-sm font-extrabold text-slate-950 shadow-md hover:bg-emerald-400"
            >
              <CalendarCheck className="h-5 w-5 shrink-0" />
              <span>最終決戦日（10月26日）をすべて完了にする！</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
