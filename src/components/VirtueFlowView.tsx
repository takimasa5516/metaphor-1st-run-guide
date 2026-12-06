import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  BookOpen,
  CheckCircle2,
  Circle,
  Crown,
  Flame,
  MessageSquare,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BOOKS_DATA,
  DEBATES_DATA,
  VIRTUE_MILESTONES,
  VIRTUE_SPOTS_DATA,
} from '../data/virtueGuideData';
import { UserProgressState, VirtueKey } from '../types';

interface VirtueFlowViewProps {
  progress: UserProgressState;
  onSetVirtue: (virtue: VirtueKey, level: number) => void;
  onToggleVirtueItem: (itemId: string) => void;
}

type SubSection = 'roadmap' | 'books' | 'debates' | 'spots';
type VirtueFilter = 'すべて' | VirtueKey;

const VIRTUE_KEYS: VirtueKey[] = ['勇気', '見識', '包容力', '説得力', '想像力'];

/**
 * 王の資質5種：最短上昇フローチャート ＆ 最適選択肢ガイド画面
 */
export const VirtueFlowView: React.FC<VirtueFlowViewProps> = ({
  progress,
  onSetVirtue,
  onToggleVirtueItem,
}) => {
  const [subTab, setSubTab] = useState<SubSection>('roadmap');
  const [virtueFilter, setVirtueFilter] = useState<VirtueFilter>('すべて');

  // 完了カウント算出
  const doneBooks = BOOKS_DATA.filter((b) => progress.checkedVirtueItemIds.includes(b.id)).length;
  const doneDebates = DEBATES_DATA.filter((d) =>
    progress.checkedVirtueItemIds.includes(d.id)
  ).length;
  const doneMilestones = VIRTUE_MILESTONES.filter((m) =>
    progress.checkedVirtueItemIds.includes(m.id)
  ).length;

  // 資質フィルタ適用
  const filteredBooks =
    virtueFilter === 'すべて'
      ? BOOKS_DATA
      : BOOKS_DATA.filter((b) => b.virtue === virtueFilter);

  const filteredDebates =
    virtueFilter === 'すべて'
      ? DEBATES_DATA
      : DEBATES_DATA.filter((d) => d.virtueGains.includes(virtueFilter));

  const filteredSpots =
    virtueFilter === 'すべて'
      ? VIRTUE_SPOTS_DATA
      : VIRTUE_SPOTS_DATA.filter(
          (s) => s.virtue === virtueFilter || s.gainNote.includes(virtueFilter)
        );

  return (
    <div className="space-y-4">
      {/* 上部：王の資質5種クイック記録＆逆引きフィルタ */}
      <section className="rounded-2xl border border-metaphor-border bg-metaphor-panel p-4 shadow-md sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-amber-400" />
            <h2 className="text-base font-bold text-white sm:text-lg">
              王の資質 最短育成フロー ＆ 最適選択肢
            </h2>
          </div>
          <span className="text-xs text-amber-200/90">
            読書 {doneBooks}/7冊 ・ 討論 {doneDebates}/8勝
          </span>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
          支援者イベントのロックを最短日数で解除するための専用チャートです。選択肢で上昇量が変わる「読書」「討論」「手伝い・交流」の最適解もすべて網羅しています。
        </p>

        {/* 現在の資質ランク クイック更新パネル */}
        <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/80 p-3">
          <div className="mb-2 text-xs font-semibold text-slate-300">
            現在のランクをタップで記録（下のフロー目標と自動照合されます）
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
            {VIRTUE_KEYS.map((vKey) => {
              const lv = progress.virtueLevels[vKey] ?? 1;
              return (
                <div
                  key={vKey}
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-metaphor-card px-2.5 py-1.5 sm:flex-col sm:items-stretch sm:gap-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{vKey}</span>
                    <span
                      className={`text-xs font-bold ${
                        lv === 5 ? 'text-emerald-400' : 'text-amber-300'
                      }`}
                    >
                      Lv.{lv}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1 w-36 sm:w-full">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => onSetVirtue(vKey, n)}
                        className={`h-7 rounded text-[11px] font-bold transition ${
                          lv === n
                            ? 'bg-amber-500 text-slate-950'
                            : n <= lv
                            ? 'bg-amber-950/70 text-amber-200 border border-amber-500/30'
                            : 'bg-slate-900 text-slate-400 border border-slate-700'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* サブメニュー切り替え（4種） */}
        <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {[
            {
              id: 'roadmap',
              label: `最短フロー (${doneMilestones}/5)`,
              icon: <Flame className="h-4 w-4 shrink-0" />,
            },
            {
              id: 'books',
              label: `読書・選択肢 (${doneBooks}/7)`,
              icon: <BookOpen className="h-4 w-4 shrink-0" />,
            },
            {
              id: 'debates',
              label: `討論・選択肢 (${doneDebates}/8)`,
              icon: <MessageSquare className="h-4 w-4 shrink-0" />,
            },
            {
              id: 'spots',
              label: '手伝い・仲間交流',
              icon: <Users className="h-4 w-4 shrink-0" />,
            },
          ].map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id as SubSection)}
                className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 px-2 text-xs font-bold transition ${
                  active
                    ? 'border-amber-400 bg-amber-500 text-slate-950 shadow'
                    : 'border-slate-700 bg-metaphor-card text-slate-200 hover:bg-slate-800'
                }`}
              >
                {tab.icon}
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 伸ばしたい資質での逆引きフィルタ */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-800 pt-2.5">
          <span className="text-[11px] text-slate-400 mr-1">資質で絞り込み：</span>
          {(['すべて', ...VIRTUE_KEYS] as VirtueFilter[]).map((vf) => (
            <button
              key={vf}
              type="button"
              onClick={() => setVirtueFilter(vf)}
              className={`rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                virtueFilter === vf
                  ? 'border-purple-400 bg-purple-500/30 text-purple-100 font-bold'
                  : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {vf}
            </button>
          ))}
        </div>
      </section>

      {/* ==================== 1. 時系列・最短ロック解除フローチャート ==================== */}
      {subTab === 'roadmap' && (
        <div className="space-y-3">
          {VIRTUE_MILESTONES.map((ms, idx) => {
            const stepsForFilter =
              virtueFilter === 'すべて'
                ? ms.fastestSteps
                : ms.fastestSteps.filter((st) => st.virtue === virtueFilter);

            if (stepsForFilter.length === 0) return null;

            const checked = progress.checkedVirtueItemIds.includes(ms.id);

            return (
              <React.Fragment key={ms.id}>
                <div
                  className={`rounded-2xl border p-4 shadow transition sm:p-5 ${
                    checked
                      ? 'border-slate-800 bg-slate-900/50 opacity-70'
                      : 'border-metaphor-border bg-metaphor-panel'
                  }`}
                >
                  {/* マイルストーン見出し＋チェックボタン */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-amber-500/20 px-2.5 py-0.5 text-xs font-bold text-amber-300">
                          {ms.earliestDate}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-bold text-white sm:text-base">
                        {ms.stageLabel}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleVirtueItem(ms.id)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                        checked
                          ? 'border-emerald-500/40 bg-emerald-950/60 text-emerald-300'
                          : 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                      }`}
                    >
                      {checked ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" /> 達成済
                        </>
                      ) : (
                        <>
                          <Circle className="h-4 w-4 text-slate-400" /> 完了にする
                        </>
                      )}
                    </button>
                  </div>

                  {/* 解禁ターゲット一覧（自分の現在値と自動判定） */}
                  <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                    <div className="mb-1.5 text-[11px] font-semibold text-slate-400">
                      この段階で突破すべき必須ロック条件：
                    </div>
                    <div className="space-y-1.5">
                      {ms.targetGoals.map((g, gIdx) => {
                        const myLv = progress.virtueLevels[g.virtue] ?? 1;
                        const cleared = myLv >= g.level;
                        return (
                          <div
                            key={gIdx}
                            className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs ${
                              cleared
                                ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                                : 'border-slate-700/80 bg-metaphor-card text-slate-200'
                            }`}
                          >
                            <span className="font-bold">
                              {cleared ? '✓ ' : '・'}
                              {g.virtue} Lv.{g.level}
                              <span className="ml-1 text-[11px] font-normal opacity-80">
                                (現在Lv.{myLv})
                              </span>
                            </span>
                            <span className="text-[11px] text-amber-200/90">
                              ➔ {g.unlockFor}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* 最短手順リスト */}
                  <div className="mt-3 space-y-2.5">
                    {stepsForFilter.map((st, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-xl border border-slate-700/80 bg-metaphor-card p-3"
                      >
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded bg-purple-950/80 border border-purple-500/40 px-2 py-0.5 text-[11px] font-bold text-purple-200">
                            {st.virtue}
                          </span>
                          <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-teal-300">
                            時期：{st.timing}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs font-bold leading-relaxed text-white sm:text-sm">
                          {st.action}
                        </p>
                        <p className="mt-1 text-xs text-emerald-300">📈 {st.gainNote}</p>
                        {st.bestChoice && (
                          <div className="mt-2 rounded-lg border border-amber-500/30 bg-amber-950/35 px-3 py-2 text-xs font-medium text-amber-200">
                            <Sparkles className="mr-1 inline h-3.5 w-3.5 text-amber-400" />
                            最適選択肢：{st.bestChoice}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* フローチャート矢印コネクタ */}
                {idx < VIRTUE_MILESTONES.length - 1 && virtueFilter === 'すべて' && (
                  <div className="flex justify-center py-0.5 text-amber-500/60">
                    <ArrowDown className="h-5 w-5" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      )}

      {/* ==================== 2. 鎧戦車の読書（全7冊）最適選択肢 ==================== */}
      {subTab === 'books' && (
        <div className="space-y-3">
          <div className="rounded-xl border border-teal-500/30 bg-teal-950/25 p-3 text-xs leading-relaxed text-teal-200">
            💡 本は鎧戦車の移動中に本棚で<strong>1冊につき3回読むと読了</strong>になり、3回目に大きな<strong>読了ボーナス</strong>が加算されます。全7冊すべて読破すると実績「本の虫」も獲得できます。
          </div>

          {filteredBooks.map((book) => {
            const checked = progress.checkedVirtueItemIds.includes(book.id);
            return (
              <div
                key={book.id}
                onClick={() => onToggleVirtueItem(book.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onToggleVirtueItem(book.id);
                  }
                }}
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  checked
                    ? 'border-slate-800 bg-slate-900/40 opacity-65'
                    : book.isMissable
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
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded border border-purple-500/40 bg-purple-950/80 px-2 py-0.5 text-[11px] font-bold text-purple-200">
                        {book.virtue} UP
                      </span>
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-amber-300">
                        解禁：{book.availableFrom}
                      </span>
                      {book.isMissable && (
                        <span className="inline-flex items-center gap-1 rounded bg-rose-600 px-2 py-0.5 text-[11px] font-bold text-white">
                          <AlertTriangle className="h-3 w-3" /> 時限入手
                        </span>
                      )}
                    </div>

                    <h3
                      className={`mt-1.5 text-sm font-bold sm:text-base ${
                        checked ? 'line-through text-slate-400' : 'text-white'
                      }`}
                    >
                      {book.title}
                    </h3>

                    <p className="mt-1 text-xs text-slate-300">📍 入手方法：{book.howToGet}</p>
                    <p className="mt-1 text-xs font-medium text-emerald-300">
                      📈 上昇量：{book.totalGainNote}
                    </p>

                    <div className="mt-2.5 rounded-xl border border-amber-500/25 bg-slate-900/90 p-2.5">
                      <div className="mb-1 text-[11px] font-bold text-amber-300">
                        最大上昇する最適選択肢：
                      </div>
                      <ul className="space-y-1 text-xs text-amber-100">
                        {book.choices.map((c, idx) => (
                          <li key={idx}>
                            <span className="font-semibold text-slate-400">{c.session}：</span>
                            <span className="font-bold">{c.bestAnswer}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ==================== 3. 演説台の討論（全8戦）正解選択肢 ==================== */}
      {subTab === 'debates' && (
        <div className="space-y-3">
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/25 p-3 text-xs leading-relaxed text-amber-200">
            💡 7月以降、各拠点の「演説台」にライバル候補者が立っている日に挑めます。<strong>正解の選択肢で勝利すると「説得力」が大きく上がり、「想像力」も同時に上昇</strong>します（全8名全員に勝つと実績獲得！）。
          </div>

          {filteredDebates.map((deb) => {
            const checked = progress.checkedVirtueItemIds.includes(deb.id);
            return (
              <div
                key={deb.id}
                onClick={() => onToggleVirtueItem(deb.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onToggleVirtueItem(deb.id);
                  }
                }}
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  checked
                    ? 'border-slate-800 bg-slate-900/40 opacity-65'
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
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-blue-950/80 border border-blue-500/40 px-2 py-0.5 text-[11px] font-bold text-blue-200">
                        {deb.regionLabel}
                      </span>
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-200">
                        {deb.timeSlot}
                      </span>
                    </div>

                    <h3
                      className={`mt-1.5 text-sm font-bold sm:text-base ${
                        checked ? 'line-through text-slate-400' : 'text-white'
                      }`}
                    >
                      相手の特徴：{deb.opponentHint}
                    </h3>

                    <p className="mt-1 text-xs font-semibold text-rose-300">
                      📅 出現日：{deb.availableDates}
                    </p>
                    <p className="mt-1 text-xs text-emerald-300">📈 {deb.rewardNote}</p>

                    <div className="mt-2 rounded-xl border border-amber-500/35 bg-amber-950/40 px-3 py-2 text-xs font-bold text-amber-200">
                      🏆 勝利確定の正解選択肢：{deb.bestChoice}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ==================== 4. 街の手伝い ＆ 鎧戦車での仲間交流 ==================== */}
      {subTab === 'spots' && (
        <div className="space-y-3">
          {filteredSpots.map((sp) => (
            <div
              key={sp.id}
              className="rounded-2xl border border-metaphor-border bg-metaphor-card p-4"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded border border-purple-500/40 bg-purple-950/80 px-2 py-0.5 text-[11px] font-bold text-purple-200">
                  {sp.virtue} 軸
                </span>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-teal-300">
                  {sp.category}
                </span>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-amber-300">
                  {sp.availableFrom}
                </span>
              </div>

              <h3 className="mt-1.5 text-sm font-bold text-white sm:text-base">{sp.title}</h3>
              <p className="mt-1 text-xs font-medium text-emerald-300">📈 {sp.gainNote}</p>

              {sp.bestChoices && sp.bestChoices.length > 0 && (
                <div className="mt-2 rounded-xl border border-amber-500/25 bg-slate-900/90 p-2.5">
                  <div className="mb-1 text-[11px] font-bold text-amber-300">
                    選択肢と上昇仕様：
                  </div>
                  <ul className="space-y-1 text-xs text-amber-100">
                    {sp.bestChoices.map((choice, cIdx) => (
                      <li key={cIdx}>• {choice}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-2 text-xs leading-relaxed text-slate-300">{sp.note}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
