import React, { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Compass,
  Eye,
  EyeOff,
  Filter,
  Flame,
  Lock,
  ShieldAlert,
  Sun,
  Moon,
  Truck,
} from 'lucide-react';
import { MONTHS_DATA } from '../data/monthsData';
import { FlowStep, MonthKey, StepCategory, TimeSlot, UserProgressState, VirtueKey } from '../types';

interface MonthlyFlowViewProps {
  progress: UserProgressState;
  onToggleStep: (stepId: string) => void;
  onUnlockMonth: (month: MonthKey) => void;
  onLockMonth: (month: MonthKey) => void;
}

// カテゴリ別のバッジスタイル定義
const CATEGORY_BADGES: Record<StepCategory, { label: string; className: string }> = {
  deadline: {
    label: '作戦期限・節目',
    className: 'bg-rose-950/80 text-rose-300 border-rose-500/40',
  },
  main: {
    label: 'メイン進行',
    className: 'bg-blue-950/80 text-blue-300 border-blue-500/40',
  },
  expedition: {
    label: 'まとめ遠征',
    className: 'bg-teal-950/80 text-teal-300 border-teal-500/40',
  },
  follower: {
    label: '支援者優先',
    className: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
  },
  virtue: {
    label: '王の資質上げ',
    className: 'bg-purple-950/80 text-purple-300 border-purple-500/40',
  },
  quest: {
    label: '重要依頼・課題',
    className: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40',
  },
  caution: {
    label: '要注意・セーブ',
    className: 'bg-red-950/90 text-red-200 border-red-500/60',
  },
};

// 時間帯アイコンの描画ヘルパー
function renderTimeBadge(slot: TimeSlot) {
  switch (slot) {
    case '昼':
      return (
        <span className="inline-flex items-center gap-1 rounded bg-orange-950/70 px-2 py-0.5 text-[11px] font-medium text-orange-200 border border-orange-500/30">
          <Sun className="h-3 w-3 shrink-0" /> 昼
        </span>
      );
    case '夜':
      return (
        <span className="inline-flex items-center gap-1 rounded bg-indigo-950/80 px-2 py-0.5 text-[11px] font-medium text-indigo-200 border border-indigo-500/30">
          <Moon className="h-3 w-3 shrink-0" /> 夜
        </span>
      );
    case '鎧戦車(昼)':
      return (
        <span className="inline-flex items-center gap-1 rounded bg-cyan-950/80 px-2 py-0.5 text-[11px] font-medium text-cyan-200 border border-cyan-500/30">
          <Truck className="h-3 w-3 shrink-0" /> 鎧戦車(昼)
        </span>
      );
    case '鎧戦車(夜)':
      return (
        <span className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-cyan-200 border border-cyan-500/30">
          <Truck className="h-3 w-3 shrink-0" /> 鎧戦車(夜)
        </span>
      );
    case '時間経過なし':
      return (
        <span className="inline-flex items-center gap-1 rounded bg-emerald-950/70 px-2 py-0.5 text-[11px] font-medium text-emerald-200 border border-emerald-500/30">
          <Clock className="h-3 w-3 shrink-0" /> 時間消費なし
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-300 border border-slate-600/40">
          <Calendar className="h-3 w-3 shrink-0" /> 自動/終日
        </span>
      );
  }
}

/**
 * 月別最適攻略フロー画面（6月〜10月タブ切替・未到達月ネタバレ防止シールド搭載）
 */
export const MonthlyFlowView: React.FC<MonthlyFlowViewProps> = ({
  progress,
  onToggleStep,
  onUnlockMonth,
  onLockMonth,
}) => {
  const [selectedMonth, setSelectedMonth] = useState<MonthKey>('6月');
  const [hideCompleted, setHideCompleted] = useState<boolean>(false);
  const [collapsedPhaseIds, setCollapsedPhaseIds] = useState<Record<string, boolean>>({});

  const currentGuide = MONTHS_DATA.find((m) => m.month === selectedMonth) ?? MONTHS_DATA[0];
  const isUnlocked = progress.unlockedMonths.includes(selectedMonth);

  // 月ごとの完了率計算
  const getMonthStats = (monthKey: MonthKey) => {
    const m = MONTHS_DATA.find((item) => item.month === monthKey);
    if (!m) return { done: 0, total: 0 };
    const allIds = m.phases.flatMap((p) => p.steps.map((s) => s.id));
    const done = allIds.filter((id) => progress.checkedStepIds.includes(id)).length;
    return { done, total: allIds.length };
  };

  const togglePhaseCollapse = (phaseId: string) => {
    setCollapsedPhaseIds((prev) => ({
      ...prev,
      [phaseId]: !prev[phaseId],
    }));
  };

  return (
    <div className="space-y-4">
      {/* 月選択ピルバー（スマホで押しやすい5分割グリッド） */}
      <div className="sticky top-0 z-20 -mx-4 border-b border-metaphor-border bg-metaphor-bg/95 px-4 py-2.5 backdrop-blur sm:mx-0 sm:rounded-xl sm:border">
        <div className="grid grid-cols-5 gap-1.5">
          {MONTHS_DATA.map((m) => {
            const stats = getMonthStats(m.month);
            const active = selectedMonth === m.month;
            const locked = !progress.unlockedMonths.includes(m.month);
            const isAllDone = stats.total > 0 && stats.done === stats.total;

            return (
              <button
                key={m.month}
                type="button"
                onClick={() => setSelectedMonth(m.month)}
                className={`flex flex-col items-center justify-center rounded-lg py-2 px-1 text-center transition-all ${
                  active
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-metaphor-card text-slate-200 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <span className="flex items-center gap-0.5 text-xs sm:text-sm">
                  {locked && <Lock className="h-3 w-3 opacity-75" />}
                  {m.month}
                </span>
                <span
                  className={`mt-0.5 text-[10px] ${
                    active
                      ? 'text-slate-900 font-semibold'
                      : isAllDone
                      ? 'text-emerald-400'
                      : 'text-slate-400'
                  }`}
                >
                  {stats.done}/{stats.total}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 未到達月のネタバレ防止シールド */}
      {!isUnlocked ? (
        <div className="rounded-2xl border border-amber-500/30 bg-metaphor-panel p-6 text-center shadow-lg">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-400">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="text-base font-bold text-white sm:text-lg">
            {selectedMonth}の攻略フローは保護されています
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
            先の時期の行動指針を誤って目に入れないための先読み防止ロックです。
            （※解除後のテキストもボス名・中盤以降の加入キャラ名・核心施設名はすべて伏せて記載しています）
          </p>
          <button
            type="button"
            onClick={() => onUnlockMonth(selectedMonth)}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-md transition hover:bg-amber-400 active:scale-[0.99]"
          >
            <Eye className="h-4 w-4" />
            {selectedMonth}の攻略チャートを表示する
          </button>
        </div>
      ) : (
        <>
          {/* 月サマリーカード */}
          <section className="rounded-2xl border border-metaphor-border bg-metaphor-panel p-4 shadow-md sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-amber-300">
                    {currentGuide.month}の指針
                  </span>
                  <h2 className="text-base font-bold text-white sm:text-lg">
                    {currentGuide.subtitle}
                  </h2>
                </div>
                <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-rose-300 sm:text-sm">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{currentGuide.deadlineNote}</span>
                </p>
              </div>

              {selectedMonth !== '6月' && (
                <button
                  type="button"
                  onClick={() => onLockMonth(selectedMonth)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-700"
                >
                  <EyeOff className="h-3.5 w-3.5" />
                  再ロック
                </button>
              )}
            </div>

            {/* 月末までに目指す「王の資質」目安 */}
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-amber-200">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                {currentGuide.month}末時点の「王の資質」到達目安（現在の自分と比較）
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {(Object.entries(currentGuide.virtueTargets) as [VirtueKey, number][]).map(
                  ([vKey, targetLv]) => {
                    const userLv = progress.virtueLevels[vKey] ?? 1;
                    const achieved = userLv >= targetLv;
                    return (
                      <div
                        key={vKey}
                        className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs ${
                          achieved
                            ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-200'
                            : 'border-slate-700 bg-slate-800/60 text-slate-200'
                        }`}
                      >
                        <span>{vKey}</span>
                        <span className="font-bold">
                          目標Lv{targetLv}
                          <span className="ml-1 text-[10px] opacity-80">(現{userLv})</span>
                        </span>
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            {/* この月の最優先ルール3箇条 */}
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {currentGuide.priorityRules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Compass className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>

            {/* フィルタバー */}
            <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3">
              <span className="text-xs text-slate-400">
                項目をタップすると完了チェックが自動保存されます
              </span>
              <button
                type="button"
                onClick={() => setHideCompleted((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  hideCompleted
                    ? 'border-amber-500/60 bg-amber-500/20 text-amber-200'
                    : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Filter className="h-3.5 w-3.5" />
                {hideCompleted ? '未完了のみ表示中' : '完了済みを隠す'}
              </button>
            </div>
          </section>

          {/* フェーズ別ステップ一覧 */}
          <div className="space-y-4">
            {currentGuide.phases.map((phase) => {
              const visibleSteps = hideCompleted
                ? phase.steps.filter((s) => !progress.checkedStepIds.includes(s.id))
                : phase.steps;
              const phaseDoneCount = phase.steps.filter((s) =>
                progress.checkedStepIds.includes(s.id)
              ).length;
              const isCollapsed = Boolean(collapsedPhaseIds[phase.id]);

              return (
                <section
                  key={phase.id}
                  className="overflow-hidden rounded-2xl border border-metaphor-border bg-metaphor-panel shadow"
                >
                  {/* フェーズヘッダー */}
                  <button
                    type="button"
                    onClick={() => togglePhaseCollapse(phase.id)}
                    className="flex w-full items-center justify-between gap-3 bg-slate-900/90 px-4 py-3.5 text-left transition hover:bg-slate-800/80"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-blue-500/20 px-2 py-0.5 text-xs font-semibold text-blue-300">
                          {phase.period}
                        </span>
                        <span className="text-xs font-medium text-slate-400">
                          完了 {phaseDoneCount}/{phase.steps.length}
                        </span>
                      </div>
                      <h3 className="mt-1 text-sm font-bold text-white sm:text-base">
                        {phase.phaseTitle}
                      </h3>
                    </div>
                    <div className="shrink-0 text-slate-400">
                      {isCollapsed ? (
                        <ChevronDown className="h-5 w-5" />
                      ) : (
                        <ChevronUp className="h-5 w-5" />
                      )}
                    </div>
                  </button>

                  {!isCollapsed && (
                    <div className="divide-y divide-slate-800/80 px-3 py-3 sm:px-4">
                      <p className="pb-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {phase.summary}
                      </p>

                      {visibleSteps.length === 0 ? (
                        <div className="py-6 text-center text-xs text-emerald-400">
                          このフェーズの項目はすべて完了しています！
                        </div>
                      ) : (
                        <div className="space-y-2.5 pt-2">
                          {visibleSteps.map((step: FlowStep) => {
                            const checked = progress.checkedStepIds.includes(step.id);
                            const catInfo = CATEGORY_BADGES[step.category];

                            return (
                              <div
                                key={step.id}
                                onClick={() => onToggleStep(step.id)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    onToggleStep(step.id);
                                  }
                                }}
                                className={`cursor-pointer rounded-xl border p-3.5 transition-all sm:p-4 ${
                                  checked
                                    ? 'border-slate-800 bg-slate-900/40 opacity-65'
                                    : step.isMissable
                                    ? 'border-rose-500/40 bg-metaphor-card hover:border-rose-400/60'
                                    : 'border-slate-700/80 bg-metaphor-card hover:border-amber-500/40'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  {/* チェックアイコン */}
                                  <div className="mt-0.5 shrink-0">
                                    {checked ? (
                                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                                    ) : (
                                      <Circle className="h-5 w-5 text-slate-400" />
                                    )}
                                  </div>

                                  <div className="min-w-0 flex-1">
                                    {/* メタ情報バッジ列 */}
                                    <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                                      <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                                        {step.dateRange}
                                      </span>
                                      {renderTimeBadge(step.timeSlot)}
                                      <span
                                        className={`rounded border px-2 py-0.5 text-[11px] font-medium ${catInfo.className}`}
                                      >
                                        {catInfo.label}
                                      </span>
                                      {step.isMissable && (
                                        <span className="inline-flex items-center gap-1 rounded bg-rose-600 px-2 py-0.5 text-[11px] font-bold text-white">
                                          <AlertTriangle className="h-3 w-3 shrink-0" />
                                          時限・厳守
                                        </span>
                                      )}
                                    </div>

                                    {/* ステップ見出し */}
                                    <h4
                                      className={`text-sm font-bold leading-snug sm:text-base ${
                                        checked ? 'line-through text-slate-400' : 'text-white'
                                      }`}
                                    >
                                      {step.title}
                                    </h4>

                                    {/* 本文解説 */}
                                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                                      {step.description}
                                    </p>

                                    {/* 補足Tips */}
                                    {step.tips && (
                                      <div className="mt-2 rounded-lg border border-amber-500/20 bg-amber-950/25 px-3 py-2 text-xs leading-relaxed text-amber-200/90">
                                        💡 {step.tips}
                                      </div>
                                    )}

                                    {/* 上昇する王の資質タグ */}
                                    {step.virtueGain && step.virtueGain.length > 0 && (
                                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                                        {step.virtueGain.map((v) => (
                                          <span
                                            key={v}
                                            className="rounded-full border border-purple-500/30 bg-purple-950/50 px-2 py-0.5 text-[10px] font-medium text-purple-200"
                                          >
                                            王の資質：{v} UP
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
