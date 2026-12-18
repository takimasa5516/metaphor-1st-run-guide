import React, { useState } from 'react';
import { Award, Minus, Plus, Sparkles, Star, Truck, Users } from 'lucide-react';
import { FOLLOWERS_DATA } from '../data/followersData';
import { CHARACTER_GROWTH_DATA } from '../data/characterGrowthData';
import { UserProgressState } from '../types';

interface FollowersViewProps {
  progress: UserProgressState;
  onSetRank: (followerId: string, rank: number) => void;
  onOpenCharGrowth?: (characterId: string) => void;
}

type FilterMode = 'all' | 'incomplete' | 'runnerOnly' | 'topPriority';

/**
 * 全14名の支援者（フォロワー）秘匿トラッカー画面
 */
export const FollowersView: React.FC<FollowersViewProps> = ({
  progress,
  onSetRank,
  onOpenCharGrowth,
}) => {
  const [filter, setFilter] = useState<FilterMode>('all');

  const filteredList = FOLLOWERS_DATA.filter((f) => {
    const rank = progress.followerRanks[f.id] ?? 0;
    if (filter === 'incomplete') return rank < 8;
    if (filter === 'runnerOnly') return !f.runnerOnlyRanks.startsWith('なし');
    if (filter === 'topPriority') return f.priorityStar === 3;
    return true;
  });

  return (
    <div className="space-y-4">
      {/* 概要＆フィルタカード */}
      <section className="rounded-2xl border border-metaphor-border bg-metaphor-panel p-4 shadow-md sm:p-5">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-amber-400" />
          <h2 className="text-base font-bold text-white sm:text-lg">
            全14名 支援者ランクトラッカー（ネタバレ秘匿呼称）
          </h2>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
          1周目で全員を<span className="font-bold text-amber-300">RANK 8（MAX）</span>にするための条件一覧です。
          中盤以降の仲間名は伏せていますが、解禁時期と居場所ヒントで迷わず特定できます。
        </p>

        {/* フィルタボタン群 */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: '全員 (14)' },
            { id: 'incomplete', label: '未MAXのみ' },
            { id: 'runnerOnly', label: '鎧戦車(昼)限定あり' },
            { id: 'topPriority', label: '★3 最優先のみ' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id as FilterMode)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                filter === btn.id
                  ? 'border-amber-500 bg-amber-500 text-slate-950 font-bold'
                  : 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </section>

      {/* 支援者カード一覧 */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {filteredList.map((f) => {
          const currentRank = progress.followerRanks[f.id] ?? 0;
          const isMax = currentRank === 8;
          const hasRunnerRestriction = !f.runnerOnlyRanks.startsWith('なし');
          const linkedPartyChar = CHARACTER_GROWTH_DATA.find((c) => c.followerId === f.id);

          return (
            <div
              key={f.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                isMax
                  ? 'border-emerald-500/40 bg-emerald-950/20'
                  : 'border-metaphor-border bg-metaphor-card'
              }`}
            >
              <div>
                {/* 上段：系統バッジと優先度スター */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md border border-amber-500/30 bg-amber-950/60 px-2 py-0.5 text-xs font-semibold text-amber-300">
                    {f.lineage}
                  </span>
                  <div className="flex items-center gap-0.5 text-amber-400" title="攻略優先度">
                    {Array.from({ length: f.priorityStar }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* 秘匿呼称 */}
                <h3 className="mt-2 flex items-center gap-2 text-base font-bold text-white">
                  <span>{f.codeName}</span>
                  {isMax && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
                      <Award className="h-3 w-3" /> MAX
                    </span>
                  )}
                </h3>

                {/* 条件詳細 */}
                <dl className="mt-2.5 space-y-1.5 text-xs leading-relaxed">
                  <div>
                    <dt className="inline font-semibold text-slate-400">解禁条件：</dt>
                    <dd className="inline text-slate-200">{f.unlockTiming}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-slate-400">時間・場所：</dt>
                    <dd className="inline text-slate-200">{f.timeAndPlace}</dd>
                  </div>
                  {hasRunnerRestriction && (
                    <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/40 px-2.5 py-1.5 text-cyan-200">
                      <Truck className="mr-1 inline h-3.5 w-3.5 shrink-0" />
                      <span className="font-semibold">移動中注意：</span>
                      {f.runnerOnlyRanks}
                    </div>
                  )}
                  <div>
                    <dt className="inline font-semibold text-slate-400">必要資質：</dt>
                    <dd className="inline text-purple-200">{f.virtueLocks.join(' ／ ')}</dd>
                  </div>
                </dl>

                {/* 攻略メリット */}
                <p className="mt-2.5 rounded-lg bg-slate-900/80 p-2.5 text-xs leading-relaxed text-slate-300">
                  {f.keyBenefit}
                </p>

                {/* パーティメンバーの場合はキャラ別最適育成フローへの直通リンクを表示 */}
                {linkedPartyChar && onOpenCharGrowth && (
                  <button
                    type="button"
                    onClick={() => onOpenCharGrowth(linkedPartyChar.id)}
                    className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs font-bold text-amber-300 transition hover:bg-amber-500/20"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>この仲間の最適育成フロー・最上位前提を見る</span>
                  </button>
                )}
              </div>

              {/* 下段：RANK 0〜8 カウンター */}
              <div className="mt-4 border-t border-slate-800 pt-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-300">
                    現在ランク：
                    <span
                      className={`ml-1 text-base font-bold ${
                        isMax ? 'text-emerald-400' : 'text-amber-300'
                      }`}
                    >
                      {currentRank === 0 ? '未解禁 (0)' : `RANK ${currentRank}`}
                    </span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onSetRank(f.id, currentRank - 1)}
                      disabled={currentRank <= 0}
                      aria-label={`${f.codeName}のランクを下げる`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-white transition hover:bg-slate-700 disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSetRank(f.id, currentRank + 1)}
                      disabled={currentRank >= 8}
                      aria-label={`${f.codeName}のランクを上げる`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/50 bg-amber-500 text-slate-950 font-bold transition hover:bg-amber-400 disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSetRank(f.id, 8)}
                      disabled={isMax}
                      className="h-9 rounded-lg border border-emerald-500/40 bg-emerald-950/60 px-2.5 text-xs font-bold text-emerald-300 transition hover:bg-emerald-900/70 disabled:opacity-40"
                    >
                      MAX
                    </button>
                  </div>
                </div>

                {/* 8段階ミニセグメントバー */}
                <div className="mt-2 grid grid-cols-8 gap-1">
                  {Array.from({ length: 8 }).map((_, i) => {
                    const filled = i < currentRank;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => onSetRank(f.id, i + 1)}
                        aria-label={`ランク${i + 1}に設定`}
                        className={`h-2 rounded-full transition ${
                          filled
                            ? isMax
                              ? 'bg-emerald-400'
                              : 'bg-amber-400'
                            : 'bg-slate-800 hover:bg-slate-700'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
