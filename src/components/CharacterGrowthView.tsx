import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Eye,
  Lightbulb,
  Lock,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  CHARACTER_GROWTH_DATA,
  GROWTH_CORE_RULES,
  SHARED_TASK_ASSIGNMENTS,
} from '../data/characterGrowthData';
import { DAILY_SCHEDULE_MAP } from '../data/daily';
import { CharacterGrowthGuide, MonthKey, UserProgressState } from '../types';

interface CharacterGrowthViewProps {
  progress: UserProgressState;
  initialCharacterId?: string | null;
  onTogglePrereq: (prereqId: string) => void;
  onUnlockMonth: (month: MonthKey) => void;
}

const MONTH_ORDER: Record<MonthKey, number> = {
  '6月': 6,
  '7月': 7,
  '8月': 8,
  '9月': 9,
  '10月': 10,
};

/**
 * パーティキャラ（全7名）のネタバレ秘匿・最適育成フロー画面
 */
export const CharacterGrowthView: React.FC<CharacterGrowthViewProps> = ({
  progress,
  initialCharacterId,
  onTogglePrereq,
  onUnlockMonth,
}) => {
  const currentDailyMonth: MonthKey =
    DAILY_SCHEDULE_MAP[progress.currentDateKey]?.month ?? '6月';

  const [selectedCharFilter, setSelectedCharFilter] = useState<string>(
    initialCharacterId ?? 'all'
  );
  const [showRulesPanel, setShowRulesPanel] = useState<boolean>(false);
  const [showTasksTable, setShowTasksTable] = useState<boolean>(true);
  const [expandedCharIds, setExpandedCharIds] = useState<Record<string, boolean>>(() => {
    if (initialCharacterId) {
      return { [initialCharacterId]: true };
    }
    return {
      'char-01': true,
      'char-02': false,
      'char-03': false,
      'char-04': true,
    };
  });

  useEffect(() => {
    if (initialCharacterId) {
      setSelectedCharFilter(initialCharacterId);
      setExpandedCharIds((prev) => ({ ...prev, [initialCharacterId]: true }));
    }
  }, [initialCharacterId]);

  const isCharUnlocked = (char: CharacterGrowthGuide): boolean => {
    return (
      progress.unlockedMonths.includes(char.joinMonth) ||
      MONTH_ORDER[char.joinMonth] <= MONTH_ORDER[currentDailyMonth]
    );
  };

  const toggleCharExpand = (charId: string) => {
    setExpandedCharIds((prev) => ({
      ...prev,
      [charId]: !prev[charId],
    }));
  };

  const expandAllVisible = (open: boolean) => {
    const next: Record<string, boolean> = { ...expandedCharIds };
    for (const c of CHARACTER_GROWTH_DATA) {
      if (isCharUnlocked(c)) {
        next[c.id] = open;
      }
    }
    setExpandedCharIds(next);
  };

  // 全キャラの前提チェック達成率集計
  const totalPrereqs = CHARACTER_GROWTH_DATA.reduce(
    (acc, c) => acc + c.royalPrerequisites.length,
    0
  );
  const completedPrereqs = CHARACTER_GROWTH_DATA.reduce(
    (acc, c) =>
      acc +
      c.royalPrerequisites.filter((p) => progress.checkedGrowthPrereqIds.includes(p.id))
        .length,
    0
  );

  const visibleCharacters =
    selectedCharFilter === 'all'
      ? CHARACTER_GROWTH_DATA
      : CHARACTER_GROWTH_DATA.filter((c) => c.id === selectedCharFilter);

  const getPriorityBadgeStyle = (
    priority: CharacterGrowthGuide['investmentPriority']
  ): string => {
    if (priority.startsWith('最優先')) {
      return 'border-rose-500/50 bg-rose-950/70 text-rose-200';
    }
    if (priority.startsWith('高')) {
      return 'border-amber-500/40 bg-amber-950/60 text-amber-200';
    }
    return 'border-cyan-500/40 bg-cyan-950/50 text-cyan-200';
  };

  // ロック中のキャラの秘匿チップ表記
  const getLockedChipLabel = (char: CharacterGrowthGuide, index: number): string => {
    return `第${index + 1}枠（${char.joinMonth}加入）`;
  };

  return (
    <div className="space-y-4">
      {/* ヘッダー概要＆全体前提達成プログレス */}
      <section className="rounded-2xl border border-metaphor-border bg-metaphor-panel p-4 shadow-md sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 shrink-0 text-amber-400" />
              <h2 className="text-base font-bold text-white sm:text-lg">
                パーティキャラ別 最適育成フロー（全7名・専用最上位逆算）
              </h2>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
              1周目でMAGや「英雄の光葉」を一切無駄にせず、全員の
              <span className="font-bold text-amber-300">
                専用最上位クラス（ロイヤル枠・9/24以降解禁）
              </span>
              へ最短到達するための逆算育成チャートです。未加入月の仲間は先読み防止ロックで保護されます。
            </p>
          </div>

          {/* 逆算前提チェック合計バッジ */}
          <div className="rounded-xl border border-amber-500/30 bg-slate-900/90 px-3 py-2 text-right">
            <div className="text-[11px] text-slate-400">最上位前提チェック</div>
            <div className="text-sm font-bold text-amber-300">
              {completedPrereqs} / {totalPrereqs} 完了
            </div>
          </div>
        </div>

        {/* 育成4大鉄則 ＆ 探求課題の最適分担 トグルボタン */}
        <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-800 pt-3">
          <button
            type="button"
            onClick={() => setShowTasksTable((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
              showTasksTable
                ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>探求課題（全7章）の最適キャラ分担表</span>
            {showTasksTable ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowRulesPanel((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
              showRulesPanel
                ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-200'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Lightbulb className="h-4 w-4 shrink-0" />
            <span>MAG・光葉を節約する4大育成鉄則</span>
            {showRulesPanel ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* 折りたたみ①：MAG・光葉節約の4大鉄則 */}
        {showRulesPanel && (
          <div className="mt-3 grid grid-cols-1 gap-2.5 rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-3.5 sm:grid-cols-2">
            {GROWTH_CORE_RULES.map((rule, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-800 bg-slate-950/80 p-3"
              >
                <div className="text-xs font-bold text-cyan-300">{rule.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {rule.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* 折りたたみ②：探求課題（全7章）の最適キャラ分担表 */}
        {showTasksTable && (
          <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-950/15 p-3.5">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>
                書斎「探求課題」最適分担（最終クラスの前提条件と100%一致させる無駄ゼロ配分）
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SHARED_TASK_ASSIGNMENTS.map((task) => (
                <div
                  key={task.id}
                  className="rounded-lg border border-slate-800 bg-slate-950/85 p-2.5 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="font-bold text-amber-200">{task.chapterLabel}</span>
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">
                      目安：{task.timingTarget}
                    </span>
                  </div>
                  <div className="mt-1 font-semibold text-white">
                    条件：{task.taskRequirement}
                  </div>
                  <div className="mt-1 text-emerald-300">
                    ★最適担当：<span className="font-bold">{task.bestAssignee}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                    {task.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* キャラクター絞り込みバー（スマホ横折り返し対応） */}
      <section className="rounded-2xl border border-metaphor-border bg-metaphor-panel p-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCharFilter('all')}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                selectedCharFilter === 'all'
                  ? 'border-amber-500 bg-amber-500 text-slate-950'
                  : 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800'
              }`}
            >
              全員表示 (7)
            </button>
            {CHARACTER_GROWTH_DATA.map((char, idx) => {
              const unlocked = isCharUnlocked(char);
              const active = selectedCharFilter === char.id;
              return (
                <button
                  key={char.id}
                  type="button"
                  onClick={() => {
                    setSelectedCharFilter(char.id);
                    setExpandedCharIds((prev) => ({ ...prev, [char.id]: true }));
                  }}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'border-amber-500 bg-amber-500 text-slate-950 font-bold'
                      : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {!unlocked && <Lock className="h-3 w-3 opacity-75" />}
                  <span>
                    {unlocked ? char.codeName.split('（')[0] : getLockedChipLabel(char, idx)}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedCharFilter === 'all' && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => expandAllVisible(true)}
                className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] text-slate-200 hover:bg-slate-700"
              >
                すべて開く
              </button>
              <button
                type="button"
                onClick={() => expandAllVisible(false)}
                className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] text-slate-300 hover:bg-slate-700"
              >
                折りたたむ
              </button>
            </div>
          )}
        </div>
      </section>

      {/* キャラクター育成カード一覧 */}
      <div className="space-y-3">
        {visibleCharacters.map((char, indexInVisible) => {
          const globalIndex = CHARACTER_GROWTH_DATA.findIndex((c) => c.id === char.id);
          const unlocked = isCharUnlocked(char);

          // 未到達月の加入キャラはネタバレ防止ロックを表示
          if (!unlocked) {
            return (
              <div
                key={char.id}
                className="rounded-2xl border border-amber-500/30 bg-metaphor-panel p-5 text-center shadow"
              >
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10 text-amber-400">
                  <Lock className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-white sm:text-base">
                  {getLockedChipLabel(char, globalIndex)} の育成フローは保護されています
                </h3>
                <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-400">
                  現在の日別ナビ進行月（{currentDailyMonth}）より後に合流する仲間です。
                  （※ロック解除後もキャラクターの固有名詞は秘匿呼称で表示されます）
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onUnlockMonth(char.joinMonth);
                    setExpandedCharIds((prev) => ({ ...prev, [char.id]: true }));
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 shadow transition hover:bg-amber-400"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {char.joinMonth}のネタバレ防止ロックを解除して表示
                </button>
              </div>
            );
          }

          const isExpanded =
            selectedCharFilter !== 'all' ||
            Boolean(expandedCharIds[char.id]) ||
            (visibleCharacters.length === 1 && indexInVisible === 0);

          const followerRank = char.followerId
            ? progress.followerRanks[char.followerId] ?? 0
            : null;
          const charDoneCount = char.royalPrerequisites.filter((p) =>
            progress.checkedGrowthPrereqIds.includes(p.id)
          ).length;
          const charAllDone = charDoneCount === char.royalPrerequisites.length;

          return (
            <article
              key={char.id}
              className={`overflow-hidden rounded-2xl border transition ${
                charAllDone
                  ? 'border-emerald-500/40 bg-emerald-950/10'
                  : 'border-metaphor-border bg-metaphor-card'
              }`}
            >
              {/* カードヘッダー（クリックで開閉） */}
              <button
                type="button"
                onClick={() => toggleCharExpand(char.id)}
                className="flex w-full items-start justify-between gap-3 p-4 text-left transition hover:bg-slate-800/40 sm:p-5"
              >
                <div className="min-w-0 flex-1">
                  {/* バッジ群 */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                      {char.joinTimingLabel}
                    </span>
                    <span className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 text-[11px] text-slate-200">
                      初期：{char.nativeLineage}
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${getPriorityBadgeStyle(
                        char.investmentPriority
                      )}`}
                    >
                      育成優先度：{char.investmentPriority}
                    </span>
                    {followerRank !== null && (
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${
                          followerRank === 8
                            ? 'border-emerald-500/40 bg-emerald-950/60 text-emerald-300'
                            : 'border-purple-500/30 bg-purple-950/50 text-purple-200'
                        }`}
                      >
                        支援者 RANK {followerRank}/8
                      </span>
                    )}
                  </div>

                  {/* キャラ秘匿呼称 ＆ ロール */}
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-white sm:text-lg">
                      {char.codeName}
                    </h3>
                    {charAllDone && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                        <Award className="h-3.5 w-3.5" /> 前提コンプリート
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-amber-200/90 sm:text-sm">
                    役割：{char.combatRole}
                  </p>

                  {/* 折りたたみ時も見える最終目標サマリ */}
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
                    <span>
                      最終目標：
                      <strong className="text-white">{char.royalGoalTitle}</strong>
                    </span>
                    <span className="text-slate-400">
                      （前提チェック：{charDoneCount}/{char.royalPrerequisites.length}）
                    </span>
                  </div>
                </div>

                <div className="mt-1 shrink-0 rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300">
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </div>
              </button>

              {/* 詳細展開ボディ */}
              {isExpanded && (
                <div className="space-y-4 border-t border-slate-800/90 bg-slate-950/50 p-4 sm:p-5">
                  {/* ステータス傾向 / ステ振り指針 */}
                  <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 text-xs leading-relaxed text-slate-200">
                    <span className="font-bold text-amber-300">ステータス・育成特性：</span>{' '}
                    {char.statTendency}
                  </div>

                  {/* 1周目育成トラップ・注意点アラート */}
                  {char.trapWarning && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-950/35 p-3.5 text-xs leading-relaxed text-rose-100">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <div>{char.trapWarning}</div>
                    </div>
                  )}

                  {/* セクション1：専用最上位（ロイヤル枠）逆算チェックリスト */}
                  <div>
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <h4 className="flex items-center gap-1.5 text-xs font-bold text-amber-300 sm:text-sm">
                        <ShieldCheck className="h-4 w-4 shrink-0" />
                        <span>
                          最終目標「{char.royalGoalTitle}」への逆算前提チェックリスト
                        </span>
                      </h4>
                      <span className="text-[11px] text-slate-400">
                        {char.royalUnlockSummary}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {char.royalPrerequisites.map((node) => {
                        const checked = progress.checkedGrowthPrereqIds.includes(
                          node.id
                        );
                        return (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => onTogglePrereq(node.id)}
                            className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                              checked
                                ? 'border-emerald-500/40 bg-emerald-950/25 text-slate-300'
                                : node.isTrap
                                ? 'border-amber-500/40 bg-amber-950/20 hover:bg-amber-950/35'
                                : 'border-slate-800 bg-slate-900/80 hover:bg-slate-800/80'
                            }`}
                          >
                            <div className="mt-0.5 shrink-0">
                              {checked ? (
                                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                              ) : (
                                <Circle className="h-4 w-4 text-slate-500" />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-slate-300">
                                  {node.tierLabel}
                                </span>
                                {node.isTrap && !checked && (
                                  <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-[10px] font-bold text-rose-300">
                                    他系統・見落とし注意
                                  </span>
                                )}
                              </div>
                              <div
                                className={`mt-1 text-xs font-bold ${
                                  checked ? 'line-through text-emerald-300/80' : 'text-white'
                                }`}
                              >
                                {node.requirement}
                              </div>
                              <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                                {node.subCondition}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* セクション2：時期別 最適育成ステップ（序盤 ➔ 中盤 ➔ 終盤） */}
                  <div>
                    <h4 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-cyan-300 sm:text-sm">
                      <Sparkles className="h-4 w-4 shrink-0" />
                      <span>時期別の育成ルート ＆ 回収すべき重要スキル</span>
                    </h4>
                    <div className="space-y-2.5">
                      {char.growthStages.map((stage, sIdx) => (
                        <div
                          key={sIdx}
                          className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 text-xs font-bold text-cyan-300">
                              STEP {sIdx + 1}：{stage.period}
                            </span>
                            <span className="text-xs font-bold text-amber-200">
                              目標：{stage.goalArchetypes}
                            </span>
                          </div>

                          {/* 回収スキルバッジ */}
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {stage.keySkillsToGrab.map((skill, kIdx) => (
                              <span
                                key={kIdx}
                                className="rounded-md border border-amber-500/25 bg-amber-950/40 px-2 py-0.5 text-[11px] text-amber-200"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>

                          <p className="mt-2 text-xs leading-relaxed text-slate-300">
                            {stage.guidance}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* セクション3：最終盤おすすめ継承スキル4枠 ＆ 装備指針 */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-purple-500/30 bg-purple-950/15 p-3.5">
                      <div className="text-xs font-bold text-purple-300">
                        最終盤おすすめ継承スキル（4枠構成例）
                      </div>
                      <ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-200">
                        {char.finalInheritedSkills.map((sk, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="mt-0.5 font-bold text-purple-400">・</span>
                            <span>{sk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                        <Wrench className="h-3.5 w-3.5 shrink-0" />
                        <span>相性の良い装備・アクセサリ指針</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {char.recommendedGearNote}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
